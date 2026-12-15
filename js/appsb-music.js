
(function(){'use strict';
/* WhiskyBossPad Music — WebAudio-synthesized original compositions, playlist/queue, visualizer, EQ. */
var GENRES=[
 {
  "id": "lofi",
  "name": "Lo-Fi Chill",
  "color": "#c9a86a"
 },
 {
  "id": "jazz",
  "name": "Jazz",
  "color": "#4a6fa5"
 },
 {
  "id": "classical",
  "name": "Classical",
  "color": "#8e7cc3"
 },
 {
  "id": "electronic",
  "name": "Electronic",
  "color": "#00b4d8"
 },
 {
  "id": "rock",
  "name": "Rock",
  "color": "#e63946"
 },
 {
  "id": "folk",
  "name": "Folk",
  "color": "#6a994e"
 },
 {
  "id": "ambient",
  "name": "Ambient",
  "color": "#90e0c0"
 },
 {
  "id": "funk",
  "name": "Funk",
  "color": "#f4845f"
 },
 {
  "id": "blues",
  "name": "Blues",
  "color": "#4361ee"
 },
 {
  "id": "synthwave",
  "name": "Synthwave",
  "color": "#f72585"
 },
 {
  "id": "piano",
  "name": "Solo Piano",
  "color": "#adb5bd"
 },
 {
  "id": "world",
  "name": "World Fusion",
  "color": "#e9c46a"
 }
];
var TRACKS=[
 {
  "id": "trk-1",
  "title": "Mountain Window",
  "artist": "Dante Pine",
  "genre": "lofi",
  "mood": "energetic",
  "bpm": 75,
  "key": "Bm",
  "scale": "pentatonic",
  "duration": 284,
  "seed": 1000,
  "year": 2023,
  "plays": 11515,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and every mile felt like a promise",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-2",
  "title": "Gentle Song",
  "artist": "Ines Elm",
  "genre": "jazz",
  "mood": "dark",
  "bpm": 115,
  "key": "A",
  "scale": "major",
  "duration": 209,
  "seed": 1037,
  "year": 2024,
  "plays": 36583,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "while the moon rehearsed its silver lines",
   "The river carried our paper boats",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-3",
  "title": "Crystal Key",
  "artist": "Nina Fox",
  "genre": "classical",
  "mood": "peaceful",
  "bpm": 74,
  "key": "F",
  "scale": "blues",
  "duration": 311,
  "seed": 1074,
  "year": 2020,
  "plays": 79251,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "with the whole horizon holding its breath",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-4",
  "title": "Painted River",
  "artist": "Ren Deer",
  "genre": "electronic",
  "mood": "triumphant",
  "bpm": 135,
  "key": "A",
  "scale": "pentatonic",
  "duration": 275,
  "seed": 1111,
  "year": 2016,
  "plays": 6126,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the radio played our favourite song",
   "I counted stars from the rooftop garden",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-5",
  "title": "Painted Serenade",
  "artist": "Ren Hill",
  "genre": "rock",
  "mood": "dreamy",
  "bpm": 109,
  "key": "F",
  "scale": "phrygian",
  "duration": 148,
  "seed": 1148,
  "year": 2025,
  "plays": 35113,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and the wind kept turning the pages",
   "The orchard glowed after summer rain",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-6",
  "title": "Brave Valley",
  "artist": "Cora Rain",
  "genre": "folk",
  "mood": "dark",
  "bpm": 90,
  "key": "Bm",
  "scale": "phrygian",
  "duration": 178,
  "seed": 1185,
  "year": 2015,
  "plays": 30141,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "She painted moons on the bedroom ceiling",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-7",
  "title": "Gentle Voyage",
  "artist": "Silas Crane",
  "genre": "ambient",
  "mood": "cool",
  "bpm": 112,
  "key": "Bm",
  "scale": "blues",
  "duration": 212,
  "seed": 1222,
  "year": 2017,
  "plays": 34838,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and our shadows stretched toward morning",
   "The orchard glowed after summer rain",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-8",
  "title": "Falling Return",
  "artist": "Rhys Pine",
  "genre": "funk",
  "mood": "energetic",
  "bpm": 127,
  "key": "Eb",
  "scale": "lydian",
  "duration": 118,
  "seed": 1259,
  "year": 2015,
  "plays": 14491,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the wind kept turning the pages",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-9",
  "title": "Ivory Rhythm",
  "artist": "Nils Port",
  "genre": "blues",
  "mood": "bright",
  "bpm": 94,
  "key": "Am",
  "scale": "lydian",
  "duration": 315,
  "seed": 1296,
  "year": 2015,
  "plays": 89286,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and our shadows stretched toward morning",
   "She painted moons on the bedroom ceiling",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-10",
  "title": "Endless Rain",
  "artist": "Anton Ash",
  "genre": "synthwave",
  "mood": "warm",
  "bpm": 62,
  "key": "Dm",
  "scale": "pentatonic",
  "duration": 319,
  "seed": 1333,
  "year": 2026,
  "plays": 34642,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and our shadows stretched toward morning",
   "Your letter waited on the kitchen table",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-11",
  "title": "Nearer Secret",
  "artist": "Hugo Hill",
  "genre": "piano",
  "mood": "dreamy",
  "bpm": 131,
  "key": "Gm",
  "scale": "mixolydian",
  "duration": 230,
  "seed": 1370,
  "year": 2015,
  "plays": 78624,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and every mile felt like a promise",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-12",
  "title": "Final Dance",
  "artist": "Dante Bird",
  "genre": "world",
  "mood": "joyful",
  "bpm": 72,
  "key": "Dm",
  "scale": "major",
  "duration": 219,
  "seed": 1407,
  "year": 2016,
  "plays": 69942,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "with the whole horizon holding its breath",
   "The orchard glowed after summer rain",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-13",
  "title": "Wild Breeze",
  "artist": "Silas Bell",
  "genre": "lofi",
  "mood": "nostalgic",
  "bpm": 101,
  "key": "Bb",
  "scale": "lydian",
  "duration": 266,
  "seed": 1444,
  "year": 2025,
  "plays": 49064,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "with the whole horizon holding its breath",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-14",
  "title": "Restless Harbor",
  "artist": "Milo Wolf",
  "genre": "jazz",
  "mood": "dark",
  "bpm": 91,
  "key": "Em",
  "scale": "blues",
  "duration": 151,
  "seed": 1481,
  "year": 2015,
  "plays": 9425,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "while the radio played our favourite song",
   "We left the harbour before the light",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-15",
  "title": "Neon Winter",
  "artist": "Amos Heron",
  "genre": "classical",
  "mood": "cool",
  "bpm": 89,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 128,
  "seed": 1518,
  "year": 2026,
  "plays": 74967,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with your laughter folded in my pocket",
   "His guitar hummed in the empty station",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-16",
  "title": "Harbor Feather",
  "artist": "Mei Dune",
  "genre": "electronic",
  "mood": "triumphant",
  "bpm": 116,
  "key": "Bb",
  "scale": "minor",
  "duration": 214,
  "seed": 1555,
  "year": 2026,
  "plays": 7220,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "while the moon rehearsed its silver lines",
   "The kettle sang while the city slept",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-17",
  "title": "Coastal Waltz",
  "artist": "Maya Bell",
  "genre": "rock",
  "mood": "warm",
  "bpm": 79,
  "key": "Bb",
  "scale": "mixolydian",
  "duration": 141,
  "seed": 1592,
  "year": 2019,
  "plays": 60757,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "with the whole horizon holding its breath",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-18",
  "title": "Crimson Dream",
  "artist": "Felix Frost",
  "genre": "folk",
  "mood": "dreamy",
  "bpm": 114,
  "key": "Eb",
  "scale": "major",
  "duration": 218,
  "seed": 1629,
  "year": 2018,
  "plays": 52685,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "while the moon rehearsed its silver lines",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-19",
  "title": "Wild Midnight",
  "artist": "Anton Lark",
  "genre": "ambient",
  "mood": "dark",
  "bpm": 146,
  "key": "Dm",
  "scale": "pentatonic",
  "duration": 219,
  "seed": 1666,
  "year": 2017,
  "plays": 25010,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and every mile felt like a promise",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-20",
  "title": "Amber Rondo",
  "artist": "Theo Wolf",
  "genre": "funk",
  "mood": "cool",
  "bpm": 126,
  "key": "Cm",
  "scale": "major",
  "duration": 230,
  "seed": 1703,
  "year": 2017,
  "plays": 7575,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the wind kept turning the pages",
   "Your letter waited on the kitchen table",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-21",
  "title": "Ivory Legend",
  "artist": "Emil Marsh",
  "genre": "blues",
  "mood": "bold",
  "bpm": 136,
  "key": "Em",
  "scale": "mixolydian",
  "duration": 105,
  "seed": 1740,
  "year": 2024,
  "plays": 10865,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-22",
  "title": "First Hymn",
  "artist": "Mei Brook",
  "genre": "synthwave",
  "mood": "bold",
  "bpm": 95,
  "key": "Bb",
  "scale": "mixolydian",
  "duration": 128,
  "seed": 1777,
  "year": 2025,
  "plays": 84727,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and the night was kind to wanderers",
   "Your letter waited on the kitchen table",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-23",
  "title": "Freezing Welcome",
  "artist": "Rosa Bell",
  "genre": "piano",
  "mood": "nostalgic",
  "bpm": 126,
  "key": "E",
  "scale": "minor",
  "duration": 128,
  "seed": 1814,
  "year": 2020,
  "plays": 9136,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "as the harbour lights came on one by one",
   "The train kept time with a silver bell",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-24",
  "title": "Nearer Farewell",
  "artist": "Mei Song",
  "genre": "world",
  "mood": "romantic",
  "bpm": 146,
  "key": "G",
  "scale": "major",
  "duration": 319,
  "seed": 1851,
  "year": 2017,
  "plays": 34784,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-25",
  "title": "Hidden Homecoming",
  "artist": "Chen Field",
  "genre": "lofi",
  "mood": "nostalgic",
  "bpm": 143,
  "key": "Cm",
  "scale": "mixolydian",
  "duration": 162,
  "seed": 1888,
  "year": 2023,
  "plays": 64152,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "while the radio played our favourite song",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-26",
  "title": "Bright Compass",
  "artist": "Otis Cole",
  "genre": "jazz",
  "mood": "playful",
  "bpm": 82,
  "key": "Dm",
  "scale": "major",
  "duration": 208,
  "seed": 1925,
  "year": 2023,
  "plays": 92613,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and every mile felt like a promise",
   "Your letter waited on the kitchen table",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-27",
  "title": "Crystal Calm",
  "artist": "Rhys Wolf",
  "genre": "classical",
  "mood": "dark",
  "bpm": 80,
  "key": "Bb",
  "scale": "major",
  "duration": 127,
  "seed": 1962,
  "year": 2015,
  "plays": 40524,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "and the night was kind to wanderers",
   "I counted stars from the rooftop garden",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-28",
  "title": "Brave Story",
  "artist": "Pearl Song",
  "genre": "electronic",
  "mood": "restless",
  "bpm": 141,
  "key": "Dm",
  "scale": "minor",
  "duration": 134,
  "seed": 1999,
  "year": 2018,
  "plays": 21419,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and every mile felt like a promise",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-29",
  "title": "Second Echo",
  "artist": "Amos Ash",
  "genre": "rock",
  "mood": "melancholy",
  "bpm": 110,
  "key": "Cm",
  "scale": "mixolydian",
  "duration": 104,
  "seed": 2036,
  "year": 2022,
  "plays": 29274,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and the night was kind to wanderers",
   "She painted moons on the bedroom ceiling",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-30",
  "title": "Restless Window",
  "artist": "Emil Field",
  "genre": "folk",
  "mood": "playful",
  "bpm": 70,
  "key": "Gm",
  "scale": "mixolydian",
  "duration": 166,
  "seed": 2073,
  "year": 2020,
  "plays": 84200,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and our shadows stretched toward morning",
   "The river carried our paper boats",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-31",
  "title": "Mountain Hymn",
  "artist": "Greta Snow",
  "genre": "ambient",
  "mood": "focused",
  "bpm": 75,
  "key": "Em",
  "scale": "dorian",
  "duration": 206,
  "seed": 2110,
  "year": 2020,
  "plays": 95611,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-32",
  "title": "Written Journey",
  "artist": "Freya Stone",
  "genre": "funk",
  "mood": "restless",
  "bpm": 62,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 301,
  "seed": 2147,
  "year": 2023,
  "plays": 90147,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "Your letter waited on the kitchen table",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-33",
  "title": "Second Welcome",
  "artist": "Mei Marsh",
  "genre": "blues",
  "mood": "romantic",
  "bpm": 126,
  "key": "E",
  "scale": "blues",
  "duration": 265,
  "seed": 2184,
  "year": 2021,
  "plays": 42873,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "as the harbour lights came on one by one",
   "The orchard glowed after summer rain",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-34",
  "title": "Harbor Shadow",
  "artist": "Lin Birch",
  "genre": "synthwave",
  "mood": "romantic",
  "bpm": 113,
  "key": "Am",
  "scale": "lydian",
  "duration": 308,
  "seed": 2221,
  "year": 2015,
  "plays": 39949,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-35",
  "title": "Last Noon",
  "artist": "Lila Finch",
  "genre": "piano",
  "mood": "nostalgic",
  "bpm": 127,
  "key": "Eb",
  "scale": "phrygian",
  "duration": 298,
  "seed": 2258,
  "year": 2026,
  "plays": 22361,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and our shadows stretched toward morning",
   "We traced the coastline on a borrowed map",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-36",
  "title": "Second Stone",
  "artist": "Lin Storm",
  "genre": "world",
  "mood": "bold",
  "bpm": 87,
  "key": "D",
  "scale": "mixolydian",
  "duration": 101,
  "seed": 2295,
  "year": 2015,
  "plays": 32212,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the radio played our favourite song",
   "His guitar hummed in the empty station",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-37",
  "title": "Harbor Chronicle",
  "artist": "Kenji Bay",
  "genre": "lofi",
  "mood": "bold",
  "bpm": 80,
  "key": "Bm",
  "scale": "lydian",
  "duration": 271,
  "seed": 2332,
  "year": 2015,
  "plays": 14090,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the wind kept turning the pages",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-38",
  "title": "Blooming Letter",
  "artist": "Oscar Port",
  "genre": "jazz",
  "mood": "energetic",
  "bpm": 121,
  "key": "Bm",
  "scale": "mixolydian",
  "duration": 230,
  "seed": 2369,
  "year": 2023,
  "plays": 78167,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the bells rang out across the valley",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-39",
  "title": "Falling Current",
  "artist": "Ivy Haven",
  "genre": "classical",
  "mood": "warm",
  "bpm": 95,
  "key": "Gm",
  "scale": "phrygian",
  "duration": 158,
  "seed": 2406,
  "year": 2025,
  "plays": 36467,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with your laughter folded in my pocket",
   "She painted moons on the bedroom ceiling",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-40",
  "title": "Neon Nocturne",
  "artist": "Amos Field",
  "genre": "electronic",
  "mood": "mysterious",
  "bpm": 131,
  "key": "G",
  "scale": "mixolydian",
  "duration": 130,
  "seed": 2443,
  "year": 2017,
  "plays": 30431,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and the wind kept turning the pages",
   "The kettle sang while the city slept",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-41",
  "title": "Ivory Shadow",
  "artist": "Otis Bell",
  "genre": "rock",
  "mood": "warm",
  "bpm": 115,
  "key": "C",
  "scale": "lydian",
  "duration": 147,
  "seed": 2480,
  "year": 2021,
  "plays": 51169,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and every mile felt like a promise",
   "You left your coat on the chapel pew",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-42",
  "title": "Echoing Lantern",
  "artist": "Jude Shore",
  "genre": "folk",
  "mood": "restless",
  "bpm": 130,
  "key": "Dm",
  "scale": "blues",
  "duration": 283,
  "seed": 2517,
  "year": 2023,
  "plays": 79189,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with your laughter folded in my pocket",
   "She painted moons on the bedroom ceiling",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-43",
  "title": "Whispering Window",
  "artist": "Otis Heron",
  "genre": "ambient",
  "mood": "peaceful",
  "bpm": 83,
  "key": "Cm",
  "scale": "lydian",
  "duration": 214,
  "seed": 2554,
  "year": 2017,
  "plays": 81680,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-44",
  "title": "Paper River",
  "artist": "Luna Port",
  "genre": "funk",
  "mood": "dreamy",
  "bpm": 68,
  "key": "E",
  "scale": "lydian",
  "duration": 192,
  "seed": 2591,
  "year": 2020,
  "plays": 27862,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the night was kind to wanderers",
   "We danced barefoot on the warm pavement",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-45",
  "title": "Floating March",
  "artist": "Sana Rivers",
  "genre": "blues",
  "mood": "dark",
  "bpm": 68,
  "key": "F",
  "scale": "minor",
  "duration": 152,
  "seed": 2628,
  "year": 2025,
  "plays": 9113,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "with your laughter folded in my pocket",
   "I counted stars from the rooftop garden",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-46",
  "title": "Crystal Dance",
  "artist": "Sana Heron",
  "genre": "synthwave",
  "mood": "melancholy",
  "bpm": 134,
  "key": "A",
  "scale": "dorian",
  "duration": 214,
  "seed": 2665,
  "year": 2026,
  "plays": 33706,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-47",
  "title": "Mountain Valley",
  "artist": "Nina Wolf",
  "genre": "piano",
  "mood": "calm",
  "bpm": 101,
  "key": "Em",
  "scale": "pentatonic",
  "duration": 268,
  "seed": 2702,
  "year": 2021,
  "plays": 52110,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the bells rang out across the valley",
   "The kettle sang while the city slept",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-48",
  "title": "Brave Cloud",
  "artist": "Lin Bear",
  "genre": "world",
  "mood": "melancholy",
  "bpm": 134,
  "key": "Gm",
  "scale": "pentatonic",
  "duration": 105,
  "seed": 2739,
  "year": 2020,
  "plays": 69947,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the night was kind to wanderers",
   "Your letter waited on the kitchen table",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-49",
  "title": "Endless Highway",
  "artist": "Kenji Wren",
  "genre": "lofi",
  "mood": "restless",
  "bpm": 108,
  "key": "Bm",
  "scale": "lydian",
  "duration": 323,
  "seed": 2776,
  "year": 2022,
  "plays": 92828,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and the wind kept turning the pages",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-50",
  "title": "Quiet Farewell",
  "artist": "Marco Dune",
  "genre": "jazz",
  "mood": "playful",
  "bpm": 103,
  "key": "Cm",
  "scale": "phrygian",
  "duration": 157,
  "seed": 2813,
  "year": 2016,
  "plays": 36679,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "with the whole horizon holding its breath",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-51",
  "title": "Painted Verse",
  "artist": "Kenji Brook",
  "genre": "classical",
  "mood": "dreamy",
  "bpm": 124,
  "key": "A",
  "scale": "major",
  "duration": 185,
  "seed": 2850,
  "year": 2019,
  "plays": 44728,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the harbour lights came on one by one",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-52",
  "title": "Waking Bridge",
  "artist": "Dante Cliff",
  "genre": "electronic",
  "mood": "cool",
  "bpm": 133,
  "key": "Gm",
  "scale": "minor",
  "duration": 156,
  "seed": 2887,
  "year": 2026,
  "plays": 62522,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and every mile felt like a promise",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-53",
  "title": "Restless Silence",
  "artist": "Jude Heron",
  "genre": "rock",
  "mood": "triumphant",
  "bpm": 122,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 230,
  "seed": 2924,
  "year": 2020,
  "plays": 55891,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the night was kind to wanderers",
   "The kettle sang while the city slept",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-54",
  "title": "Quiet Fugue",
  "artist": "Clara Marsh",
  "genre": "folk",
  "mood": "nostalgic",
  "bpm": 102,
  "key": "G",
  "scale": "pentatonic",
  "duration": 285,
  "seed": 2961,
  "year": 2023,
  "plays": 90581,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "with your laughter folded in my pocket",
   "The kettle sang while the city slept",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-55",
  "title": "Bright Departure",
  "artist": "Nina Elm",
  "genre": "ambient",
  "mood": "romantic",
  "bpm": 91,
  "key": "F",
  "scale": "pentatonic",
  "duration": 140,
  "seed": 2998,
  "year": 2019,
  "plays": 1974,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the harbour lights came on one by one",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-56",
  "title": "Distant Chronicle",
  "artist": "Ren Cross",
  "genre": "funk",
  "mood": "melancholy",
  "bpm": 63,
  "key": "Em",
  "scale": "dorian",
  "duration": 167,
  "seed": 3035,
  "year": 2022,
  "plays": 62866,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the wind kept turning the pages",
   "We left the harbour before the light",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-57",
  "title": "Echoing Rain",
  "artist": "Emil Cross",
  "genre": "blues",
  "mood": "joyful",
  "bpm": 135,
  "key": "Bm",
  "scale": "minor",
  "duration": 270,
  "seed": 3072,
  "year": 2015,
  "plays": 20007,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the harbour lights came on one by one",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-58",
  "title": "River Drift",
  "artist": "Nils Bear",
  "genre": "synthwave",
  "mood": "bold",
  "bpm": 128,
  "key": "Bb",
  "scale": "lydian",
  "duration": 210,
  "seed": 3109,
  "year": 2022,
  "plays": 39094,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the harbour lights came on one by one",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-59",
  "title": "Amber Farewell",
  "artist": "Silas Lynx",
  "genre": "piano",
  "mood": "nostalgic",
  "bpm": 95,
  "key": "Bm",
  "scale": "minor",
  "duration": 115,
  "seed": 3146,
  "year": 2017,
  "plays": 31559,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "while the radio played our favourite song",
   "The train kept time with a silver bell",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-60",
  "title": "Mended Twilight",
  "artist": "Wren Stone",
  "genre": "world",
  "mood": "bold",
  "bpm": 98,
  "key": "Dm",
  "scale": "phrygian",
  "duration": 167,
  "seed": 3183,
  "year": 2026,
  "plays": 59630,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "with your laughter folded in my pocket",
   "She painted moons on the bedroom ceiling",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-61",
  "title": "Meadow Light",
  "artist": "Zola Pine",
  "genre": "lofi",
  "mood": "energetic",
  "bpm": 96,
  "key": "Cm",
  "scale": "minor",
  "duration": 131,
  "seed": 3220,
  "year": 2016,
  "plays": 7936,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "as the bells rang out across the valley",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-62",
  "title": "Hidden Dusk",
  "artist": "Marco Lark",
  "genre": "jazz",
  "mood": "romantic",
  "bpm": 113,
  "key": "E",
  "scale": "minor",
  "duration": 223,
  "seed": 3257,
  "year": 2023,
  "plays": 64842,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the bells rang out across the valley",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-63",
  "title": "Last Homecoming",
  "artist": "Milo Fox",
  "genre": "classical",
  "mood": "bold",
  "bpm": 148,
  "key": "Cm",
  "scale": "pentatonic",
  "duration": 315,
  "seed": 3294,
  "year": 2024,
  "plays": 77075,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "as the harbour lights came on one by one",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-64",
  "title": "Willow Morning",
  "artist": "Amos Birch",
  "genre": "electronic",
  "mood": "restless",
  "bpm": 143,
  "key": "Cm",
  "scale": "phrygian",
  "duration": 220,
  "seed": 3331,
  "year": 2016,
  "plays": 61725,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and the night was kind to wanderers",
   "The river carried our paper boats",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-65",
  "title": "Coastal Valley",
  "artist": "Vera Lark",
  "genre": "rock",
  "mood": "cool",
  "bpm": 98,
  "key": "Bm",
  "scale": "blues",
  "duration": 197,
  "seed": 3368,
  "year": 2023,
  "plays": 4929,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the night was kind to wanderers",
   "She painted moons on the bedroom ceiling",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-66",
  "title": "Mountain Silence",
  "artist": "Mei Bell",
  "genre": "folk",
  "mood": "warm",
  "bpm": 114,
  "key": "C",
  "scale": "major",
  "duration": 143,
  "seed": 3405,
  "year": 2023,
  "plays": 47539,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with the whole horizon holding its breath",
   "We left the harbour before the light",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-67",
  "title": "Quiet Current",
  "artist": "Wren Isle",
  "genre": "ambient",
  "mood": "cool",
  "bpm": 77,
  "key": "C",
  "scale": "dorian",
  "duration": 256,
  "seed": 3442,
  "year": 2024,
  "plays": 31485,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and our shadows stretched toward morning",
   "We left the harbour before the light",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-68",
  "title": "Mended Stone",
  "artist": "Oscar Port",
  "genre": "funk",
  "mood": "melancholy",
  "bpm": 144,
  "key": "Cm",
  "scale": "mixolydian",
  "duration": 134,
  "seed": 3479,
  "year": 2022,
  "plays": 94046,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "as the harbour lights came on one by one",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-69",
  "title": "Fading Waltz",
  "artist": "Ines Reed",
  "genre": "blues",
  "mood": "peaceful",
  "bpm": 86,
  "key": "Em",
  "scale": "phrygian",
  "duration": 225,
  "seed": 3516,
  "year": 2026,
  "plays": 18012,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "The river carried our paper boats",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-70",
  "title": "Quiet Lantern",
  "artist": "Jia Storm",
  "genre": "synthwave",
  "mood": "cool",
  "bpm": 81,
  "key": "Eb",
  "scale": "pentatonic",
  "duration": 232,
  "seed": 3553,
  "year": 2022,
  "plays": 45356,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and our shadows stretched toward morning",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-71",
  "title": "Last Bridge",
  "artist": "Pablo Shore",
  "genre": "piano",
  "mood": "bold",
  "bpm": 114,
  "key": "C",
  "scale": "mixolydian",
  "duration": 176,
  "seed": 3590,
  "year": 2026,
  "plays": 62113,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and the wind kept turning the pages",
   "His guitar hummed in the empty station",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-72",
  "title": "Desert Autumn",
  "artist": "Nina Isle",
  "genre": "world",
  "mood": "melancholy",
  "bpm": 129,
  "key": "Eb",
  "scale": "blues",
  "duration": 98,
  "seed": 3627,
  "year": 2026,
  "plays": 19014,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the wind kept turning the pages",
   "Your letter waited on the kitchen table",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-73",
  "title": "Wild Verse",
  "artist": "Tao Fox",
  "genre": "lofi",
  "mood": "mysterious",
  "bpm": 148,
  "key": "Cm",
  "scale": "lydian",
  "duration": 231,
  "seed": 3664,
  "year": 2021,
  "plays": 41625,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and every mile felt like a promise",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-74",
  "title": "Curious Promise",
  "artist": "Clara Fox",
  "genre": "jazz",
  "mood": "restless",
  "bpm": 74,
  "key": "Gm",
  "scale": "pentatonic",
  "duration": 257,
  "seed": 3701,
  "year": 2026,
  "plays": 13293,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the harbour lights came on one by one",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-75",
  "title": "Last Season",
  "artist": "Pearl Hill",
  "genre": "classical",
  "mood": "restless",
  "bpm": 80,
  "key": "A",
  "scale": "pentatonic",
  "duration": 230,
  "seed": 3738,
  "year": 2021,
  "plays": 74297,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and the wind kept turning the pages",
   "Your letter waited on the kitchen table",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-76",
  "title": "Painted Welcome",
  "artist": "Kenji Wolf",
  "genre": "electronic",
  "mood": "energetic",
  "bpm": 91,
  "key": "Eb",
  "scale": "mixolydian",
  "duration": 258,
  "seed": 3775,
  "year": 2019,
  "plays": 60356,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and every mile felt like a promise",
   "His guitar hummed in the empty station",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-77",
  "title": "Copper Meadow",
  "artist": "Pearl Wolf",
  "genre": "rock",
  "mood": "romantic",
  "bpm": 143,
  "key": "Bb",
  "scale": "phrygian",
  "duration": 271,
  "seed": 3812,
  "year": 2019,
  "plays": 59998,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "while the moon rehearsed its silver lines",
   "His guitar hummed in the empty station",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-78",
  "title": "Curious Melody",
  "artist": "Pablo Cloud",
  "genre": "folk",
  "mood": "romantic",
  "bpm": 64,
  "key": "Cm",
  "scale": "blues",
  "duration": 263,
  "seed": 3849,
  "year": 2021,
  "plays": 36096,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and every mile felt like a promise",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-79",
  "title": "Singing Nocturne",
  "artist": "Nils Grove",
  "genre": "ambient",
  "mood": "bold",
  "bpm": 143,
  "key": "A",
  "scale": "mixolydian",
  "duration": 253,
  "seed": 3886,
  "year": 2019,
  "plays": 88955,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "while the radio played our favourite song",
   "We traced the coastline on a borrowed map",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-80",
  "title": "Silent Fugue",
  "artist": "June Wolf",
  "genre": "funk",
  "mood": "triumphant",
  "bpm": 78,
  "key": "G",
  "scale": "phrygian",
  "duration": 327,
  "seed": 3923,
  "year": 2019,
  "plays": 42943,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "with your laughter folded in my pocket",
   "The train kept time with a silver bell",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-81",
  "title": "Borrowed Breeze",
  "artist": "Ivy Snow",
  "genre": "blues",
  "mood": "cool",
  "bpm": 99,
  "key": "Dm",
  "scale": "pentatonic",
  "duration": 317,
  "seed": 3960,
  "year": 2020,
  "plays": 15215,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the wind kept turning the pages",
   "I counted stars from the rooftop garden",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-82",
  "title": "Spoken Drift",
  "artist": "Felix Bay",
  "genre": "synthwave",
  "mood": "calm",
  "bpm": 95,
  "key": "Am",
  "scale": "blues",
  "duration": 126,
  "seed": 3997,
  "year": 2022,
  "plays": 48431,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the moon rehearsed its silver lines",
   "We traced the coastline on a borrowed map",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-83",
  "title": "Coastal Legend",
  "artist": "Sana Rivers",
  "genre": "piano",
  "mood": "dark",
  "bpm": 103,
  "key": "Em",
  "scale": "mixolydian",
  "duration": 151,
  "seed": 4034,
  "year": 2025,
  "plays": 8405,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "as the harbour lights came on one by one",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-84",
  "title": "Mountain Tide",
  "artist": "June Storm",
  "genre": "world",
  "mood": "cool",
  "bpm": 76,
  "key": "G",
  "scale": "major",
  "duration": 155,
  "seed": 4071,
  "year": 2023,
  "plays": 17901,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and the night was kind to wanderers",
   "We traced the coastline on a borrowed map",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-85",
  "title": "Floating Departure",
  "artist": "Vera Crane",
  "genre": "lofi",
  "mood": "melancholy",
  "bpm": 124,
  "key": "Em",
  "scale": "dorian",
  "duration": 199,
  "seed": 4108,
  "year": 2019,
  "plays": 4408,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "with the whole horizon holding its breath",
   "His guitar hummed in the empty station",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-86",
  "title": "Borrowed Feather",
  "artist": "Zola Crane",
  "genre": "jazz",
  "mood": "triumphant",
  "bpm": 69,
  "key": "Bb",
  "scale": "blues",
  "duration": 165,
  "seed": 4145,
  "year": 2018,
  "plays": 16131,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "with your laughter folded in my pocket",
   "We traced the coastline on a borrowed map",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-87",
  "title": "Velvet Letter",
  "artist": "Dante Cole",
  "genre": "classical",
  "mood": "nostalgic",
  "bpm": 70,
  "key": "Cm",
  "scale": "blues",
  "duration": 290,
  "seed": 4182,
  "year": 2023,
  "plays": 27272,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "with your laughter folded in my pocket",
   "The river carried our paper boats",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-88",
  "title": "Midnight Serenade",
  "artist": "Luna Bell",
  "genre": "electronic",
  "mood": "playful",
  "bpm": 84,
  "key": "G",
  "scale": "dorian",
  "duration": 264,
  "seed": 4219,
  "year": 2015,
  "plays": 17395,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "with your laughter folded in my pocket",
   "You left your coat on the chapel pew",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-89",
  "title": "Velvet Desert",
  "artist": "Theo Cole",
  "genre": "rock",
  "mood": "restless",
  "bpm": 129,
  "key": "G",
  "scale": "pentatonic",
  "duration": 285,
  "seed": 4256,
  "year": 2016,
  "plays": 62542,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and our shadows stretched toward morning",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-90",
  "title": "Burning Autumn",
  "artist": "Aiko Stone",
  "genre": "folk",
  "mood": "bright",
  "bpm": 100,
  "key": "Eb",
  "scale": "mixolydian",
  "duration": 259,
  "seed": 4293,
  "year": 2015,
  "plays": 8092,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the moon rehearsed its silver lines",
   "We traced the coastline on a borrowed map",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-91",
  "title": "Whispering Dusk",
  "artist": "Felix Brook",
  "genre": "ambient",
  "mood": "energetic",
  "bpm": 70,
  "key": "D",
  "scale": "minor",
  "duration": 165,
  "seed": 4330,
  "year": 2024,
  "plays": 83098,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and the night was kind to wanderers",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-92",
  "title": "Dreaming Etude",
  "artist": "Yuki Bear",
  "genre": "funk",
  "mood": "restless",
  "bpm": 74,
  "key": "Gm",
  "scale": "phrygian",
  "duration": 274,
  "seed": 4367,
  "year": 2016,
  "plays": 85934,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "with your laughter folded in my pocket",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-93",
  "title": "Patient Echo",
  "artist": "Marco Bay",
  "genre": "blues",
  "mood": "restless",
  "bpm": 74,
  "key": "F",
  "scale": "blues",
  "duration": 204,
  "seed": 4404,
  "year": 2020,
  "plays": 87297,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the wind kept turning the pages",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-94",
  "title": "Ivory Stone",
  "artist": "Felix Dune",
  "genre": "synthwave",
  "mood": "melancholy",
  "bpm": 109,
  "key": "Gm",
  "scale": "minor",
  "duration": 128,
  "seed": 4441,
  "year": 2023,
  "plays": 7981,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and our shadows stretched toward morning",
   "The river carried our paper boats",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-95",
  "title": "River Echo",
  "artist": "Mei Dune",
  "genre": "piano",
  "mood": "focused",
  "bpm": 98,
  "key": "Em",
  "scale": "blues",
  "duration": 174,
  "seed": 4478,
  "year": 2020,
  "plays": 13699,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "with your laughter folded in my pocket",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-96",
  "title": "Echoing Map",
  "artist": "Pearl Song",
  "genre": "world",
  "mood": "triumphant",
  "bpm": 76,
  "key": "Gm",
  "scale": "minor",
  "duration": 166,
  "seed": 4515,
  "year": 2024,
  "plays": 29763,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-97",
  "title": "Paper Homecoming",
  "artist": "Milo Birch",
  "genre": "lofi",
  "mood": "playful",
  "bpm": 101,
  "key": "F",
  "scale": "pentatonic",
  "duration": 184,
  "seed": 4552,
  "year": 2015,
  "plays": 23897,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the moon rehearsed its silver lines",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-98",
  "title": "Paper Stone",
  "artist": "Cora Cliff",
  "genre": "jazz",
  "mood": "warm",
  "bpm": 105,
  "key": "D",
  "scale": "mixolydian",
  "duration": 189,
  "seed": 4589,
  "year": 2019,
  "plays": 94701,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the bells rang out across the valley",
   "Your letter waited on the kitchen table",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-99",
  "title": "Crystal Valley",
  "artist": "Lin Fox",
  "genre": "classical",
  "mood": "playful",
  "bpm": 118,
  "key": "Bm",
  "scale": "major",
  "duration": 203,
  "seed": 4626,
  "year": 2022,
  "plays": 79690,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the harbour lights came on one by one",
   "I counted stars from the rooftop garden",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-100",
  "title": "Mountain Bridge",
  "artist": "Oscar Cloud",
  "genre": "electronic",
  "mood": "cool",
  "bpm": 129,
  "key": "Bm",
  "scale": "lydian",
  "duration": 173,
  "seed": 4663,
  "year": 2015,
  "plays": 29023,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and every mile felt like a promise",
   "We left the harbour before the light",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-101",
  "title": "Nearer Key",
  "artist": "Freya Cloud",
  "genre": "rock",
  "mood": "mysterious",
  "bpm": 77,
  "key": "C",
  "scale": "dorian",
  "duration": 222,
  "seed": 4700,
  "year": 2026,
  "plays": 56566,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "while the moon rehearsed its silver lines",
   "The orchard glowed after summer rain",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-102",
  "title": "Patient Autumn",
  "artist": "Rosa Bay",
  "genre": "folk",
  "mood": "focused",
  "bpm": 117,
  "key": "C",
  "scale": "blues",
  "duration": 212,
  "seed": 4737,
  "year": 2016,
  "plays": 41153,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "We danced barefoot on the warm pavement",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-103",
  "title": "Floating Etude",
  "artist": "Emil Rivers",
  "genre": "ambient",
  "mood": "mysterious",
  "bpm": 83,
  "key": "Gm",
  "scale": "minor",
  "duration": 253,
  "seed": 4774,
  "year": 2022,
  "plays": 90508,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "while the moon rehearsed its silver lines",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-104",
  "title": "Rising Departure",
  "artist": "Amara Fox",
  "genre": "funk",
  "mood": "peaceful",
  "bpm": 101,
  "key": "Dm",
  "scale": "lydian",
  "duration": 181,
  "seed": 4811,
  "year": 2018,
  "plays": 43775,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and our shadows stretched toward morning",
   "We traced the coastline on a borrowed map",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-105",
  "title": "Dreaming Winter",
  "artist": "Pearl Grove",
  "genre": "blues",
  "mood": "energetic",
  "bpm": 92,
  "key": "G",
  "scale": "mixolydian",
  "duration": 132,
  "seed": 4848,
  "year": 2019,
  "plays": 25976,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and the wind kept turning the pages",
   "We traced the coastline on a borrowed map",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-106",
  "title": "Willow Promise",
  "artist": "Marco Bird",
  "genre": "synthwave",
  "mood": "warm",
  "bpm": 134,
  "key": "Bm",
  "scale": "phrygian",
  "duration": 257,
  "seed": 4885,
  "year": 2024,
  "plays": 42483,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "with the whole horizon holding its breath",
   "Your letter waited on the kitchen table",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-107",
  "title": "Turning Promise",
  "artist": "Amos Wolf",
  "genre": "piano",
  "mood": "focused",
  "bpm": 107,
  "key": "Am",
  "scale": "pentatonic",
  "duration": 113,
  "seed": 4922,
  "year": 2019,
  "plays": 60641,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "and every mile felt like a promise",
   "The river carried our paper boats",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-108",
  "title": "Neon Memory",
  "artist": "Aiko Bear",
  "genre": "world",
  "mood": "bright",
  "bpm": 111,
  "key": "Eb",
  "scale": "minor",
  "duration": 243,
  "seed": 4959,
  "year": 2023,
  "plays": 96971,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the bells rang out across the valley",
   "We traced the coastline on a borrowed map",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-109",
  "title": "Fading Autumn",
  "artist": "Theo Isle",
  "genre": "lofi",
  "mood": "melancholy",
  "bpm": 105,
  "key": "Dm",
  "scale": "dorian",
  "duration": 116,
  "seed": 4996,
  "year": 2023,
  "plays": 84809,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "with your laughter folded in my pocket",
   "The kettle sang while the city slept",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-110",
  "title": "Turning Breeze",
  "artist": "Rhys Hill",
  "genre": "jazz",
  "mood": "romantic",
  "bpm": 111,
  "key": "Bb",
  "scale": "dorian",
  "duration": 293,
  "seed": 5033,
  "year": 2020,
  "plays": 89104,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "and the night was kind to wanderers",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-111",
  "title": "Solar Drift",
  "artist": "Wren Snow",
  "genre": "classical",
  "mood": "energetic",
  "bpm": 104,
  "key": "G",
  "scale": "lydian",
  "duration": 244,
  "seed": 5070,
  "year": 2025,
  "plays": 18657,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "The train kept time with a silver bell",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-112",
  "title": "Rustic Fugue",
  "artist": "Tao Field",
  "genre": "electronic",
  "mood": "energetic",
  "bpm": 147,
  "key": "Dm",
  "scale": "lydian",
  "duration": 307,
  "seed": 5107,
  "year": 2026,
  "plays": 89958,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "while the moon rehearsed its silver lines",
   "The orchard glowed after summer rain",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-113",
  "title": "Velvet Cadence",
  "artist": "Ezra Oak",
  "genre": "rock",
  "mood": "mysterious",
  "bpm": 124,
  "key": "A",
  "scale": "pentatonic",
  "duration": 152,
  "seed": 5144,
  "year": 2017,
  "plays": 20428,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the radio played our favourite song",
   "The orchard glowed after summer rain",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-114",
  "title": "Dreaming Mirror",
  "artist": "Aiko Cole",
  "genre": "folk",
  "mood": "peaceful",
  "bpm": 81,
  "key": "D",
  "scale": "blues",
  "duration": 141,
  "seed": 5181,
  "year": 2026,
  "plays": 82005,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "with the whole horizon holding its breath",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-115",
  "title": "Borrowed Legend",
  "artist": "Lila Deer",
  "genre": "ambient",
  "mood": "romantic",
  "bpm": 119,
  "key": "A",
  "scale": "mixolydian",
  "duration": 231,
  "seed": 5218,
  "year": 2018,
  "plays": 40682,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the night was kind to wanderers",
   "We traced the coastline on a borrowed map",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-116",
  "title": "Turning Noon",
  "artist": "Cora Bridge",
  "genre": "funk",
  "mood": "bright",
  "bpm": 115,
  "key": "D",
  "scale": "pentatonic",
  "duration": 304,
  "seed": 5255,
  "year": 2018,
  "plays": 79374,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and every mile felt like a promise",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-117",
  "title": "Stolen Current",
  "artist": "Chen Tower",
  "genre": "blues",
  "mood": "melancholy",
  "bpm": 98,
  "key": "G",
  "scale": "minor",
  "duration": 290,
  "seed": 5292,
  "year": 2017,
  "plays": 35875,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and the wind kept turning the pages",
   "We danced barefoot on the warm pavement",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-118",
  "title": "Restless Twilight",
  "artist": "Milo Cliff",
  "genre": "synthwave",
  "mood": "focused",
  "bpm": 112,
  "key": "Am",
  "scale": "blues",
  "duration": 190,
  "seed": 5329,
  "year": 2018,
  "plays": 50735,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "with your laughter folded in my pocket",
   "We left the harbour before the light",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-119",
  "title": "Solar Dream",
  "artist": "Hugo Cole",
  "genre": "piano",
  "mood": "focused",
  "bpm": 98,
  "key": "Cm",
  "scale": "blues",
  "duration": 215,
  "seed": 5366,
  "year": 2026,
  "plays": 18311,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the bells rang out across the valley",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-120",
  "title": "Velvet March",
  "artist": "Hugo Song",
  "genre": "world",
  "mood": "bright",
  "bpm": 116,
  "key": "G",
  "scale": "mixolydian",
  "duration": 293,
  "seed": 5403,
  "year": 2019,
  "plays": 31267,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and every mile felt like a promise",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-121",
  "title": "Freezing Harbor",
  "artist": "Kenji Bear",
  "genre": "lofi",
  "mood": "dark",
  "bpm": 64,
  "key": "Bm",
  "scale": "minor",
  "duration": 226,
  "seed": 5440,
  "year": 2024,
  "plays": 31831,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "We left the harbour before the light",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-122",
  "title": "Permanent Dance",
  "artist": "Ezra Heron",
  "genre": "jazz",
  "mood": "joyful",
  "bpm": 129,
  "key": "F",
  "scale": "lydian",
  "duration": 112,
  "seed": 5477,
  "year": 2023,
  "plays": 71433,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and our shadows stretched toward morning",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-123",
  "title": "Fading Compass",
  "artist": "Rhys Snow",
  "genre": "classical",
  "mood": "calm",
  "bpm": 107,
  "key": "Gm",
  "scale": "lydian",
  "duration": 112,
  "seed": 5514,
  "year": 2020,
  "plays": 31724,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and the night was kind to wanderers",
   "The train kept time with a silver bell",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-124",
  "title": "Permanent Calm",
  "artist": "Tao Birch",
  "genre": "electronic",
  "mood": "warm",
  "bpm": 123,
  "key": "Bm",
  "scale": "blues",
  "duration": 141,
  "seed": 5551,
  "year": 2017,
  "plays": 8390,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "as the harbour lights came on one by one",
   "I counted stars from the rooftop garden",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-125",
  "title": "Meadow Compass",
  "artist": "Jude Bridge",
  "genre": "rock",
  "mood": "peaceful",
  "bpm": 131,
  "key": "Eb",
  "scale": "blues",
  "duration": 159,
  "seed": 5588,
  "year": 2015,
  "plays": 84910,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and the night was kind to wanderers",
   "We left the harbour before the light",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-126",
  "title": "Second Ballad",
  "artist": "Rhys Dune",
  "genre": "folk",
  "mood": "peaceful",
  "bpm": 118,
  "key": "Bb",
  "scale": "minor",
  "duration": 181,
  "seed": 5625,
  "year": 2017,
  "plays": 65158,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and our shadows stretched toward morning",
   "She painted moons on the bedroom ceiling",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-127",
  "title": "Falling River",
  "artist": "Nils Birch",
  "genre": "ambient",
  "mood": "dark",
  "bpm": 99,
  "key": "F",
  "scale": "lydian",
  "duration": 121,
  "seed": 5662,
  "year": 2016,
  "plays": 43101,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "with the whole horizon holding its breath",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-128",
  "title": "Falling Forest",
  "artist": "Pearl Isle",
  "genre": "funk",
  "mood": "focused",
  "bpm": 107,
  "key": "Em",
  "scale": "phrygian",
  "duration": 206,
  "seed": 5699,
  "year": 2019,
  "plays": 83936,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "while the moon rehearsed its silver lines",
   "The river carried our paper boats",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-129",
  "title": "Copper Window",
  "artist": "Nils Finch",
  "genre": "blues",
  "mood": "warm",
  "bpm": 66,
  "key": "D",
  "scale": "dorian",
  "duration": 112,
  "seed": 5736,
  "year": 2018,
  "plays": 84682,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-130",
  "title": "Crystal Legend",
  "artist": "Rhys Hill",
  "genre": "synthwave",
  "mood": "warm",
  "bpm": 71,
  "key": "Em",
  "scale": "phrygian",
  "duration": 130,
  "seed": 5773,
  "year": 2023,
  "plays": 48216,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "as the harbour lights came on one by one",
   "I counted stars from the rooftop garden",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-131",
  "title": "Paper Island",
  "artist": "Amara Shore",
  "genre": "piano",
  "mood": "dark",
  "bpm": 77,
  "key": "E",
  "scale": "phrygian",
  "duration": 293,
  "seed": 5810,
  "year": 2019,
  "plays": 92399,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "as the bells rang out across the valley",
   "She painted moons on the bedroom ceiling",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-132",
  "title": "Whispering Tower",
  "artist": "Luna Lane",
  "genre": "world",
  "mood": "warm",
  "bpm": 84,
  "key": "Dm",
  "scale": "minor",
  "duration": 208,
  "seed": 5847,
  "year": 2016,
  "plays": 89501,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the night was kind to wanderers",
   "The kettle sang while the city slept",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-133",
  "title": "Distant Prelude",
  "artist": "Chen Lark",
  "genre": "lofi",
  "mood": "dreamy",
  "bpm": 108,
  "key": "Am",
  "scale": "dorian",
  "duration": 152,
  "seed": 5884,
  "year": 2016,
  "plays": 26462,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "with the whole horizon holding its breath",
   "We left the harbour before the light",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-134",
  "title": "Stolen Noon",
  "artist": "Aiko Fox",
  "genre": "jazz",
  "mood": "joyful",
  "bpm": 101,
  "key": "Bb",
  "scale": "dorian",
  "duration": 278,
  "seed": 5921,
  "year": 2026,
  "plays": 62859,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-135",
  "title": "Desert Rondo",
  "artist": "Lila Port",
  "genre": "classical",
  "mood": "bright",
  "bpm": 106,
  "key": "D",
  "scale": "minor",
  "duration": 319,
  "seed": 5958,
  "year": 2023,
  "plays": 83979,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and the wind kept turning the pages",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-136",
  "title": "Amber Snow",
  "artist": "Jude Ash",
  "genre": "electronic",
  "mood": "dreamy",
  "bpm": 103,
  "key": "Dm",
  "scale": "dorian",
  "duration": 152,
  "seed": 5995,
  "year": 2020,
  "plays": 68132,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the harbour lights came on one by one",
   "I counted stars from the rooftop garden",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-137",
  "title": "Bright Ember",
  "artist": "Aiko Bell",
  "genre": "rock",
  "mood": "joyful",
  "bpm": 126,
  "key": "Bm",
  "scale": "pentatonic",
  "duration": 138,
  "seed": 6032,
  "year": 2024,
  "plays": 76226,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the bells rang out across the valley",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-138",
  "title": "Endless Voyage",
  "artist": "Milo Fox",
  "genre": "folk",
  "mood": "focused",
  "bpm": 144,
  "key": "Gm",
  "scale": "major",
  "duration": 242,
  "seed": 6069,
  "year": 2019,
  "plays": 85464,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-139",
  "title": "Paper Summer",
  "artist": "Tao Storm",
  "genre": "ambient",
  "mood": "cool",
  "bpm": 93,
  "key": "Gm",
  "scale": "pentatonic",
  "duration": 301,
  "seed": 6106,
  "year": 2025,
  "plays": 53347,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "while the radio played our favourite song",
   "The kettle sang while the city slept",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-140",
  "title": "Copper Dusk",
  "artist": "Sana Port",
  "genre": "funk",
  "mood": "nostalgic",
  "bpm": 105,
  "key": "Em",
  "scale": "lydian",
  "duration": 131,
  "seed": 6143,
  "year": 2020,
  "plays": 94277,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and the night was kind to wanderers",
   "We danced barefoot on the warm pavement",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-141",
  "title": "Stolen Winter",
  "artist": "Alma Frost",
  "genre": "blues",
  "mood": "warm",
  "bpm": 77,
  "key": "E",
  "scale": "minor",
  "duration": 210,
  "seed": 6180,
  "year": 2018,
  "plays": 18585,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "as the harbour lights came on one by one",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-142",
  "title": "Floating Waltz",
  "artist": "Alma Bird",
  "genre": "synthwave",
  "mood": "mysterious",
  "bpm": 86,
  "key": "Gm",
  "scale": "dorian",
  "duration": 135,
  "seed": 6217,
  "year": 2022,
  "plays": 67586,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the harbour lights came on one by one",
   "His guitar hummed in the empty station",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-143",
  "title": "Lunar Tempo",
  "artist": "Dante Oak",
  "genre": "piano",
  "mood": "triumphant",
  "bpm": 68,
  "key": "C",
  "scale": "phrygian",
  "duration": 167,
  "seed": 6254,
  "year": 2022,
  "plays": 78437,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and our shadows stretched toward morning",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-144",
  "title": "Rising Tide",
  "artist": "Jia Hill",
  "genre": "world",
  "mood": "peaceful",
  "bpm": 108,
  "key": "C",
  "scale": "pentatonic",
  "duration": 197,
  "seed": 6291,
  "year": 2015,
  "plays": 74867,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the night was kind to wanderers",
   "The orchard glowed after summer rain",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-145",
  "title": "Neon Rhythm",
  "artist": "Ines Rain",
  "genre": "lofi",
  "mood": "melancholy",
  "bpm": 78,
  "key": "G",
  "scale": "phrygian",
  "duration": 195,
  "seed": 6328,
  "year": 2020,
  "plays": 44564,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the wind kept turning the pages",
   "I counted stars from the rooftop garden",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-146",
  "title": "Sleeping Silence",
  "artist": "June Stone",
  "genre": "jazz",
  "mood": "energetic",
  "bpm": 104,
  "key": "Gm",
  "scale": "major",
  "duration": 216,
  "seed": 6365,
  "year": 2023,
  "plays": 60018,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-147",
  "title": "First Valley",
  "artist": "Aiko Storm",
  "genre": "classical",
  "mood": "mysterious",
  "bpm": 126,
  "key": "Cm",
  "scale": "lydian",
  "duration": 225,
  "seed": 6402,
  "year": 2023,
  "plays": 64325,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "with the whole horizon holding its breath",
   "We left the harbour before the light",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-148",
  "title": "Second Legend",
  "artist": "Vera Wolf",
  "genre": "electronic",
  "mood": "romantic",
  "bpm": 142,
  "key": "C",
  "scale": "minor",
  "duration": 247,
  "seed": 6439,
  "year": 2022,
  "plays": 34923,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "with your laughter folded in my pocket",
   "The kettle sang while the city slept",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-149",
  "title": "Echoing Forest",
  "artist": "Hugo Finch",
  "genre": "rock",
  "mood": "bold",
  "bpm": 66,
  "key": "Em",
  "scale": "lydian",
  "duration": 274,
  "seed": 6476,
  "year": 2016,
  "plays": 25126,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and the night was kind to wanderers",
   "We danced barefoot on the warm pavement",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-150",
  "title": "Mended Myth",
  "artist": "Vera Bridge",
  "genre": "folk",
  "mood": "cool",
  "bpm": 69,
  "key": "Dm",
  "scale": "mixolydian",
  "duration": 130,
  "seed": 6513,
  "year": 2023,
  "plays": 27296,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "with the whole horizon holding its breath",
   "The orchard glowed after summer rain",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-151",
  "title": "First Desert",
  "artist": "Zola Field",
  "genre": "ambient",
  "mood": "dark",
  "bpm": 107,
  "key": "Bm",
  "scale": "phrygian",
  "duration": 292,
  "seed": 6550,
  "year": 2026,
  "plays": 89346,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "with the whole horizon holding its breath",
   "I counted stars from the rooftop garden",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-152",
  "title": "Bright Drift",
  "artist": "Clara Storm",
  "genre": "funk",
  "mood": "romantic",
  "bpm": 88,
  "key": "Dm",
  "scale": "pentatonic",
  "duration": 275,
  "seed": 6587,
  "year": 2022,
  "plays": 41675,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and our shadows stretched toward morning",
   "The kettle sang while the city slept",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-153",
  "title": "Hidden Snow",
  "artist": "Emil Grove",
  "genre": "blues",
  "mood": "energetic",
  "bpm": 99,
  "key": "C",
  "scale": "lydian",
  "duration": 168,
  "seed": 6624,
  "year": 2026,
  "plays": 10478,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the harbour lights came on one by one",
   "The kettle sang while the city slept",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-154",
  "title": "Gentle Tower",
  "artist": "Ines Lark",
  "genre": "synthwave",
  "mood": "playful",
  "bpm": 79,
  "key": "G",
  "scale": "pentatonic",
  "duration": 252,
  "seed": 6661,
  "year": 2026,
  "plays": 77037,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and every mile felt like a promise",
   "We traced the coastline on a borrowed map",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-155",
  "title": "Restless Secret",
  "artist": "Theo Wren",
  "genre": "piano",
  "mood": "restless",
  "bpm": 104,
  "key": "Dm",
  "scale": "mixolydian",
  "duration": 215,
  "seed": 6698,
  "year": 2016,
  "plays": 89405,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-156",
  "title": "Fading Evening",
  "artist": "Wren Brook",
  "genre": "world",
  "mood": "romantic",
  "bpm": 144,
  "key": "C",
  "scale": "mixolydian",
  "duration": 327,
  "seed": 6735,
  "year": 2016,
  "plays": 85618,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and our shadows stretched toward morning",
   "The kettle sang while the city slept",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-157",
  "title": "Electric Desert",
  "artist": "Ezra Stone",
  "genre": "lofi",
  "mood": "peaceful",
  "bpm": 125,
  "key": "D",
  "scale": "lydian",
  "duration": 286,
  "seed": 6772,
  "year": 2019,
  "plays": 5030,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-158",
  "title": "Second Nocturne",
  "artist": "Tao Bell",
  "genre": "jazz",
  "mood": "bright",
  "bpm": 125,
  "key": "D",
  "scale": "phrygian",
  "duration": 312,
  "seed": 6809,
  "year": 2023,
  "plays": 61464,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "while the radio played our favourite song",
   "The river carried our paper boats",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-159",
  "title": "Freezing Memory",
  "artist": "Chen Birch",
  "genre": "classical",
  "mood": "calm",
  "bpm": 105,
  "key": "Gm",
  "scale": "pentatonic",
  "duration": 170,
  "seed": 6846,
  "year": 2024,
  "plays": 88515,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the bells rang out across the valley",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-160",
  "title": "Falling Winter",
  "artist": "Felix Bay",
  "genre": "electronic",
  "mood": "melancholy",
  "bpm": 85,
  "key": "D",
  "scale": "blues",
  "duration": 217,
  "seed": 6883,
  "year": 2020,
  "plays": 32632,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-161",
  "title": "Quiet Chorus",
  "artist": "Greta Bird",
  "genre": "rock",
  "mood": "calm",
  "bpm": 95,
  "key": "Bm",
  "scale": "pentatonic",
  "duration": 187,
  "seed": 6920,
  "year": 2026,
  "plays": 31092,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "while the radio played our favourite song",
   "His guitar hummed in the empty station",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-162",
  "title": "Copper Silence",
  "artist": "Wei Marsh",
  "genre": "folk",
  "mood": "romantic",
  "bpm": 109,
  "key": "Em",
  "scale": "pentatonic",
  "duration": 151,
  "seed": 6957,
  "year": 2018,
  "plays": 17627,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "with the whole horizon holding its breath",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-163",
  "title": "Stolen Shadow",
  "artist": "Zola Heron",
  "genre": "ambient",
  "mood": "nostalgic",
  "bpm": 93,
  "key": "Bm",
  "scale": "phrygian",
  "duration": 288,
  "seed": 6994,
  "year": 2024,
  "plays": 10850,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and our shadows stretched toward morning",
   "The kettle sang while the city slept",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-164",
  "title": "Neon Voyage",
  "artist": "Theo Song",
  "genre": "funk",
  "mood": "bright",
  "bpm": 87,
  "key": "Em",
  "scale": "minor",
  "duration": 232,
  "seed": 7031,
  "year": 2017,
  "plays": 21686,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "with the whole horizon holding its breath",
   "Your letter waited on the kitchen table",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-165",
  "title": "Thunder Return",
  "artist": "Felix Bridge",
  "genre": "blues",
  "mood": "warm",
  "bpm": 69,
  "key": "Eb",
  "scale": "phrygian",
  "duration": 128,
  "seed": 7068,
  "year": 2023,
  "plays": 54570,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and every mile felt like a promise",
   "The orchard glowed after summer rain",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-166",
  "title": "Final Garden",
  "artist": "Freya Vale",
  "genre": "synthwave",
  "mood": "nostalgic",
  "bpm": 136,
  "key": "G",
  "scale": "lydian",
  "duration": 106,
  "seed": 7105,
  "year": 2021,
  "plays": 45278,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and every mile felt like a promise",
   "Your letter waited on the kitchen table",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-167",
  "title": "Electric Nocturne",
  "artist": "Ezra Cole",
  "genre": "piano",
  "mood": "restless",
  "bpm": 109,
  "key": "Bb",
  "scale": "lydian",
  "duration": 209,
  "seed": 7142,
  "year": 2021,
  "plays": 49356,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-168",
  "title": "Temporary Snow",
  "artist": "Zola Bay",
  "genre": "world",
  "mood": "bright",
  "bpm": 78,
  "key": "Dm",
  "scale": "dorian",
  "duration": 152,
  "seed": 7179,
  "year": 2015,
  "plays": 3099,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and our shadows stretched toward morning",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-169",
  "title": "Painted Song",
  "artist": "Marco Grove",
  "genre": "lofi",
  "mood": "energetic",
  "bpm": 97,
  "key": "A",
  "scale": "mixolydian",
  "duration": 319,
  "seed": 7216,
  "year": 2026,
  "plays": 14910,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-170",
  "title": "Curious Clock",
  "artist": "Nina Bear",
  "genre": "jazz",
  "mood": "focused",
  "bpm": 119,
  "key": "Em",
  "scale": "minor",
  "duration": 267,
  "seed": 7253,
  "year": 2026,
  "plays": 6500,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and every mile felt like a promise",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-171",
  "title": "Patient Calm",
  "artist": "Theo Cole",
  "genre": "classical",
  "mood": "bright",
  "bpm": 99,
  "key": "A",
  "scale": "mixolydian",
  "duration": 303,
  "seed": 7290,
  "year": 2026,
  "plays": 75631,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the bells rang out across the valley",
   "We traced the coastline on a borrowed map",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-172",
  "title": "Curious Prelude",
  "artist": "Mei Tower",
  "genre": "electronic",
  "mood": "bold",
  "bpm": 114,
  "key": "E",
  "scale": "dorian",
  "duration": 165,
  "seed": 7327,
  "year": 2015,
  "plays": 73090,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and the wind kept turning the pages",
   "We traced the coastline on a borrowed map",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-173",
  "title": "Falling Drift",
  "artist": "Theo Grove",
  "genre": "rock",
  "mood": "peaceful",
  "bpm": 129,
  "key": "F",
  "scale": "phrygian",
  "duration": 273,
  "seed": 7364,
  "year": 2021,
  "plays": 53631,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "The train kept time with a silver bell",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-174",
  "title": "Fading Dance",
  "artist": "Jude Reed",
  "genre": "folk",
  "mood": "warm",
  "bpm": 69,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 200,
  "seed": 7401,
  "year": 2021,
  "plays": 73164,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "while the moon rehearsed its silver lines",
   "I counted stars from the rooftop garden",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-175",
  "title": "Thunder Chorus",
  "artist": "Lila Hill",
  "genre": "ambient",
  "mood": "joyful",
  "bpm": 130,
  "key": "Dm",
  "scale": "minor",
  "duration": 307,
  "seed": 7438,
  "year": 2018,
  "plays": 6875,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-176",
  "title": "Neon Bridge",
  "artist": "Sana Oak",
  "genre": "funk",
  "mood": "mysterious",
  "bpm": 100,
  "key": "C",
  "scale": "mixolydian",
  "duration": 149,
  "seed": 7475,
  "year": 2018,
  "plays": 97306,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "with the whole horizon holding its breath",
   "I counted stars from the rooftop garden",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-177",
  "title": "Thunder Tempo",
  "artist": "Ines Brook",
  "genre": "blues",
  "mood": "romantic",
  "bpm": 110,
  "key": "Eb",
  "scale": "mixolydian",
  "duration": 231,
  "seed": 7512,
  "year": 2025,
  "plays": 47208,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and the night was kind to wanderers",
   "The orchard glowed after summer rain",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-178",
  "title": "Blooming Feather",
  "artist": "Alma Oak",
  "genre": "synthwave",
  "mood": "triumphant",
  "bpm": 102,
  "key": "Bb",
  "scale": "phrygian",
  "duration": 106,
  "seed": 7549,
  "year": 2024,
  "plays": 29122,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "as the harbour lights came on one by one",
   "The orchard glowed after summer rain",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-179",
  "title": "Crystal Tower",
  "artist": "Clara Shore",
  "genre": "piano",
  "mood": "bold",
  "bpm": 125,
  "key": "Am",
  "scale": "blues",
  "duration": 262,
  "seed": 7586,
  "year": 2025,
  "plays": 44365,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with the whole horizon holding its breath",
   "His guitar hummed in the empty station",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-180",
  "title": "Permanent Forest",
  "artist": "Jia Bell",
  "genre": "world",
  "mood": "cool",
  "bpm": 85,
  "key": "Am",
  "scale": "dorian",
  "duration": 259,
  "seed": 7623,
  "year": 2015,
  "plays": 68794,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and every mile felt like a promise",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-181",
  "title": "Forest Promise",
  "artist": "Rosa Reed",
  "genre": "lofi",
  "mood": "calm",
  "bpm": 89,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 211,
  "seed": 7660,
  "year": 2020,
  "plays": 8043,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "as the bells rang out across the valley",
   "His guitar hummed in the empty station",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-182",
  "title": "Whispering Garden",
  "artist": "Zola Song",
  "genre": "jazz",
  "mood": "restless",
  "bpm": 63,
  "key": "C",
  "scale": "major",
  "duration": 230,
  "seed": 7697,
  "year": 2026,
  "plays": 36130,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and every mile felt like a promise",
   "The orchard glowed after summer rain",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-183",
  "title": "Rising Desert",
  "artist": "Nina Tower",
  "genre": "classical",
  "mood": "energetic",
  "bpm": 92,
  "key": "A",
  "scale": "minor",
  "duration": 253,
  "seed": 7734,
  "year": 2023,
  "plays": 33204,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "while the moon rehearsed its silver lines",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-184",
  "title": "Broken Midnight",
  "artist": "Wei Pine",
  "genre": "electronic",
  "mood": "romantic",
  "bpm": 72,
  "key": "Bm",
  "scale": "mixolydian",
  "duration": 314,
  "seed": 7771,
  "year": 2025,
  "plays": 4272,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the moon rehearsed its silver lines",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-185",
  "title": "Fading Season",
  "artist": "Wei Ash",
  "genre": "rock",
  "mood": "joyful",
  "bpm": 125,
  "key": "Cm",
  "scale": "major",
  "duration": 206,
  "seed": 7808,
  "year": 2025,
  "plays": 43540,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and our shadows stretched toward morning",
   "We left the harbour before the light",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-186",
  "title": "Gentle Myth",
  "artist": "Amos Stone",
  "genre": "folk",
  "mood": "joyful",
  "bpm": 97,
  "key": "Am",
  "scale": "phrygian",
  "duration": 239,
  "seed": 7845,
  "year": 2025,
  "plays": 4432,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and every mile felt like a promise",
   "I counted stars from the rooftop garden",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-187",
  "title": "Ocean Tempo",
  "artist": "Jude Ash",
  "genre": "ambient",
  "mood": "bold",
  "bpm": 134,
  "key": "Cm",
  "scale": "minor",
  "duration": 312,
  "seed": 7882,
  "year": 2021,
  "plays": 88860,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "The kettle sang while the city slept",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-188",
  "title": "Rustic Autumn",
  "artist": "Theo Wren",
  "genre": "funk",
  "mood": "restless",
  "bpm": 91,
  "key": "Cm",
  "scale": "blues",
  "duration": 114,
  "seed": 7919,
  "year": 2020,
  "plays": 79440,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the moon rehearsed its silver lines",
   "The river carried our paper boats",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-189",
  "title": "Quiet Twilight",
  "artist": "Clara Grove",
  "genre": "blues",
  "mood": "dark",
  "bpm": 110,
  "key": "Bb",
  "scale": "phrygian",
  "duration": 142,
  "seed": 7956,
  "year": 2025,
  "plays": 76911,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the bells rang out across the valley",
   "She painted moons on the bedroom ceiling",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-190",
  "title": "Neon River",
  "artist": "Hugo Shore",
  "genre": "synthwave",
  "mood": "energetic",
  "bpm": 111,
  "key": "F",
  "scale": "pentatonic",
  "duration": 187,
  "seed": 7993,
  "year": 2016,
  "plays": 12115,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "with the whole horizon holding its breath",
   "The river carried our paper boats",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-191",
  "title": "Coastal Ember",
  "artist": "Ezra Dune",
  "genre": "piano",
  "mood": "warm",
  "bpm": 133,
  "key": "Am",
  "scale": "minor",
  "duration": 226,
  "seed": 8030,
  "year": 2021,
  "plays": 13658,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the night was kind to wanderers",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-192",
  "title": "Last Rhythm",
  "artist": "Wren Cliff",
  "genre": "world",
  "mood": "peaceful",
  "bpm": 72,
  "key": "Dm",
  "scale": "major",
  "duration": 325,
  "seed": 8067,
  "year": 2023,
  "plays": 31936,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and the wind kept turning the pages",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-193",
  "title": "Marble Tide",
  "artist": "Jude Rain",
  "genre": "lofi",
  "mood": "cool",
  "bpm": 80,
  "key": "G",
  "scale": "pentatonic",
  "duration": 137,
  "seed": 8104,
  "year": 2021,
  "plays": 36290,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "with the whole horizon holding its breath",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-194",
  "title": "Tender Waltz",
  "artist": "Nils Deer",
  "genre": "jazz",
  "mood": "nostalgic",
  "bpm": 120,
  "key": "G",
  "scale": "phrygian",
  "duration": 129,
  "seed": 8141,
  "year": 2019,
  "plays": 1007,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "as the bells rang out across the valley",
   "We danced barefoot on the warm pavement",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-195",
  "title": "Turning Chorus",
  "artist": "Tao Bear",
  "genre": "classical",
  "mood": "energetic",
  "bpm": 100,
  "key": "F",
  "scale": "lydian",
  "duration": 249,
  "seed": 8178,
  "year": 2026,
  "plays": 26446,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the wind kept turning the pages",
   "We danced barefoot on the warm pavement",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-196",
  "title": "Distant Myth",
  "artist": "Pablo Frost",
  "genre": "electronic",
  "mood": "mysterious",
  "bpm": 110,
  "key": "E",
  "scale": "phrygian",
  "duration": 304,
  "seed": 8215,
  "year": 2021,
  "plays": 47963,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "with your laughter folded in my pocket",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-197",
  "title": "Cedar Fable",
  "artist": "Jia Port",
  "genre": "rock",
  "mood": "nostalgic",
  "bpm": 118,
  "key": "Gm",
  "scale": "major",
  "duration": 169,
  "seed": 8252,
  "year": 2026,
  "plays": 9184,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "with the whole horizon holding its breath",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-198",
  "title": "Nearer Dance",
  "artist": "Mei Reed",
  "genre": "folk",
  "mood": "restless",
  "bpm": 110,
  "key": "G",
  "scale": "pentatonic",
  "duration": 209,
  "seed": 8289,
  "year": 2024,
  "plays": 62934,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and our shadows stretched toward morning",
   "The orchard glowed after summer rain",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-199",
  "title": "Floating Calm",
  "artist": "Rhys Lark",
  "genre": "ambient",
  "mood": "dark",
  "bpm": 138,
  "key": "Bm",
  "scale": "major",
  "duration": 329,
  "seed": 8326,
  "year": 2016,
  "plays": 14455,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the night was kind to wanderers",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-200",
  "title": "Silent Voyage",
  "artist": "Otis Dune",
  "genre": "funk",
  "mood": "melancholy",
  "bpm": 63,
  "key": "G",
  "scale": "lydian",
  "duration": 161,
  "seed": 8363,
  "year": 2018,
  "plays": 67055,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "as the bells rang out across the valley",
   "The kettle sang while the city slept",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-201",
  "title": "Stolen Tempo",
  "artist": "Lin Wolf",
  "genre": "blues",
  "mood": "bright",
  "bpm": 81,
  "key": "F",
  "scale": "phrygian",
  "duration": 101,
  "seed": 8400,
  "year": 2022,
  "plays": 13823,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the radio played our favourite song",
   "Your letter waited on the kitchen table",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-202",
  "title": "Ocean Bridge",
  "artist": "Otis Port",
  "genre": "synthwave",
  "mood": "nostalgic",
  "bpm": 128,
  "key": "Eb",
  "scale": "pentatonic",
  "duration": 184,
  "seed": 8437,
  "year": 2022,
  "plays": 12915,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "with the whole horizon holding its breath",
   "The river carried our paper boats",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-203",
  "title": "Nearer Compass",
  "artist": "Milo Field",
  "genre": "piano",
  "mood": "melancholy",
  "bpm": 148,
  "key": "Gm",
  "scale": "minor",
  "duration": 137,
  "seed": 8474,
  "year": 2026,
  "plays": 32090,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-204",
  "title": "Falling Noon",
  "artist": "Emil Lynx",
  "genre": "world",
  "mood": "dreamy",
  "bpm": 85,
  "key": "Bm",
  "scale": "mixolydian",
  "duration": 263,
  "seed": 8511,
  "year": 2021,
  "plays": 51969,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "as the bells rang out across the valley",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-205",
  "title": "Falling Rhythm",
  "artist": "Chen Oak",
  "genre": "lofi",
  "mood": "nostalgic",
  "bpm": 97,
  "key": "Gm",
  "scale": "major",
  "duration": 275,
  "seed": 8548,
  "year": 2016,
  "plays": 75794,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and the wind kept turning the pages",
   "The river carried our paper boats",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-206",
  "title": "Meadow Midnight",
  "artist": "Freya Heron",
  "genre": "jazz",
  "mood": "cool",
  "bpm": 129,
  "key": "Bm",
  "scale": "minor",
  "duration": 175,
  "seed": 8585,
  "year": 2024,
  "plays": 51059,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "Your letter waited on the kitchen table",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-207",
  "title": "Permanent Midnight",
  "artist": "Lin Storm",
  "genre": "classical",
  "mood": "joyful",
  "bpm": 148,
  "key": "D",
  "scale": "dorian",
  "duration": 175,
  "seed": 8622,
  "year": 2016,
  "plays": 31390,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the wind kept turning the pages",
   "The river carried our paper boats",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-208",
  "title": "Ocean Winter",
  "artist": "Vera Bear",
  "genre": "electronic",
  "mood": "energetic",
  "bpm": 135,
  "key": "Bb",
  "scale": "lydian",
  "duration": 203,
  "seed": 8659,
  "year": 2017,
  "plays": 63908,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and the wind kept turning the pages",
   "The orchard glowed after summer rain",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-209",
  "title": "Whispering Nocturne",
  "artist": "Ezra Brook",
  "genre": "rock",
  "mood": "warm",
  "bpm": 141,
  "key": "C",
  "scale": "dorian",
  "duration": 316,
  "seed": 8696,
  "year": 2020,
  "plays": 1376,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "with your laughter folded in my pocket",
   "We danced barefoot on the warm pavement",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-210",
  "title": "Dancing Dream",
  "artist": "Vera Finch",
  "genre": "folk",
  "mood": "cool",
  "bpm": 115,
  "key": "Dm",
  "scale": "phrygian",
  "duration": 310,
  "seed": 8733,
  "year": 2022,
  "plays": 64174,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the bells rang out across the valley",
   "We left the harbour before the light",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-211",
  "title": "Distant Mirror",
  "artist": "Clara Bell",
  "genre": "ambient",
  "mood": "romantic",
  "bpm": 83,
  "key": "Gm",
  "scale": "pentatonic",
  "duration": 212,
  "seed": 8770,
  "year": 2024,
  "plays": 97443,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and our shadows stretched toward morning",
   "Your letter waited on the kitchen table",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-212",
  "title": "Mountain Ballad",
  "artist": "Zola Stone",
  "genre": "funk",
  "mood": "warm",
  "bpm": 131,
  "key": "A",
  "scale": "blues",
  "duration": 203,
  "seed": 8807,
  "year": 2016,
  "plays": 96587,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and every mile felt like a promise",
   "His guitar hummed in the empty station",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-213",
  "title": "Temporary Stone",
  "artist": "Oscar Frost",
  "genre": "blues",
  "mood": "nostalgic",
  "bpm": 137,
  "key": "Dm",
  "scale": "phrygian",
  "duration": 184,
  "seed": 8844,
  "year": 2026,
  "plays": 80108,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the bells rang out across the valley",
   "The train kept time with a silver bell",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-214",
  "title": "Thunder Season",
  "artist": "Zola Rain",
  "genre": "synthwave",
  "mood": "dark",
  "bpm": 83,
  "key": "F",
  "scale": "blues",
  "duration": 275,
  "seed": 8881,
  "year": 2019,
  "plays": 38043,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and our shadows stretched toward morning",
   "We traced the coastline on a borrowed map",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-215",
  "title": "Forest Echo",
  "artist": "Amos Crane",
  "genre": "piano",
  "mood": "energetic",
  "bpm": 78,
  "key": "A",
  "scale": "major",
  "duration": 132,
  "seed": 8918,
  "year": 2026,
  "plays": 42337,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "while the moon rehearsed its silver lines",
   "His guitar hummed in the empty station",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-216",
  "title": "Quiet Promise",
  "artist": "Cora Isle",
  "genre": "world",
  "mood": "joyful",
  "bpm": 143,
  "key": "Gm",
  "scale": "lydian",
  "duration": 320,
  "seed": 8955,
  "year": 2016,
  "plays": 52922,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "as the harbour lights came on one by one",
   "The kettle sang while the city slept",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-217",
  "title": "Freezing Spring",
  "artist": "Greta Vale",
  "genre": "lofi",
  "mood": "joyful",
  "bpm": 120,
  "key": "Bm",
  "scale": "blues",
  "duration": 265,
  "seed": 8992,
  "year": 2026,
  "plays": 47072,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "while the moon rehearsed its silver lines",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-218",
  "title": "Gentle Summer",
  "artist": "Alma Cloud",
  "genre": "jazz",
  "mood": "mysterious",
  "bpm": 132,
  "key": "Em",
  "scale": "pentatonic",
  "duration": 128,
  "seed": 9029,
  "year": 2024,
  "plays": 63734,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and every mile felt like a promise",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-219",
  "title": "Freezing Garden",
  "artist": "Ivy Isle",
  "genre": "classical",
  "mood": "warm",
  "bpm": 62,
  "key": "Bb",
  "scale": "minor",
  "duration": 146,
  "seed": 9066,
  "year": 2026,
  "plays": 17410,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "as the harbour lights came on one by one",
   "Your letter waited on the kitchen table",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-220",
  "title": "Borrowed March",
  "artist": "Rhys Heron",
  "genre": "electronic",
  "mood": "dreamy",
  "bpm": 68,
  "key": "Bb",
  "scale": "minor",
  "duration": 255,
  "seed": 9103,
  "year": 2019,
  "plays": 95276,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the radio played our favourite song",
   "The kettle sang while the city slept",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-221",
  "title": "Midnight Key",
  "artist": "Rosa Cole",
  "genre": "rock",
  "mood": "bold",
  "bpm": 128,
  "key": "Bm",
  "scale": "phrygian",
  "duration": 208,
  "seed": 9140,
  "year": 2015,
  "plays": 1176,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "while the moon rehearsed its silver lines",
   "The kettle sang while the city slept",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-222",
  "title": "Echoing Meadow",
  "artist": "Cora Fox",
  "genre": "folk",
  "mood": "melancholy",
  "bpm": 75,
  "key": "F",
  "scale": "mixolydian",
  "duration": 189,
  "seed": 9177,
  "year": 2019,
  "plays": 18093,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and the wind kept turning the pages",
   "Your letter waited on the kitchen table",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-223",
  "title": "Golden Farewell",
  "artist": "Lila Grove",
  "genre": "ambient",
  "mood": "nostalgic",
  "bpm": 142,
  "key": "Dm",
  "scale": "dorian",
  "duration": 133,
  "seed": 9214,
  "year": 2021,
  "plays": 80870,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "while the radio played our favourite song",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-224",
  "title": "River Departure",
  "artist": "Pearl Dune",
  "genre": "funk",
  "mood": "mysterious",
  "bpm": 79,
  "key": "A",
  "scale": "lydian",
  "duration": 165,
  "seed": 9251,
  "year": 2025,
  "plays": 11162,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "as the bells rang out across the valley",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-225",
  "title": "Hidden Myth",
  "artist": "Mei Storm",
  "genre": "blues",
  "mood": "nostalgic",
  "bpm": 128,
  "key": "Em",
  "scale": "major",
  "duration": 225,
  "seed": 9288,
  "year": 2018,
  "plays": 51467,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and every mile felt like a promise",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-226",
  "title": "Written Rain",
  "artist": "Kenji Lynx",
  "genre": "synthwave",
  "mood": "joyful",
  "bpm": 129,
  "key": "C",
  "scale": "mixolydian",
  "duration": 187,
  "seed": 9325,
  "year": 2020,
  "plays": 17419,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the moon rehearsed its silver lines",
   "The river carried our paper boats",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-227",
  "title": "Neon Garden",
  "artist": "Ada Snow",
  "genre": "piano",
  "mood": "nostalgic",
  "bpm": 67,
  "key": "C",
  "scale": "minor",
  "duration": 297,
  "seed": 9362,
  "year": 2021,
  "plays": 66522,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and our shadows stretched toward morning",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-228",
  "title": "Broken River",
  "artist": "Amos Fox",
  "genre": "world",
  "mood": "romantic",
  "bpm": 72,
  "key": "Am",
  "scale": "dorian",
  "duration": 330,
  "seed": 9399,
  "year": 2018,
  "plays": 20485,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-229",
  "title": "Ivory Fugue",
  "artist": "Jia Frost",
  "genre": "lofi",
  "mood": "focused",
  "bpm": 93,
  "key": "G",
  "scale": "lydian",
  "duration": 206,
  "seed": 9436,
  "year": 2016,
  "plays": 59544,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and every mile felt like a promise",
   "She painted moons on the bedroom ceiling",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-230",
  "title": "Willow Snow",
  "artist": "Chen Cole",
  "genre": "jazz",
  "mood": "calm",
  "bpm": 82,
  "key": "Eb",
  "scale": "major",
  "duration": 183,
  "seed": 9473,
  "year": 2023,
  "plays": 67913,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "The train kept time with a silver bell",
   "and the night was kind to wanderers",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-231",
  "title": "Quiet Snow",
  "artist": "Otis Dune",
  "genre": "classical",
  "mood": "playful",
  "bpm": 129,
  "key": "G",
  "scale": "major",
  "duration": 162,
  "seed": 9510,
  "year": 2026,
  "plays": 75702,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "with the whole horizon holding its breath",
   "The orchard glowed after summer rain",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-232",
  "title": "Amber Summer",
  "artist": "Rhys Ash",
  "genre": "electronic",
  "mood": "playful",
  "bpm": 75,
  "key": "Em",
  "scale": "dorian",
  "duration": 267,
  "seed": 9547,
  "year": 2026,
  "plays": 15237,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and our shadows stretched toward morning",
   "We left the harbour before the light",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-233",
  "title": "Golden Waltz",
  "artist": "Sana Hill",
  "genre": "rock",
  "mood": "peaceful",
  "bpm": 81,
  "key": "D",
  "scale": "major",
  "duration": 314,
  "seed": 9584,
  "year": 2015,
  "plays": 72585,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the night was kind to wanderers",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-234",
  "title": "First Ballad",
  "artist": "Pablo Hill",
  "genre": "folk",
  "mood": "melancholy",
  "bpm": 126,
  "key": "Bm",
  "scale": "minor",
  "duration": 325,
  "seed": 9621,
  "year": 2015,
  "plays": 23627,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "and every mile felt like a promise",
   "We danced barefoot on the warm pavement",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-235",
  "title": "Blooming Nocturne",
  "artist": "Alma Fox",
  "genre": "ambient",
  "mood": "dark",
  "bpm": 120,
  "key": "C",
  "scale": "pentatonic",
  "duration": 189,
  "seed": 9658,
  "year": 2018,
  "plays": 38339,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "as the bells rang out across the valley",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-236",
  "title": "Stolen Departure",
  "artist": "Maya Bell",
  "genre": "funk",
  "mood": "bold",
  "bpm": 81,
  "key": "C",
  "scale": "phrygian",
  "duration": 199,
  "seed": 9695,
  "year": 2015,
  "plays": 30659,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and every mile felt like a promise",
   "The river carried our paper boats",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-237",
  "title": "Painted Fugue",
  "artist": "Silas Tower",
  "genre": "blues",
  "mood": "bold",
  "bpm": 115,
  "key": "Eb",
  "scale": "minor",
  "duration": 110,
  "seed": 9732,
  "year": 2017,
  "plays": 93397,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and every mile felt like a promise",
   "I counted stars from the rooftop garden",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-238",
  "title": "Mended Chronicle",
  "artist": "Marco Fox",
  "genre": "synthwave",
  "mood": "melancholy",
  "bpm": 126,
  "key": "D",
  "scale": "blues",
  "duration": 258,
  "seed": 9769,
  "year": 2021,
  "plays": 9928,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and every mile felt like a promise",
   "We danced barefoot on the warm pavement",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-239",
  "title": "Desert Dance",
  "artist": "Freya Brook",
  "genre": "piano",
  "mood": "peaceful",
  "bpm": 103,
  "key": "F",
  "scale": "pentatonic",
  "duration": 210,
  "seed": 9806,
  "year": 2019,
  "plays": 30739,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the wind kept turning the pages",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-240",
  "title": "Crystal Cloud",
  "artist": "Lila Port",
  "genre": "world",
  "mood": "mysterious",
  "bpm": 114,
  "key": "G",
  "scale": "dorian",
  "duration": 232,
  "seed": 9843,
  "year": 2020,
  "plays": 27335,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "with the whole horizon holding its breath",
   "She painted moons on the bedroom ceiling",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-241",
  "title": "Lunar Valley",
  "artist": "Chen Lark",
  "genre": "lofi",
  "mood": "focused",
  "bpm": 89,
  "key": "Cm",
  "scale": "pentatonic",
  "duration": 314,
  "seed": 9880,
  "year": 2020,
  "plays": 19561,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "with your laughter folded in my pocket",
   "The river carried our paper boats",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-242",
  "title": "Sleeping Letter",
  "artist": "Freya Birch",
  "genre": "jazz",
  "mood": "calm",
  "bpm": 113,
  "key": "Cm",
  "scale": "pentatonic",
  "duration": 210,
  "seed": 9917,
  "year": 2023,
  "plays": 72225,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "with the whole horizon holding its breath",
   "Your letter waited on the kitchen table",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-243",
  "title": "River Highway",
  "artist": "Clara Cole",
  "genre": "classical",
  "mood": "nostalgic",
  "bpm": 113,
  "key": "F",
  "scale": "major",
  "duration": 270,
  "seed": 9954,
  "year": 2025,
  "plays": 84620,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the bells rang out across the valley",
   "She painted moons on the bedroom ceiling",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-244",
  "title": "Velvet Harbor",
  "artist": "Tao Isle",
  "genre": "electronic",
  "mood": "energetic",
  "bpm": 73,
  "key": "Cm",
  "scale": "mixolydian",
  "duration": 307,
  "seed": 9991,
  "year": 2020,
  "plays": 16179,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and every mile felt like a promise",
   "The train kept time with a silver bell",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-245",
  "title": "Rising Tempo",
  "artist": "Milo Shore",
  "genre": "rock",
  "mood": "restless",
  "bpm": 84,
  "key": "F",
  "scale": "phrygian",
  "duration": 149,
  "seed": 10028,
  "year": 2017,
  "plays": 36162,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and the wind kept turning the pages",
   "We left the harbour before the light",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-246",
  "title": "Brave Memory",
  "artist": "Kenji Cliff",
  "genre": "folk",
  "mood": "dark",
  "bpm": 123,
  "key": "C",
  "scale": "pentatonic",
  "duration": 117,
  "seed": 10065,
  "year": 2019,
  "plays": 50322,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "with your laughter folded in my pocket",
   "We traced the coastline on a borrowed map",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-247",
  "title": "Brave Promise",
  "artist": "Cora Grove",
  "genre": "ambient",
  "mood": "cool",
  "bpm": 131,
  "key": "Gm",
  "scale": "major",
  "duration": 219,
  "seed": 10102,
  "year": 2020,
  "plays": 74261,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "while the moon rehearsed its silver lines",
   "She painted moons on the bedroom ceiling",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-248",
  "title": "Paper Rondo",
  "artist": "Milo Rain",
  "genre": "funk",
  "mood": "focused",
  "bpm": 122,
  "key": "Am",
  "scale": "mixolydian",
  "duration": 186,
  "seed": 10139,
  "year": 2024,
  "plays": 30628,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "with your laughter folded in my pocket",
   "We traced the coastline on a borrowed map",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-249",
  "title": "Quiet Storm",
  "artist": "Clara Bird",
  "genre": "blues",
  "mood": "peaceful",
  "bpm": 107,
  "key": "Cm",
  "scale": "major",
  "duration": 311,
  "seed": 10176,
  "year": 2017,
  "plays": 23201,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and the night was kind to wanderers",
   "The kettle sang while the city slept",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-250",
  "title": "Permanent Departure",
  "artist": "Chen Lark",
  "genre": "synthwave",
  "mood": "triumphant",
  "bpm": 134,
  "key": "Em",
  "scale": "major",
  "duration": 131,
  "seed": 10213,
  "year": 2024,
  "plays": 24792,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "The orchard glowed after summer rain",
   "as the harbour lights came on one by one",
   "The train kept time with a silver bell",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-251",
  "title": "Electric Stone",
  "artist": "Clara Bear",
  "genre": "piano",
  "mood": "bold",
  "bpm": 64,
  "key": "Am",
  "scale": "major",
  "duration": 217,
  "seed": 10250,
  "year": 2015,
  "plays": 43601,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "and the wind kept turning the pages",
   "The river carried our paper boats",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-252",
  "title": "Willow Aria",
  "artist": "Milo Reed",
  "genre": "world",
  "mood": "energetic",
  "bpm": 76,
  "key": "Cm",
  "scale": "major",
  "duration": 229,
  "seed": 10287,
  "year": 2020,
  "plays": 9626,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "while the moon rehearsed its silver lines",
   "You left your coat on the chapel pew",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-253",
  "title": "Endless Prelude",
  "artist": "Luna Ash",
  "genre": "lofi",
  "mood": "restless",
  "bpm": 143,
  "key": "Eb",
  "scale": "blues",
  "duration": 261,
  "seed": 10324,
  "year": 2020,
  "plays": 22953,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "as the bells rang out across the valley",
   "The river carried our paper boats",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-254",
  "title": "Willow Melody",
  "artist": "Jia Lark",
  "genre": "jazz",
  "mood": "romantic",
  "bpm": 78,
  "key": "D",
  "scale": "pentatonic",
  "duration": 281,
  "seed": 10361,
  "year": 2015,
  "plays": 92133,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "We left the harbour before the light",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-255",
  "title": "First Farewell",
  "artist": "Ren Bird",
  "genre": "classical",
  "mood": "melancholy",
  "bpm": 125,
  "key": "D",
  "scale": "mixolydian",
  "duration": 179,
  "seed": 10398,
  "year": 2026,
  "plays": 10318,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "and the night was kind to wanderers",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-256",
  "title": "Lunar Story",
  "artist": "Lila Vale",
  "genre": "electronic",
  "mood": "playful",
  "bpm": 88,
  "key": "A",
  "scale": "blues",
  "duration": 272,
  "seed": 10435,
  "year": 2016,
  "plays": 46058,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and every mile felt like a promise",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-257",
  "title": "Turning Shadow",
  "artist": "Vera Cross",
  "genre": "rock",
  "mood": "peaceful",
  "bpm": 106,
  "key": "Am",
  "scale": "dorian",
  "duration": 191,
  "seed": 10472,
  "year": 2016,
  "plays": 62967,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "with your laughter folded in my pocket",
   "The train kept time with a silver bell",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-258",
  "title": "Neon Mirror",
  "artist": "Milo Brook",
  "genre": "folk",
  "mood": "playful",
  "bpm": 75,
  "key": "G",
  "scale": "pentatonic",
  "duration": 182,
  "seed": 10509,
  "year": 2017,
  "plays": 49332,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "while the radio played our favourite song",
   "The orchard glowed after summer rain",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-259",
  "title": "Endless Arrival",
  "artist": "Chen Rivers",
  "genre": "ambient",
  "mood": "restless",
  "bpm": 145,
  "key": "D",
  "scale": "phrygian",
  "duration": 250,
  "seed": 10546,
  "year": 2021,
  "plays": 20711,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "and the night was kind to wanderers",
   "I counted stars from the rooftop garden",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-260",
  "title": "Wild Vision",
  "artist": "Jude Frost",
  "genre": "funk",
  "mood": "melancholy",
  "bpm": 68,
  "key": "Bb",
  "scale": "pentatonic",
  "duration": 241,
  "seed": 10583,
  "year": 2023,
  "plays": 64469,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "We left the harbour before the light",
   "and the night was kind to wanderers",
   "We left the harbour before the light",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-261",
  "title": "Lunar Etude",
  "artist": "Maya Wren",
  "genre": "blues",
  "mood": "calm",
  "bpm": 88,
  "key": "D",
  "scale": "phrygian",
  "duration": 258,
  "seed": 10620,
  "year": 2019,
  "plays": 10859,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "Your letter waited on the kitchen table",
   "as the harbour lights came on one by one",
   "We danced barefoot on the warm pavement",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-262",
  "title": "Whispering Vision",
  "artist": "Felix Crane",
  "genre": "synthwave",
  "mood": "dark",
  "bpm": 111,
  "key": "D",
  "scale": "pentatonic",
  "duration": 189,
  "seed": 10657,
  "year": 2021,
  "plays": 48538,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "and every mile felt like a promise",
   "She painted moons on the bedroom ceiling",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-263",
  "title": "Blooming Hymn",
  "artist": "Amos Bird",
  "genre": "piano",
  "mood": "focused",
  "bpm": 81,
  "key": "Gm",
  "scale": "mixolydian",
  "duration": 273,
  "seed": 10694,
  "year": 2025,
  "plays": 12795,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and the night was kind to wanderers",
   "The orchard glowed after summer rain",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-264",
  "title": "Patient Current",
  "artist": "Cora Tower",
  "genre": "world",
  "mood": "restless",
  "bpm": 130,
  "key": "Bm",
  "scale": "major",
  "duration": 316,
  "seed": 10731,
  "year": 2022,
  "plays": 75186,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "His guitar hummed in the empty station",
   "as the harbour lights came on one by one",
   "Your letter waited on the kitchen table",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-265",
  "title": "Electric Autumn",
  "artist": "Oscar Isle",
  "genre": "lofi",
  "mood": "dreamy",
  "bpm": 83,
  "key": "A",
  "scale": "dorian",
  "duration": 301,
  "seed": 10768,
  "year": 2018,
  "plays": 16659,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "while the radio played our favourite song",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-266",
  "title": "Meadow Promise",
  "artist": "Nils Snow",
  "genre": "jazz",
  "mood": "mysterious",
  "bpm": 70,
  "key": "G",
  "scale": "dorian",
  "duration": 194,
  "seed": 10805,
  "year": 2023,
  "plays": 52202,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "as the harbour lights came on one by one",
   "The orchard glowed after summer rain",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-267",
  "title": "Golden Chronicle",
  "artist": "Oscar Cliff",
  "genre": "classical",
  "mood": "energetic",
  "bpm": 80,
  "key": "Em",
  "scale": "lydian",
  "duration": 245,
  "seed": 10842,
  "year": 2024,
  "plays": 13253,
  "chords": [
   "I",
   "vi",
   "IV",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the radio played our favourite song",
   "She painted moons on the bedroom ceiling",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-268",
  "title": "Temporary Echo",
  "artist": "Cora Crane",
  "genre": "electronic",
  "mood": "cool",
  "bpm": 135,
  "key": "Em",
  "scale": "pentatonic",
  "duration": 216,
  "seed": 10879,
  "year": 2015,
  "plays": 22690,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and the wind kept turning the pages",
   "You left your coat on the chapel pew",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-269",
  "title": "Broken Mirror",
  "artist": "Otis Lark",
  "genre": "rock",
  "mood": "bold",
  "bpm": 68,
  "key": "Dm",
  "scale": "lydian",
  "duration": 216,
  "seed": 10916,
  "year": 2019,
  "plays": 48936,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "The river carried our paper boats",
   "as the harbour lights came on one by one",
   "She painted moons on the bedroom ceiling",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-270",
  "title": "Whispering Chronicle",
  "artist": "Clara Cole",
  "genre": "folk",
  "mood": "romantic",
  "bpm": 118,
  "key": "Gm",
  "scale": "minor",
  "duration": 306,
  "seed": 10953,
  "year": 2020,
  "plays": 35433,
  "chords": [
   "i",
   "VI",
   "III",
   "VII"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "while the radio played our favourite song",
   "I counted stars from the rooftop garden",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-271",
  "title": "Gentle Echo",
  "artist": "Amara Hill",
  "genre": "ambient",
  "mood": "focused",
  "bpm": 127,
  "key": "Gm",
  "scale": "phrygian",
  "duration": 135,
  "seed": 10990,
  "year": 2016,
  "plays": 40899,
  "chords": [
   "I",
   "V",
   "vi",
   "iii",
   "IV"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and the wind kept turning the pages",
   "The orchard glowed after summer rain",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-272",
  "title": "Paper Desert",
  "artist": "Maya Hart",
  "genre": "funk",
  "mood": "bold",
  "bpm": 66,
  "key": "Eb",
  "scale": "mixolydian",
  "duration": 107,
  "seed": 11027,
  "year": 2020,
  "plays": 92477,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and the night was kind to wanderers",
   "His guitar hummed in the empty station",
   "so keep the chorus, keep it warm"
  ]
 },
 {
  "id": "trk-273",
  "title": "Spoken Secret",
  "artist": "Lin Rivers",
  "genre": "blues",
  "mood": "bold",
  "bpm": 109,
  "key": "Eb",
  "scale": "minor",
  "duration": 247,
  "seed": 11064,
  "year": 2022,
  "plays": 23396,
  "chords": [
   "i",
   "iv",
   "VII",
   "III"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "and our shadows stretched toward morning",
   "The river carried our paper boats",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-274",
  "title": "Copper Hymn",
  "artist": "Wren Rivers",
  "genre": "synthwave",
  "mood": "peaceful",
  "bpm": 68,
  "key": "D",
  "scale": "minor",
  "duration": 313,
  "seed": 11101,
  "year": 2024,
  "plays": 28211,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "with your laughter folded in my pocket",
   "We traced the coastline on a borrowed map",
   "and I will meet you where the rivers bend"
  ]
 },
 {
  "id": "trk-275",
  "title": "Quiet Dream",
  "artist": "Yuki Rivers",
  "genre": "piano",
  "mood": "calm",
  "bpm": 122,
  "key": "D",
  "scale": "lydian",
  "duration": 260,
  "seed": 11138,
  "year": 2017,
  "plays": 78912,
  "chords": [
   "I",
   "V",
   "vi",
   "IV"
  ],
  "lyrics": [
   "I counted stars from the rooftop garden",
   "as the harbour lights came on one by one",
   "You left your coat on the chapel pew",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-276",
  "title": "Bright Light",
  "artist": "Pearl Port",
  "genre": "world",
  "mood": "playful",
  "bpm": 89,
  "key": "Eb",
  "scale": "lydian",
  "duration": 172,
  "seed": 11175,
  "year": 2025,
  "plays": 68361,
  "chords": [
   "ii",
   "vi",
   "V",
   "I"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "as the bells rang out across the valley",
   "Your letter waited on the kitchen table",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-277",
  "title": "Sleeping Vision",
  "artist": "Ines Crane",
  "genre": "lofi",
  "mood": "romantic",
  "bpm": 100,
  "key": "Bm",
  "scale": "blues",
  "duration": 122,
  "seed": 11212,
  "year": 2022,
  "plays": 8487,
  "chords": [
   "I",
   "iii",
   "IV",
   "V"
  ],
  "lyrics": [
   "She painted moons on the bedroom ceiling",
   "and the night was kind to wanderers",
   "She painted moons on the bedroom ceiling",
   "till the morning finds us singing"
  ]
 },
 {
  "id": "trk-278",
  "title": "Nearer Bridge",
  "artist": "Amara Frost",
  "genre": "jazz",
  "mood": "focused",
  "bpm": 138,
  "key": "Bb",
  "scale": "dorian",
  "duration": 264,
  "seed": 11249,
  "year": 2020,
  "plays": 89348,
  "chords": [
   "ii",
   "V",
   "I"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and every mile felt like a promise",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-279",
  "title": "Distant Hymn",
  "artist": "Emil Shore",
  "genre": "classical",
  "mood": "focused",
  "bpm": 136,
  "key": "Dm",
  "scale": "lydian",
  "duration": 241,
  "seed": 11286,
  "year": 2018,
  "plays": 45099,
  "chords": [
   "I",
   "IV",
   "V"
  ],
  "lyrics": [
   "We traced the coastline on a borrowed map",
   "and our shadows stretched toward morning",
   "We traced the coastline on a borrowed map",
   "and the road remembers every step"
  ]
 },
 {
  "id": "trk-280",
  "title": "Permanent Autumn",
  "artist": "Ivy Heron",
  "genre": "electronic",
  "mood": "dark",
  "bpm": 85,
  "key": "E",
  "scale": "pentatonic",
  "duration": 119,
  "seed": 11323,
  "year": 2022,
  "plays": 16889,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "The kettle sang while the city slept",
   "and our shadows stretched toward morning",
   "The train kept time with a silver bell",
   "and we will write the rest tomorrow"
  ]
 },
 {
  "id": "trk-281",
  "title": "Second Dream",
  "artist": "Clara Grove",
  "genre": "rock",
  "mood": "bold",
  "bpm": 101,
  "key": "Bb",
  "scale": "minor",
  "duration": 296,
  "seed": 11360,
  "year": 2020,
  "plays": 48837,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "You left your coat on the chapel pew",
   "as the harbour lights came on one by one",
   "His guitar hummed in the empty station",
   "so hold the lantern, we are almost home"
  ]
 },
 {
  "id": "trk-282",
  "title": "Fading Letter",
  "artist": "Sana Elm",
  "genre": "folk",
  "mood": "bright",
  "bpm": 77,
  "key": "Cm",
  "scale": "minor",
  "duration": 269,
  "seed": 11397,
  "year": 2021,
  "plays": 69566,
  "chords": [
   "vi",
   "IV",
   "I",
   "V"
  ],
  "lyrics": [
   "We danced barefoot on the warm pavement",
   "and every mile felt like a promise",
   "The train kept time with a silver bell",
   "and I will meet you where the rivers bend"
  ]
 }
];
var EQ_PRESETS=[
 {
  "name": "Flat",
  "gains": [
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   0
  ]
 },
 {
  "name": "Bass Boost",
  "gains": [
   6,
   5,
   3,
   1,
   0,
   0,
   1,
   2
  ]
 },
 {
  "name": "Treble",
  "gains": [
   -2,
   -1,
   0,
   1,
   2,
   4,
   5,
   6
  ]
 },
 {
  "name": "Vocal",
  "gains": [
   -3,
   -2,
   1,
   4,
   4,
   3,
   1,
   -1
  ]
 },
 {
  "name": "Rock",
  "gains": [
   5,
   3,
   1,
   -1,
   0,
   2,
   4,
   5
  ]
 },
 {
  "name": "Jazz",
  "gains": [
   3,
   2,
   1,
   2,
   1,
   2,
   3,
   2
  ]
 },
 {
  "name": "Classical",
  "gains": [
   2,
   1,
   0,
   0,
   0,
   1,
   2,
   3
  ]
 },
 {
  "name": "Electronic",
  "gains": [
   6,
   4,
   1,
   0,
   1,
   3,
   5,
   6
  ]
 },
 {
  "name": "Acoustic",
  "gains": [
   3,
   2,
   2,
   1,
   1,
   2,
   3,
   2
  ]
 },
 {
  "name": "Night",
  "gains": [
   -2,
   0,
   2,
   3,
   2,
   0,
   -2,
   -4
  ]
 }
];
var EQ_BANDS=[60,150,400,1000,2400,6000,12000,16000];
var SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10],
 pentatonic:[0,2,4,7,9],blues:[0,3,5,6,7,10],lydian:[0,2,4,6,7,9,11],phrygian:[0,1,3,5,7,8,10]};
var NOTE_NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
var KEY_ROOT={C:0,'C#':1,Db:1,D:2,Eb:3,E:4,F:5,'F#':6,G:7,Ab:8,A:9,Bb:10,B:11,Am:9,Em:4,Bm:11,Dm:2,Gm:7,Cm:0,'F#m':6};
function seeded(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function midiToFreq(m){return 440*Math.pow(2,(m-69)/12);}
function freqToMidi(f){return Math.round(69+12*Math.log2(f/440));}
function noteName(midi){return NOTE_NAMES[((midi%12)+12)%12]+(Math.floor(midi/12)-1);}
function rootMidi(key){var r=KEY_ROOT[key];return 60+(r==null?0:r)-(r>6?12:0);}
function scaleNotes(key,scale,octaves){var base=rootMidi(key),steps=SCALES[scale]||SCALES.major,out=[];
  for(var o=0;o<(octaves||2);o++)steps.forEach(function(s){out.push(base+o*12+s);});out.push(base+(octaves||2)*12);return out;}
function chordTones(key,scale,degree){var notes=scaleNotes(key,scale,2);var idx=((degree%7)+7)%7;
  return[notes[idx]-12,notes[idx+2]-12,notes[idx+4]-12];}
var ROMAN={I:0,II:1,III:2,IV:3,V:4,VI:5,VII:6,i:0,ii:1,iii:2,iv:3,v:4,vi:5,vii:6};
function progressionChords(track){return track.chords.map(function(r){return{roman:r,tones:chordTones(track.key,track.scale,ROMAN[r]||0)};});}
function generateMelody(track,bars){bars=bars||8;var rnd=seeded(track.seed),notes=scaleNotes(track.key,track.scale,2);
  var idx=Math.floor(notes.length/2),out=[],stepsPerBar=8;
  for(var bar=0;bar<bars;bar++){var chord=progressionChords(track)[bar%track.chords.length];
    for(var s=0;s<stepsPerBar;s++){var rest=rnd()<0.16;
      var leap=rnd();idx+=leap<0.55?(rnd()<0.5?-1:1):(rnd()<0.5?-2:2);
      if(rnd()<0.08)idx+=rnd()<0.5?-4:4;
      idx=Math.max(0,Math.min(notes.length-1,idx));
      var midi=notes[idx];
      if(s%4===0){var ct=chord.tones.map(function(t){return t+12;});
        midi=ct.reduce(function(best,t){return Math.abs(t-midi)<Math.abs(best-midi)?t:best;},ct[0]);}
      out.push({bar:bar,step:s,midi:rest?null:midi,freq:rest?null:midiToFreq(midi),
        velocity:rest?0:0.45+rnd()*0.5,durSteps:rnd()<0.2?2:1,chord:chord.roman});}}
  return out;}
function generateBassline(track,bars){bars=bars||8;var rnd=seeded(track.seed+7),out=[];
  for(var bar=0;bar<bars;bar++){var chord=progressionChords(track)[bar%track.chords.length];
    for(var s=0;s<8;s++){var tone=s%4===2?chord.tones[2]:chord.tones[0];
      out.push({bar:bar,step:s,midi:s%2===1&&rnd()<0.3?null:tone-12,velocity:0.5+rnd()*0.3});}}
  return out;}
function drumPattern(track){var rnd=seeded(track.seed+13),kick=[],snare=[],hat=[];
  for(var s=0;s<16;s++){kick.push(s===0||s===8||(s===10&&rnd()<0.5)||(track.genre==='electronic'&&s%4===0));
    snare.push(s===4||s===12);hat.push(s%2===0||rnd()<0.35);}
  return{kick:kick,snare:snare,hat:hat};}
function beatSeconds(bpm){return 60/bpm;}
function barSeconds(bpm){return beatSeconds(bpm)*4;}
function formatTime(sec){sec=Math.max(0,Math.floor(sec||0));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
function trackById(id){for(var i=0;i<TRACKS.length;i++)if(TRACKS[i].id===id)return TRACKS[i];return null;}
function genreById(id){for(var i=0;i<GENRES.length;i++)if(GENRES[i].id===id)return GENRES[i];return GENRES[0];}
function searchTracks(q,genre,mood){q=String(q||'').toLowerCase();
  return TRACKS.filter(function(t){return(!genre||genre==='all'||t.genre===genre)&&(!mood||mood==='all'||t.mood===mood)&&
    (!q||(t.title+' '+t.artist+' '+t.genre+' '+t.mood).toLowerCase().indexOf(q)>=0);});}
function sortTracks(list,mode){var a=list.slice();
  if(mode==='title')a.sort(function(x,y){return x.title.localeCompare(y.title);});
  else if(mode==='artist')a.sort(function(x,y){return x.artist.localeCompare(y.artist);});
  else if(mode==='bpm')a.sort(function(x,y){return x.bpm-y.bpm;});
  else if(mode==='duration')a.sort(function(x,y){return x.duration-y.duration;});
  else a.sort(function(x,y){return y.plays-x.plays;});return a;}
function genreCounts(){var c={};TRACKS.forEach(function(t){c[t.genre]=(c[t.genre]||0)+1;});return c;}
function totalDuration(list){return list.reduce(function(s,t){return s+t.duration;},0);}
function recommendations(track,n){if(!track)return sortTracks(TRACKS,'plays').slice(0,n||8);
  return TRACKS.filter(function(t){return t.id!==track.id;}).map(function(t){var s=0;
    if(t.genre===track.genre)s+=5;if(t.mood===track.mood)s+=3;if(t.key===track.key)s+=2;if(t.scale===track.scale)s+=2;
    s+=Math.max(0,3-Math.abs(t.bpm-track.bpm)/20);return{t:t,s:s};})
    .sort(function(a,b){return b.s-a.s;}).slice(0,n||8).map(function(x){return x.t;});}
function createQueue(){var items=[],index=-1,shuffle=false,repeat='off',history=[];
  return{set:function(list,start){items=list.slice();index=start||0;history=[];},
    items:function(){return items.slice();},index:function(){return index;},
    current:function(){return items[index]||null;},
    add:function(t){items.push(t);if(index<0)index=0;},
    playNext:function(t){items.splice(index+1,0,t);},
    removeAt:function(i){items.splice(i,1);if(i<index)index--;if(index>=items.length)index=items.length-1;},
    clear:function(){items=[];index=-1;history=[];},
    setShuffle:function(v){shuffle=!!v;},isShuffle:function(){return shuffle;},
    setRepeat:function(m){repeat=m;},repeatMode:function(){return repeat;},
    next:function(auto){if(!items.length)return null;if(auto&&repeat==='one')return items[index];
      history.push(index);
      if(shuffle&&items.length>1){var n;do{n=Math.floor(Math.random()*items.length);}while(n===index);index=n;}
      else{index++;if(index>=items.length){if(repeat==='all'||!auto)index=0;else{index=items.length-1;return null;}}}
      return items[index];},
    prev:function(){if(history.length){index=history.pop();}else index=Math.max(0,index-1);return items[index]||null;},
    jump:function(i){if(i>=0&&i<items.length){history.push(index);index=i;}return items[index]||null;}};}
function makePlaylist(name){return{id:'pl-'+Date.now().toString(36)+Math.floor(Math.random()*999),name:name||'New Playlist',trackIds:[],created:new Date().toISOString()};}
function playlistTracks(pl){return pl.trackIds.map(trackById).filter(Boolean);}
function playlistDuration(pl){return totalDuration(playlistTracks(pl));}
function toggleFavorite(favs,id){var i=favs.indexOf(id);if(i>=0)favs.splice(i,1);else favs.push(id);return favs;}
function eqGainDb(preset,band){var p=EQ_PRESETS.filter(function(x){return x.name===preset;})[0];return p?p.gains[band]||0:0;}
function smoothBars(prev,next,factor){factor=factor==null?0.35:factor;
  return next.map(function(v,i){var p=prev[i]||0;return p+(v-p)*(v>p?0.7:factor);});}
function fakeSpectrum(track,time,bars){bars=bars||48;var rnd=seeded(track?track.seed:1),out=[];
  var beat=track?time/beatSeconds(track.bpm):time*2;
  for(var i=0;i<bars;i++){var base=Math.sin(i*0.35+beat*2)*0.25+Math.sin(i*0.11-beat)*0.2;
    var kick=(beat%1)<0.12?0.5*(1-i/bars):0;
    out.push(Math.max(0.03,Math.min(1,0.35+base+kick+rnd()*0.12)));}return out;}
function lyricAt(track,progress){if(!track||!track.lyrics.length)return'';
  var i=Math.min(track.lyrics.length-1,Math.floor(progress*track.lyrics.length));return track.lyrics[i];}
function listeningStats(history){var byGenre={},seconds=0;
  history.forEach(function(hst){var t=trackById(hst.id);if(t){byGenre[t.genre]=(byGenre[t.genre]||0)+1;seconds+=hst.seconds||t.duration;}});
  var top=Object.keys(byGenre).sort(function(a,b){return byGenre[b]-byGenre[a];})[0]||null;
  return{plays:history.length,seconds:seconds,topGenre:top,byGenre:byGenre};}
var Module={GENRES:GENRES,TRACKS:TRACKS,EQ_PRESETS:EQ_PRESETS,EQ_BANDS:EQ_BANDS,SCALES:SCALES,seeded:seeded,midiToFreq:midiToFreq,
 freqToMidi:freqToMidi,noteName:noteName,scaleNotes:scaleNotes,chordTones:chordTones,progressionChords:progressionChords,
 generateMelody:generateMelody,generateBassline:generateBassline,drumPattern:drumPattern,beatSeconds:beatSeconds,barSeconds:barSeconds,
 formatTime:formatTime,trackById:trackById,genreById:genreById,searchTracks:searchTracks,sortTracks:sortTracks,genreCounts:genreCounts,
 totalDuration:totalDuration,recommendations:recommendations,createQueue:createQueue,makePlaylist:makePlaylist,playlistTracks:playlistTracks,
 playlistDuration:playlistDuration,toggleFavorite:toggleFavorite,eqGainDb:eqGainDb,smoothBars:smoothBars,fakeSpectrum:fakeSpectrum,
 lyricAt:lyricAt,listeningStats:listeningStats};
/* ---------- UI + WebAudio engine ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var favorites=get('music-favorites',[]),playlists=get('music-playlists',[]),playHistory=get('music-history',[]);
  var queue=createQueue(),genre='all',mood='all',query='',sortMode='plays',view='library',eqName=get('music-eq','Flat');
  var audio=null,master=null,eqNodes=[],playing=false,startedAt=0,offset=0,timer=null,raf=null,schedTimer=null,barIndex=0,nextBarTime=0;
  var bars=new Array(48).fill(0.05);
  el.innerHTML='';var root=h('div','appsb-root appsb-music');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function ensureAudio(){if(audio)return true;
    try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
      audio=new AC();master=audio.createGain();master.gain.value=0.8;
      var prev=master;eqNodes=EQ_BANDS.map(function(f,i){var flt=audio.createBiquadFilter();
        flt.type=i===0?'lowshelf':(i===EQ_BANDS.length-1?'highshelf':'peaking');flt.frequency.value=f;flt.Q.value=1;
        flt.gain.value=eqGainDb(eqName,i);prev.connect(flt);prev=flt;return flt;});
      prev.connect(audio.destination);return true;}catch(e){return false;}}
  function applyEq(){eqNodes.forEach(function(n,i){n.gain.value=eqGainDb(eqName,i);});}
  function tone(freq,time,dur,vel,type){if(!audio)return;var o=audio.createOscillator(),g=audio.createGain();
    o.type=type||'triangle';o.frequency.value=freq;
    g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(vel*0.22,time+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,time+dur);
    o.connect(g);g.connect(master);o.start(time);o.stop(time+dur+0.05);}
  function noiseHit(time,dur,vel,filterFreq){if(!audio)return;var len=Math.floor(audio.sampleRate*dur);
    var buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    var src=audio.createBufferSource();src.buffer=buf;var f=audio.createBiquadFilter();
    f.type='highpass';f.frequency.value=filterFreq;var g=audio.createGain();g.gain.value=vel;
    src.connect(f);f.connect(g);g.connect(master);src.start(time);}
  function kick(time){if(!audio)return;var o=audio.createOscillator(),g=audio.createGain();
    o.type='sine';o.frequency.setValueAtTime(150,time);o.frequency.exponentialRampToValueAtTime(45,time+0.12);
    g.gain.setValueAtTime(0.5,time);g.gain.exponentialRampToValueAtTime(0.0001,time+0.16);
    o.connect(g);g.connect(master);o.start(time);o.stop(time+0.2);}
  function scheduleBar(track,bar,time){var stepDur=barSeconds(track.bpm)/8;
    var melody=generateMelody(track,8),bass=generateBassline(track,8),drums=drumPattern(track);
    var chords=progressionChords(track),chord=chords[bar%chords.length];
    chord.tones.forEach(function(m){tone(midiToFreq(m+12),time,barSeconds(track.bpm)*0.95,0.16,'sine');});
    melody.filter(function(n){return n.bar===bar%8;}).forEach(function(n){
      if(n.midi!=null)tone(n.freq,time+n.step*stepDur,stepDur*n.durSteps*0.92,n.velocity,'triangle');});
    bass.filter(function(n){return n.bar===bar%8;}).forEach(function(n){
      if(n.midi!=null)tone(midiToFreq(n.midi),time+n.step*stepDur,stepDur*0.9,n.velocity*0.7,'sine');});
    for(var s=0;s<16;s++){var t=time+s*stepDur/2;
      if(drums.kick[s])kick(t);if(drums.snare[s])noiseHit(t,0.12,0.18,1200);if(drums.hat[s])noiseHit(t,0.04,0.06,7000);}}
  function progress(){var t=queue.current();if(!t)return 0;
    var pos=playing?offset+(performance.now()-startedAt)/1000:offset;return Math.min(1,pos/t.duration);}
  function position(){var t=queue.current();if(!t)return 0;return Math.min(t.duration,playing?offset+(performance.now()-startedAt)/1000:offset);}
  function startPlayback(){var t=queue.current();if(!t)return;
    if(!ensureAudio()){if(ctx.notify)ctx.notify('Music','WebAudio not available in this browser');return;}
    if(audio.state==='suspended')audio.resume();
    stopScheduler();playing=true;startedAt=performance.now();
    barIndex=Math.floor(offset/barSeconds(t.bpm));nextBarTime=audio.currentTime+0.06;
    schedTimer=setInterval(function(){var cur=queue.current();if(!cur||!playing)return;
      while(nextBarTime<audio.currentTime+0.35){scheduleBar(cur,barIndex,nextBarTime);
        nextBarTime+=barSeconds(cur.bpm);barIndex++;}},90);
    timer=setInterval(function(){var cur=queue.current();if(!cur)return;
      if(position()>=cur.duration){var nxt=queue.next(true);offset=0;
        if(nxt){recordPlay(nxt);startPlayback();}else{pausePlayback();offset=0;}renderMain();}
      else updateNowPlaying();},400);
    drawVisualizer();renderMain();}
  function stopScheduler(){if(schedTimer)clearInterval(schedTimer);if(timer)clearInterval(timer);schedTimer=timer=null;}
  function pausePlayback(){if(playing)offset=position();playing=false;stopScheduler();renderMain();}
  function recordPlay(t){playHistory.unshift({id:t.id,at:new Date().toISOString(),seconds:t.duration});
    playHistory=playHistory.slice(0,200);set('music-history',playHistory);}
  function playTrack(t,list){var base=list&&list.length?list:[t];queue.set(base,Math.max(0,base.indexOf(t)));
    offset=0;recordPlay(t);startPlayback();}
  function drawVisualizer(){var canvas=main.querySelector('.appsb-viz');if(!canvas)return;
    var g=canvas.getContext('2d');
    function frame(){if(!document.body.contains(canvas))return;
      var t=queue.current();var target=playing?fakeSpectrum(t,position(),48):new Array(48).fill(0.04);
      bars=smoothBars(bars,target);
      g.clearRect(0,0,canvas.width,canvas.height);
      var bw=canvas.width/48;
      bars.forEach(function(v,i){var bh=v*(canvas.height-8);
        g.fillStyle=t?genreById(t.genre).color:'#888';
        g.fillRect(i*bw+1,canvas.height-bh,bw-2,bh);});
      raf=requestAnimationFrame(frame);}
    if(raf)cancelAnimationFrame(raf);frame();}
  function updateNowPlaying(){var t=queue.current();if(!t)return;
    var bar=main.querySelector('.appsb-progress-fill');if(bar)bar.style.width=(progress()*100)+'%';
    var timeEl=main.querySelector('.appsb-time');if(timeEl)timeEl.textContent=formatTime(position())+' / '+formatTime(t.duration);
    var lyr=main.querySelector('.appsb-lyric');if(lyr)lyr.textContent='♪ '+lyricAt(t,progress());}
  function renderSide(){side.innerHTML='';side.appendChild(h('h2','appsb-h','🎵 Music'));
    [['library','🎧 Library'],['favorites','♥ Favorites'],['playlists','📃 Playlists'],['queue','⏭ Queue'],['stats','📊 Stats']].forEach(function(v){
      side.appendChild(btn(v[1],'appsb-nav'+(view===v[0]?' appsb-active':''),function(){view=v[0];render();}));});
    side.appendChild(h('h3','appsb-sub','Genres'));var counts=genreCounts();
    [{id:'all',name:'All Genres',color:'#888'}].concat(GENRES).forEach(function(g){
      var b=btn('','appsb-folder'+(genre===g.id?' appsb-active':''),function(){genre=g.id;view='library';render();});
      var dot=h('span','appsb-dot');dot.style.background=g.color;b.appendChild(dot);
      b.appendChild(h('span','',g.name));b.appendChild(h('span','appsb-count',String(g.id==='all'?TRACKS.length:counts[g.id]||0)));
      side.appendChild(b);});
    side.appendChild(h('div','appsb-muted appsb-small',TRACKS.length+' original synthesized tracks · no audio files'));}
  function trackRow(t,list){var row=h('div','appsb-track'+(queue.current()&&queue.current().id===t.id?' appsb-active':''));
    var art=h('div','appsb-art','🎵');art.style.background=genreById(t.genre).color;row.appendChild(art);
    var info=h('div','appsb-track-info');info.appendChild(h('div','appsb-card-title',t.title));
    info.appendChild(h('div','appsb-muted appsb-small',t.artist+' · '+genreById(t.genre).name+' · '+t.mood+' · '+t.bpm+' BPM · '+t.key+' '+t.scale));
    row.appendChild(info);row.appendChild(h('span','appsb-muted',formatTime(t.duration)));
    row.appendChild(btn(favorites.indexOf(t.id)>=0?'♥':'♡','appsb-icon-btn',function(e){e.stopPropagation();
      toggleFavorite(favorites,t.id);set('music-favorites',favorites);render();}));
    row.appendChild(btn('＋ Queue','appsb-small-btn',function(e){e.stopPropagation();queue.add(t);
      if(ctx.notify)ctx.notify('Music','Added to queue: '+t.title);}));
    row.addEventListener('click',function(){playTrack(t,list);});return row;}
  function renderMain(){main.innerHTML='';var cur=queue.current();
    var np=h('div','appsb-now');
    if(cur){var art=h('div','appsb-art-lg','🎵');art.style.background=genreById(cur.genre).color;np.appendChild(art);
      var info=h('div','appsb-now-info');info.appendChild(h('div','appsb-now-title',cur.title));
      info.appendChild(h('div','appsb-muted',cur.artist+' · '+genreById(cur.genre).name+' · '+cur.chords.join(' – ')+' in '+cur.key));
      info.appendChild(h('div','appsb-lyric','♪ '+lyricAt(cur,progress())));
      np.appendChild(info);}
    else np.appendChild(h('div','appsb-muted','Pick a track — every song is synthesized live with WebAudio.'));
    var canvas=h('canvas','appsb-viz');canvas.width=720;canvas.height=90;np.appendChild(canvas);
    var prog=h('div','appsb-progress');var fill=h('div','appsb-progress-fill');fill.style.width=(progress()*100)+'%';prog.appendChild(fill);
    prog.addEventListener('click',function(e){if(!cur)return;var r=prog.getBoundingClientRect();
      offset=cur.duration*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      if(playing)startPlayback();else renderMain();});
    np.appendChild(prog);
    var controls=h('div','appsb-controls');
    controls.appendChild(btn('⏮','appsb-icon-btn',function(){if(queue.prev()){offset=0;recordPlay(queue.current());startPlayback();}}));
    controls.appendChild(btn(playing?'⏸ Pause':'▶ Play','appsb-primary',function(){
      if(!queue.current()){playTrack(sortTracks(searchTracks(query,genre,mood),sortMode)[0]||TRACKS[0],TRACKS);return;}
      playing?pausePlayback():startPlayback();}));
    controls.appendChild(btn('⏭','appsb-icon-btn',function(){if(queue.next(false)){offset=0;recordPlay(queue.current());startPlayback();}}));
    controls.appendChild(btn('🔀 Shuffle '+(queue.isShuffle()?'On':'Off'),'appsb-small-btn',function(){queue.setShuffle(!queue.isShuffle());renderMain();}));
    controls.appendChild(btn('🔁 '+queue.repeatMode(),'appsb-small-btn',function(){
      queue.setRepeat(queue.repeatMode()==='off'?'all':queue.repeatMode()==='all'?'one':'off');renderMain();}));
    controls.appendChild(h('span','appsb-time appsb-muted',cur?formatTime(position())+' / '+formatTime(cur.duration):'0:00'));
    var vol=h('input','appsb-volume');vol.type='range';vol.min=0;vol.max=100;vol.value=80;
    vol.addEventListener('input',function(){if(master)master.gain.value=vol.value/100;});controls.appendChild(vol);
    np.appendChild(controls);
    var eq=h('div','appsb-eq');eq.appendChild(h('span','appsb-muted appsb-small','Equalizer:'));
    EQ_PRESETS.forEach(function(p){eq.appendChild(btn(p.name,'appsb-small-btn'+(eqName===p.name?' appsb-active':''),function(){
      eqName=p.name;set('music-eq',eqName);applyEq();renderMain();}));});
    np.appendChild(eq);main.appendChild(np);
    if(view==='library')renderLibrary();
    else if(view==='favorites'){main.appendChild(h('h3','appsb-sub','♥ Favorites'));
      var favs=favorites.map(trackById).filter(Boolean);
      if(!favs.length)main.appendChild(h('p','appsb-muted','Tap ♡ on any track.'));
      favs.forEach(function(t){main.appendChild(trackRow(t,favs));});}
    else if(view==='playlists')renderPlaylists();
    else if(view==='queue'){main.appendChild(h('h3','appsb-sub','Queue'));
      queue.items().forEach(function(t,i){var row=trackRow(t,queue.items());
        row.appendChild(btn('✕','appsb-icon-btn',function(e){e.stopPropagation();queue.removeAt(i);renderMain();}));
        if(i===queue.index())row.classList.add('appsb-active');main.appendChild(row);});
      if(!queue.items().length)main.appendChild(h('p','appsb-muted','Queue is empty.'));}
    else if(view==='stats'){var st=listeningStats(playHistory);
      main.appendChild(h('h3','appsb-sub','📊 Listening stats (this device)'));
      main.appendChild(h('p','',st.plays+' plays · '+formatTime(st.seconds)+' listened · top genre: '+(st.topGenre?genreById(st.topGenre).name:'—')));
      Object.keys(st.byGenre).forEach(function(g){main.appendChild(h('div','appsb-stat-row',genreById(g).name+': '+st.byGenre[g]));});
      main.appendChild(h('h3','appsb-sub','Recently played'));
      playHistory.slice(0,20).forEach(function(x){var t=trackById(x.id);if(t)main.appendChild(trackRow(t,[t]));});}
    drawVisualizer();}
  function renderLibrary(){var bar=h('div','appsb-toolbar');
    var search=h('input','appsb-search');search.placeholder='Search title, artist, mood…';search.value=query;
    search.addEventListener('input',function(){query=search.value;renderMain();var s=main.querySelector('.appsb-search');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}});
    bar.appendChild(search);
    var moods=['all'].concat(Array.from(new Set(TRACKS.map(function(t){return t.mood;}))).sort());
    var msel=h('select','appsb-select');moods.forEach(function(m){var o=h('option','',m);o.value=m;if(m===mood)o.selected=true;msel.appendChild(o);});
    msel.addEventListener('change',function(){mood=msel.value;renderMain();});bar.appendChild(msel);
    var ssel=h('select','appsb-select');['plays','title','artist','bpm','duration'].forEach(function(m){var o=h('option','',m);o.value=m;if(m===sortMode)o.selected=true;ssel.appendChild(o);});
    ssel.addEventListener('change',function(){sortMode=ssel.value;renderMain();});bar.appendChild(ssel);
    bar.appendChild(btn('▶ Play all','appsb-primary',function(){var list=sortTracks(searchTracks(query,genre,mood),sortMode);if(list.length)playTrack(list[0],list);}));
    main.appendChild(bar);
    var list=sortTracks(searchTracks(query,genre,mood),sortMode);
    main.appendChild(h('div','appsb-muted appsb-small',list.length+' tracks · '+formatTime(totalDuration(list))+' total'));
    list.slice(0,120).forEach(function(t){main.appendChild(trackRow(t,list));});
    if(list.length>120)main.appendChild(h('p','appsb-muted','Showing first 120 — refine search or genre.'));
    if(cur0()){main.appendChild(h('h3','appsb-sub','More like this'));
      recommendations(cur0(),6).forEach(function(t){main.appendChild(trackRow(t,[t]));});}
    function cur0(){return queue.current();}}
  function renderPlaylists(){main.appendChild(h('h3','appsb-sub','📃 Playlists'));
    var bar=h('div','appsb-toolbar');var name=h('input','appsb-search');name.placeholder='New playlist name';
    bar.appendChild(name);bar.appendChild(btn('+ Create','appsb-primary',function(){
      playlists.push(makePlaylist(name.value.trim()||'New Playlist'));set('music-playlists',playlists);renderMain();}));
    main.appendChild(bar);
    if(!playlists.length)main.appendChild(h('p','appsb-muted','No playlists yet.'));
    playlists.forEach(function(pl,pi){var card=h('div','appsb-card');
      card.appendChild(h('div','appsb-card-title',pl.name));
      card.appendChild(h('div','appsb-muted appsb-small',pl.trackIds.length+' tracks · '+formatTime(playlistDuration(pl))));
      var row=h('div','appsb-toolbar');
      row.appendChild(btn('▶ Play','appsb-primary',function(){var ts=playlistTracks(pl);if(ts.length)playTrack(ts[0],ts);}));
      row.appendChild(btn('＋ Add current','',function(){var c=queue.current();if(c&&pl.trackIds.indexOf(c.id)<0){pl.trackIds.push(c.id);set('music-playlists',playlists);renderMain();}}));
      row.appendChild(btn('＋ Add favorites','',function(){favorites.forEach(function(id){if(pl.trackIds.indexOf(id)<0)pl.trackIds.push(id);});set('music-playlists',playlists);renderMain();}));
      row.appendChild(btn('🗑','appsb-danger',function(){playlists.splice(pi,1);set('music-playlists',playlists);renderMain();}));
      card.appendChild(row);
      playlistTracks(pl).slice(0,30).forEach(function(t){card.appendChild(trackRow(t,playlistTracks(pl)));});
      main.appendChild(card);});}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){pausePlayback();if(raf)cancelAnimationFrame(raf);if(audio)audio.close();el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Music=Module;WBP.registerApp({id:'music',name:'Music',icon:'🎵',category:'Entertainment',open:open});}
})();

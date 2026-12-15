(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});
  var SAMURAI_DATA={
  SONGS: [
    {
      id: "song-1",
      title: "Blade of Dawn",
      artist: "Sakura FM",
      bpm: 92,
      rootMidi: 45,
      scale: "harmonicMinor",
      bars: 16,
      seed: 1000,
      density: 0.45,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 1,
      genre: "taiko-fusion",
      desc: "92 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-2",
      title: "Neon Ronin",
      artist: "Madame Volt",
      bpm: 99,
      rootMidi: 50,
      scale: "dorian",
      bars: 20,
      seed: 1137,
      density: 0.52,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 1,
      genre: "chiptune",
      desc: "99 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-3",
      title: "Rain on Steel",
      artist: "Master Glitch",
      bpm: 106,
      rootMidi: 55,
      scale: "harmonicMinor",
      bars: 24,
      seed: 1274,
      density: 0.59,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 1,
      genre: "drum & blade",
      desc: "106 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-4",
      title: "Sakura Circuit",
      artist: "Blade Runnerz",
      bpm: 113,
      rootMidi: 60,
      scale: "dorian",
      bars: 28,
      seed: 1411,
      density: 0.66,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 1,
      genre: "taiko-fusion",
      desc: "113 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-5",
      title: "Midnight Dojo",
      artist: "The Ronin Club",
      bpm: 120,
      rootMidi: 49,
      scale: "dorian",
      bars: 32,
      seed: 1548,
      density: 0.73,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 1,
      genre: "synthwave",
      desc: "120 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-6",
      title: "Electric Shogun",
      artist: "Sakura FM",
      bpm: 127,
      rootMidi: 54,
      scale: "pentatonicMinor",
      bars: 16,
      seed: 1685,
      density: 0.8,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 1,
      genre: "lo-fi duel",
      desc: "127 BPM rain-soaked groove in in-sen."
    },
    {
      id: "song-7",
      title: "Paper Lanterns",
      artist: "DJ Shogun",
      bpm: 134,
      rootMidi: 59,
      scale: "inSen",
      bars: 20,
      seed: 1822,
      density: 0.87,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 1,
      genre: "taiko-fusion",
      desc: "134 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-8",
      title: "Thunder Katana",
      artist: "Madame Volt",
      bpm: 141,
      rootMidi: 48,
      scale: "harmonicMinor",
      bars: 24,
      seed: 1959,
      density: 0.94,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 1,
      genre: "lo-fi duel",
      desc: "141 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-9",
      title: "Ghost in the Arcade",
      artist: "Sakura FM",
      bpm: 148,
      rootMidi: 53,
      scale: "dorian",
      bars: 28,
      seed: 2096,
      density: 1.01,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 2,
      genre: "synthwave",
      desc: "148 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-10",
      title: "Vermilion Sky",
      artist: "Master Glitch",
      bpm: 155,
      rootMidi: 58,
      scale: "dorian",
      bars: 32,
      seed: 2233,
      density: 0.45,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 2,
      genre: "synthwave",
      desc: "155 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-11",
      title: "Silk and Static",
      artist: "Blade Runnerz",
      bpm: 162,
      rootMidi: 47,
      scale: "dorian",
      bars: 16,
      seed: 2370,
      density: 0.52,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 2,
      genre: "lo-fi duel",
      desc: "162 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-12",
      title: "Dragon Frequency",
      artist: "The Ronin Club",
      bpm: 169,
      rootMidi: 52,
      scale: "hirajoshi",
      bars: 20,
      seed: 2507,
      density: 0.59,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 2,
      genre: "taiko-fusion",
      desc: "169 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-13",
      title: "Moonlit Duel",
      artist: "Madame Volt",
      bpm: 176,
      rootMidi: 57,
      scale: "dorian",
      bars: 24,
      seed: 2644,
      density: 0.66,
      swing: 0.0,
      energy: 0.52,
      unlockLevel: 2,
      genre: "taiko-fusion",
      desc: "176 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-14",
      title: "Chrome Blossom",
      artist: "KAIJU-9",
      bpm: 95,
      rootMidi: 46,
      scale: "harmonicMinor",
      bars: 28,
      seed: 2781,
      density: 0.73,
      swing: 0.04,
      energy: 0.58,
      unlockLevel: 2,
      genre: "drum & blade",
      desc: "95 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-15",
      title: "Storm Petal",
      artist: "Madame Volt",
      bpm: 102,
      rootMidi: 51,
      scale: "harmonicMinor",
      bars: 32,
      seed: 2918,
      density: 0.8,
      swing: 0.08,
      energy: 0.64,
      unlockLevel: 2,
      genre: "electro-koto",
      desc: "102 BPM rain-soaked groove in in-sen."
    },
    {
      id: "song-16",
      title: "Laser Bushido",
      artist: "DJ Shogun",
      bpm: 109,
      rootMidi: 56,
      scale: "pentatonicMinor",
      bars: 16,
      seed: 3055,
      density: 0.87,
      swing: 0.12,
      energy: 0.7,
      unlockLevel: 2,
      genre: "drum & blade",
      desc: "109 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-17",
      title: "Velvet Shuriken",
      artist: "DJ Shogun",
      bpm: 116,
      rootMidi: 45,
      scale: "phrygian",
      bars: 20,
      seed: 3192,
      density: 0.94,
      swing: 0.0,
      energy: 0.76,
      unlockLevel: 3,
      genre: "synthwave",
      desc: "116 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-18",
      title: "Analog Samurai",
      artist: "Sakura FM",
      bpm: 123,
      rootMidi: 50,
      scale: "phrygian",
      bars: 24,
      seed: 3329,
      density: 1.01,
      swing: 0.04,
      energy: 0.82,
      unlockLevel: 3,
      genre: "lo-fi duel",
      desc: "123 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-19",
      title: "Pulse of Edo",
      artist: "The Ronin Club",
      bpm: 130,
      rootMidi: 55,
      scale: "phrygian",
      bars: 28,
      seed: 3466,
      density: 0.45,
      swing: 0.08,
      energy: 0.88,
      unlockLevel: 3,
      genre: "electro-koto",
      desc: "130 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-20",
      title: "Synthwave Seppuku",
      artist: "Neon Kitsune",
      bpm: 137,
      rootMidi: 60,
      scale: "dorian",
      bars: 32,
      seed: 3603,
      density: 0.52,
      swing: 0.12,
      energy: 0.94,
      unlockLevel: 3,
      genre: "drum & blade",
      desc: "137 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-21",
      title: "Bamboo Bassline",
      artist: "The Ronin Club",
      bpm: 144,
      rootMidi: 49,
      scale: "inSen",
      bars: 16,
      seed: 3740,
      density: 0.59,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 3,
      genre: "electro-koto",
      desc: "144 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-22",
      title: "Ultraviolet Blade",
      artist: "Madame Volt",
      bpm: 151,
      rootMidi: 54,
      scale: "hirajoshi",
      bars: 20,
      seed: 3877,
      density: 0.66,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 3,
      genre: "taiko-fusion",
      desc: "151 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-23",
      title: "Night Market Ninja",
      artist: "Master Glitch",
      bpm: 158,
      rootMidi: 59,
      scale: "hirajoshi",
      bars: 24,
      seed: 4014,
      density: 0.73,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 3,
      genre: "electro-koto",
      desc: "158 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-24",
      title: "Plasma Kimono",
      artist: "Neon Kitsune",
      bpm: 165,
      rootMidi: 48,
      scale: "hirajoshi",
      bars: 28,
      seed: 4151,
      density: 0.8,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 3,
      genre: "electro-koto",
      desc: "165 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-25",
      title: "Echo of Tsushima",
      artist: "KAIJU-9",
      bpm: 172,
      rootMidi: 53,
      scale: "dorian",
      bars: 32,
      seed: 4288,
      density: 0.87,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 4,
      genre: "chiptune",
      desc: "172 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-26",
      title: "Digital Daimyo",
      artist: "Neon Kitsune",
      bpm: 179,
      rootMidi: 58,
      scale: "harmonicMinor",
      bars: 16,
      seed: 4425,
      density: 0.94,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 4,
      genre: "lo-fi duel",
      desc: "179 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-27",
      title: "Frozen Lightning",
      artist: "Blade Runnerz",
      bpm: 98,
      rootMidi: 47,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 4562,
      density: 1.01,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 4,
      genre: "chiptune",
      desc: "98 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-28",
      title: "Crimson Circuitry",
      artist: "Blade Runnerz",
      bpm: 105,
      rootMidi: 52,
      scale: "dorian",
      bars: 24,
      seed: 4699,
      density: 0.45,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 4,
      genre: "synthwave",
      desc: "105 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-29",
      title: "Whispering Steel",
      artist: "Sakura FM",
      bpm: 112,
      rootMidi: 57,
      scale: "inSen",
      bars: 28,
      seed: 4836,
      density: 0.52,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 4,
      genre: "chiptune",
      desc: "112 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-30",
      title: "Hologram Ronin",
      artist: "Madame Volt",
      bpm: 119,
      rootMidi: 46,
      scale: "hirajoshi",
      bars: 32,
      seed: 4973,
      density: 0.59,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 4,
      genre: "taiko-fusion",
      desc: "119 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-31",
      title: "Blade of Dawn II",
      artist: "KAIJU-9",
      bpm: 126,
      rootMidi: 51,
      scale: "hirajoshi",
      bars: 16,
      seed: 5110,
      density: 0.66,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 4,
      genre: "lo-fi duel",
      desc: "126 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-32",
      title: "Neon Ronin II",
      artist: "Madame Volt",
      bpm: 133,
      rootMidi: 56,
      scale: "phrygian",
      bars: 20,
      seed: 5247,
      density: 0.73,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 4,
      genre: "taiko-fusion",
      desc: "133 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-33",
      title: "Rain on Steel II",
      artist: "DJ Shogun",
      bpm: 140,
      rootMidi: 45,
      scale: "hirajoshi",
      bars: 24,
      seed: 5384,
      density: 0.8,
      swing: 0.0,
      energy: 0.52,
      unlockLevel: 5,
      genre: "chiptune",
      desc: "140 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-34",
      title: "Sakura Circuit II",
      artist: "Master Glitch",
      bpm: 147,
      rootMidi: 50,
      scale: "dorian",
      bars: 28,
      seed: 5521,
      density: 0.87,
      swing: 0.04,
      energy: 0.58,
      unlockLevel: 5,
      genre: "chiptune",
      desc: "147 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-35",
      title: "Midnight Dojo II",
      artist: "Blade Runnerz",
      bpm: 154,
      rootMidi: 55,
      scale: "hirajoshi",
      bars: 32,
      seed: 5658,
      density: 0.94,
      swing: 0.08,
      energy: 0.64,
      unlockLevel: 5,
      genre: "drum & blade",
      desc: "154 BPM rain-soaked groove in in-sen."
    },
    {
      id: "song-36",
      title: "Electric Shogun II",
      artist: "Sakura FM",
      bpm: 161,
      rootMidi: 60,
      scale: "phrygian",
      bars: 16,
      seed: 5795,
      density: 1.01,
      swing: 0.12,
      energy: 0.7,
      unlockLevel: 5,
      genre: "taiko-fusion",
      desc: "161 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-37",
      title: "Paper Lanterns II",
      artist: "KAIJU-9",
      bpm: 168,
      rootMidi: 49,
      scale: "dorian",
      bars: 20,
      seed: 5932,
      density: 0.45,
      swing: 0.0,
      energy: 0.76,
      unlockLevel: 5,
      genre: "drum & blade",
      desc: "168 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-38",
      title: "Thunder Katana II",
      artist: "Madame Volt",
      bpm: 175,
      rootMidi: 54,
      scale: "phrygian",
      bars: 24,
      seed: 6069,
      density: 0.52,
      swing: 0.04,
      energy: 0.82,
      unlockLevel: 5,
      genre: "chiptune",
      desc: "175 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-39",
      title: "Ghost in the Arcade II",
      artist: "KAIJU-9",
      bpm: 94,
      rootMidi: 59,
      scale: "phrygian",
      bars: 28,
      seed: 6206,
      density: 0.59,
      swing: 0.08,
      energy: 0.88,
      unlockLevel: 5,
      genre: "chiptune",
      desc: "94 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-40",
      title: "Vermilion Sky II",
      artist: "Sakura FM",
      bpm: 101,
      rootMidi: 48,
      scale: "phrygian",
      bars: 32,
      seed: 6343,
      density: 0.66,
      swing: 0.12,
      energy: 0.94,
      unlockLevel: 5,
      genre: "electro-koto",
      desc: "101 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-41",
      title: "Silk and Static II",
      artist: "The Ronin Club",
      bpm: 108,
      rootMidi: 53,
      scale: "dorian",
      bars: 16,
      seed: 6480,
      density: 0.73,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 6,
      genre: "drum & blade",
      desc: "108 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-42",
      title: "Dragon Frequency II",
      artist: "DJ Shogun",
      bpm: 115,
      rootMidi: 58,
      scale: "harmonicMinor",
      bars: 20,
      seed: 6617,
      density: 0.8,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 6,
      genre: "synthwave",
      desc: "115 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-43",
      title: "Moonlit Duel II",
      artist: "Neon Kitsune",
      bpm: 122,
      rootMidi: 47,
      scale: "phrygian",
      bars: 24,
      seed: 6754,
      density: 0.87,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 6,
      genre: "electro-koto",
      desc: "122 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-44",
      title: "Chrome Blossom II",
      artist: "The Ronin Club",
      bpm: 129,
      rootMidi: 52,
      scale: "pentatonicMinor",
      bars: 28,
      seed: 6891,
      density: 0.94,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 6,
      genre: "synthwave",
      desc: "129 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-45",
      title: "Storm Petal II",
      artist: "Madame Volt",
      bpm: 136,
      rootMidi: 57,
      scale: "dorian",
      bars: 32,
      seed: 7028,
      density: 1.01,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 6,
      genre: "taiko-fusion",
      desc: "136 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-46",
      title: "Laser Bushido II",
      artist: "KAIJU-9",
      bpm: 143,
      rootMidi: 46,
      scale: "phrygian",
      bars: 16,
      seed: 7165,
      density: 0.45,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 6,
      genre: "electro-koto",
      desc: "143 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-47",
      title: "Velvet Shuriken II",
      artist: "Neon Kitsune",
      bpm: 150,
      rootMidi: 51,
      scale: "dorian",
      bars: 20,
      seed: 7302,
      density: 0.52,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 6,
      genre: "taiko-fusion",
      desc: "150 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-48",
      title: "Analog Samurai II",
      artist: "Blade Runnerz",
      bpm: 157,
      rootMidi: 56,
      scale: "inSen",
      bars: 24,
      seed: 7439,
      density: 0.59,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 6,
      genre: "chiptune",
      desc: "157 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-49",
      title: "Pulse of Edo II",
      artist: "KAIJU-9",
      bpm: 164,
      rootMidi: 45,
      scale: "dorian",
      bars: 28,
      seed: 7576,
      density: 0.66,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 7,
      genre: "taiko-fusion",
      desc: "164 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-50",
      title: "Synthwave Seppuku II",
      artist: "DJ Shogun",
      bpm: 171,
      rootMidi: 50,
      scale: "dorian",
      bars: 32,
      seed: 7713,
      density: 0.73,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 7,
      genre: "drum & blade",
      desc: "171 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-51",
      title: "Bamboo Bassline II",
      artist: "Neon Kitsune",
      bpm: 178,
      rootMidi: 55,
      scale: "pentatonicMinor",
      bars: 16,
      seed: 7850,
      density: 0.8,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 7,
      genre: "electro-koto",
      desc: "178 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-52",
      title: "Ultraviolet Blade II",
      artist: "Master Glitch",
      bpm: 97,
      rootMidi: 60,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 7987,
      density: 0.87,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 7,
      genre: "electro-koto",
      desc: "97 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-53",
      title: "Night Market Ninja II",
      artist: "Neon Kitsune",
      bpm: 104,
      rootMidi: 49,
      scale: "phrygian",
      bars: 24,
      seed: 8124,
      density: 0.94,
      swing: 0.0,
      energy: 0.52,
      unlockLevel: 7,
      genre: "electro-koto",
      desc: "104 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-54",
      title: "Plasma Kimono II",
      artist: "Blade Runnerz",
      bpm: 111,
      rootMidi: 54,
      scale: "harmonicMinor",
      bars: 28,
      seed: 8261,
      density: 1.01,
      swing: 0.04,
      energy: 0.58,
      unlockLevel: 7,
      genre: "chiptune",
      desc: "111 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-55",
      title: "Echo of Tsushima II",
      artist: "Blade Runnerz",
      bpm: 118,
      rootMidi: 59,
      scale: "hirajoshi",
      bars: 32,
      seed: 8398,
      density: 0.45,
      swing: 0.08,
      energy: 0.64,
      unlockLevel: 7,
      genre: "synthwave",
      desc: "118 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-56",
      title: "Digital Daimyo II",
      artist: "The Ronin Club",
      bpm: 125,
      rootMidi: 48,
      scale: "inSen",
      bars: 16,
      seed: 8535,
      density: 0.52,
      swing: 0.12,
      energy: 0.7,
      unlockLevel: 7,
      genre: "lo-fi duel",
      desc: "125 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-57",
      title: "Frozen Lightning II",
      artist: "Blade Runnerz",
      bpm: 132,
      rootMidi: 53,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 8672,
      density: 0.59,
      swing: 0.0,
      energy: 0.76,
      unlockLevel: 8,
      genre: "chiptune",
      desc: "132 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-58",
      title: "Crimson Circuitry II",
      artist: "Neon Kitsune",
      bpm: 139,
      rootMidi: 58,
      scale: "harmonicMinor",
      bars: 24,
      seed: 8809,
      density: 0.66,
      swing: 0.04,
      energy: 0.82,
      unlockLevel: 8,
      genre: "chiptune",
      desc: "139 BPM rain-soaked groove in in-sen."
    },
    {
      id: "song-59",
      title: "Whispering Steel II",
      artist: "Blade Runnerz",
      bpm: 146,
      rootMidi: 47,
      scale: "inSen",
      bars: 28,
      seed: 8946,
      density: 0.73,
      swing: 0.08,
      energy: 0.88,
      unlockLevel: 8,
      genre: "chiptune",
      desc: "146 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-60",
      title: "Hologram Ronin II",
      artist: "Madame Volt",
      bpm: 153,
      rootMidi: 52,
      scale: "pentatonicMinor",
      bars: 32,
      seed: 9083,
      density: 0.8,
      swing: 0.12,
      energy: 0.94,
      unlockLevel: 8,
      genre: "chiptune",
      desc: "153 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-61",
      title: "Blade of Dawn III",
      artist: "DJ Shogun",
      bpm: 160,
      rootMidi: 57,
      scale: "harmonicMinor",
      bars: 16,
      seed: 9220,
      density: 0.87,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 8,
      genre: "electro-koto",
      desc: "160 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-62",
      title: "Neon Ronin III",
      artist: "Blade Runnerz",
      bpm: 167,
      rootMidi: 46,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 9357,
      density: 0.94,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 8,
      genre: "chiptune",
      desc: "167 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-63",
      title: "Rain on Steel III",
      artist: "Sakura FM",
      bpm: 174,
      rootMidi: 51,
      scale: "phrygian",
      bars: 24,
      seed: 9494,
      density: 1.01,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 8,
      genre: "synthwave",
      desc: "174 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-64",
      title: "Sakura Circuit III",
      artist: "Blade Runnerz",
      bpm: 93,
      rootMidi: 56,
      scale: "inSen",
      bars: 28,
      seed: 9631,
      density: 0.45,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 8,
      genre: "drum & blade",
      desc: "93 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-65",
      title: "Midnight Dojo III",
      artist: "Madame Volt",
      bpm: 100,
      rootMidi: 45,
      scale: "dorian",
      bars: 32,
      seed: 9768,
      density: 0.52,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 9,
      genre: "synthwave",
      desc: "100 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-66",
      title: "Electric Shogun III",
      artist: "Master Glitch",
      bpm: 107,
      rootMidi: 50,
      scale: "pentatonicMinor",
      bars: 16,
      seed: 9905,
      density: 0.59,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 9,
      genre: "drum & blade",
      desc: "107 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-67",
      title: "Paper Lanterns III",
      artist: "Madame Volt",
      bpm: 114,
      rootMidi: 55,
      scale: "harmonicMinor",
      bars: 20,
      seed: 10042,
      density: 0.66,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 9,
      genre: "synthwave",
      desc: "114 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-68",
      title: "Thunder Katana III",
      artist: "Blade Runnerz",
      bpm: 121,
      rootMidi: 60,
      scale: "pentatonicMinor",
      bars: 24,
      seed: 10179,
      density: 0.73,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 9,
      genre: "synthwave",
      desc: "121 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-69",
      title: "Ghost in the Arcade III",
      artist: "Master Glitch",
      bpm: 128,
      rootMidi: 49,
      scale: "dorian",
      bars: 28,
      seed: 10316,
      density: 0.8,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 9,
      genre: "synthwave",
      desc: "128 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-70",
      title: "Vermilion Sky III",
      artist: "Neon Kitsune",
      bpm: 135,
      rootMidi: 54,
      scale: "dorian",
      bars: 32,
      seed: 10453,
      density: 0.87,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 9,
      genre: "lo-fi duel",
      desc: "135 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-71",
      title: "Silk and Static III",
      artist: "Sakura FM",
      bpm: 142,
      rootMidi: 59,
      scale: "pentatonicMinor",
      bars: 16,
      seed: 10590,
      density: 0.94,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 9,
      genre: "lo-fi duel",
      desc: "142 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-72",
      title: "Dragon Frequency III",
      artist: "DJ Shogun",
      bpm: 149,
      rootMidi: 48,
      scale: "hirajoshi",
      bars: 20,
      seed: 10727,
      density: 1.01,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 9,
      genre: "synthwave",
      desc: "149 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-73",
      title: "Moonlit Duel III",
      artist: "KAIJU-9",
      bpm: 156,
      rootMidi: 53,
      scale: "pentatonicMinor",
      bars: 24,
      seed: 10864,
      density: 0.45,
      swing: 0.0,
      energy: 0.52,
      unlockLevel: 10,
      genre: "electro-koto",
      desc: "156 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-74",
      title: "Chrome Blossom III",
      artist: "KAIJU-9",
      bpm: 163,
      rootMidi: 58,
      scale: "hirajoshi",
      bars: 28,
      seed: 11001,
      density: 0.52,
      swing: 0.04,
      energy: 0.58,
      unlockLevel: 10,
      genre: "drum & blade",
      desc: "163 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-75",
      title: "Storm Petal III",
      artist: "KAIJU-9",
      bpm: 170,
      rootMidi: 47,
      scale: "dorian",
      bars: 32,
      seed: 11138,
      density: 0.59,
      swing: 0.08,
      energy: 0.64,
      unlockLevel: 10,
      genre: "electro-koto",
      desc: "170 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-76",
      title: "Laser Bushido III",
      artist: "Neon Kitsune",
      bpm: 177,
      rootMidi: 52,
      scale: "phrygian",
      bars: 16,
      seed: 11275,
      density: 0.66,
      swing: 0.12,
      energy: 0.7,
      unlockLevel: 10,
      genre: "synthwave",
      desc: "177 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-77",
      title: "Velvet Shuriken III",
      artist: "Sakura FM",
      bpm: 96,
      rootMidi: 57,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 11412,
      density: 0.73,
      swing: 0.0,
      energy: 0.76,
      unlockLevel: 10,
      genre: "electro-koto",
      desc: "96 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-78",
      title: "Analog Samurai III",
      artist: "Neon Kitsune",
      bpm: 103,
      rootMidi: 46,
      scale: "dorian",
      bars: 24,
      seed: 11549,
      density: 0.8,
      swing: 0.04,
      energy: 0.82,
      unlockLevel: 10,
      genre: "lo-fi duel",
      desc: "103 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-79",
      title: "Pulse of Edo III",
      artist: "KAIJU-9",
      bpm: 110,
      rootMidi: 51,
      scale: "dorian",
      bars: 28,
      seed: 11686,
      density: 0.87,
      swing: 0.08,
      energy: 0.88,
      unlockLevel: 10,
      genre: "electro-koto",
      desc: "110 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-80",
      title: "Synthwave Seppuku III",
      artist: "Madame Volt",
      bpm: 117,
      rootMidi: 56,
      scale: "inSen",
      bars: 32,
      seed: 11823,
      density: 0.94,
      swing: 0.12,
      energy: 0.94,
      unlockLevel: 10,
      genre: "electro-koto",
      desc: "117 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-81",
      title: "Bamboo Bassline III",
      artist: "Master Glitch",
      bpm: 124,
      rootMidi: 45,
      scale: "hirajoshi",
      bars: 16,
      seed: 11960,
      density: 1.01,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 11,
      genre: "chiptune",
      desc: "124 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-82",
      title: "Ultraviolet Blade III",
      artist: "Blade Runnerz",
      bpm: 131,
      rootMidi: 50,
      scale: "pentatonicMinor",
      bars: 20,
      seed: 12097,
      density: 0.45,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 11,
      genre: "electro-koto",
      desc: "131 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-83",
      title: "Night Market Ninja III",
      artist: "Madame Volt",
      bpm: 138,
      rootMidi: 55,
      scale: "phrygian",
      bars: 24,
      seed: 12234,
      density: 0.52,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 11,
      genre: "taiko-fusion",
      desc: "138 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-84",
      title: "Plasma Kimono III",
      artist: "Neon Kitsune",
      bpm: 145,
      rootMidi: 60,
      scale: "inSen",
      bars: 28,
      seed: 12371,
      density: 0.59,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 11,
      genre: "lo-fi duel",
      desc: "145 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-85",
      title: "Echo of Tsushima III",
      artist: "KAIJU-9",
      bpm: 152,
      rootMidi: 49,
      scale: "dorian",
      bars: 32,
      seed: 12508,
      density: 0.66,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 11,
      genre: "chiptune",
      desc: "152 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-86",
      title: "Digital Daimyo III",
      artist: "KAIJU-9",
      bpm: 159,
      rootMidi: 54,
      scale: "inSen",
      bars: 16,
      seed: 12645,
      density: 0.73,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 11,
      genre: "chiptune",
      desc: "159 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-87",
      title: "Frozen Lightning III",
      artist: "Madame Volt",
      bpm: 166,
      rootMidi: 59,
      scale: "dorian",
      bars: 20,
      seed: 12782,
      density: 0.8,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 11,
      genre: "electro-koto",
      desc: "166 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-88",
      title: "Crimson Circuitry III",
      artist: "Blade Runnerz",
      bpm: 173,
      rootMidi: 48,
      scale: "pentatonicMinor",
      bars: 24,
      seed: 12919,
      density: 0.87,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 11,
      genre: "synthwave",
      desc: "173 BPM rain-soaked groove in in-sen."
    },
    {
      id: "song-89",
      title: "Whispering Steel III",
      artist: "Sakura FM",
      bpm: 92,
      rootMidi: 53,
      scale: "hirajoshi",
      bars: 28,
      seed: 13056,
      density: 0.94,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 12,
      genre: "taiko-fusion",
      desc: "92 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-90",
      title: "Hologram Ronin III",
      artist: "Blade Runnerz",
      bpm: 99,
      rootMidi: 58,
      scale: "dorian",
      bars: 32,
      seed: 13193,
      density: 1.01,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 12,
      genre: "drum & blade",
      desc: "99 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-91",
      title: "Blade of Dawn IV",
      artist: "Blade Runnerz",
      bpm: 106,
      rootMidi: 47,
      scale: "dorian",
      bars: 16,
      seed: 13330,
      density: 0.45,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 12,
      genre: "drum & blade",
      desc: "106 BPM arcade boss theme in minor pentatonic."
    },
    {
      id: "song-92",
      title: "Neon Ronin IV",
      artist: "Madame Volt",
      bpm: 113,
      rootMidi: 52,
      scale: "phrygian",
      bars: 20,
      seed: 13467,
      density: 0.52,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 12,
      genre: "synthwave",
      desc: "113 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-93",
      title: "Rain on Steel IV",
      artist: "Neon Kitsune",
      bpm: 120,
      rootMidi: 57,
      scale: "dorian",
      bars: 24,
      seed: 13604,
      density: 0.59,
      swing: 0.0,
      energy: 0.52,
      unlockLevel: 12,
      genre: "synthwave",
      desc: "120 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-94",
      title: "Sakura Circuit IV",
      artist: "The Ronin Club",
      bpm: 127,
      rootMidi: 46,
      scale: "pentatonicMinor",
      bars: 28,
      seed: 13741,
      density: 0.66,
      swing: 0.04,
      energy: 0.58,
      unlockLevel: 12,
      genre: "taiko-fusion",
      desc: "127 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-95",
      title: "Midnight Dojo IV",
      artist: "KAIJU-9",
      bpm: 134,
      rootMidi: 51,
      scale: "inSen",
      bars: 32,
      seed: 13878,
      density: 0.73,
      swing: 0.08,
      energy: 0.64,
      unlockLevel: 12,
      genre: "drum & blade",
      desc: "134 BPM arcade boss theme in in-sen."
    },
    {
      id: "song-96",
      title: "Electric Shogun IV",
      artist: "DJ Shogun",
      bpm: 141,
      rootMidi: 56,
      scale: "hirajoshi",
      bars: 16,
      seed: 14015,
      density: 0.8,
      swing: 0.12,
      energy: 0.7,
      unlockLevel: 12,
      genre: "synthwave",
      desc: "141 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-97",
      title: "Paper Lanterns IV",
      artist: "DJ Shogun",
      bpm: 148,
      rootMidi: 45,
      scale: "hirajoshi",
      bars: 20,
      seed: 14152,
      density: 0.87,
      swing: 0.0,
      energy: 0.76,
      unlockLevel: 13,
      genre: "lo-fi duel",
      desc: "148 BPM neon duel anthem in in-sen."
    },
    {
      id: "song-98",
      title: "Thunder Katana IV",
      artist: "Sakura FM",
      bpm: 155,
      rootMidi: 50,
      scale: "harmonicMinor",
      bars: 24,
      seed: 14289,
      density: 0.94,
      swing: 0.04,
      energy: 0.82,
      unlockLevel: 13,
      genre: "electro-koto",
      desc: "155 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-99",
      title: "Ghost in the Arcade IV",
      artist: "Sakura FM",
      bpm: 162,
      rootMidi: 55,
      scale: "pentatonicMinor",
      bars: 28,
      seed: 14426,
      density: 1.01,
      swing: 0.08,
      energy: 0.88,
      unlockLevel: 13,
      genre: "chiptune",
      desc: "162 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-100",
      title: "Vermilion Sky IV",
      artist: "Blade Runnerz",
      bpm: 169,
      rootMidi: 60,
      scale: "pentatonicMinor",
      bars: 32,
      seed: 14563,
      density: 0.45,
      swing: 0.12,
      energy: 0.94,
      unlockLevel: 13,
      genre: "chiptune",
      desc: "169 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-101",
      title: "Silk and Static IV",
      artist: "Sakura FM",
      bpm: 176,
      rootMidi: 49,
      scale: "dorian",
      bars: 16,
      seed: 14700,
      density: 0.52,
      swing: 0.0,
      energy: 0.4,
      unlockLevel: 13,
      genre: "drum & blade",
      desc: "176 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-102",
      title: "Dragon Frequency IV",
      artist: "Madame Volt",
      bpm: 95,
      rootMidi: 54,
      scale: "inSen",
      bars: 20,
      seed: 14837,
      density: 0.59,
      swing: 0.04,
      energy: 0.46,
      unlockLevel: 13,
      genre: "synthwave",
      desc: "95 BPM neon duel anthem in minor pentatonic."
    },
    {
      id: "song-103",
      title: "Moonlit Duel IV",
      artist: "The Ronin Club",
      bpm: 102,
      rootMidi: 59,
      scale: "pentatonicMinor",
      bars: 24,
      seed: 14974,
      density: 0.66,
      swing: 0.08,
      energy: 0.52,
      unlockLevel: 13,
      genre: "synthwave",
      desc: "102 BPM lantern festival banger in in-sen."
    },
    {
      id: "song-104",
      title: "Chrome Blossom IV",
      artist: "KAIJU-9",
      bpm: 109,
      rootMidi: 48,
      scale: "inSen",
      bars: 28,
      seed: 15111,
      density: 0.73,
      swing: 0.12,
      energy: 0.58,
      unlockLevel: 13,
      genre: "taiko-fusion",
      desc: "109 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-105",
      title: "Storm Petal IV",
      artist: "Master Glitch",
      bpm: 116,
      rootMidi: 53,
      scale: "inSen",
      bars: 32,
      seed: 15248,
      density: 0.8,
      swing: 0.0,
      energy: 0.64,
      unlockLevel: 14,
      genre: "synthwave",
      desc: "116 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-106",
      title: "Laser Bushido IV",
      artist: "Master Glitch",
      bpm: 123,
      rootMidi: 58,
      scale: "phrygian",
      bars: 16,
      seed: 15385,
      density: 0.87,
      swing: 0.04,
      energy: 0.7,
      unlockLevel: 14,
      genre: "taiko-fusion",
      desc: "123 BPM neon duel anthem in hirajoshi."
    },
    {
      id: "song-107",
      title: "Velvet Shuriken IV",
      artist: "Madame Volt",
      bpm: 130,
      rootMidi: 47,
      scale: "hirajoshi",
      bars: 20,
      seed: 15522,
      density: 0.94,
      swing: 0.08,
      energy: 0.76,
      unlockLevel: 14,
      genre: "drum & blade",
      desc: "130 BPM rain-soaked groove in hirajoshi."
    },
    {
      id: "song-108",
      title: "Analog Samurai IV",
      artist: "Master Glitch",
      bpm: 137,
      rootMidi: 52,
      scale: "hirajoshi",
      bars: 24,
      seed: 15659,
      density: 1.01,
      swing: 0.12,
      energy: 0.82,
      unlockLevel: 14,
      genre: "synthwave",
      desc: "137 BPM arcade boss theme in hirajoshi."
    },
    {
      id: "song-109",
      title: "Pulse of Edo IV",
      artist: "Sakura FM",
      bpm: 144,
      rootMidi: 57,
      scale: "hirajoshi",
      bars: 28,
      seed: 15796,
      density: 0.45,
      swing: 0.0,
      energy: 0.88,
      unlockLevel: 14,
      genre: "taiko-fusion",
      desc: "144 BPM lantern festival banger in minor pentatonic."
    },
    {
      id: "song-110",
      title: "Synthwave Seppuku IV",
      artist: "Sakura FM",
      bpm: 151,
      rootMidi: 46,
      scale: "pentatonicMinor",
      bars: 32,
      seed: 15933,
      density: 0.52,
      swing: 0.04,
      energy: 0.94,
      unlockLevel: 14,
      genre: "chiptune",
      desc: "151 BPM lantern festival banger in hirajoshi."
    },
    {
      id: "song-111",
      title: "Bamboo Bassline IV",
      artist: "The Ronin Club",
      bpm: 158,
      rootMidi: 51,
      scale: "inSen",
      bars: 16,
      seed: 16070,
      density: 0.59,
      swing: 0.08,
      energy: 0.4,
      unlockLevel: 14,
      genre: "taiko-fusion",
      desc: "158 BPM rain-soaked groove in minor pentatonic."
    },
    {
      id: "song-112",
      title: "Ultraviolet Blade IV",
      artist: "The Ronin Club",
      bpm: 165,
      rootMidi: 56,
      scale: "inSen",
      bars: 20,
      seed: 16207,
      density: 0.66,
      swing: 0.12,
      energy: 0.46,
      unlockLevel: 14,
      genre: "taiko-fusion",
      desc: "165 BPM arcade boss theme in in-sen."
    },
  ],
  PATTERNS: [
    {
      id: "pattern-1",
      name: "Serpent 1",
      steps: ["up", "down", "left", "right"],
      rhythm: [0.5, 0.5, 0.5, 1],
      difficulty: 1,
      points: 40
    },
    {
      id: "pattern-2",
      name: "Windmill 2",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [1, 1, 0.5, 1.5, 2],
      difficulty: 2,
      points: 50
    },
    {
      id: "pattern-3",
      name: "River Flow 3",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1, 2, 0.5, 0.5, 1],
      difficulty: 3,
      points: 60
    },
    {
      id: "pattern-4",
      name: "Dragon Tail 4",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [0.5, 1.5, 1, 2, 1.5, 1.5, 1],
      difficulty: 4,
      points: 70
    },
    {
      id: "pattern-5",
      name: "Sparrow Dance 5",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1, 1.5, 1.5, 2, 0.5, 1, 1, 2],
      difficulty: 5,
      points: 80
    },
    {
      id: "pattern-6",
      name: "Dragon Tail 6",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1, 1.5, 1, 2, 1, 2, 1.5, 0.5],
      difficulty: 1,
      points: 90
    },
    {
      id: "pattern-7",
      name: "Sparrow Dance 7",
      steps: ["left", "right", "up", "down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1.5, 0.5, 0.5, 1, 1, 1, 1.5, 1, 1.5, 1],
      difficulty: 2,
      points: 100
    },
    {
      id: "pattern-8",
      name: "River Flow 8",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [0.5, 0.5, 1, 1, 1.5, 1, 1, 0.5, 0.5, 2, 2],
      difficulty: 3,
      points: 110
    },
    {
      id: "pattern-9",
      name: "Dragon Tail 9",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1.5, 1.5, 0.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1, 1, 1],
      difficulty: 4,
      points: 120
    },
    {
      id: "pattern-10",
      name: "Dragon Tail 10",
      steps: ["down", "left", "right", "up"],
      rhythm: [1.5, 1, 1.5, 1.5],
      difficulty: 5,
      points: 40
    },
    {
      id: "pattern-11",
      name: "Mirror Step 11",
      steps: ["left", "up", "left", "up", "left"],
      rhythm: [1.5, 1, 0.5, 2, 1],
      difficulty: 1,
      points: 50
    },
    {
      id: "pattern-12",
      name: "Lightning Arc 12",
      steps: ["right", "left", "down", "up", "right", "left"],
      rhythm: [1.5, 1.5, 1, 0.5, 1.5, 2],
      difficulty: 2,
      points: 60
    },
    {
      id: "pattern-13",
      name: "Crescent 13",
      steps: ["up", "down", "left", "right", "up", "down", "left"],
      rhythm: [1, 2, 1.5, 1, 1, 1, 0.5],
      difficulty: 3,
      points: 70
    },
    {
      id: "pattern-14",
      name: "Dragon Tail 14",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1, 1, 2, 1, 0.5, 1.5, 1, 1.5],
      difficulty: 4,
      points: 80
    },
    {
      id: "pattern-15",
      name: "Serpent 15",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1.5, 2, 0.5, 1.5, 1, 2, 1, 1, 0.5],
      difficulty: 5,
      points: 90
    },
    {
      id: "pattern-16",
      name: "Waterfall 16",
      steps: ["right", "up", "down", "left", "right", "up", "down", "left", "right", "up"],
      rhythm: [2, 1, 1, 1.5, 1.5, 1, 1.5, 2, 1.5, 2],
      difficulty: 1,
      points: 100
    },
    {
      id: "pattern-17",
      name: "Serpent 17",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [0.5, 1, 1.5, 2, 2, 1, 1.5, 1.5, 2, 1, 0.5],
      difficulty: 2,
      points: 110
    },
    {
      id: "pattern-18",
      name: "River Flow 18",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1, 1, 1.5, 1, 1, 0.5, 1, 0.5, 2, 1.5, 1, 1],
      difficulty: 3,
      points: 120
    },
    {
      id: "pattern-19",
      name: "Cross Cut 19",
      steps: ["left", "right", "up", "down"],
      rhythm: [1, 0.5, 1, 0.5],
      difficulty: 4,
      points: 40
    },
    {
      id: "pattern-20",
      name: "Waterfall 20",
      steps: ["right", "down", "right", "down", "right"],
      rhythm: [1, 1, 0.5, 1, 1],
      difficulty: 5,
      points: 50
    },
    {
      id: "pattern-21",
      name: "Sparrow Dance 21",
      steps: ["up", "right", "left", "down", "up", "right"],
      rhythm: [2, 0.5, 0.5, 1.5, 1.5, 0.5],
      difficulty: 1,
      points: 60
    },
    {
      id: "pattern-22",
      name: "Cross Cut 22",
      steps: ["down", "left", "right", "up", "down", "left", "right"],
      rhythm: [0.5, 2, 1, 0.5, 0.5, 2, 0.5],
      difficulty: 2,
      points: 70
    },
    {
      id: "pattern-23",
      name: "Sparrow Dance 23",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1, 1, 1, 1, 1, 1, 1, 0.5],
      difficulty: 3,
      points: 80
    },
    {
      id: "pattern-24",
      name: "River Flow 24",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1.5, 1.5, 1.5, 1.5, 1, 1.5, 2, 0.5, 0.5],
      difficulty: 4,
      points: 90
    },
    {
      id: "pattern-25",
      name: "Windmill 25",
      steps: ["up", "down", "left", "right", "up", "down", "left", "right", "up", "down"],
      rhythm: [2, 2, 1, 1, 1.5, 0.5, 1.5, 0.5, 2, 0.5],
      difficulty: 5,
      points: 100
    },
    {
      id: "pattern-26",
      name: "Cross Cut 26",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1, 2, 2, 0.5, 1, 1, 1, 2, 1.5, 0.5, 0.5],
      difficulty: 1,
      points: 110
    },
    {
      id: "pattern-27",
      name: "Lightning Arc 27",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [2, 2, 1.5, 1, 0.5, 2, 1.5, 1, 1, 1.5, 0.5, 1],
      difficulty: 2,
      points: 120
    },
    {
      id: "pattern-28",
      name: "Crescent 28",
      steps: ["right", "up", "down", "left"],
      rhythm: [1, 1.5, 1, 1.5],
      difficulty: 3,
      points: 40
    },
    {
      id: "pattern-29",
      name: "Waterfall 29",
      steps: ["up", "left", "up", "left", "up"],
      rhythm: [1.5, 0.5, 1, 2, 1],
      difficulty: 4,
      points: 50
    },
    {
      id: "pattern-30",
      name: "Windmill 30",
      steps: ["down", "up", "right", "left", "down", "up"],
      rhythm: [1.5, 1, 2, 2, 2, 1],
      difficulty: 5,
      points: 60
    },
    {
      id: "pattern-31",
      name: "Waterfall 31",
      steps: ["left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1, 1, 1, 1.5, 0.5, 0.5, 1.5],
      difficulty: 1,
      points: 70
    },
    {
      id: "pattern-32",
      name: "Crescent 32",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1, 1.5, 1, 0.5, 2, 2, 1, 1.5],
      difficulty: 2,
      points: 80
    },
    {
      id: "pattern-33",
      name: "Crescent 33",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [2, 1, 1, 0.5, 2, 2, 0.5, 1.5, 1.5],
      difficulty: 3,
      points: 90
    },
    {
      id: "pattern-34",
      name: "Crescent 34",
      steps: ["down", "left", "right", "up", "down", "left", "right", "up", "down", "left"],
      rhythm: [2, 1, 1, 1, 2, 1.5, 2, 1, 1, 1.5],
      difficulty: 4,
      points: 100
    },
    {
      id: "pattern-35",
      name: "Mirror Step 35",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [0.5, 1, 1.5, 1.5, 2, 1.5, 1, 1, 1.5, 1, 1],
      difficulty: 5,
      points: 110
    },
    {
      id: "pattern-36",
      name: "Waterfall 36",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [1.5, 1, 2, 1.5, 1, 0.5, 0.5, 0.5, 1, 1.5, 1.5, 1],
      difficulty: 1,
      points: 120
    },
    {
      id: "pattern-37",
      name: "Waterfall 37",
      steps: ["up", "down", "left", "right"],
      rhythm: [2, 1, 2, 1],
      difficulty: 2,
      points: 40
    },
    {
      id: "pattern-38",
      name: "Serpent 38",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [0.5, 0.5, 1, 1, 1],
      difficulty: 3,
      points: 50
    },
    {
      id: "pattern-39",
      name: "Crescent 39",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [0.5, 1.5, 1.5, 1, 1, 1],
      difficulty: 4,
      points: 60
    },
    {
      id: "pattern-40",
      name: "Lightning Arc 40",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [2, 1.5, 1, 1.5, 2, 2, 2],
      difficulty: 5,
      points: 70
    },
    {
      id: "pattern-41",
      name: "Windmill 41",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1, 1.5, 2, 1, 1.5, 1, 0.5, 2],
      difficulty: 1,
      points: 80
    },
    {
      id: "pattern-42",
      name: "Cross Cut 42",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1.5, 2, 1, 2, 1.5, 1, 1, 0.5, 1],
      difficulty: 2,
      points: 90
    },
    {
      id: "pattern-43",
      name: "Sparrow Dance 43",
      steps: ["left", "right", "up", "down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1, 0.5, 1, 1.5, 1, 2, 1, 2, 0.5, 1],
      difficulty: 3,
      points: 100
    },
    {
      id: "pattern-44",
      name: "Serpent 44",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1.5, 0.5, 2, 2, 1, 1, 2, 0.5, 2, 1.5, 1.5],
      difficulty: 4,
      points: 110
    },
    {
      id: "pattern-45",
      name: "Crescent 45",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1, 1, 1, 1, 1, 1, 1.5, 1, 0.5, 1, 1.5],
      difficulty: 5,
      points: 120
    },
    {
      id: "pattern-46",
      name: "Crescent 46",
      steps: ["down", "left", "right", "up"],
      rhythm: [2, 1, 1.5, 1],
      difficulty: 1,
      points: 40
    },
    {
      id: "pattern-47",
      name: "Dragon Tail 47",
      steps: ["left", "up", "left", "up", "left"],
      rhythm: [0.5, 2, 1, 1.5, 1],
      difficulty: 2,
      points: 50
    },
    {
      id: "pattern-48",
      name: "Waterfall 48",
      steps: ["right", "left", "down", "up", "right", "left"],
      rhythm: [1, 1.5, 1.5, 1.5, 1, 2],
      difficulty: 3,
      points: 60
    },
    {
      id: "pattern-49",
      name: "Cross Cut 49",
      steps: ["up", "down", "left", "right", "up", "down", "left"],
      rhythm: [0.5, 1, 0.5, 1, 0.5, 1, 2],
      difficulty: 4,
      points: 70
    },
    {
      id: "pattern-50",
      name: "Lightning Arc 50",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1, 2, 1, 1, 1, 1.5, 1.5, 0.5],
      difficulty: 5,
      points: 80
    },
    {
      id: "pattern-51",
      name: "Dragon Tail 51",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1.5, 1, 2, 1, 2, 1, 0.5, 1.5, 2],
      difficulty: 1,
      points: 90
    },
    {
      id: "pattern-52",
      name: "Dragon Tail 52",
      steps: ["right", "up", "down", "left", "right", "up", "down", "left", "right", "up"],
      rhythm: [2, 1, 1, 1, 2, 2, 1.5, 2, 1, 0.5],
      difficulty: 2,
      points: 100
    },
    {
      id: "pattern-53",
      name: "Waterfall 53",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1, 2, 1.5, 0.5, 1.5, 1.5, 1.5, 1, 2, 1, 2],
      difficulty: 3,
      points: 110
    },
    {
      id: "pattern-54",
      name: "Dragon Tail 54",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [2, 1, 0.5, 1, 0.5, 2, 0.5, 1, 1.5, 1.5, 1, 1.5],
      difficulty: 4,
      points: 120
    },
    {
      id: "pattern-55",
      name: "Sparrow Dance 55",
      steps: ["left", "right", "up", "down"],
      rhythm: [1, 1, 1, 1],
      difficulty: 5,
      points: 40
    },
    {
      id: "pattern-56",
      name: "Windmill 56",
      steps: ["right", "down", "right", "down", "right"],
      rhythm: [1, 1.5, 2, 0.5, 1.5],
      difficulty: 1,
      points: 50
    },
    {
      id: "pattern-57",
      name: "Dragon Tail 57",
      steps: ["up", "right", "left", "down", "up", "right"],
      rhythm: [1, 0.5, 1, 1, 1, 1],
      difficulty: 2,
      points: 60
    },
    {
      id: "pattern-58",
      name: "Serpent 58",
      steps: ["down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1, 1.5, 1, 2, 2, 0.5, 1],
      difficulty: 3,
      points: 70
    },
    {
      id: "pattern-59",
      name: "River Flow 59",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1, 1.5, 0.5, 0.5, 2, 1, 1, 0.5],
      difficulty: 4,
      points: 80
    },
    {
      id: "pattern-60",
      name: "Lightning Arc 60",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1, 1, 1.5, 0.5, 1, 0.5, 1, 0.5, 1],
      difficulty: 5,
      points: 90
    },
    {
      id: "pattern-61",
      name: "Sparrow Dance 61",
      steps: ["up", "down", "left", "right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1, 1, 0.5, 1, 0.5, 2, 0.5, 1, 0.5, 0.5],
      difficulty: 1,
      points: 100
    },
    {
      id: "pattern-62",
      name: "Sparrow Dance 62",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1.5, 2, 1.5, 1.5, 1.5, 1, 1, 1, 1.5, 2, 0.5],
      difficulty: 2,
      points: 110
    },
    {
      id: "pattern-63",
      name: "Sparrow Dance 63",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1, 0.5, 2, 1, 1, 1, 1, 2, 0.5, 0.5, 1, 1.5],
      difficulty: 3,
      points: 120
    },
    {
      id: "pattern-64",
      name: "Mirror Step 64",
      steps: ["right", "up", "down", "left"],
      rhythm: [1, 0.5, 1, 1.5],
      difficulty: 4,
      points: 40
    },
    {
      id: "pattern-65",
      name: "River Flow 65",
      steps: ["up", "left", "up", "left", "up"],
      rhythm: [1.5, 1, 1.5, 2, 1.5],
      difficulty: 5,
      points: 50
    },
    {
      id: "pattern-66",
      name: "Serpent 66",
      steps: ["down", "up", "right", "left", "down", "up"],
      rhythm: [1, 1, 2, 1, 1, 2],
      difficulty: 1,
      points: 60
    },
    {
      id: "pattern-67",
      name: "Dragon Tail 67",
      steps: ["left", "right", "up", "down", "left", "right", "up"],
      rhythm: [0.5, 1, 1, 2, 0.5, 0.5, 2],
      difficulty: 2,
      points: 70
    },
    {
      id: "pattern-68",
      name: "Mirror Step 68",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1, 2, 0.5, 2, 1, 1, 1.5, 2],
      difficulty: 3,
      points: 80
    },
    {
      id: "pattern-69",
      name: "Dragon Tail 69",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [1, 2, 2, 0.5, 2, 2, 1.5, 2, 1],
      difficulty: 4,
      points: 90
    },
    {
      id: "pattern-70",
      name: "Sparrow Dance 70",
      steps: ["down", "left", "right", "up", "down", "left", "right", "up", "down", "left"],
      rhythm: [1, 1.5, 2, 2, 2, 1.5, 1.5, 1, 2, 1],
      difficulty: 5,
      points: 100
    },
    {
      id: "pattern-71",
      name: "Serpent 71",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1, 0.5, 2, 0.5, 0.5, 2, 1.5, 1.5, 0.5, 1, 1],
      difficulty: 1,
      points: 110
    },
    {
      id: "pattern-72",
      name: "Cross Cut 72",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [1, 1, 1.5, 2, 2, 1.5, 0.5, 1, 2, 0.5, 1.5, 1],
      difficulty: 2,
      points: 120
    },
    {
      id: "pattern-73",
      name: "Sparrow Dance 73",
      steps: ["up", "down", "left", "right"],
      rhythm: [1.5, 1, 2, 0.5],
      difficulty: 3,
      points: 40
    },
    {
      id: "pattern-74",
      name: "Serpent 74",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [1.5, 1, 1, 0.5, 1.5],
      difficulty: 4,
      points: 50
    },
    {
      id: "pattern-75",
      name: "Lightning Arc 75",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [1, 0.5, 1, 0.5, 1, 0.5],
      difficulty: 5,
      points: 60
    },
    {
      id: "pattern-76",
      name: "Cross Cut 76",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1, 1, 1.5, 1, 1, 0.5, 2],
      difficulty: 1,
      points: 70
    },
    {
      id: "pattern-77",
      name: "Mirror Step 77",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1, 0.5, 1, 0.5, 0.5, 0.5, 1, 0.5],
      difficulty: 2,
      points: 80
    },
    {
      id: "pattern-78",
      name: "River Flow 78",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1.5, 1.5, 1, 1, 1, 1, 0.5, 1, 1],
      difficulty: 3,
      points: 90
    },
    {
      id: "pattern-79",
      name: "Serpent 79",
      steps: ["left", "right", "up", "down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1.5, 1, 1, 1, 1.5, 1.5, 1, 1, 1, 1],
      difficulty: 4,
      points: 100
    },
    {
      id: "pattern-80",
      name: "Waterfall 80",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1, 2, 1.5, 1, 2, 1, 0.5, 2, 0.5, 0.5, 0.5],
      difficulty: 5,
      points: 110
    },
    {
      id: "pattern-81",
      name: "Lightning Arc 81",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1.5, 2, 0.5, 2, 1, 2, 1, 0.5, 1, 0.5, 1, 1],
      difficulty: 1,
      points: 120
    },
    {
      id: "pattern-82",
      name: "River Flow 82",
      steps: ["down", "left", "right", "up"],
      rhythm: [1, 2, 0.5, 1],
      difficulty: 2,
      points: 40
    },
    {
      id: "pattern-83",
      name: "Windmill 83",
      steps: ["left", "up", "left", "up", "left"],
      rhythm: [0.5, 1, 0.5, 0.5, 0.5],
      difficulty: 3,
      points: 50
    },
    {
      id: "pattern-84",
      name: "Lightning Arc 84",
      steps: ["right", "left", "down", "up", "right", "left"],
      rhythm: [1, 0.5, 1, 0.5, 1, 1],
      difficulty: 4,
      points: 60
    },
    {
      id: "pattern-85",
      name: "Serpent 85",
      steps: ["up", "down", "left", "right", "up", "down", "left"],
      rhythm: [1.5, 1, 1.5, 0.5, 2, 0.5, 0.5],
      difficulty: 5,
      points: 70
    },
    {
      id: "pattern-86",
      name: "Mirror Step 86",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [0.5, 2, 2, 1.5, 1, 2, 1, 1],
      difficulty: 1,
      points: 80
    },
    {
      id: "pattern-87",
      name: "Cross Cut 87",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1, 0.5, 2, 1, 0.5, 1, 1.5, 2, 1.5],
      difficulty: 2,
      points: 90
    },
    {
      id: "pattern-88",
      name: "Mirror Step 88",
      steps: ["right", "up", "down", "left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1.5, 0.5, 0.5, 1.5, 2, 0.5, 1, 2, 1, 0.5],
      difficulty: 3,
      points: 100
    },
    {
      id: "pattern-89",
      name: "Windmill 89",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [0.5, 2, 0.5, 1.5, 2, 2, 1, 1, 1, 1, 1],
      difficulty: 4,
      points: 110
    },
    {
      id: "pattern-90",
      name: "Serpent 90",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [2, 0.5, 1.5, 1, 1, 0.5, 1.5, 2, 1, 1.5, 0.5, 1],
      difficulty: 5,
      points: 120
    },
    {
      id: "pattern-91",
      name: "Windmill 91",
      steps: ["left", "right", "up", "down"],
      rhythm: [1, 2, 0.5, 1],
      difficulty: 1,
      points: 40
    },
    {
      id: "pattern-92",
      name: "Lightning Arc 92",
      steps: ["right", "down", "right", "down", "right"],
      rhythm: [1, 1, 2, 1, 1],
      difficulty: 2,
      points: 50
    },
    {
      id: "pattern-93",
      name: "Waterfall 93",
      steps: ["up", "right", "left", "down", "up", "right"],
      rhythm: [0.5, 1, 1, 1, 0.5, 1],
      difficulty: 3,
      points: 60
    },
    {
      id: "pattern-94",
      name: "Serpent 94",
      steps: ["down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1.5, 1, 2, 1, 1, 1.5, 1],
      difficulty: 4,
      points: 70
    },
    {
      id: "pattern-95",
      name: "Lightning Arc 95",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [2, 0.5, 0.5, 1, 1, 1, 0.5, 1],
      difficulty: 5,
      points: 80
    },
    {
      id: "pattern-96",
      name: "Waterfall 96",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [0.5, 1, 1, 0.5, 1, 0.5, 0.5, 2, 1],
      difficulty: 1,
      points: 90
    },
    {
      id: "pattern-97",
      name: "River Flow 97",
      steps: ["up", "down", "left", "right", "up", "down", "left", "right", "up", "down"],
      rhythm: [2, 1.5, 0.5, 0.5, 1, 1, 1, 1, 1, 1],
      difficulty: 2,
      points: 100
    },
    {
      id: "pattern-98",
      name: "Dragon Tail 98",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [0.5, 2, 1.5, 1, 1, 1, 0.5, 1.5, 1, 0.5, 1.5],
      difficulty: 3,
      points: 110
    },
    {
      id: "pattern-99",
      name: "Mirror Step 99",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [2, 0.5, 1, 2, 1, 1.5, 1.5, 1, 0.5, 2, 1, 0.5],
      difficulty: 4,
      points: 120
    },
    {
      id: "pattern-100",
      name: "Crescent 100",
      steps: ["right", "up", "down", "left"],
      rhythm: [1, 0.5, 2, 0.5],
      difficulty: 5,
      points: 40
    },
    {
      id: "pattern-101",
      name: "Sparrow Dance 101",
      steps: ["up", "left", "up", "left", "up"],
      rhythm: [1.5, 1.5, 1, 0.5, 1],
      difficulty: 1,
      points: 50
    },
    {
      id: "pattern-102",
      name: "Cross Cut 102",
      steps: ["down", "up", "right", "left", "down", "up"],
      rhythm: [1.5, 0.5, 1, 1, 1.5, 0.5],
      difficulty: 2,
      points: 60
    },
    {
      id: "pattern-103",
      name: "Sparrow Dance 103",
      steps: ["left", "right", "up", "down", "left", "right", "up"],
      rhythm: [0.5, 1, 1, 0.5, 0.5, 1, 2],
      difficulty: 3,
      points: 70
    },
    {
      id: "pattern-104",
      name: "Crescent 104",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [0.5, 1, 1, 1.5, 1, 1, 1.5, 1],
      difficulty: 4,
      points: 80
    },
    {
      id: "pattern-105",
      name: "Mirror Step 105",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [2, 0.5, 1.5, 1, 2, 2, 1, 2, 2],
      difficulty: 5,
      points: 90
    },
    {
      id: "pattern-106",
      name: "Crescent 106",
      steps: ["down", "left", "right", "up", "down", "left", "right", "up", "down", "left"],
      rhythm: [2, 2, 2, 1.5, 1, 1, 0.5, 1, 1.5, 2],
      difficulty: 1,
      points: 100
    },
    {
      id: "pattern-107",
      name: "Lightning Arc 107",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1.5, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1],
      difficulty: 2,
      points: 110
    },
    {
      id: "pattern-108",
      name: "Crescent 108",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [0.5, 0.5, 1, 2, 1, 1, 0.5, 1.5, 1, 2, 1, 1],
      difficulty: 3,
      points: 120
    },
    {
      id: "pattern-109",
      name: "River Flow 109",
      steps: ["up", "down", "left", "right"],
      rhythm: [0.5, 1.5, 2, 1],
      difficulty: 4,
      points: 40
    },
    {
      id: "pattern-110",
      name: "Serpent 110",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [1, 1.5, 1.5, 1, 1],
      difficulty: 5,
      points: 50
    },
    {
      id: "pattern-111",
      name: "Lightning Arc 111",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1.5, 0.5, 1, 1, 1],
      difficulty: 1,
      points: 60
    },
    {
      id: "pattern-112",
      name: "River Flow 112",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1, 1.5, 2, 2, 2, 0.5, 1],
      difficulty: 2,
      points: 70
    },
    {
      id: "pattern-113",
      name: "Windmill 113",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [2, 1, 0.5, 0.5, 2, 1, 1.5, 1],
      difficulty: 3,
      points: 80
    },
    {
      id: "pattern-114",
      name: "River Flow 114",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [2, 2, 1, 1, 1, 0.5, 2, 0.5, 0.5],
      difficulty: 4,
      points: 90
    },
    {
      id: "pattern-115",
      name: "River Flow 115",
      steps: ["left", "right", "up", "down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1.5, 1, 1, 1, 1, 1, 1, 1.5, 1, 1],
      difficulty: 5,
      points: 100
    },
    {
      id: "pattern-116",
      name: "Serpent 116",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1.5, 1.5, 1, 1.5, 1, 0.5, 0.5, 2, 0.5, 1.5, 1],
      difficulty: 1,
      points: 110
    },
    {
      id: "pattern-117",
      name: "Windmill 117",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [2, 1, 0.5, 1.5, 2, 0.5, 1, 1, 0.5, 2, 2, 2],
      difficulty: 2,
      points: 120
    },
    {
      id: "pattern-118",
      name: "Crescent 118",
      steps: ["down", "left", "right", "up"],
      rhythm: [1.5, 1.5, 1, 1],
      difficulty: 3,
      points: 40
    },
    {
      id: "pattern-119",
      name: "Serpent 119",
      steps: ["left", "up", "left", "up", "left"],
      rhythm: [1, 1, 1, 2, 1],
      difficulty: 4,
      points: 50
    },
    {
      id: "pattern-120",
      name: "Sparrow Dance 120",
      steps: ["right", "left", "down", "up", "right", "left"],
      rhythm: [0.5, 1, 1, 1.5, 0.5, 1],
      difficulty: 5,
      points: 60
    },
    {
      id: "pattern-121",
      name: "Sparrow Dance 121",
      steps: ["up", "down", "left", "right", "up", "down", "left"],
      rhythm: [2, 1.5, 1, 1, 1.5, 1, 1],
      difficulty: 1,
      points: 70
    },
    {
      id: "pattern-122",
      name: "Cross Cut 122",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [1.5, 2, 1, 1, 1, 1, 2, 1],
      difficulty: 2,
      points: 80
    },
    {
      id: "pattern-123",
      name: "Windmill 123",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1, 1, 2, 2, 0.5, 2, 0.5, 1, 0.5],
      difficulty: 3,
      points: 90
    },
    {
      id: "pattern-124",
      name: "Dragon Tail 124",
      steps: ["right", "up", "down", "left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1, 1, 0.5, 1.5, 1, 0.5, 1.5, 1.5, 1, 0.5],
      difficulty: 4,
      points: 100
    },
    {
      id: "pattern-125",
      name: "Windmill 125",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1.5, 0.5, 1.5, 1, 0.5, 1.5, 0.5, 1, 1.5, 1, 1],
      difficulty: 5,
      points: 110
    },
    {
      id: "pattern-126",
      name: "River Flow 126",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1.5, 2, 1.5, 1.5, 0.5, 1, 1.5, 1.5, 2, 1, 1, 2],
      difficulty: 1,
      points: 120
    },
    {
      id: "pattern-127",
      name: "Sparrow Dance 127",
      steps: ["left", "right", "up", "down"],
      rhythm: [1.5, 1, 2, 1.5],
      difficulty: 2,
      points: 40
    },
    {
      id: "pattern-128",
      name: "Mirror Step 128",
      steps: ["right", "down", "right", "down", "right"],
      rhythm: [2, 0.5, 0.5, 0.5, 1.5],
      difficulty: 3,
      points: 50
    },
    {
      id: "pattern-129",
      name: "Lightning Arc 129",
      steps: ["up", "right", "left", "down", "up", "right"],
      rhythm: [1, 2, 0.5, 1, 2, 2],
      difficulty: 4,
      points: 60
    },
    {
      id: "pattern-130",
      name: "Cross Cut 130",
      steps: ["down", "left", "right", "up", "down", "left", "right"],
      rhythm: [0.5, 2, 1.5, 1, 1, 1, 2],
      difficulty: 5,
      points: 70
    },
    {
      id: "pattern-131",
      name: "Windmill 131",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1.5, 1.5, 2, 1, 1.5, 1, 0.5, 1],
      difficulty: 1,
      points: 80
    },
    {
      id: "pattern-132",
      name: "River Flow 132",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [0.5, 1, 1, 1, 1.5, 1, 0.5, 1.5, 1],
      difficulty: 2,
      points: 90
    },
    {
      id: "pattern-133",
      name: "River Flow 133",
      steps: ["up", "down", "left", "right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1.5, 1, 1, 1.5, 1.5, 2, 1, 0.5, 1, 0.5],
      difficulty: 3,
      points: 100
    },
    {
      id: "pattern-134",
      name: "Serpent 134",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1, 0.5, 2, 1, 2, 0.5, 1, 0.5, 2, 1, 1],
      difficulty: 4,
      points: 110
    },
    {
      id: "pattern-135",
      name: "Lightning Arc 135",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1, 1.5, 1, 2, 1, 1.5, 1.5, 1, 1, 1.5, 1.5, 1.5],
      difficulty: 5,
      points: 120
    },
    {
      id: "pattern-136",
      name: "Serpent 136",
      steps: ["right", "up", "down", "left"],
      rhythm: [2, 2, 1, 1],
      difficulty: 1,
      points: 40
    },
    {
      id: "pattern-137",
      name: "Mirror Step 137",
      steps: ["up", "left", "up", "left", "up"],
      rhythm: [1.5, 0.5, 1.5, 1, 1],
      difficulty: 2,
      points: 50
    },
    {
      id: "pattern-138",
      name: "Windmill 138",
      steps: ["down", "up", "right", "left", "down", "up"],
      rhythm: [1.5, 1, 0.5, 1, 0.5, 1.5],
      difficulty: 3,
      points: 60
    },
    {
      id: "pattern-139",
      name: "Waterfall 139",
      steps: ["left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1, 0.5, 0.5, 1, 2, 2, 1.5],
      difficulty: 4,
      points: 70
    },
    {
      id: "pattern-140",
      name: "Waterfall 140",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [2, 1, 1, 2, 1.5, 1, 1, 2],
      difficulty: 5,
      points: 80
    },
    {
      id: "pattern-141",
      name: "Cross Cut 141",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [1, 1, 1, 1, 2, 1, 1, 2, 0.5],
      difficulty: 1,
      points: 90
    },
    {
      id: "pattern-142",
      name: "Serpent 142",
      steps: ["down", "left", "right", "up", "down", "left", "right", "up", "down", "left"],
      rhythm: [0.5, 0.5, 1, 0.5, 2, 1, 1, 1, 2, 2],
      difficulty: 2,
      points: 100
    },
    {
      id: "pattern-143",
      name: "Serpent 143",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1.5, 0.5, 1, 1, 2, 1.5, 1, 0.5, 2, 1.5, 1.5],
      difficulty: 3,
      points: 110
    },
    {
      id: "pattern-144",
      name: "Windmill 144",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [0.5, 1, 1, 1, 1, 1.5, 1, 1, 2, 0.5, 0.5, 0.5],
      difficulty: 4,
      points: 120
    },
    {
      id: "pattern-145",
      name: "Sparrow Dance 145",
      steps: ["up", "down", "left", "right"],
      rhythm: [2, 2, 1, 1],
      difficulty: 5,
      points: 40
    },
    {
      id: "pattern-146",
      name: "Waterfall 146",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [1, 2, 2, 2, 2],
      difficulty: 1,
      points: 50
    },
    {
      id: "pattern-147",
      name: "Waterfall 147",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [0.5, 1.5, 1, 1, 1, 1],
      difficulty: 2,
      points: 60
    },
    {
      id: "pattern-148",
      name: "Serpent 148",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1, 0.5, 0.5, 0.5, 2, 0.5, 1],
      difficulty: 3,
      points: 70
    },
    {
      id: "pattern-149",
      name: "Sparrow Dance 149",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [0.5, 0.5, 1.5, 1.5, 0.5, 0.5, 1.5, 1],
      difficulty: 4,
      points: 80
    },
    {
      id: "pattern-150",
      name: "Windmill 150",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [0.5, 2, 1, 2, 1, 2, 2, 0.5, 1.5],
      difficulty: 5,
      points: 90
    },
    {
      id: "pattern-151",
      name: "Waterfall 151",
      steps: ["left", "right", "up", "down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1, 1.5, 1, 1, 1.5, 1, 1, 1, 1, 0.5],
      difficulty: 1,
      points: 100
    },
    {
      id: "pattern-152",
      name: "Lightning Arc 152",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [0.5, 2, 1, 1.5, 1, 2, 1, 1.5, 2, 1, 1.5],
      difficulty: 2,
      points: 110
    },
    {
      id: "pattern-153",
      name: "Lightning Arc 153",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down"],
      rhythm: [1, 1, 1, 2, 0.5, 2, 0.5, 1.5, 1.5, 1, 2, 1.5],
      difficulty: 3,
      points: 120
    },
    {
      id: "pattern-154",
      name: "Sparrow Dance 154",
      steps: ["down", "left", "right", "up"],
      rhythm: [1, 1.5, 0.5, 1],
      difficulty: 4,
      points: 40
    },
    {
      id: "pattern-155",
      name: "Dragon Tail 155",
      steps: ["left", "up", "left", "up", "left"],
      rhythm: [2, 1, 0.5, 1, 0.5],
      difficulty: 5,
      points: 50
    },
    {
      id: "pattern-156",
      name: "Serpent 156",
      steps: ["right", "left", "down", "up", "right", "left"],
      rhythm: [2, 2, 0.5, 1, 1, 1],
      difficulty: 1,
      points: 60
    },
    {
      id: "pattern-157",
      name: "Mirror Step 157",
      steps: ["up", "down", "left", "right", "up", "down", "left"],
      rhythm: [1.5, 1.5, 2, 2, 1, 1, 1],
      difficulty: 2,
      points: 70
    },
    {
      id: "pattern-158",
      name: "Cross Cut 158",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right"],
      rhythm: [2, 1, 2, 2, 1.5, 1.5, 1.5, 2],
      difficulty: 3,
      points: 80
    },
    {
      id: "pattern-159",
      name: "Crescent 159",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [0.5, 1, 0.5, 1, 1, 1, 1.5, 0.5, 2],
      difficulty: 4,
      points: 90
    },
    {
      id: "pattern-160",
      name: "Lightning Arc 160",
      steps: ["right", "up", "down", "left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1.5, 0.5, 2, 1.5, 0.5, 1, 1, 1, 2, 2],
      difficulty: 5,
      points: 100
    },
    {
      id: "pattern-161",
      name: "Dragon Tail 161",
      steps: ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1.5, 2, 1, 0.5, 2, 0.5, 2, 1, 0.5, 0.5, 1],
      difficulty: 1,
      points: 110
    },
    {
      id: "pattern-162",
      name: "Dragon Tail 162",
      steps: ["down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right", "left"],
      rhythm: [1.5, 1, 1, 1, 0.5, 1, 0.5, 0.5, 2, 1.5, 1, 2],
      difficulty: 2,
      points: 120
    },
    {
      id: "pattern-163",
      name: "Sparrow Dance 163",
      steps: ["left", "right", "up", "down"],
      rhythm: [2, 1, 1.5, 1.5],
      difficulty: 3,
      points: 40
    },
    {
      id: "pattern-164",
      name: "Serpent 164",
      steps: ["right", "down", "right", "down", "right"],
      rhythm: [2, 1, 1, 1, 1.5],
      difficulty: 4,
      points: 50
    },
    {
      id: "pattern-165",
      name: "Waterfall 165",
      steps: ["up", "right", "left", "down", "up", "right"],
      rhythm: [1, 1, 1, 2, 1, 1],
      difficulty: 5,
      points: 60
    },
    {
      id: "pattern-166",
      name: "Lightning Arc 166",
      steps: ["down", "left", "right", "up", "down", "left", "right"],
      rhythm: [1, 2, 1.5, 1, 1, 1.5, 1.5],
      difficulty: 1,
      points: 70
    },
    {
      id: "pattern-167",
      name: "Lightning Arc 167",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up"],
      rhythm: [1, 0.5, 1, 1, 1, 1, 2, 2],
      difficulty: 2,
      points: 80
    },
    {
      id: "pattern-168",
      name: "River Flow 168",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1, 1.5, 1, 2, 1, 1, 1, 0.5, 1.5],
      difficulty: 3,
      points: 90
    },
    {
      id: "pattern-169",
      name: "Serpent 169",
      steps: ["up", "down", "left", "right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1, 0.5, 1.5, 2, 1.5, 2, 1, 2, 1.5, 0.5],
      difficulty: 4,
      points: 100
    },
    {
      id: "pattern-170",
      name: "Crescent 170",
      steps: ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [1, 1, 1.5, 1, 1, 1, 0.5, 1, 1, 1, 1],
      difficulty: 5,
      points: 110
    },
    {
      id: "pattern-171",
      name: "Crescent 171",
      steps: ["left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up", "right"],
      rhythm: [1, 1, 1, 0.5, 1, 0.5, 1, 1, 1, 1, 1, 1],
      difficulty: 1,
      points: 120
    },
    {
      id: "pattern-172",
      name: "Waterfall 172",
      steps: ["right", "up", "down", "left"],
      rhythm: [1, 1.5, 1.5, 1],
      difficulty: 2,
      points: 40
    },
    {
      id: "pattern-173",
      name: "River Flow 173",
      steps: ["up", "left", "up", "left", "up"],
      rhythm: [2, 0.5, 2, 1, 0.5],
      difficulty: 3,
      points: 50
    },
    {
      id: "pattern-174",
      name: "Waterfall 174",
      steps: ["down", "up", "right", "left", "down", "up"],
      rhythm: [1.5, 1, 2, 1, 0.5, 2],
      difficulty: 4,
      points: 60
    },
    {
      id: "pattern-175",
      name: "River Flow 175",
      steps: ["left", "right", "up", "down", "left", "right", "up"],
      rhythm: [1, 1, 1, 0.5, 2, 1.5, 2],
      difficulty: 5,
      points: 70
    },
    {
      id: "pattern-176",
      name: "Cross Cut 176",
      steps: ["right", "down", "right", "down", "right", "down", "right", "down"],
      rhythm: [2, 1, 1, 1, 1, 2, 0.5, 1],
      difficulty: 1,
      points: 80
    },
    {
      id: "pattern-177",
      name: "Lightning Arc 177",
      steps: ["up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [1, 1, 1, 2, 1.5, 2, 1, 1, 1],
      difficulty: 2,
      points: 90
    },
    {
      id: "pattern-178",
      name: "Waterfall 178",
      steps: ["down", "left", "right", "up", "down", "left", "right", "up", "down", "left"],
      rhythm: [0.5, 1, 1, 1, 2, 2, 1.5, 1, 1, 1],
      difficulty: 3,
      points: 100
    },
    {
      id: "pattern-179",
      name: "Sparrow Dance 179",
      steps: ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"],
      rhythm: [1.5, 1, 1, 1.5, 1, 0.5, 1.5, 2, 0.5, 1.5, 1],
      difficulty: 4,
      points: 110
    },
    {
      id: "pattern-180",
      name: "Serpent 180",
      steps: ["right", "left", "down", "up", "right", "left", "down", "up", "right", "left", "down", "up"],
      rhythm: [2, 1, 1.5, 0.5, 1, 1.5, 1.5, 1, 2, 0.5, 0.5, 1.5],
      difficulty: 5,
      points: 120
    },
    {
      id: "pattern-181",
      name: "Windmill 181",
      steps: ["up", "down", "left", "right"],
      rhythm: [1, 2, 1, 1],
      difficulty: 1,
      points: 40
    },
    {
      id: "pattern-182",
      name: "Serpent 182",
      steps: ["down", "right", "down", "right", "down"],
      rhythm: [2, 1, 1, 0.5, 1],
      difficulty: 2,
      points: 50
    },
    {
      id: "pattern-183",
      name: "Waterfall 183",
      steps: ["left", "down", "up", "right", "left", "down"],
      rhythm: [0.5, 0.5, 1, 0.5, 1, 2],
      difficulty: 3,
      points: 60
    },
    {
      id: "pattern-184",
      name: "Dragon Tail 184",
      steps: ["right", "up", "down", "left", "right", "up", "down"],
      rhythm: [1.5, 1, 1, 0.5, 1, 1.5, 2],
      difficulty: 4,
      points: 70
    },
  ],
  STANCES: [
    {
      id: "stance-1",
      name: "River Stance 1",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-2",
      name: "Storm Step 1",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-3",
      name: "Mountain Root 1",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-4",
      name: "High Guard 1",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-5",
      name: "High Guard 1",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-6",
      name: "Low Sweep 1",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-7",
      name: "Crane Wing 1",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-8",
      name: "Low Sweep 1",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-9",
      name: "Low Sweep 2",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-10",
      name: "Storm Step 2",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-11",
      name: "High Guard 2",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-12",
      name: "Tiger Coil 2",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-13",
      name: "High Guard 2",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-14",
      name: "Tiger Coil 2",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-15",
      name: "Low Sweep 2",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-16",
      name: "Crane Wing 2",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-17",
      name: "Tiger Coil 3",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-18",
      name: "Tiger Coil 3",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-19",
      name: "Low Sweep 3",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-20",
      name: "High Guard 3",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-21",
      name: "Moon Guard 3",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-22",
      name: "Low Sweep 3",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-23",
      name: "Low Sweep 3",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-24",
      name: "Mountain Root 3",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-25",
      name: "Mountain Root 4",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-26",
      name: "River Stance 4",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-27",
      name: "Crane Wing 4",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-28",
      name: "Tiger Coil 4",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-29",
      name: "River Stance 4",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-30",
      name: "High Guard 4",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-31",
      name: "Low Sweep 4",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-32",
      name: "Moon Guard 4",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-33",
      name: "Mountain Root 5",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-34",
      name: "Moon Guard 5",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-35",
      name: "River Stance 5",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-36",
      name: "Crane Wing 5",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-37",
      name: "Low Sweep 5",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-38",
      name: "Storm Step 5",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-39",
      name: "Mountain Root 5",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-40",
      name: "Storm Step 5",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-41",
      name: "River Stance 6",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-42",
      name: "Moon Guard 6",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-43",
      name: "River Stance 6",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-44",
      name: "Tiger Coil 6",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-45",
      name: "Crane Wing 6",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-46",
      name: "Storm Step 6",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-47",
      name: "Tiger Coil 6",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-48",
      name: "Low Sweep 6",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-49",
      name: "Low Sweep 7",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-50",
      name: "Tiger Coil 7",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-51",
      name: "Low Sweep 7",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-52",
      name: "High Guard 7",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-53",
      name: "Storm Step 7",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-54",
      name: "Tiger Coil 7",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-55",
      name: "Tiger Coil 7",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-56",
      name: "High Guard 7",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-57",
      name: "Tiger Coil 8",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-58",
      name: "Low Sweep 8",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-59",
      name: "Low Sweep 8",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-60",
      name: "Low Sweep 8",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-61",
      name: "Low Sweep 8",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-62",
      name: "High Guard 8",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-63",
      name: "Storm Step 8",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-64",
      name: "River Stance 8",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-65",
      name: "High Guard 9",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-66",
      name: "Crane Wing 9",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-67",
      name: "Storm Step 9",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-68",
      name: "Tiger Coil 9",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-69",
      name: "Tiger Coil 9",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-70",
      name: "Low Sweep 9",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-71",
      name: "High Guard 9",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-72",
      name: "Tiger Coil 9",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-73",
      name: "River Stance 10",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-74",
      name: "Crane Wing 10",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-75",
      name: "Moon Guard 10",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-76",
      name: "High Guard 10",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
    {
      id: "stance-77",
      name: "Crane Wing 10",
      windowMul: 1.1,
      scoreMul: 1.32,
      desc: "Stance widening timing windows by 20% at the cost of flair."
    },
    {
      id: "stance-78",
      name: "Moon Guard 10",
      windowMul: 1.15,
      scoreMul: 1.4,
      desc: "Stance widening timing windows by 25% at the cost of flair."
    },
    {
      id: "stance-79",
      name: "Crane Wing 10",
      windowMul: 1.2,
      scoreMul: 1.48,
      desc: "Stance widening timing windows by 30% at the cost of flair."
    },
    {
      id: "stance-80",
      name: "Storm Step 10",
      windowMul: 1.25,
      scoreMul: 1.56,
      desc: "Stance widening timing windows by 35% at the cost of flair."
    },
    {
      id: "stance-81",
      name: "River Stance 11",
      windowMul: 0.9,
      scoreMul: 1.0,
      desc: "Stance widening timing windows by 0% at the cost of flair."
    },
    {
      id: "stance-82",
      name: "Low Sweep 11",
      windowMul: 0.95,
      scoreMul: 1.08,
      desc: "Stance widening timing windows by 5% at the cost of flair."
    },
    {
      id: "stance-83",
      name: "Crane Wing 11",
      windowMul: 1.0,
      scoreMul: 1.16,
      desc: "Stance widening timing windows by 10% at the cost of flair."
    },
    {
      id: "stance-84",
      name: "High Guard 11",
      windowMul: 1.05,
      scoreMul: 1.24,
      desc: "Stance widening timing windows by 15% at the cost of flair."
    },
  ],
  ENEMIES: [
    {
      id: "enemy-1",
      name: "Laser Monk 1",
      hp: 60,
      speed: 0.7,
      aggression: 0.25,
      color: "hsl(219 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-2",
      name: "Chrome Ninja 2",
      hp: 74,
      speed: 0.82,
      aggression: 0.85,
      color: "hsl(339 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-3",
      name: "Glitch Geisha 3",
      hp: 88,
      speed: 0.94,
      aggression: 0.27,
      color: "hsl(200 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-4",
      name: "Chrome Ninja 4",
      hp: 102,
      speed: 1.06,
      aggression: 0.34,
      color: "hsl(284 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-5",
      name: "Laser Monk 5",
      hp: 116,
      speed: 1.18,
      aggression: 0.37,
      color: "hsl(165 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-6",
      name: "Laser Monk 6",
      hp: 130,
      speed: 1.3,
      aggression: 0.72,
      color: "hsl(331 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-7",
      name: "Chrome Ninja 7",
      hp: 144,
      speed: 1.42,
      aggression: 0.99,
      color: "hsl(164 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-8",
      name: "Circuit Shogun 8",
      hp: 158,
      speed: 1.54,
      aggression: 0.78,
      color: "hsl(294 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-9",
      name: "Static Samurai 9",
      hp: 172,
      speed: 1.66,
      aggression: 0.44,
      color: "hsl(203 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-10",
      name: "Chrome Ninja 10",
      hp: 186,
      speed: 1.78,
      aggression: 0.92,
      color: "hsl(297 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-11",
      name: "Laser Monk 11",
      hp: 200,
      speed: 0.7,
      aggression: 0.32,
      color: "hsl(180 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-12",
      name: "Static Samurai 12",
      hp: 214,
      speed: 0.82,
      aggression: 0.87,
      color: "hsl(325 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-13",
      name: "Laser Monk 13",
      hp: 228,
      speed: 0.94,
      aggression: 0.48,
      color: "hsl(199 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-14",
      name: "Chrome Ninja 14",
      hp: 242,
      speed: 1.06,
      aggression: 0.31,
      color: "hsl(351 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-15",
      name: "Circuit Shogun 15",
      hp: 256,
      speed: 1.18,
      aggression: 0.99,
      color: "hsl(170 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-16",
      name: "Plasma Daimyo 16",
      hp: 270,
      speed: 1.3,
      aggression: 0.88,
      color: "hsl(332 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-17",
      name: "Circuit Shogun 17",
      hp: 284,
      speed: 1.42,
      aggression: 0.33,
      color: "hsl(165 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-18",
      name: "Static Samurai 18",
      hp: 298,
      speed: 1.54,
      aggression: 0.55,
      color: "hsl(353 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-19",
      name: "Circuit Shogun 19",
      hp: 312,
      speed: 1.66,
      aggression: 0.39,
      color: "hsl(163 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-20",
      name: "Neon Ronin 20",
      hp: 326,
      speed: 1.78,
      aggression: 0.77,
      color: "hsl(323 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-21",
      name: "Circuit Shogun 21",
      hp: 340,
      speed: 0.7,
      aggression: 0.88,
      color: "hsl(185 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-22",
      name: "Hologram Yakuza 22",
      hp: 354,
      speed: 0.82,
      aggression: 0.95,
      color: "hsl(340 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-23",
      name: "Neon Ronin 23",
      hp: 368,
      speed: 0.94,
      aggression: 0.79,
      color: "hsl(196 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-24",
      name: "Static Samurai 24",
      hp: 382,
      speed: 1.06,
      aggression: 0.92,
      color: "hsl(332 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-25",
      name: "Laser Monk 25",
      hp: 396,
      speed: 1.18,
      aggression: 0.24,
      color: "hsl(181 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-26",
      name: "Hologram Yakuza 26",
      hp: 410,
      speed: 1.3,
      aggression: 0.68,
      color: "hsl(305 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-27",
      name: "Glitch Geisha 27",
      hp: 424,
      speed: 1.42,
      aggression: 0.27,
      color: "hsl(173 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-28",
      name: "Neon Ronin 28",
      hp: 438,
      speed: 1.54,
      aggression: 0.36,
      color: "hsl(321 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-29",
      name: "Plasma Daimyo 29",
      hp: 452,
      speed: 1.66,
      aggression: 0.53,
      color: "hsl(208 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-30",
      name: "Chrome Ninja 30",
      hp: 466,
      speed: 1.78,
      aggression: 0.85,
      color: "hsl(358 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-31",
      name: "Glitch Geisha 31",
      hp: 480,
      speed: 0.7,
      aggression: 0.35,
      color: "hsl(205 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-32",
      name: "Glitch Geisha 32",
      hp: 494,
      speed: 0.82,
      aggression: 0.49,
      color: "hsl(287 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-33",
      name: "Hologram Yakuza 33",
      hp: 508,
      speed: 0.94,
      aggression: 0.75,
      color: "hsl(216 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-34",
      name: "Plasma Daimyo 34",
      hp: 522,
      speed: 1.06,
      aggression: 0.8,
      color: "hsl(337 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-35",
      name: "Glitch Geisha 35",
      hp: 536,
      speed: 1.18,
      aggression: 0.5,
      color: "hsl(212 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-36",
      name: "Laser Monk 36",
      hp: 550,
      speed: 1.3,
      aggression: 0.45,
      color: "hsl(319 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-37",
      name: "Static Samurai 37",
      hp: 564,
      speed: 1.42,
      aggression: 0.72,
      color: "hsl(207 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-38",
      name: "Glitch Geisha 38",
      hp: 578,
      speed: 1.54,
      aggression: 0.94,
      color: "hsl(297 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-39",
      name: "Plasma Daimyo 39",
      hp: 592,
      speed: 1.66,
      aggression: 0.24,
      color: "hsl(171 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-40",
      name: "Hologram Yakuza 40",
      hp: 606,
      speed: 1.78,
      aggression: 0.36,
      color: "hsl(316 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-41",
      name: "Plasma Daimyo 41",
      hp: 620,
      speed: 0.7,
      aggression: 0.27,
      color: "hsl(212 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-42",
      name: "Static Samurai 42",
      hp: 634,
      speed: 0.82,
      aggression: 0.21,
      color: "hsl(304 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-43",
      name: "Chrome Ninja 43",
      hp: 648,
      speed: 0.94,
      aggression: 0.99,
      color: "hsl(184 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-44",
      name: "Chrome Ninja 44",
      hp: 662,
      speed: 1.06,
      aggression: 0.67,
      color: "hsl(326 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-45",
      name: "Circuit Shogun 45",
      hp: 676,
      speed: 1.18,
      aggression: 0.35,
      color: "hsl(204 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-46",
      name: "Glitch Geisha 46",
      hp: 690,
      speed: 1.3,
      aggression: 0.32,
      color: "hsl(308 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-47",
      name: "Static Samurai 47",
      hp: 704,
      speed: 1.42,
      aggression: 0.69,
      color: "hsl(185 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-48",
      name: "Chrome Ninja 48",
      hp: 718,
      speed: 1.54,
      aggression: 0.62,
      color: "hsl(335 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-49",
      name: "Static Samurai 49",
      hp: 732,
      speed: 1.66,
      aggression: 0.74,
      color: "hsl(191 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-50",
      name: "Chrome Ninja 50",
      hp: 746,
      speed: 1.78,
      aggression: 0.81,
      color: "hsl(357 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-51",
      name: "Laser Monk 51",
      hp: 760,
      speed: 0.7,
      aggression: 0.54,
      color: "hsl(204 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-52",
      name: "Plasma Daimyo 52",
      hp: 774,
      speed: 0.82,
      aggression: 0.33,
      color: "hsl(290 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-53",
      name: "Plasma Daimyo 53",
      hp: 788,
      speed: 0.94,
      aggression: 0.31,
      color: "hsl(189 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-54",
      name: "Chrome Ninja 54",
      hp: 802,
      speed: 1.06,
      aggression: 0.87,
      color: "hsl(315 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-55",
      name: "Neon Ronin 55",
      hp: 816,
      speed: 1.18,
      aggression: 0.46,
      color: "hsl(213 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-56",
      name: "Laser Monk 56",
      hp: 830,
      speed: 1.3,
      aggression: 0.29,
      color: "hsl(313 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-57",
      name: "Laser Monk 57",
      hp: 844,
      speed: 1.42,
      aggression: 0.58,
      color: "hsl(203 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-58",
      name: "Static Samurai 58",
      hp: 858,
      speed: 1.54,
      aggression: 0.53,
      color: "hsl(314 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-59",
      name: "Laser Monk 59",
      hp: 872,
      speed: 1.66,
      aggression: 0.51,
      color: "hsl(176 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-60",
      name: "Chrome Ninja 60",
      hp: 886,
      speed: 1.78,
      aggression: 0.31,
      color: "hsl(337 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-61",
      name: "Neon Ronin 61",
      hp: 900,
      speed: 0.7,
      aggression: 0.5,
      color: "hsl(180 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-62",
      name: "Circuit Shogun 62",
      hp: 914,
      speed: 0.82,
      aggression: 0.36,
      color: "hsl(353 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-63",
      name: "Circuit Shogun 63",
      hp: 928,
      speed: 0.94,
      aggression: 0.33,
      color: "hsl(205 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-64",
      name: "Glitch Geisha 64",
      hp: 942,
      speed: 1.06,
      aggression: 0.74,
      color: "hsl(298 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-65",
      name: "Plasma Daimyo 65",
      hp: 956,
      speed: 1.18,
      aggression: 0.29,
      color: "hsl(172 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-66",
      name: "Static Samurai 66",
      hp: 970,
      speed: 1.3,
      aggression: 0.86,
      color: "hsl(290 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-67",
      name: "Neon Ronin 67",
      hp: 984,
      speed: 1.42,
      aggression: 0.38,
      color: "hsl(185 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-68",
      name: "Static Samurai 68",
      hp: 998,
      speed: 1.54,
      aggression: 0.55,
      color: "hsl(322 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-69",
      name: "Glitch Geisha 69",
      hp: 1012,
      speed: 1.66,
      aggression: 0.85,
      color: "hsl(216 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-70",
      name: "Chrome Ninja 70",
      hp: 1026,
      speed: 1.78,
      aggression: 0.77,
      color: "hsl(347 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-71",
      name: "Laser Monk 71",
      hp: 1040,
      speed: 0.7,
      aggression: 0.36,
      color: "hsl(185 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-72",
      name: "Laser Monk 72",
      hp: 1054,
      speed: 0.82,
      aggression: 0.21,
      color: "hsl(335 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-73",
      name: "Plasma Daimyo 73",
      hp: 1068,
      speed: 0.94,
      aggression: 0.63,
      color: "hsl(198 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-74",
      name: "Plasma Daimyo 74",
      hp: 1082,
      speed: 1.06,
      aggression: 0.42,
      color: "hsl(283 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-75",
      name: "Circuit Shogun 75",
      hp: 1096,
      speed: 1.18,
      aggression: 0.64,
      color: "hsl(170 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-76",
      name: "Hologram Yakuza 76",
      hp: 1110,
      speed: 1.3,
      aggression: 0.79,
      color: "hsl(308 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-77",
      name: "Circuit Shogun 77",
      hp: 1124,
      speed: 1.42,
      aggression: 0.4,
      color: "hsl(215 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-78",
      name: "Hologram Yakuza 78",
      hp: 1138,
      speed: 1.54,
      aggression: 0.23,
      color: "hsl(324 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-79",
      name: "Hologram Yakuza 79",
      hp: 1152,
      speed: 1.66,
      aggression: 0.86,
      color: "hsl(219 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-80",
      name: "Plasma Daimyo 80",
      hp: 1166,
      speed: 1.78,
      aggression: 0.72,
      color: "hsl(300 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-81",
      name: "Chrome Ninja 81",
      hp: 1180,
      speed: 0.7,
      aggression: 0.76,
      color: "hsl(212 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-82",
      name: "Circuit Shogun 82",
      hp: 1194,
      speed: 0.82,
      aggression: 0.95,
      color: "hsl(318 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-83",
      name: "Plasma Daimyo 83",
      hp: 1208,
      speed: 0.94,
      aggression: 0.5,
      color: "hsl(212 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-84",
      name: "Static Samurai 84",
      hp: 1222,
      speed: 1.06,
      aggression: 0.22,
      color: "hsl(303 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-85",
      name: "Hologram Yakuza 85",
      hp: 1236,
      speed: 1.18,
      aggression: 0.84,
      color: "hsl(174 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-86",
      name: "Chrome Ninja 86",
      hp: 1250,
      speed: 1.3,
      aggression: 0.76,
      color: "hsl(291 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-87",
      name: "Plasma Daimyo 87",
      hp: 1264,
      speed: 1.42,
      aggression: 0.39,
      color: "hsl(215 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-88",
      name: "Hologram Yakuza 88",
      hp: 1278,
      speed: 1.54,
      aggression: 0.64,
      color: "hsl(353 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-89",
      name: "Laser Monk 89",
      hp: 1292,
      speed: 1.66,
      aggression: 0.29,
      color: "hsl(163 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-90",
      name: "Circuit Shogun 90",
      hp: 1306,
      speed: 1.78,
      aggression: 0.41,
      color: "hsl(356 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-91",
      name: "Plasma Daimyo 91",
      hp: 1320,
      speed: 0.7,
      aggression: 0.73,
      color: "hsl(199 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-92",
      name: "Circuit Shogun 92",
      hp: 1334,
      speed: 0.82,
      aggression: 0.35,
      color: "hsl(303 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-93",
      name: "Chrome Ninja 93",
      hp: 1348,
      speed: 0.94,
      aggression: 0.27,
      color: "hsl(204 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-94",
      name: "Circuit Shogun 94",
      hp: 1362,
      speed: 1.06,
      aggression: 0.27,
      color: "hsl(359 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-95",
      name: "Laser Monk 95",
      hp: 1376,
      speed: 1.18,
      aggression: 0.91,
      color: "hsl(198 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-96",
      name: "Laser Monk 96",
      hp: 1390,
      speed: 1.3,
      aggression: 0.36,
      color: "hsl(355 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-97",
      name: "Neon Ronin 97",
      hp: 1404,
      speed: 1.42,
      aggression: 0.83,
      color: "hsl(174 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-98",
      name: "Circuit Shogun 98",
      hp: 1418,
      speed: 1.54,
      aggression: 0.45,
      color: "hsl(350 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
    {
      id: "enemy-99",
      name: "Hologram Yakuza 99",
      hp: 1432,
      speed: 1.66,
      aggression: 0.67,
      color: "hsl(201 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-100",
      name: "Circuit Shogun 100",
      hp: 1446,
      speed: 1.78,
      aggression: 0.28,
      color: "hsl(295 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-101",
      name: "Plasma Daimyo 101",
      hp: 1460,
      speed: 0.7,
      aggression: 0.48,
      color: "hsl(186 90% 62%)",
      desc: "A duelist who laughs in arpeggios."
    },
    {
      id: "enemy-102",
      name: "Static Samurai 102",
      hp: 1474,
      speed: 0.82,
      aggression: 0.38,
      color: "hsl(346 90% 62%)",
      desc: "A duelist who fights to the beat."
    },
    {
      id: "enemy-103",
      name: "Hologram Yakuza 103",
      hp: 1488,
      speed: 0.94,
      aggression: 0.76,
      color: "hsl(174 90% 62%)",
      desc: "A duelist who mirrors your slashes."
    },
    {
      id: "enemy-104",
      name: "Chrome Ninja 104",
      hp: 1502,
      speed: 1.06,
      aggression: 0.42,
      color: "hsl(289 90% 62%)",
      desc: "A duelist who vanishes on the off-beat."
    },
  ],
  TECHNIQUES: [
    {
      id: "tech-1",
      name: "Thunderclap Cut 1.1",
      comboReq: 8,
      scoreMul: 1.1,
      cost: 100,
      desc: "Unlock at 8 combo: score ×1.1 while active."
    },
    {
      id: "tech-2",
      name: "Iai Draw 1.2",
      comboReq: 10,
      scoreMul: 1.25,
      cost: 107,
      desc: "Unlock at 10 combo: score ×1.25 while active."
    },
    {
      id: "tech-3",
      name: "Blade Cyclone 1.3",
      comboReq: 12,
      scoreMul: 1.4,
      cost: 128,
      desc: "Unlock at 12 combo: score ×1.4 while active."
    },
    {
      id: "tech-4",
      name: "Thousand Petals 1.4",
      comboReq: 14,
      scoreMul: 1.55,
      cost: 163,
      desc: "Unlock at 14 combo: score ×1.55 while active."
    },
    {
      id: "tech-5",
      name: "Thunderclap Cut 1.5",
      comboReq: 16,
      scoreMul: 1.7,
      cost: 212,
      desc: "Unlock at 16 combo: score ×1.7 while active."
    },
    {
      id: "tech-6",
      name: "Iai Draw 1.6",
      comboReq: 18,
      scoreMul: 1.85,
      cost: 275,
      desc: "Unlock at 18 combo: score ×1.85 while active."
    },
    {
      id: "tech-7",
      name: "Crescent Slash 1.7",
      comboReq: 20,
      scoreMul: 2.0,
      cost: 352,
      desc: "Unlock at 20 combo: score ×2.0 while active."
    },
    {
      id: "tech-8",
      name: "Silent Step 1.8",
      comboReq: 22,
      scoreMul: 2.15,
      cost: 443,
      desc: "Unlock at 22 combo: score ×2.15 while active."
    },
    {
      id: "tech-9",
      name: "Thousand Petals 2.1",
      comboReq: 24,
      scoreMul: 1.1,
      cost: 548,
      desc: "Unlock at 24 combo: score ×1.1 while active."
    },
    {
      id: "tech-10",
      name: "Thunderclap Cut 2.2",
      comboReq: 26,
      scoreMul: 1.25,
      cost: 667,
      desc: "Unlock at 26 combo: score ×1.25 while active."
    },
    {
      id: "tech-11",
      name: "Silent Step 2.3",
      comboReq: 28,
      scoreMul: 1.4,
      cost: 800,
      desc: "Unlock at 28 combo: score ×1.4 while active."
    },
    {
      id: "tech-12",
      name: "Mirror Riposte 2.4",
      comboReq: 30,
      scoreMul: 1.55,
      cost: 947,
      desc: "Unlock at 30 combo: score ×1.55 while active."
    },
    {
      id: "tech-13",
      name: "Silent Step 2.5",
      comboReq: 32,
      scoreMul: 1.7,
      cost: 1108,
      desc: "Unlock at 32 combo: score ×1.7 while active."
    },
    {
      id: "tech-14",
      name: "Iai Draw 2.6",
      comboReq: 34,
      scoreMul: 1.85,
      cost: 1283,
      desc: "Unlock at 34 combo: score ×1.85 while active."
    },
    {
      id: "tech-15",
      name: "Mirror Riposte 2.7",
      comboReq: 36,
      scoreMul: 2.0,
      cost: 1472,
      desc: "Unlock at 36 combo: score ×2.0 while active."
    },
    {
      id: "tech-16",
      name: "Thunderclap Cut 2.8",
      comboReq: 38,
      scoreMul: 2.15,
      cost: 1675,
      desc: "Unlock at 38 combo: score ×2.15 while active."
    },
    {
      id: "tech-17",
      name: "Mirror Riposte 3.1",
      comboReq: 40,
      scoreMul: 1.1,
      cost: 1892,
      desc: "Unlock at 40 combo: score ×1.1 while active."
    },
    {
      id: "tech-18",
      name: "Thousand Petals 3.2",
      comboReq: 42,
      scoreMul: 1.25,
      cost: 2123,
      desc: "Unlock at 42 combo: score ×1.25 while active."
    },
    {
      id: "tech-19",
      name: "Mirror Riposte 3.3",
      comboReq: 44,
      scoreMul: 1.4,
      cost: 2368,
      desc: "Unlock at 44 combo: score ×1.4 while active."
    },
    {
      id: "tech-20",
      name: "Dragon Ascent 3.4",
      comboReq: 46,
      scoreMul: 1.55,
      cost: 2627,
      desc: "Unlock at 46 combo: score ×1.55 while active."
    },
    {
      id: "tech-21",
      name: "Blade Cyclone 3.5",
      comboReq: 48,
      scoreMul: 1.7,
      cost: 2900,
      desc: "Unlock at 48 combo: score ×1.7 while active."
    },
    {
      id: "tech-22",
      name: "Thunderclap Cut 3.6",
      comboReq: 50,
      scoreMul: 1.85,
      cost: 3187,
      desc: "Unlock at 50 combo: score ×1.85 while active."
    },
    {
      id: "tech-23",
      name: "Dragon Ascent 3.7",
      comboReq: 52,
      scoreMul: 2.0,
      cost: 3488,
      desc: "Unlock at 52 combo: score ×2.0 while active."
    },
    {
      id: "tech-24",
      name: "Mirror Riposte 3.8",
      comboReq: 54,
      scoreMul: 2.15,
      cost: 3803,
      desc: "Unlock at 54 combo: score ×2.15 while active."
    },
    {
      id: "tech-25",
      name: "Blade Cyclone 4.1",
      comboReq: 56,
      scoreMul: 1.1,
      cost: 4132,
      desc: "Unlock at 56 combo: score ×1.1 while active."
    },
    {
      id: "tech-26",
      name: "Mirror Riposte 4.2",
      comboReq: 58,
      scoreMul: 1.25,
      cost: 4475,
      desc: "Unlock at 58 combo: score ×1.25 while active."
    },
    {
      id: "tech-27",
      name: "Silent Step 4.3",
      comboReq: 60,
      scoreMul: 1.4,
      cost: 4832,
      desc: "Unlock at 60 combo: score ×1.4 while active."
    },
    {
      id: "tech-28",
      name: "Thousand Petals 4.4",
      comboReq: 62,
      scoreMul: 1.55,
      cost: 5203,
      desc: "Unlock at 62 combo: score ×1.55 while active."
    },
    {
      id: "tech-29",
      name: "Crescent Slash 4.5",
      comboReq: 64,
      scoreMul: 1.7,
      cost: 5588,
      desc: "Unlock at 64 combo: score ×1.7 while active."
    },
    {
      id: "tech-30",
      name: "Thunderclap Cut 4.6",
      comboReq: 66,
      scoreMul: 1.85,
      cost: 5987,
      desc: "Unlock at 66 combo: score ×1.85 while active."
    },
    {
      id: "tech-31",
      name: "Thousand Petals 4.7",
      comboReq: 68,
      scoreMul: 2.0,
      cost: 6400,
      desc: "Unlock at 68 combo: score ×2.0 while active."
    },
    {
      id: "tech-32",
      name: "Thousand Petals 4.8",
      comboReq: 70,
      scoreMul: 2.15,
      cost: 6827,
      desc: "Unlock at 70 combo: score ×2.15 while active."
    },
    {
      id: "tech-33",
      name: "Blade Cyclone 5.1",
      comboReq: 72,
      scoreMul: 1.1,
      cost: 7268,
      desc: "Unlock at 72 combo: score ×1.1 while active."
    },
    {
      id: "tech-34",
      name: "Silent Step 5.2",
      comboReq: 74,
      scoreMul: 1.25,
      cost: 7723,
      desc: "Unlock at 74 combo: score ×1.25 while active."
    },
    {
      id: "tech-35",
      name: "Crescent Slash 5.3",
      comboReq: 76,
      scoreMul: 1.4,
      cost: 8192,
      desc: "Unlock at 76 combo: score ×1.4 while active."
    },
    {
      id: "tech-36",
      name: "Crescent Slash 5.4",
      comboReq: 78,
      scoreMul: 1.55,
      cost: 8675,
      desc: "Unlock at 78 combo: score ×1.55 while active."
    },
    {
      id: "tech-37",
      name: "Dragon Ascent 5.5",
      comboReq: 80,
      scoreMul: 1.7,
      cost: 9172,
      desc: "Unlock at 80 combo: score ×1.7 while active."
    },
    {
      id: "tech-38",
      name: "Dragon Ascent 5.6",
      comboReq: 82,
      scoreMul: 1.85,
      cost: 9683,
      desc: "Unlock at 82 combo: score ×1.85 while active."
    },
    {
      id: "tech-39",
      name: "Dragon Ascent 5.7",
      comboReq: 84,
      scoreMul: 2.0,
      cost: 10208,
      desc: "Unlock at 84 combo: score ×2.0 while active."
    },
    {
      id: "tech-40",
      name: "Thunderclap Cut 5.8",
      comboReq: 86,
      scoreMul: 2.15,
      cost: 10747,
      desc: "Unlock at 86 combo: score ×2.15 while active."
    },
    {
      id: "tech-41",
      name: "Silent Step 6.1",
      comboReq: 88,
      scoreMul: 1.1,
      cost: 11300,
      desc: "Unlock at 88 combo: score ×1.1 while active."
    },
    {
      id: "tech-42",
      name: "Mirror Riposte 6.2",
      comboReq: 90,
      scoreMul: 1.25,
      cost: 11867,
      desc: "Unlock at 90 combo: score ×1.25 while active."
    },
    {
      id: "tech-43",
      name: "Blade Cyclone 6.3",
      comboReq: 92,
      scoreMul: 1.4,
      cost: 12448,
      desc: "Unlock at 92 combo: score ×1.4 while active."
    },
    {
      id: "tech-44",
      name: "Silent Step 6.4",
      comboReq: 94,
      scoreMul: 1.55,
      cost: 13043,
      desc: "Unlock at 94 combo: score ×1.55 while active."
    },
    {
      id: "tech-45",
      name: "Blade Cyclone 6.5",
      comboReq: 96,
      scoreMul: 1.7,
      cost: 13652,
      desc: "Unlock at 96 combo: score ×1.7 while active."
    },
    {
      id: "tech-46",
      name: "Blade Cyclone 6.6",
      comboReq: 98,
      scoreMul: 1.85,
      cost: 14275,
      desc: "Unlock at 98 combo: score ×1.85 while active."
    },
    {
      id: "tech-47",
      name: "Iai Draw 6.7",
      comboReq: 100,
      scoreMul: 2.0,
      cost: 14912,
      desc: "Unlock at 100 combo: score ×2.0 while active."
    },
    {
      id: "tech-48",
      name: "Silent Step 6.8",
      comboReq: 102,
      scoreMul: 2.15,
      cost: 15563,
      desc: "Unlock at 102 combo: score ×2.15 while active."
    },
    {
      id: "tech-49",
      name: "Blade Cyclone 7.1",
      comboReq: 104,
      scoreMul: 1.1,
      cost: 16228,
      desc: "Unlock at 104 combo: score ×1.1 while active."
    },
    {
      id: "tech-50",
      name: "Dragon Ascent 7.2",
      comboReq: 106,
      scoreMul: 1.25,
      cost: 16907,
      desc: "Unlock at 106 combo: score ×1.25 while active."
    },
    {
      id: "tech-51",
      name: "Crescent Slash 7.3",
      comboReq: 108,
      scoreMul: 1.4,
      cost: 17600,
      desc: "Unlock at 108 combo: score ×1.4 while active."
    },
    {
      id: "tech-52",
      name: "Iai Draw 7.4",
      comboReq: 110,
      scoreMul: 1.55,
      cost: 18307,
      desc: "Unlock at 110 combo: score ×1.55 while active."
    },
    {
      id: "tech-53",
      name: "Mirror Riposte 7.5",
      comboReq: 112,
      scoreMul: 1.7,
      cost: 19028,
      desc: "Unlock at 112 combo: score ×1.7 while active."
    },
    {
      id: "tech-54",
      name: "Thousand Petals 7.6",
      comboReq: 114,
      scoreMul: 1.85,
      cost: 19763,
      desc: "Unlock at 114 combo: score ×1.85 while active."
    },
    {
      id: "tech-55",
      name: "Mirror Riposte 7.7",
      comboReq: 116,
      scoreMul: 2.0,
      cost: 20512,
      desc: "Unlock at 116 combo: score ×2.0 while active."
    },
    {
      id: "tech-56",
      name: "Iai Draw 7.8",
      comboReq: 118,
      scoreMul: 2.15,
      cost: 21275,
      desc: "Unlock at 118 combo: score ×2.15 while active."
    },
    {
      id: "tech-57",
      name: "Crescent Slash 8.1",
      comboReq: 120,
      scoreMul: 1.1,
      cost: 22052,
      desc: "Unlock at 120 combo: score ×1.1 while active."
    },
    {
      id: "tech-58",
      name: "Mirror Riposte 8.2",
      comboReq: 122,
      scoreMul: 1.25,
      cost: 22843,
      desc: "Unlock at 122 combo: score ×1.25 while active."
    },
    {
      id: "tech-59",
      name: "Thousand Petals 8.3",
      comboReq: 124,
      scoreMul: 1.4,
      cost: 23648,
      desc: "Unlock at 124 combo: score ×1.4 while active."
    },
    {
      id: "tech-60",
      name: "Iai Draw 8.4",
      comboReq: 126,
      scoreMul: 1.55,
      cost: 24467,
      desc: "Unlock at 126 combo: score ×1.55 while active."
    },
    {
      id: "tech-61",
      name: "Thunderclap Cut 8.5",
      comboReq: 128,
      scoreMul: 1.7,
      cost: 25300,
      desc: "Unlock at 128 combo: score ×1.7 while active."
    },
    {
      id: "tech-62",
      name: "Dragon Ascent 8.6",
      comboReq: 130,
      scoreMul: 1.85,
      cost: 26147,
      desc: "Unlock at 130 combo: score ×1.85 while active."
    },
    {
      id: "tech-63",
      name: "Mirror Riposte 8.7",
      comboReq: 132,
      scoreMul: 2.0,
      cost: 27008,
      desc: "Unlock at 132 combo: score ×2.0 while active."
    },
    {
      id: "tech-64",
      name: "Silent Step 8.8",
      comboReq: 134,
      scoreMul: 2.15,
      cost: 27883,
      desc: "Unlock at 134 combo: score ×2.15 while active."
    },
    {
      id: "tech-65",
      name: "Thousand Petals 9.1",
      comboReq: 136,
      scoreMul: 1.1,
      cost: 28772,
      desc: "Unlock at 136 combo: score ×1.1 while active."
    },
    {
      id: "tech-66",
      name: "Blade Cyclone 9.2",
      comboReq: 138,
      scoreMul: 1.25,
      cost: 29675,
      desc: "Unlock at 138 combo: score ×1.25 while active."
    },
    {
      id: "tech-67",
      name: "Blade Cyclone 9.3",
      comboReq: 140,
      scoreMul: 1.4,
      cost: 30592,
      desc: "Unlock at 140 combo: score ×1.4 while active."
    },
    {
      id: "tech-68",
      name: "Iai Draw 9.4",
      comboReq: 142,
      scoreMul: 1.55,
      cost: 31523,
      desc: "Unlock at 142 combo: score ×1.55 while active."
    },
    {
      id: "tech-69",
      name: "Blade Cyclone 9.5",
      comboReq: 144,
      scoreMul: 1.7,
      cost: 32468,
      desc: "Unlock at 144 combo: score ×1.7 while active."
    },
    {
      id: "tech-70",
      name: "Dragon Ascent 9.6",
      comboReq: 146,
      scoreMul: 1.85,
      cost: 33427,
      desc: "Unlock at 146 combo: score ×1.85 while active."
    },
    {
      id: "tech-71",
      name: "Thunderclap Cut 9.7",
      comboReq: 148,
      scoreMul: 2.0,
      cost: 34400,
      desc: "Unlock at 148 combo: score ×2.0 while active."
    },
    {
      id: "tech-72",
      name: "Thunderclap Cut 9.8",
      comboReq: 150,
      scoreMul: 2.15,
      cost: 35387,
      desc: "Unlock at 150 combo: score ×2.15 while active."
    },
    {
      id: "tech-73",
      name: "Silent Step 10.1",
      comboReq: 152,
      scoreMul: 1.1,
      cost: 36388,
      desc: "Unlock at 152 combo: score ×1.1 while active."
    },
    {
      id: "tech-74",
      name: "Thousand Petals 10.2",
      comboReq: 154,
      scoreMul: 1.25,
      cost: 37403,
      desc: "Unlock at 154 combo: score ×1.25 while active."
    },
    {
      id: "tech-75",
      name: "Thousand Petals 10.3",
      comboReq: 156,
      scoreMul: 1.4,
      cost: 38432,
      desc: "Unlock at 156 combo: score ×1.4 while active."
    },
    {
      id: "tech-76",
      name: "Mirror Riposte 10.4",
      comboReq: 158,
      scoreMul: 1.55,
      cost: 39475,
      desc: "Unlock at 158 combo: score ×1.55 while active."
    },
    {
      id: "tech-77",
      name: "Iai Draw 10.5",
      comboReq: 160,
      scoreMul: 1.7,
      cost: 40532,
      desc: "Unlock at 160 combo: score ×1.7 while active."
    },
    {
      id: "tech-78",
      name: "Mirror Riposte 10.6",
      comboReq: 162,
      scoreMul: 1.85,
      cost: 41603,
      desc: "Unlock at 162 combo: score ×1.85 while active."
    },
    {
      id: "tech-79",
      name: "Mirror Riposte 10.7",
      comboReq: 164,
      scoreMul: 2.0,
      cost: 42688,
      desc: "Unlock at 164 combo: score ×2.0 while active."
    },
    {
      id: "tech-80",
      name: "Mirror Riposte 10.8",
      comboReq: 166,
      scoreMul: 2.15,
      cost: 43787,
      desc: "Unlock at 166 combo: score ×2.15 while active."
    },
    {
      id: "tech-81",
      name: "Dragon Ascent 11.1",
      comboReq: 168,
      scoreMul: 1.1,
      cost: 44900,
      desc: "Unlock at 168 combo: score ×1.1 while active."
    },
    {
      id: "tech-82",
      name: "Mirror Riposte 11.2",
      comboReq: 170,
      scoreMul: 1.25,
      cost: 46027,
      desc: "Unlock at 170 combo: score ×1.25 while active."
    },
    {
      id: "tech-83",
      name: "Thunderclap Cut 11.3",
      comboReq: 172,
      scoreMul: 1.4,
      cost: 47168,
      desc: "Unlock at 172 combo: score ×1.4 while active."
    },
    {
      id: "tech-84",
      name: "Dragon Ascent 11.4",
      comboReq: 174,
      scoreMul: 1.55,
      cost: 48323,
      desc: "Unlock at 174 combo: score ×1.55 while active."
    },
    {
      id: "tech-85",
      name: "Thunderclap Cut 11.5",
      comboReq: 176,
      scoreMul: 1.7,
      cost: 49492,
      desc: "Unlock at 176 combo: score ×1.7 while active."
    },
    {
      id: "tech-86",
      name: "Crescent Slash 11.6",
      comboReq: 178,
      scoreMul: 1.85,
      cost: 50675,
      desc: "Unlock at 178 combo: score ×1.85 while active."
    },
    {
      id: "tech-87",
      name: "Thousand Petals 11.7",
      comboReq: 180,
      scoreMul: 2.0,
      cost: 51872,
      desc: "Unlock at 180 combo: score ×2.0 while active."
    },
    {
      id: "tech-88",
      name: "Mirror Riposte 11.8",
      comboReq: 182,
      scoreMul: 2.15,
      cost: 53083,
      desc: "Unlock at 182 combo: score ×2.15 while active."
    },
    {
      id: "tech-89",
      name: "Thunderclap Cut 12.1",
      comboReq: 184,
      scoreMul: 1.1,
      cost: 54308,
      desc: "Unlock at 184 combo: score ×1.1 while active."
    },
    {
      id: "tech-90",
      name: "Mirror Riposte 12.2",
      comboReq: 186,
      scoreMul: 1.25,
      cost: 55547,
      desc: "Unlock at 186 combo: score ×1.25 while active."
    },
    {
      id: "tech-91",
      name: "Iai Draw 12.3",
      comboReq: 188,
      scoreMul: 1.4,
      cost: 56800,
      desc: "Unlock at 188 combo: score ×1.4 while active."
    },
    {
      id: "tech-92",
      name: "Mirror Riposte 12.4",
      comboReq: 190,
      scoreMul: 1.55,
      cost: 58067,
      desc: "Unlock at 190 combo: score ×1.55 while active."
    },
    {
      id: "tech-93",
      name: "Silent Step 12.5",
      comboReq: 192,
      scoreMul: 1.7,
      cost: 59348,
      desc: "Unlock at 192 combo: score ×1.7 while active."
    },
    {
      id: "tech-94",
      name: "Thunderclap Cut 12.6",
      comboReq: 194,
      scoreMul: 1.85,
      cost: 60643,
      desc: "Unlock at 194 combo: score ×1.85 while active."
    },
    {
      id: "tech-95",
      name: "Thousand Petals 12.7",
      comboReq: 196,
      scoreMul: 2.0,
      cost: 61952,
      desc: "Unlock at 196 combo: score ×2.0 while active."
    },
    {
      id: "tech-96",
      name: "Thousand Petals 12.8",
      comboReq: 198,
      scoreMul: 2.15,
      cost: 63275,
      desc: "Unlock at 198 combo: score ×2.15 while active."
    },
    {
      id: "tech-97",
      name: "Dragon Ascent 13.1",
      comboReq: 200,
      scoreMul: 1.1,
      cost: 64612,
      desc: "Unlock at 200 combo: score ×1.1 while active."
    },
    {
      id: "tech-98",
      name: "Silent Step 13.2",
      comboReq: 202,
      scoreMul: 1.25,
      cost: 65963,
      desc: "Unlock at 202 combo: score ×1.25 while active."
    },
    {
      id: "tech-99",
      name: "Mirror Riposte 13.3",
      comboReq: 204,
      scoreMul: 1.4,
      cost: 67328,
      desc: "Unlock at 204 combo: score ×1.4 while active."
    },
    {
      id: "tech-100",
      name: "Iai Draw 13.4",
      comboReq: 206,
      scoreMul: 1.55,
      cost: 68707,
      desc: "Unlock at 206 combo: score ×1.55 while active."
    },
    {
      id: "tech-101",
      name: "Mirror Riposte 13.5",
      comboReq: 208,
      scoreMul: 1.7,
      cost: 70100,
      desc: "Unlock at 208 combo: score ×1.7 while active."
    },
    {
      id: "tech-102",
      name: "Crescent Slash 13.6",
      comboReq: 210,
      scoreMul: 1.85,
      cost: 71507,
      desc: "Unlock at 210 combo: score ×1.85 while active."
    },
    {
      id: "tech-103",
      name: "Silent Step 13.7",
      comboReq: 212,
      scoreMul: 2.0,
      cost: 72928,
      desc: "Unlock at 212 combo: score ×2.0 while active."
    },
    {
      id: "tech-104",
      name: "Dragon Ascent 13.8",
      comboReq: 214,
      scoreMul: 2.15,
      cost: 74363,
      desc: "Unlock at 214 combo: score ×2.15 while active."
    },
    {
      id: "tech-105",
      name: "Silent Step 14.1",
      comboReq: 216,
      scoreMul: 1.1,
      cost: 75812,
      desc: "Unlock at 216 combo: score ×1.1 while active."
    },
    {
      id: "tech-106",
      name: "Dragon Ascent 14.2",
      comboReq: 218,
      scoreMul: 1.25,
      cost: 77275,
      desc: "Unlock at 218 combo: score ×1.25 while active."
    },
    {
      id: "tech-107",
      name: "Crescent Slash 14.3",
      comboReq: 220,
      scoreMul: 1.4,
      cost: 78752,
      desc: "Unlock at 220 combo: score ×1.4 while active."
    },
    {
      id: "tech-108",
      name: "Iai Draw 14.4",
      comboReq: 222,
      scoreMul: 1.55,
      cost: 80243,
      desc: "Unlock at 222 combo: score ×1.55 while active."
    },
    {
      id: "tech-109",
      name: "Thousand Petals 14.5",
      comboReq: 224,
      scoreMul: 1.7,
      cost: 81748,
      desc: "Unlock at 224 combo: score ×1.7 while active."
    },
    {
      id: "tech-110",
      name: "Mirror Riposte 14.6",
      comboReq: 226,
      scoreMul: 1.85,
      cost: 83267,
      desc: "Unlock at 226 combo: score ×1.85 while active."
    },
  ],
  STAGES: [
    {
      id: "stage-1",
      name: "Arcade Shrine 1",
      songId: "song-1",
      enemyId: "enemy-1",
      hp: 80,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-2",
      name: "Rooftop Dojo 1",
      songId: "song-2",
      enemyId: "enemy-2",
      hp: 92,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-3",
      name: "Arcade Shrine 1",
      songId: "song-3",
      enemyId: "enemy-3",
      hp: 104,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-4",
      name: "Festival Street 1",
      songId: "song-4",
      enemyId: "enemy-4",
      hp: 116,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-5",
      name: "Festival Street 1",
      songId: "song-5",
      enemyId: "enemy-5",
      hp: 128,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-6",
      name: "Festival Street 1",
      songId: "song-6",
      enemyId: "enemy-6",
      hp: 140,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-7",
      name: "Sky Pagoda 1",
      songId: "song-7",
      enemyId: "enemy-7",
      hp: 152,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-8",
      name: "Subway Tunnel 1",
      songId: "song-8",
      enemyId: "enemy-8",
      hp: 164,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-9",
      name: "Sakura Bridge 2",
      songId: "song-9",
      enemyId: "enemy-9",
      hp: 176,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-10",
      name: "Sakura Bridge 2",
      songId: "song-10",
      enemyId: "enemy-10",
      hp: 188,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-11",
      name: "Sky Pagoda 2",
      songId: "song-11",
      enemyId: "enemy-11",
      hp: 200,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-12",
      name: "Subway Tunnel 2",
      songId: "song-12",
      enemyId: "enemy-12",
      hp: 212,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-13",
      name: "Rooftop Dojo 2",
      songId: "song-13",
      enemyId: "enemy-13",
      hp: 224,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-14",
      name: "Subway Tunnel 2",
      songId: "song-14",
      enemyId: "enemy-14",
      hp: 236,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-15",
      name: "Sakura Bridge 2",
      songId: "song-15",
      enemyId: "enemy-15",
      hp: 248,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-16",
      name: "Arcade Shrine 2",
      songId: "song-16",
      enemyId: "enemy-16",
      hp: 260,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-17",
      name: "Festival Street 3",
      songId: "song-17",
      enemyId: "enemy-17",
      hp: 272,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-18",
      name: "Rooftop Dojo 3",
      songId: "song-18",
      enemyId: "enemy-18",
      hp: 284,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-19",
      name: "Sakura Bridge 3",
      songId: "song-19",
      enemyId: "enemy-19",
      hp: 296,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-20",
      name: "Sakura Bridge 3",
      songId: "song-20",
      enemyId: "enemy-20",
      hp: 308,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-21",
      name: "Subway Tunnel 3",
      songId: "song-21",
      enemyId: "enemy-21",
      hp: 320,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-22",
      name: "Sakura Bridge 3",
      songId: "song-22",
      enemyId: "enemy-22",
      hp: 332,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-23",
      name: "Rain Pier 3",
      songId: "song-23",
      enemyId: "enemy-23",
      hp: 344,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-24",
      name: "Sky Pagoda 3",
      songId: "song-24",
      enemyId: "enemy-24",
      hp: 356,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-25",
      name: "Sakura Bridge 4",
      songId: "song-25",
      enemyId: "enemy-25",
      hp: 368,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-26",
      name: "Sky Pagoda 4",
      songId: "song-26",
      enemyId: "enemy-26",
      hp: 380,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-27",
      name: "Subway Tunnel 4",
      songId: "song-27",
      enemyId: "enemy-27",
      hp: 392,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-28",
      name: "Sakura Bridge 4",
      songId: "song-28",
      enemyId: "enemy-28",
      hp: 404,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-29",
      name: "Sakura Bridge 4",
      songId: "song-29",
      enemyId: "enemy-29",
      hp: 416,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-30",
      name: "Festival Street 4",
      songId: "song-30",
      enemyId: "enemy-30",
      hp: 428,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-31",
      name: "Sakura Bridge 4",
      songId: "song-31",
      enemyId: "enemy-31",
      hp: 440,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-32",
      name: "Festival Street 4",
      songId: "song-32",
      enemyId: "enemy-32",
      hp: 452,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-33",
      name: "Neon Alley 5",
      songId: "song-33",
      enemyId: "enemy-33",
      hp: 464,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-34",
      name: "Neon Alley 5",
      songId: "song-34",
      enemyId: "enemy-34",
      hp: 476,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-35",
      name: "Festival Street 5",
      songId: "song-35",
      enemyId: "enemy-35",
      hp: 488,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-36",
      name: "Arcade Shrine 5",
      songId: "song-36",
      enemyId: "enemy-36",
      hp: 500,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-37",
      name: "Sakura Bridge 5",
      songId: "song-37",
      enemyId: "enemy-37",
      hp: 512,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-38",
      name: "Subway Tunnel 5",
      songId: "song-38",
      enemyId: "enemy-38",
      hp: 524,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-39",
      name: "Subway Tunnel 5",
      songId: "song-39",
      enemyId: "enemy-39",
      hp: 536,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-40",
      name: "Arcade Shrine 5",
      songId: "song-40",
      enemyId: "enemy-40",
      hp: 548,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-41",
      name: "Festival Street 6",
      songId: "song-41",
      enemyId: "enemy-41",
      hp: 560,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-42",
      name: "Sakura Bridge 6",
      songId: "song-42",
      enemyId: "enemy-42",
      hp: 572,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-43",
      name: "Sky Pagoda 6",
      songId: "song-43",
      enemyId: "enemy-43",
      hp: 584,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-44",
      name: "Rain Pier 6",
      songId: "song-44",
      enemyId: "enemy-44",
      hp: 596,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-45",
      name: "Subway Tunnel 6",
      songId: "song-45",
      enemyId: "enemy-45",
      hp: 608,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-46",
      name: "Neon Alley 6",
      songId: "song-46",
      enemyId: "enemy-46",
      hp: 620,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-47",
      name: "Rooftop Dojo 6",
      songId: "song-47",
      enemyId: "enemy-47",
      hp: 632,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-48",
      name: "Rain Pier 6",
      songId: "song-48",
      enemyId: "enemy-48",
      hp: 644,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-49",
      name: "Arcade Shrine 7",
      songId: "song-49",
      enemyId: "enemy-49",
      hp: 656,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-50",
      name: "Arcade Shrine 7",
      songId: "song-50",
      enemyId: "enemy-50",
      hp: 668,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-51",
      name: "Sky Pagoda 7",
      songId: "song-51",
      enemyId: "enemy-51",
      hp: 680,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-52",
      name: "Sky Pagoda 7",
      songId: "song-52",
      enemyId: "enemy-52",
      hp: 692,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-53",
      name: "Neon Alley 7",
      songId: "song-53",
      enemyId: "enemy-53",
      hp: 704,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-54",
      name: "Neon Alley 7",
      songId: "song-54",
      enemyId: "enemy-54",
      hp: 716,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-55",
      name: "Rooftop Dojo 7",
      songId: "song-55",
      enemyId: "enemy-55",
      hp: 728,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-56",
      name: "Sakura Bridge 7",
      songId: "song-56",
      enemyId: "enemy-56",
      hp: 740,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-57",
      name: "Subway Tunnel 8",
      songId: "song-57",
      enemyId: "enemy-57",
      hp: 752,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-58",
      name: "Sky Pagoda 8",
      songId: "song-58",
      enemyId: "enemy-58",
      hp: 764,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-59",
      name: "Sakura Bridge 8",
      songId: "song-59",
      enemyId: "enemy-59",
      hp: 776,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-60",
      name: "Neon Alley 8",
      songId: "song-60",
      enemyId: "enemy-60",
      hp: 788,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-61",
      name: "Subway Tunnel 8",
      songId: "song-61",
      enemyId: "enemy-61",
      hp: 800,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-62",
      name: "Neon Alley 8",
      songId: "song-62",
      enemyId: "enemy-62",
      hp: 812,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-63",
      name: "Sky Pagoda 8",
      songId: "song-63",
      enemyId: "enemy-63",
      hp: 824,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-64",
      name: "Neon Alley 8",
      songId: "song-64",
      enemyId: "enemy-64",
      hp: 836,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-65",
      name: "Festival Street 9",
      songId: "song-65",
      enemyId: "enemy-65",
      hp: 848,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-66",
      name: "Rain Pier 9",
      songId: "song-66",
      enemyId: "enemy-66",
      hp: 860,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-67",
      name: "Sky Pagoda 9",
      songId: "song-67",
      enemyId: "enemy-67",
      hp: 872,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-68",
      name: "Arcade Shrine 9",
      songId: "song-68",
      enemyId: "enemy-68",
      hp: 884,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-69",
      name: "Sakura Bridge 9",
      songId: "song-69",
      enemyId: "enemy-69",
      hp: 896,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-70",
      name: "Neon Alley 9",
      songId: "song-70",
      enemyId: "enemy-70",
      hp: 908,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-71",
      name: "Sakura Bridge 9",
      songId: "song-71",
      enemyId: "enemy-71",
      hp: 920,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-72",
      name: "Subway Tunnel 9",
      songId: "song-72",
      enemyId: "enemy-72",
      hp: 932,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-73",
      name: "Arcade Shrine 10",
      songId: "song-73",
      enemyId: "enemy-73",
      hp: 944,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-74",
      name: "Sakura Bridge 10",
      songId: "song-74",
      enemyId: "enemy-74",
      hp: 956,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-75",
      name: "Sakura Bridge 10",
      songId: "song-75",
      enemyId: "enemy-75",
      hp: 968,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-76",
      name: "Rooftop Dojo 10",
      songId: "song-76",
      enemyId: "enemy-76",
      hp: 980,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-77",
      name: "Rain Pier 10",
      songId: "song-77",
      enemyId: "enemy-77",
      hp: 992,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-78",
      name: "Festival Street 10",
      songId: "song-78",
      enemyId: "enemy-78",
      hp: 1004,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-79",
      name: "Sakura Bridge 10",
      songId: "song-79",
      enemyId: "enemy-79",
      hp: 1016,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-80",
      name: "Rooftop Dojo 10",
      songId: "song-80",
      enemyId: "enemy-80",
      hp: 1028,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-81",
      name: "Sky Pagoda 11",
      songId: "song-81",
      enemyId: "enemy-81",
      hp: 1040,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-82",
      name: "Sky Pagoda 11",
      songId: "song-82",
      enemyId: "enemy-82",
      hp: 1052,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-83",
      name: "Arcade Shrine 11",
      songId: "song-83",
      enemyId: "enemy-83",
      hp: 1064,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-84",
      name: "Rain Pier 11",
      songId: "song-84",
      enemyId: "enemy-84",
      hp: 1076,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-85",
      name: "Sakura Bridge 11",
      songId: "song-85",
      enemyId: "enemy-85",
      hp: 1088,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-86",
      name: "Festival Street 11",
      songId: "song-86",
      enemyId: "enemy-86",
      hp: 1100,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-87",
      name: "Neon Alley 11",
      songId: "song-87",
      enemyId: "enemy-87",
      hp: 1112,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-88",
      name: "Arcade Shrine 11",
      songId: "song-88",
      enemyId: "enemy-88",
      hp: 1124,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-89",
      name: "Rain Pier 12",
      songId: "song-89",
      enemyId: "enemy-89",
      hp: 1136,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-90",
      name: "Subway Tunnel 12",
      songId: "song-90",
      enemyId: "enemy-90",
      hp: 1148,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-91",
      name: "Sky Pagoda 12",
      songId: "song-91",
      enemyId: "enemy-91",
      hp: 1160,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-92",
      name: "Sakura Bridge 12",
      songId: "song-92",
      enemyId: "enemy-92",
      hp: 1172,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-93",
      name: "Festival Street 12",
      songId: "song-93",
      enemyId: "enemy-93",
      hp: 1184,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-94",
      name: "Rooftop Dojo 12",
      songId: "song-94",
      enemyId: "enemy-94",
      hp: 1196,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-95",
      name: "Rain Pier 12",
      songId: "song-95",
      enemyId: "enemy-95",
      hp: 1208,
      desc: "Duel under hologram cherry blossoms."
    },
    {
      id: "stage-96",
      name: "Festival Street 12",
      songId: "song-96",
      enemyId: "enemy-96",
      hp: 1220,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-97",
      name: "Subway Tunnel 13",
      songId: "song-97",
      enemyId: "enemy-97",
      hp: 1232,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-98",
      name: "Neon Alley 13",
      songId: "song-98",
      enemyId: "enemy-98",
      hp: 1244,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-99",
      name: "Sakura Bridge 13",
      songId: "song-99",
      enemyId: "enemy-99",
      hp: 1256,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-100",
      name: "Festival Street 13",
      songId: "song-100",
      enemyId: "enemy-100",
      hp: 1268,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-101",
      name: "Rain Pier 13",
      songId: "song-101",
      enemyId: "enemy-101",
      hp: 1280,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-102",
      name: "Festival Street 13",
      songId: "song-102",
      enemyId: "enemy-102",
      hp: 1292,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-103",
      name: "Arcade Shrine 13",
      songId: "song-103",
      enemyId: "enemy-103",
      hp: 1304,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-104",
      name: "Rain Pier 13",
      songId: "song-104",
      enemyId: "enemy-104",
      hp: 1316,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-105",
      name: "Rooftop Dojo 14",
      songId: "song-105",
      enemyId: "enemy-1",
      hp: 1328,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-106",
      name: "Rain Pier 14",
      songId: "song-106",
      enemyId: "enemy-2",
      hp: 1340,
      desc: "Duel under a giant moon."
    },
    {
      id: "stage-107",
      name: "Arcade Shrine 14",
      songId: "song-107",
      enemyId: "enemy-3",
      hp: 1352,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-108",
      name: "Festival Street 14",
      songId: "song-108",
      enemyId: "enemy-4",
      hp: 1364,
      desc: "Duel under acid rain."
    },
    {
      id: "stage-109",
      name: "Festival Street 14",
      songId: "song-109",
      enemyId: "enemy-5",
      hp: 1376,
      desc: "Duel under paper lanterns."
    },
    {
      id: "stage-110",
      name: "Subway Tunnel 14",
      songId: "song-110",
      enemyId: "enemy-6",
      hp: 1388,
      desc: "Duel under a giant moon."
    },
  ],
  RANKS: [
    {
      rank: "S",
      minAccuracy: 97,
      title: "Dishonoured (S)",
      desc: "Accuracy at least 97% earns rank S."
    },
    {
      rank: "A",
      minAccuracy: 90,
      title: "Blade Saint (A)",
      desc: "Accuracy at least 90% earns rank A."
    },
    {
      rank: "B",
      minAccuracy: 80,
      title: "Master (B)",
      desc: "Accuracy at least 80% earns rank B."
    },
    {
      rank: "C",
      minAccuracy: 68,
      title: "Blade Saint (C)",
      desc: "Accuracy at least 68% earns rank C."
    },
    {
      rank: "D",
      minAccuracy: 52,
      title: "Dishonoured (D)",
      desc: "Accuracy at least 52% earns rank D."
    },
    {
      rank: "F",
      minAccuracy: 0,
      title: "Student (F)",
      desc: "Accuracy at least 0% earns rank F."
    },
  ],
  };
  WBP.NeonSamuraiData=SAMURAI_DATA;


})(typeof window !== 'undefined' ? window : globalThis);

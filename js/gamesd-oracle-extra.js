/* WhiskyBossPad gamesd — Crystal Oracle zodiac/dreams/runes. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var ZODIAC = [
  {
    "id": "aries",
    "name": "Aries",
    "icon": "♈",
    "element": "Fire",
    "dates": "Mar 21–Apr 19",
    "traits": "Aries (Fire): bold and pioneering.",
    "luckyDay": "Tuesday",
    "crystal": "Amethyst",
    "affirmation": "I honour my fire nature today."
  },
  {
    "id": "taurus",
    "name": "Taurus",
    "icon": "♉",
    "element": "Earth",
    "dates": "Apr 20–May 20",
    "traits": "Taurus (Earth): steady and sensual.",
    "luckyDay": "Friday",
    "crystal": "Citrine",
    "affirmation": "I honour my earth nature today."
  },
  {
    "id": "gemini",
    "name": "Gemini",
    "icon": "♊",
    "element": "Air",
    "dates": "May 21–Jun 20",
    "traits": "Gemini (Air): curious and witty.",
    "luckyDay": "Wednesday",
    "crystal": "Labradorite",
    "affirmation": "I honour my air nature today."
  },
  {
    "id": "cancer",
    "name": "Cancer",
    "icon": "♋",
    "element": "Water",
    "dates": "Jun 21–Jul 22",
    "traits": "Cancer (Water): tender and protective.",
    "luckyDay": "Monday",
    "crystal": "Aquamarine",
    "affirmation": "I honour my water nature today."
  },
  {
    "id": "leo",
    "name": "Leo",
    "icon": "♌",
    "element": "Fire",
    "dates": "Jul 23–Aug 22",
    "traits": "Leo (Fire): radiant and generous.",
    "luckyDay": "Sunday",
    "crystal": "Turquoise",
    "affirmation": "I honour my fire nature today."
  },
  {
    "id": "virgo",
    "name": "Virgo",
    "icon": "♍",
    "element": "Earth",
    "dates": "Aug 23–Sep 22",
    "traits": "Virgo (Earth): precise and helpful.",
    "luckyDay": "Wednesday",
    "crystal": "Onyx",
    "affirmation": "I honour my earth nature today."
  },
  {
    "id": "libra",
    "name": "Libra",
    "icon": "♎",
    "element": "Air",
    "dates": "Sep 23–Oct 22",
    "traits": "Libra (Air): graceful and diplomatic.",
    "luckyDay": "Friday",
    "crystal": "Fluorite",
    "affirmation": "I honour my air nature today."
  },
  {
    "id": "scorpio",
    "name": "Scorpio",
    "icon": "♏",
    "element": "Water",
    "dates": "Oct 23–Nov 21",
    "traits": "Scorpio (Water): intense and magnetic.",
    "luckyDay": "Tuesday",
    "crystal": "Smoky Quartz",
    "affirmation": "I honour my water nature today."
  },
  {
    "id": "sagittarius",
    "name": "Sagittarius",
    "icon": "♐",
    "element": "Fire",
    "dates": "Nov 22–Dec 21",
    "traits": "Sagittarius (Fire): adventurous and honest.",
    "luckyDay": "Thursday",
    "crystal": "Amazonite",
    "affirmation": "I honour my fire nature today."
  },
  {
    "id": "capricorn",
    "name": "Capricorn",
    "icon": "♑",
    "element": "Earth",
    "dates": "Dec 22–Jan 19",
    "traits": "Capricorn (Earth): ambitious and patient.",
    "luckyDay": "Saturday",
    "crystal": "Rhodonite",
    "affirmation": "I honour my earth nature today."
  },
  {
    "id": "aquarius",
    "name": "Aquarius",
    "icon": "♒",
    "element": "Air",
    "dates": "Jan 20–Feb 18",
    "traits": "Aquarius (Air): original and visionary.",
    "luckyDay": "Saturday",
    "crystal": "Bloodstone",
    "affirmation": "I honour my air nature today."
  },
  {
    "id": "pisces",
    "name": "Pisces",
    "icon": "♓",
    "element": "Water",
    "dates": "Feb 19–Mar 20",
    "traits": "Pisces (Water): dreamy and compassionate.",
    "luckyDay": "Thursday",
    "crystal": "Apatite",
    "affirmation": "I honour my water nature today."
  }
];
var DREAM_SYMBOLS = [
  {
    "id": "dream0",
    "symbol": "flying",
    "icon": "💤",
    "meaning": "Dreaming of flying often reflects freedom stirring beneath the surface.",
    "advice": "Ask what flying means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream1",
    "symbol": "falling",
    "icon": "💤",
    "meaning": "Dreaming of falling often reflects change stirring beneath the surface.",
    "advice": "Ask what falling means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream2",
    "symbol": "ocean",
    "icon": "💤",
    "meaning": "Dreaming of ocean often reflects emotion stirring beneath the surface.",
    "advice": "Ask what ocean means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream3",
    "symbol": "teeth",
    "icon": "💤",
    "meaning": "Dreaming of teeth often reflects growth stirring beneath the surface.",
    "advice": "Ask what teeth means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream4",
    "symbol": "chase",
    "icon": "💤",
    "meaning": "Dreaming of chase often reflects desire stirring beneath the surface.",
    "advice": "Ask what chase means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream5",
    "symbol": "house",
    "icon": "💤",
    "meaning": "Dreaming of house often reflects memory stirring beneath the surface.",
    "advice": "Ask what house means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream6",
    "symbol": "door",
    "icon": "💤",
    "meaning": "Dreaming of door often reflects freedom stirring beneath the surface.",
    "advice": "Ask what door means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream7",
    "symbol": "key",
    "icon": "💤",
    "meaning": "Dreaming of key often reflects change stirring beneath the surface.",
    "advice": "Ask what key means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream8",
    "symbol": "mirror",
    "icon": "💤",
    "meaning": "Dreaming of mirror often reflects emotion stirring beneath the surface.",
    "advice": "Ask what mirror means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream9",
    "symbol": "bridge",
    "icon": "💤",
    "meaning": "Dreaming of bridge often reflects growth stirring beneath the surface.",
    "advice": "Ask what bridge means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream10",
    "symbol": "garden",
    "icon": "💤",
    "meaning": "Dreaming of garden often reflects desire stirring beneath the surface.",
    "advice": "Ask what garden means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream11",
    "symbol": "storm",
    "icon": "💤",
    "meaning": "Dreaming of storm often reflects memory stirring beneath the surface.",
    "advice": "Ask what storm means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream12",
    "symbol": "baby",
    "icon": "💤",
    "meaning": "Dreaming of baby often reflects freedom stirring beneath the surface.",
    "advice": "Ask what baby means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream13",
    "symbol": "wedding",
    "icon": "💤",
    "meaning": "Dreaming of wedding often reflects change stirring beneath the surface.",
    "advice": "Ask what wedding means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream14",
    "symbol": "exam",
    "icon": "💤",
    "meaning": "Dreaming of exam often reflects emotion stirring beneath the surface.",
    "advice": "Ask what exam means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream15",
    "symbol": "train",
    "icon": "💤",
    "meaning": "Dreaming of train often reflects growth stirring beneath the surface.",
    "advice": "Ask what train means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream16",
    "symbol": "island",
    "icon": "💤",
    "meaning": "Dreaming of island often reflects desire stirring beneath the surface.",
    "advice": "Ask what island means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream17",
    "symbol": "mountain",
    "icon": "💤",
    "meaning": "Dreaming of mountain often reflects memory stirring beneath the surface.",
    "advice": "Ask what mountain means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream18",
    "symbol": "river",
    "icon": "💤",
    "meaning": "Dreaming of river often reflects freedom stirring beneath the surface.",
    "advice": "Ask what river means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream19",
    "symbol": "fire",
    "icon": "💤",
    "meaning": "Dreaming of fire often reflects change stirring beneath the surface.",
    "advice": "Ask what fire means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream20",
    "symbol": "snow",
    "icon": "💤",
    "meaning": "Dreaming of snow often reflects emotion stirring beneath the surface.",
    "advice": "Ask what snow means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream21",
    "symbol": "cat",
    "icon": "💤",
    "meaning": "Dreaming of cat often reflects growth stirring beneath the surface.",
    "advice": "Ask what cat means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream22",
    "symbol": "dog",
    "icon": "💤",
    "meaning": "Dreaming of dog often reflects desire stirring beneath the surface.",
    "advice": "Ask what dog means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream23",
    "symbol": "bird",
    "icon": "💤",
    "meaning": "Dreaming of bird often reflects memory stirring beneath the surface.",
    "advice": "Ask what bird means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream24",
    "symbol": "snake",
    "icon": "💤",
    "meaning": "Dreaming of snake often reflects freedom stirring beneath the surface.",
    "advice": "Ask what snake means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream25",
    "symbol": "whale",
    "icon": "💤",
    "meaning": "Dreaming of whale often reflects change stirring beneath the surface.",
    "advice": "Ask what whale means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream26",
    "symbol": "moon",
    "icon": "💤",
    "meaning": "Dreaming of moon often reflects emotion stirring beneath the surface.",
    "advice": "Ask what moon means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream27",
    "symbol": "sun",
    "icon": "💤",
    "meaning": "Dreaming of sun often reflects growth stirring beneath the surface.",
    "advice": "Ask what sun means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream28",
    "symbol": "stars",
    "icon": "💤",
    "meaning": "Dreaming of stars often reflects desire stirring beneath the surface.",
    "advice": "Ask what stars means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream29",
    "symbol": "stairs",
    "icon": "💤",
    "meaning": "Dreaming of stairs often reflects memory stirring beneath the surface.",
    "advice": "Ask what stairs means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream30",
    "symbol": "library",
    "icon": "💤",
    "meaning": "Dreaming of library often reflects freedom stirring beneath the surface.",
    "advice": "Ask what library means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream31",
    "symbol": "market",
    "icon": "💤",
    "meaning": "Dreaming of market often reflects change stirring beneath the surface.",
    "advice": "Ask what market means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream32",
    "symbol": "forest",
    "icon": "💤",
    "meaning": "Dreaming of forest often reflects emotion stirring beneath the surface.",
    "advice": "Ask what forest means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream33",
    "symbol": "desert",
    "icon": "💤",
    "meaning": "Dreaming of desert often reflects growth stirring beneath the surface.",
    "advice": "Ask what desert means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream34",
    "symbol": "lighthouse",
    "icon": "💤",
    "meaning": "Dreaming of lighthouse often reflects desire stirring beneath the surface.",
    "advice": "Ask what lighthouse means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream35",
    "symbol": "boat",
    "icon": "💤",
    "meaning": "Dreaming of boat often reflects memory stirring beneath the surface.",
    "advice": "Ask what boat means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream36",
    "symbol": "kite",
    "icon": "💤",
    "meaning": "Dreaming of kite often reflects freedom stirring beneath the surface.",
    "advice": "Ask what kite means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream37",
    "symbol": "lantern",
    "icon": "💤",
    "meaning": "Dreaming of lantern often reflects change stirring beneath the surface.",
    "advice": "Ask what lantern means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream38",
    "symbol": "crystal",
    "icon": "💤",
    "meaning": "Dreaming of crystal often reflects emotion stirring beneath the surface.",
    "advice": "Ask what crystal means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream39",
    "symbol": "feather",
    "icon": "💤",
    "meaning": "Dreaming of feather often reflects growth stirring beneath the surface.",
    "advice": "Ask what feather means to you personally; your association matters most. Entertainment only."
  },
  {
    "id": "dream40",
    "symbol": "shell",
    "icon": "💤",
    "meaning": "Dreaming of shell often reflects desire stirring beneath the surface.",
    "advice": "Ask what shell means to you personally; your association matters most. Entertainment only."
  }
];
var RUNES = [
  {
    "id": "fehu",
    "name": "Fehu",
    "glyph": "ᚠ",
    "meaning": "wealth",
    "desc": "Fehu ᚠ: the rune of wealth. Drawn for reflection, entertainment only."
  },
  {
    "id": "uruz",
    "name": "Uruz",
    "glyph": "ᚢ",
    "meaning": "strength",
    "desc": "Uruz ᚢ: the rune of strength. Drawn for reflection, entertainment only."
  },
  {
    "id": "thurisaz",
    "name": "Thurisaz",
    "glyph": "ᚦ",
    "meaning": "thorn",
    "desc": "Thurisaz ᚦ: the rune of thorn. Drawn for reflection, entertainment only."
  },
  {
    "id": "ansuz",
    "name": "Ansuz",
    "glyph": "ᚨ",
    "meaning": "message",
    "desc": "Ansuz ᚨ: the rune of message. Drawn for reflection, entertainment only."
  },
  {
    "id": "raidho",
    "name": "Raidho",
    "glyph": "ᚱ",
    "meaning": "journey",
    "desc": "Raidho ᚱ: the rune of journey. Drawn for reflection, entertainment only."
  },
  {
    "id": "kenaz",
    "name": "Kenaz",
    "glyph": "ᚲ",
    "meaning": "torch",
    "desc": "Kenaz ᚲ: the rune of torch. Drawn for reflection, entertainment only."
  },
  {
    "id": "gebo",
    "name": "Gebo",
    "glyph": "ᚷ",
    "meaning": "gift",
    "desc": "Gebo ᚷ: the rune of gift. Drawn for reflection, entertainment only."
  },
  {
    "id": "wunjo",
    "name": "Wunjo",
    "glyph": "ᚹ",
    "meaning": "joy",
    "desc": "Wunjo ᚹ: the rune of joy. Drawn for reflection, entertainment only."
  },
  {
    "id": "hagalaz",
    "name": "Hagalaz",
    "glyph": "ᚺ",
    "meaning": "hail",
    "desc": "Hagalaz ᚺ: the rune of hail. Drawn for reflection, entertainment only."
  },
  {
    "id": "nauthiz",
    "name": "Nauthiz",
    "glyph": "ᚾ",
    "meaning": "need",
    "desc": "Nauthiz ᚾ: the rune of need. Drawn for reflection, entertainment only."
  },
  {
    "id": "isa",
    "name": "Isa",
    "glyph": "ᛁ",
    "meaning": "ice",
    "desc": "Isa ᛁ: the rune of ice. Drawn for reflection, entertainment only."
  },
  {
    "id": "jera",
    "name": "Jera",
    "glyph": "ᛃ",
    "meaning": "harvest",
    "desc": "Jera ᛃ: the rune of harvest. Drawn for reflection, entertainment only."
  },
  {
    "id": "eihwaz",
    "name": "Eihwaz",
    "glyph": "ᛇ",
    "meaning": "yew",
    "desc": "Eihwaz ᛇ: the rune of yew. Drawn for reflection, entertainment only."
  },
  {
    "id": "perthro",
    "name": "Perthro",
    "glyph": "ᛈ",
    "meaning": "mystery",
    "desc": "Perthro ᛈ: the rune of mystery. Drawn for reflection, entertainment only."
  },
  {
    "id": "algiz",
    "name": "Algiz",
    "glyph": "ᛉ",
    "meaning": "protection",
    "desc": "Algiz ᛉ: the rune of protection. Drawn for reflection, entertainment only."
  },
  {
    "id": "sowilo",
    "name": "Sowilo",
    "glyph": "ᛋ",
    "meaning": "sun",
    "desc": "Sowilo ᛋ: the rune of sun. Drawn for reflection, entertainment only."
  },
  {
    "id": "tiwaz",
    "name": "Tiwaz",
    "glyph": "ᛏ",
    "meaning": "honour",
    "desc": "Tiwaz ᛏ: the rune of honour. Drawn for reflection, entertainment only."
  },
  {
    "id": "berkano",
    "name": "Berkano",
    "glyph": "ᛒ",
    "meaning": "birch",
    "desc": "Berkano ᛒ: the rune of birch. Drawn for reflection, entertainment only."
  },
  {
    "id": "ehwaz",
    "name": "Ehwaz",
    "glyph": "ᛖ",
    "meaning": "horse",
    "desc": "Ehwaz ᛖ: the rune of horse. Drawn for reflection, entertainment only."
  },
  {
    "id": "mannaz",
    "name": "Mannaz",
    "glyph": "ᛗ",
    "meaning": "humanity",
    "desc": "Mannaz ᛗ: the rune of humanity. Drawn for reflection, entertainment only."
  },
  {
    "id": "laguz",
    "name": "Laguz",
    "glyph": "ᛚ",
    "meaning": "water",
    "desc": "Laguz ᛚ: the rune of water. Drawn for reflection, entertainment only."
  },
  {
    "id": "ingwaz",
    "name": "Ingwaz",
    "glyph": "ᛜ",
    "meaning": "seed",
    "desc": "Ingwaz ᛜ: the rune of seed. Drawn for reflection, entertainment only."
  },
  {
    "id": "dagaz",
    "name": "Dagaz",
    "glyph": "ᛞ",
    "meaning": "dawn",
    "desc": "Dagaz ᛞ: the rune of dawn. Drawn for reflection, entertainment only."
  },
  {
    "id": "othala",
    "name": "Othala",
    "glyph": "ᛟ",
    "meaning": "heritage",
    "desc": "Othala ᛟ: the rune of heritage. Drawn for reflection, entertainment only."
  }
];

  WBP.OracleExtra = { ZODIAC: ZODIAC, DREAM_SYMBOLS: DREAM_SYMBOLS, RUNES: RUNES };
})(typeof window !== "undefined" ? window : globalThis);

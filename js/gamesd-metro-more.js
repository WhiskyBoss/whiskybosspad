/* WhiskyBossPad gamesd — Metro fare products/history/stories/engineering. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var FARE_PRODUCTS = [
  {
    "id": "fare0",
    "name": "Single Ride",
    "icon": "🎫",
    "price": 2.5,
    "validDays": 1,
    "desc": "Single Ride: $2.5 for 1 day(s) of travel.",
    "ridershipBonus": 0.0
  },
  {
    "id": "fare1",
    "name": "Day Pass",
    "icon": "📅",
    "price": 6.2,
    "validDays": 1,
    "desc": "Day Pass: $6.2 for 1 day(s) of travel.",
    "ridershipBonus": 0.01
  },
  {
    "id": "fare2",
    "name": "Week Pass",
    "icon": "🗓️",
    "price": 9.9,
    "validDays": 7,
    "desc": "Week Pass: $9.9 for 7 day(s) of travel.",
    "ridershipBonus": 0.02
  },
  {
    "id": "fare3",
    "name": "Month Pass",
    "icon": "🌙",
    "price": 13.6,
    "validDays": 30,
    "desc": "Month Pass: $13.6 for 30 day(s) of travel.",
    "ridershipBonus": 0.03
  },
  {
    "id": "fare4",
    "name": "Student Month",
    "icon": "🎓",
    "price": 17.3,
    "validDays": 30,
    "desc": "Student Month: $17.3 for 30 day(s) of travel.",
    "ridershipBonus": 0.04
  },
  {
    "id": "fare5",
    "name": "Senior Pass",
    "icon": "👵",
    "price": 21.0,
    "validDays": 30,
    "desc": "Senior Pass: $21.0 for 30 day(s) of travel.",
    "ridershipBonus": 0.05
  },
  {
    "id": "fare6",
    "name": "Family Weekend",
    "icon": "👨‍👩‍👧",
    "price": 24.7,
    "validDays": 2,
    "desc": "Family Weekend: $24.7 for 2 day(s) of travel.",
    "ridershipBonus": 0.0
  },
  {
    "id": "fare7",
    "name": "Airport Express",
    "icon": "✈️",
    "price": 28.4,
    "validDays": 1,
    "desc": "Airport Express: $28.4 for 1 day(s) of travel.",
    "ridershipBonus": 0.01
  },
  {
    "id": "fare8",
    "name": "Night Owl",
    "icon": "🦉",
    "price": 32.1,
    "validDays": 1,
    "desc": "Night Owl: $32.1 for 1 day(s) of travel.",
    "ridershipBonus": 0.02
  },
  {
    "id": "fare9",
    "name": "Tourist 3-Day",
    "icon": "🧳",
    "price": 35.8,
    "validDays": 3,
    "desc": "Tourist 3-Day: $35.8 for 3 day(s) of travel.",
    "ridershipBonus": 0.03
  },
  {
    "id": "fare10",
    "name": "Off-Peak Saver",
    "icon": "🕐",
    "price": 39.5,
    "validDays": 1,
    "desc": "Off-Peak Saver: $39.5 for 1 day(s) of travel.",
    "ridershipBonus": 0.04
  },
  {
    "id": "fare11",
    "name": "Contactless Cap",
    "icon": "💳",
    "price": 43.2,
    "validDays": 1,
    "desc": "Contactless Cap: $43.2 for 1 day(s) of travel.",
    "ridershipBonus": 0.05
  },
  {
    "id": "fare12",
    "name": "Bike+Metro",
    "icon": "🚲",
    "price": 46.9,
    "validDays": 30,
    "desc": "Bike+Metro: $46.9 for 30 day(s) of travel.",
    "ridershipBonus": 0.0
  },
  {
    "id": "fare13",
    "name": "Park&Ride Bundle",
    "icon": "🅿️",
    "price": 50.6,
    "validDays": 30,
    "desc": "Park&Ride Bundle: $50.6 for 30 day(s) of travel.",
    "ridershipBonus": 0.01
  },
  {
    "id": "fare14",
    "name": "Annual Gold",
    "icon": "🥇",
    "price": 54.3,
    "validDays": 365,
    "desc": "Annual Gold: $54.3 for 365 day(s) of travel.",
    "ridershipBonus": 0.02
  }
];
var TRANSIT_HISTORY = [
  {
    "year": 1863,
    "event": "First underground railway opens in London",
    "desc": "1863: First underground railway opens in London."
  },
  {
    "year": 1868,
    "event": "Elevated railway begins in New York",
    "desc": "1868: Elevated railway begins in New York."
  },
  {
    "year": 1890,
    "event": "First deep-level electric tube",
    "desc": "1890: First deep-level electric tube."
  },
  {
    "year": 1896,
    "event": "Budapest metro opens",
    "desc": "1896: Budapest metro opens."
  },
  {
    "year": 1900,
    "event": "Paris Métro opens",
    "desc": "1900: Paris Métro opens."
  },
  {
    "year": 1904,
    "event": "New York subway opens",
    "desc": "1904: New York subway opens."
  },
  {
    "year": 1913,
    "event": "Buenos Aires Subte opens",
    "desc": "1913: Buenos Aires Subte opens."
  },
  {
    "year": 1927,
    "event": "Tokyo subway opens",
    "desc": "1927: Tokyo subway opens."
  },
  {
    "year": 1935,
    "event": "Moscow Metro opens",
    "desc": "1935: Moscow Metro opens."
  },
  {
    "year": 1954,
    "event": "Toronto subway opens",
    "desc": "1954: Toronto subway opens."
  },
  {
    "year": 1967,
    "event": "Stockholm tunnelbana expands",
    "desc": "1967: Stockholm tunnelbana expands."
  },
  {
    "year": 1976,
    "event": "Washington Metro opens",
    "desc": "1976: Washington Metro opens."
  },
  {
    "year": 1979,
    "event": "Hong Kong MTR opens",
    "desc": "1979: Hong Kong MTR opens."
  },
  {
    "year": 1987,
    "event": "Singapore MRT opens",
    "desc": "1987: Singapore MRT opens."
  },
  {
    "year": 1996,
    "event": "Taipei MRT opens",
    "desc": "1996: Taipei MRT opens."
  },
  {
    "year": 2002,
    "event": "Delhi Metro opens",
    "desc": "2002: Delhi Metro opens."
  },
  {
    "year": 2009,
    "event": "Dubai Metro, driverless, opens",
    "desc": "2009: Dubai Metro, driverless, opens."
  },
  {
    "year": 2016,
    "event": "Second Avenue Subway opens",
    "desc": "2016: Second Avenue Subway opens."
  },
  {
    "year": 2022,
    "event": "Elizabeth line opens in London",
    "desc": "2022: Elizabeth line opens in London."
  },
  {
    "year": 2030,
    "event": "Your network, hopefully, wins awards",
    "desc": "2030: Your network, hopefully, wins awards."
  }
];
var PASSENGER_STORIES = [
  {
    "id": "story0",
    "text": "Nurse Ana rides the 5:40 to the hospital, coffee in hand.",
    "mood": "hopeful"
  },
  {
    "id": "story1",
    "text": "Student Ken reviews flashcards between two stops.",
    "mood": "busy"
  },
  {
    "id": "story2",
    "text": "Grandpa Luo meets friends at the market every morning.",
    "mood": "warm"
  },
  {
    "id": "story3",
    "text": "Tourist Mia follows the coloured lines like a treasure map.",
    "mood": "curious"
  },
  {
    "id": "story4",
    "text": "Baker Rosa delivers sourdough by metro at dawn.",
    "mood": "hopeful"
  },
  {
    "id": "story5",
    "text": "Violinist June practices fingering silently in the quiet car.",
    "mood": "busy"
  },
  {
    "id": "story6",
    "text": "Twins race to count stations; the metro always wins.",
    "mood": "warm"
  },
  {
    "id": "story7",
    "text": "Airport pilot Sam commutes in uniform, asleep in seconds.",
    "mood": "curious"
  },
  {
    "id": "story8",
    "text": "Market trader Old Chen knows every station vendor by name.",
    "mood": "hopeful"
  },
  {
    "id": "story9",
    "text": "Football fans sing one stop early, every match day.",
    "mood": "busy"
  }
];
var ENGINEERING = [
  {
    "id": "eng0",
    "name": "River Tunnel",
    "icon": "🌊",
    "desc": "Bore beneath the river without flooding.",
    "costM": 20,
    "difficulty": 1
  },
  {
    "id": "eng1",
    "name": "Deep Station",
    "icon": "🕳️",
    "desc": "Excavate 40m down in waterlogged soil.",
    "costM": 29,
    "difficulty": 1
  },
  {
    "id": "eng2",
    "name": "Heritage Cut",
    "icon": "🏛️",
    "desc": "Thread tracks past protected old-town walls.",
    "costM": 38,
    "difficulty": 1
  },
  {
    "id": "eng3",
    "name": "Airport Viaduct",
    "icon": "✈️",
    "desc": "Elevated guideway over the motorway.",
    "costM": 47,
    "difficulty": 2
  },
  {
    "id": "eng4",
    "name": "Seismic Joints",
    "icon": "🫨",
    "desc": "Flexible joints for earthquake country.",
    "costM": 56,
    "difficulty": 2
  },
  {
    "id": "eng5",
    "name": "Flood Gates",
    "icon": "🚪",
    "desc": "Watertight doors for storm surges.",
    "costM": 65,
    "difficulty": 2
  },
  {
    "id": "eng6",
    "name": "Ventilation Shafts",
    "icon": "🌬️",
    "desc": "Fresh air for deep tunnels.",
    "costM": 74,
    "difficulty": 3
  },
  {
    "id": "eng7",
    "name": "Power Substations",
    "icon": "🔌",
    "desc": "Redundant power for rush hour.",
    "costM": 83,
    "difficulty": 3
  },
  {
    "id": "eng8",
    "name": "Depot Expansion",
    "icon": "🚉",
    "desc": "Stabling for a growing fleet.",
    "costM": 92,
    "difficulty": 3
  },
  {
    "id": "eng9",
    "name": "Platform Extensions",
    "icon": "📏",
    "desc": "Longer trains, longer platforms.",
    "costM": 101,
    "difficulty": 4
  }
];

  WBP.MetroMore={FARE_PRODUCTS:FARE_PRODUCTS,TRANSIT_HISTORY:TRANSIT_HISTORY,PASSENGER_STORIES:PASSENGER_STORIES,ENGINEERING:ENGINEERING};
})(typeof window!=="undefined"?window:globalThis);

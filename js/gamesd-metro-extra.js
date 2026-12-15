/* WhiskyBossPad gamesd — Metro Architect achievements/headlines/tips. Copyright © WhiskyBoss, All Rights Reserved. Original content, zero dependencies. */

(function (root) {
  "use strict";
  var WBP = root.WBP || (root.WBP = {});
var ACHIEVEMENTS = [
  {
    "id": "firstStation",
    "name": "First Station",
    "desc": "Open your first station",
    "icon": "🏆",
    "points": 10
  },
  {
    "id": "firstLine",
    "name": "First Line",
    "desc": "Open your first line",
    "icon": "🏆",
    "points": 15
  },
  {
    "id": "tenStations",
    "name": "Ten Stations",
    "desc": "Own 10 stations",
    "icon": "🏆",
    "points": 20
  },
  {
    "id": "threeLines",
    "name": "Network Effect",
    "desc": "Run 3 lines",
    "icon": "🏆",
    "points": 25
  },
  {
    "id": "interchange",
    "name": "Interchange",
    "desc": "Create a transfer station",
    "icon": "🏆",
    "points": 30
  },
  {
    "id": "riders10k",
    "name": "10k Riders",
    "desc": "Carry 10,000 riders in a day",
    "icon": "🏆",
    "points": 35
  },
  {
    "id": "riders50k",
    "name": "50k Riders",
    "desc": "Carry 50,000 riders in a day",
    "icon": "🏆",
    "points": 40
  },
  {
    "id": "happy80",
    "name": "Beloved Metro",
    "desc": "Reach 80% satisfaction",
    "icon": "🏆",
    "points": 45
  },
  {
    "id": "profit",
    "name": "In The Black",
    "desc": "Earn a daily profit",
    "icon": "🏆",
    "points": 50
  },
  {
    "id": "airportLink",
    "name": "Airport Link",
    "desc": "Serve the airport district",
    "icon": "🏆",
    "points": 55
  },
  {
    "id": "nightOwl",
    "name": "Night Owl",
    "desc": "Buy 24h night service",
    "icon": "🏆",
    "points": 60
  },
  {
    "id": "green",
    "name": "Green Network",
    "desc": "Buy solar roofs",
    "icon": "🏆",
    "points": 65
  },
  {
    "id": "coverage50",
    "name": "Half The City",
    "desc": "Cover 50% of population",
    "icon": "🏆",
    "points": 70
  },
  {
    "id": "coverage80",
    "name": "Almost Everyone",
    "desc": "Cover 80% of population",
    "icon": "🏆",
    "points": 75
  },
  {
    "id": "express",
    "name": "Express Service",
    "desc": "Buy express tracks",
    "icon": "🏆",
    "points": 80
  },
  {
    "id": "driverless",
    "name": "Driverless",
    "desc": "Buy driverless trains",
    "icon": "🏆",
    "points": 85
  },
  {
    "id": "year5",
    "name": "Five Year Plan",
    "desc": "Reach year 5",
    "icon": "🏆",
    "points": 90
  },
  {
    "id": "scenarioWin",
    "name": "Scenario Complete",
    "desc": "Win any scenario",
    "icon": "🏆",
    "points": 95
  }
];
var HEADLINES = [
  {
    "id": "headline0",
    "template": "Metro ridership {trend} as {district} station draws crowds"
  },
  {
    "id": "headline1",
    "template": "Mayor praises {line} for punctuality"
  },
  {
    "id": "headline2",
    "template": "Commuters swap cars for trains in record numbers"
  },
  {
    "id": "headline3",
    "template": "{district} rents climb near new station"
  },
  {
    "id": "headline4",
    "template": "Night service wins fans among shift workers"
  },
  {
    "id": "headline5",
    "template": "City council debates fare policy again"
  },
  {
    "id": "headline6",
    "template": "Station art program brightens {district}"
  },
  {
    "id": "headline7",
    "template": "Cyclists demand more bike racks at {district}"
  },
  {
    "id": "headline8",
    "template": "Airport link cuts journey times in half"
  },
  {
    "id": "headline9",
    "template": "Local bakery opens second shop by {district} station"
  },
  {
    "id": "headline10",
    "template": "Metro named among region's best transit systems"
  },
  {
    "id": "headline11",
    "template": "Passengers ask for more trains at rush hour"
  },
  {
    "id": "headline12",
    "template": "Green tunnels project wins environmental award"
  },
  {
    "id": "headline13",
    "template": "Student pass boosts campus ridership"
  },
  {
    "id": "headline14",
    "template": "Weekend leisure trips surge on {line}"
  },
  {
    "id": "headline15",
    "template": "Historic {district} welcomes careful expansion"
  }
];
var MAYOR_TIPS = [
  "Stations serve a walking radius — space them 2–3 cells apart.",
  "Interchanges multiply ridership: lines that cross are worth more than lines alone.",
  "Watch crowding: add trains before satisfaction crumbles.",
  "Downtown stations cost more but pay back fastest.",
  "Upgrades are cheaper than new tunnels and citizens notice them.",
  "Cover homes AND jobs; a line needs both ends.",
  "Fare hikes raise revenue but cost riders and goodwill.",
  "Build toward the airport and university — all-day demand.",
  "Transit-oriented growth: districts near stations grow faster.",
  "Check the route planner to see how citizens actually travel."
];

  WBP.MetroExtra = { ACHIEVEMENTS: ACHIEVEMENTS, HEADLINES: HEADLINES, MAYOR_TIPS: MAYOR_TIPS };
})(typeof window !== "undefined" ? window : globalThis);

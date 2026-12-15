(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});
  var ROUTES=[{"id": "route-1", "from": "Canyon Mail", "to": "Little Kaito", "distance": 120, "prevailingWind": -4.25, "thermalCount": 1, "hazard": "crosswind", "bestFold": "Classic Dart", "parScore": 280, "desc": "Postal route 1: 120 m with reliable lift."},
    {"id": "route-2", "from": "Thermal Valley", "to": "Sister Miriam", "distance": 129, "prevailingWind": -0.46, "thermalCount": 2, "hazard": "chimneys", "bestFold": "Condor", "parScore": 302, "desc": "Postal route 2: 129 m with a tailwind finish."},
    {"id": "route-3", "from": "Meadow Post", "to": "Mina the Baker", "distance": 138, "prevailingWind": -3.7, "thermalCount": 3, "hazard": "sink", "bestFold": "Condor", "parScore": 324, "desc": "Postal route 3: 138 m with a shaded sink zone."},
    {"id": "route-4", "from": "Rooftop Run", "to": "Aunt Sable", "distance": 147, "prevailingWind": 0.64, "thermalCount": 4, "hazard": "power lines", "bestFold": "Stealth Wing", "parScore": 346, "desc": "Postal route 4: 147 m with tricky rotors."},
    {"id": "route-5", "from": "Canyon Mail", "to": "Pilot June", "distance": 156, "prevailingWind": 3.15, "thermalCount": 5, "hazard": "gulls", "bestFold": "Drifter", "parScore": 368, "desc": "Postal route 5: 156 m with reliable lift."},
    {"id": "route-6", "from": "Lighthouse Leap", "to": "Dr. Alvarez", "distance": 165, "prevailingWind": 0.34, "thermalCount": 6, "hazard": "gulls", "bestFold": "Classic Dart", "parScore": 390, "desc": "Postal route 6: 165 m with a shaded sink zone."},
    {"id": "route-7", "from": "Meadow Post", "to": "Librarian Noor", "distance": 174, "prevailingWind": 4.97, "thermalCount": 1, "hazard": "gulls", "bestFold": "Hammerhead", "parScore": 412, "desc": "Postal route 7: 174 m with a tailwind finish."},
    {"id": "route-8", "from": "Rooftop Run", "to": "Captain Ryo", "distance": 183, "prevailingWind": 0.73, "thermalCount": 2, "hazard": "gulls", "bestFold": "Loop Master", "parScore": 434, "desc": "Postal route 8: 183 m with reliable lift."},
    {"id": "route-9", "from": "Thermal Valley", "to": "Little Kaito", "distance": 192, "prevailingWind": 2.34, "thermalCount": 3, "hazard": "sink", "bestFold": "Stealth Wing", "parScore": 456, "desc": "Postal route 9: 192 m with a tailwind finish."},
    {"id": "route-10", "from": "Canyon Mail", "to": "Farmer Delgado", "distance": 201, "prevailingWind": -1.97, "thermalCount": 4, "hazard": "sink", "bestFold": "Needle", "parScore": 478, "desc": "Postal route 10: 201 m with reliable lift."},
    {"id": "route-11", "from": "Thermal Valley", "to": "Professor Wren", "distance": 210, "prevailingWind": 0.91, "thermalCount": 5, "hazard": "crosswind", "bestFold": "Albatross", "parScore": 500, "desc": "Postal route 11: 210 m with tricky rotors."},
    {"id": "route-12", "from": "Thermal Valley", "to": "Aunt Sable", "distance": 219, "prevailingWind": -0.4, "thermalCount": 6, "hazard": "rain shower", "bestFold": "Classic Dart", "parScore": 522, "desc": "Postal route 12: 219 m with reliable lift."},
    {"id": "route-13", "from": "Harbour Crossing", "to": "Mina the Baker", "distance": 228, "prevailingWind": -2.87, "thermalCount": 1, "hazard": "gulls", "bestFold": "Cyclone", "parScore": 544, "desc": "Postal route 13: 228 m with reliable lift."},
    {"id": "route-14", "from": "Rooftop Run", "to": "Mina the Baker", "distance": 237, "prevailingWind": -1.6, "thermalCount": 2, "hazard": "rain shower", "bestFold": "Classic Dart", "parScore": 566, "desc": "Postal route 14: 237 m with reliable lift."},
    {"id": "route-15", "from": "Rooftop Run", "to": "The Clockmaker", "distance": 246, "prevailingWind": -5.0, "thermalCount": 3, "hazard": "gulls", "bestFold": "Titan Wing", "parScore": 588, "desc": "Postal route 15: 246 m with a tailwind finish."},
    {"id": "route-16", "from": "Harbour Crossing", "to": "The Lighthouse Twins", "distance": 255, "prevailingWind": 4.97, "thermalCount": 4, "hazard": "crosswind", "bestFold": "Cyclone", "parScore": 610, "desc": "Postal route 16: 255 m with a tailwind finish."},
    {"id": "route-17", "from": "Harbour Crossing", "to": "Old Ferryman Cho", "distance": 264, "prevailingWind": -2.11, "thermalCount": 5, "hazard": "gulls", "bestFold": "Cyclone", "parScore": 632, "desc": "Postal route 17: 264 m with tricky rotors."},
    {"id": "route-18", "from": "Rooftop Run", "to": "The Clockmaker", "distance": 273, "prevailingWind": 4.56, "thermalCount": 6, "hazard": "crosswind", "bestFold": "Arrowhead", "parScore": 654, "desc": "Postal route 18: 273 m with a shaded sink zone."},
    {"id": "route-19", "from": "Meadow Post", "to": "The Night Watchman", "distance": 282, "prevailingWind": -4.79, "thermalCount": 1, "hazard": "sink", "bestFold": "Classic Dart", "parScore": 676, "desc": "Postal route 19: 282 m with reliable lift."},
    {"id": "route-20", "from": "Lighthouse Leap", "to": "Captain Ryo", "distance": 291, "prevailingWind": 1.42, "thermalCount": 2, "hazard": "crosswind", "bestFold": "Drifter", "parScore": 698, "desc": "Postal route 20: 291 m with a shaded sink zone."},
    {"id": "route-21", "from": "Harbour Crossing", "to": "The Beekeeper", "distance": 300, "prevailingWind": 2.52, "thermalCount": 3, "hazard": "rain shower", "bestFold": "Paper Crane", "parScore": 720, "desc": "Postal route 21: 300 m with a shaded sink zone."},
    {"id": "route-22", "from": "Thermal Valley", "to": "Mina the Baker", "distance": 309, "prevailingWind": 3.18, "thermalCount": 4, "hazard": "gulls", "bestFold": "Paper Crane", "parScore": 742, "desc": "Postal route 22: 309 m with reliable lift."},
    {"id": "route-23", "from": "Lighthouse Leap", "to": "Chef Bianchi", "distance": 318, "prevailingWind": 2.03, "thermalCount": 5, "hazard": "gulls", "bestFold": "Titan Wing", "parScore": 764, "desc": "Postal route 23: 318 m with tricky rotors."},
    {"id": "route-24", "from": "Canyon Mail", "to": "Dr. Alvarez", "distance": 327, "prevailingWind": -1.63, "thermalCount": 6, "hazard": "crosswind", "bestFold": "Arrowhead", "parScore": 786, "desc": "Postal route 24: 327 m with a shaded sink zone."},
    {"id": "route-25", "from": "Meadow Post", "to": "Mayor Fenn", "distance": 336, "prevailingWind": 0.44, "thermalCount": 1, "hazard": "chimneys", "bestFold": "Manta", "parScore": 808, "desc": "Postal route 25: 336 m with reliable lift."},
    {"id": "route-26", "from": "Canyon Mail", "to": "Grandma Lin", "distance": 345, "prevailingWind": 2.13, "thermalCount": 2, "hazard": "rain shower", "bestFold": "Albatross", "parScore": 830, "desc": "Postal route 26: 345 m with tricky rotors."},
    {"id": "route-27", "from": "Rooftop Run", "to": "Grandma Lin", "distance": 354, "prevailingWind": 4.79, "thermalCount": 3, "hazard": "power lines", "bestFold": "Arrowhead", "parScore": 852, "desc": "Postal route 27: 354 m with a shaded sink zone."},
    {"id": "route-28", "from": "Lighthouse Leap", "to": "Little Kaito", "distance": 363, "prevailingWind": 0.43, "thermalCount": 4, "hazard": "sink", "bestFold": "Phoenix Fold", "parScore": 874, "desc": "Postal route 28: 363 m with tricky rotors."},
    {"id": "route-29", "from": "Rooftop Run", "to": "Little Kaito", "distance": 372, "prevailingWind": -0.46, "thermalCount": 5, "hazard": "crosswind", "bestFold": "Titan Wing", "parScore": 896, "desc": "Postal route 29: 372 m with a shaded sink zone."},
    {"id": "route-30", "from": "Meadow Post", "to": "Librarian Noor", "distance": 381, "prevailingWind": -2.08, "thermalCount": 6, "hazard": "chimneys", "bestFold": "Drifter", "parScore": 918, "desc": "Postal route 30: 381 m with tricky rotors."},
    {"id": "route-31", "from": "Canyon Mail", "to": "The Beekeeper", "distance": 390, "prevailingWind": -3.58, "thermalCount": 1, "hazard": "crosswind", "bestFold": "Phoenix Fold", "parScore": 940, "desc": "Postal route 31: 390 m with a shaded sink zone."},
    {"id": "route-32", "from": "Thermal Valley", "to": "Mina the Baker", "distance": 399, "prevailingWind": 3.63, "thermalCount": 2, "hazard": "sink", "bestFold": "Condor", "parScore": 962, "desc": "Postal route 32: 399 m with a shaded sink zone."},
    {"id": "route-33", "from": "Harbour Crossing", "to": "Nurse Priya", "distance": 408, "prevailingWind": -4.51, "thermalCount": 3, "hazard": "crosswind", "bestFold": "Needle", "parScore": 984, "desc": "Postal route 33: 408 m with reliable lift."},
    {"id": "route-34", "from": "Rooftop Run", "to": "Sister Miriam", "distance": 417, "prevailingWind": 3.93, "thermalCount": 4, "hazard": "sink", "bestFold": "Loop Master", "parScore": 1006, "desc": "Postal route 34: 417 m with a tailwind finish."},
    {"id": "route-35", "from": "Thermal Valley", "to": "Old Ferryman Cho", "distance": 426, "prevailingWind": -1.33, "thermalCount": 5, "hazard": "chimneys", "bestFold": "Glider", "parScore": 1028, "desc": "Postal route 35: 426 m with reliable lift."},
    {"id": "route-36", "from": "Thermal Valley", "to": "Postmaster Ivo", "distance": 435, "prevailingWind": -2.64, "thermalCount": 6, "hazard": "gulls", "bestFold": "Titan Wing", "parScore": 1050, "desc": "Postal route 36: 435 m with reliable lift."},
    {"id": "route-37", "from": "Lighthouse Leap", "to": "Aunt Sable", "distance": 444, "prevailingWind": 1.13, "thermalCount": 1, "hazard": "power lines", "bestFold": "Needle", "parScore": 1072, "desc": "Postal route 37: 444 m with reliable lift."},
    {"id": "route-38", "from": "Thermal Valley", "to": "Chef Bianchi", "distance": 453, "prevailingWind": -3.43, "thermalCount": 2, "hazard": "power lines", "bestFold": "Boomerang", "parScore": 1094, "desc": "Postal route 38: 453 m with tricky rotors."},
    {"id": "route-39", "from": "Lighthouse Leap", "to": "Farmer Delgado", "distance": 462, "prevailingWind": -1.92, "thermalCount": 3, "hazard": "power lines", "bestFold": "Kite Wing", "parScore": 1116, "desc": "Postal route 39: 462 m with a shaded sink zone."},
    {"id": "route-40", "from": "Meadow Post", "to": "Professor Wren", "distance": 471, "prevailingWind": 4.47, "thermalCount": 4, "hazard": "sink", "bestFold": "Kite Wing", "parScore": 1138, "desc": "Postal route 40: 471 m with tricky rotors."},
    {"id": "route-41", "from": "Thermal Valley", "to": "Chef Bianchi", "distance": 480, "prevailingWind": -2.17, "thermalCount": 5, "hazard": "rain shower", "bestFold": "Glider", "parScore": 1160, "desc": "Postal route 41: 480 m with a tailwind finish."},
    {"id": "route-42", "from": "Lighthouse Leap", "to": "Grandma Lin", "distance": 489, "prevailingWind": -0.84, "thermalCount": 6, "hazard": "crosswind", "bestFold": "Needle", "parScore": 1182, "desc": "Postal route 42: 489 m with a shaded sink zone."},
    {"id": "route-43", "from": "Meadow Post", "to": "Dr. Alvarez", "distance": 498, "prevailingWind": -0.14, "thermalCount": 1, "hazard": "power lines", "bestFold": "Arrowhead", "parScore": 1204, "desc": "Postal route 43: 498 m with a shaded sink zone."},
    {"id": "route-44", "from": "Lighthouse Leap", "to": "Aunt Sable", "distance": 507, "prevailingWind": 0.8, "thermalCount": 2, "hazard": "power lines", "bestFold": "Phoenix Fold", "parScore": 1226, "desc": "Postal route 44: 507 m with reliable lift."},
    {"id": "route-45", "from": "Harbour Crossing", "to": "Sister Miriam", "distance": 516, "prevailingWind": -1.11, "thermalCount": 3, "hazard": "power lines", "bestFold": "Paper Crane", "parScore": 1248, "desc": "Postal route 45: 516 m with a shaded sink zone."},
    {"id": "route-46", "from": "Meadow Post", "to": "Nurse Priya", "distance": 525, "prevailingWind": 3.99, "thermalCount": 4, "hazard": "crosswind", "bestFold": "Arrowhead", "parScore": 1270, "desc": "Postal route 46: 525 m with reliable lift."},
    {"id": "route-47", "from": "Rooftop Run", "to": "Mayor Fenn", "distance": 534, "prevailingWind": -2.26, "thermalCount": 5, "hazard": "chimneys", "bestFold": "Stunt Hawk", "parScore": 1292, "desc": "Postal route 47: 534 m with tricky rotors."},
    {"id": "route-48", "from": "Canyon Mail", "to": "Postmaster Ivo", "distance": 543, "prevailingWind": 3.37, "thermalCount": 6, "hazard": "chimneys", "bestFold": "Needle", "parScore": 1314, "desc": "Postal route 48: 543 m with reliable lift."},
    {"id": "route-49", "from": "Canyon Mail", "to": "Grandma Lin", "distance": 552, "prevailingWind": 0.12, "thermalCount": 1, "hazard": "gulls", "bestFold": "Glider", "parScore": 1336, "desc": "Postal route 49: 552 m with a tailwind finish."},
    {"id": "route-50", "from": "Harbour Crossing", "to": "Farmer Delgado", "distance": 561, "prevailingWind": 1.61, "thermalCount": 2, "hazard": "power lines", "bestFold": "Sparrow", "parScore": 1358, "desc": "Postal route 50: 561 m with a shaded sink zone."},
    {"id": "route-51", "from": "Meadow Post", "to": "Librarian Noor", "distance": 570, "prevailingWind": -1.71, "thermalCount": 3, "hazard": "gulls", "bestFold": "Manta", "parScore": 1380, "desc": "Postal route 51: 570 m with a tailwind finish."},
    {"id": "route-52", "from": "Rooftop Run", "to": "Nurse Priya", "distance": 579, "prevailingWind": -4.37, "thermalCount": 4, "hazard": "sink", "bestFold": "Sky Sail", "parScore": 1402, "desc": "Postal route 52: 579 m with a shaded sink zone."},
    {"id": "route-53", "from": "Meadow Post", "to": "Pilot June", "distance": 588, "prevailingWind": 2.47, "thermalCount": 5, "hazard": "crosswind", "bestFold": "Titan Wing", "parScore": 1424, "desc": "Postal route 53: 588 m with tricky rotors."},
    {"id": "route-54", "from": "Rooftop Run", "to": "Professor Wren", "distance": 597, "prevailingWind": 2.09, "thermalCount": 6, "hazard": "crosswind", "bestFold": "Albatross", "parScore": 1446, "desc": "Postal route 54: 597 m with tricky rotors."},
    {"id": "route-55", "from": "Canyon Mail", "to": "Little Kaito", "distance": 606, "prevailingWind": -2.19, "thermalCount": 1, "hazard": "chimneys", "bestFold": "Phoenix Fold", "parScore": 1468, "desc": "Postal route 55: 606 m with tricky rotors."},
    {"id": "route-56", "from": "Harbour Crossing", "to": "The Lighthouse Twins", "distance": 615, "prevailingWind": 2.68, "thermalCount": 2, "hazard": "sink", "bestFold": "Stealth Wing", "parScore": 1490, "desc": "Postal route 56: 615 m with a shaded sink zone."},
    {"id": "route-57", "from": "Harbour Crossing", "to": "Little Kaito", "distance": 624, "prevailingWind": 3.8, "thermalCount": 3, "hazard": "gulls", "bestFold": "Stealth Wing", "parScore": 1512, "desc": "Postal route 57: 624 m with a tailwind finish."},
    {"id": "route-58", "from": "Meadow Post", "to": "Little Kaito", "distance": 633, "prevailingWind": 1.44, "thermalCount": 4, "hazard": "power lines", "bestFold": "Cyclone", "parScore": 1534, "desc": "Postal route 58: 633 m with reliable lift."},
    {"id": "route-59", "from": "Meadow Post", "to": "The Clockmaker", "distance": 642, "prevailingWind": 4.73, "thermalCount": 5, "hazard": "chimneys", "bestFold": "Paper Crane", "parScore": 1556, "desc": "Postal route 59: 642 m with a tailwind finish."},
    {"id": "route-60", "from": "Lighthouse Leap", "to": "Captain Ryo", "distance": 651, "prevailingWind": 0.08, "thermalCount": 6, "hazard": "gulls", "bestFold": "Stunt Hawk", "parScore": 1578, "desc": "Postal route 60: 651 m with reliable lift."},
    {"id": "route-61", "from": "Thermal Valley", "to": "Farmer Delgado", "distance": 660, "prevailingWind": 1.12, "thermalCount": 1, "hazard": "rain shower", "bestFold": "Hammerhead", "parScore": 1600, "desc": "Postal route 61: 660 m with reliable lift."},
    {"id": "route-62", "from": "Meadow Post", "to": "The Lighthouse Twins", "distance": 669, "prevailingWind": -1.34, "thermalCount": 2, "hazard": "power lines", "bestFold": "Sparrow", "parScore": 1622, "desc": "Postal route 62: 669 m with a shaded sink zone."},
    {"id": "route-63", "from": "Lighthouse Leap", "to": "The Clockmaker", "distance": 678, "prevailingWind": -4.34, "thermalCount": 3, "hazard": "crosswind", "bestFold": "Sparrow", "parScore": 1644, "desc": "Postal route 63: 678 m with a shaded sink zone."},
    {"id": "route-64", "from": "Thermal Valley", "to": "Sister Miriam", "distance": 687, "prevailingWind": 4.92, "thermalCount": 4, "hazard": "rain shower", "bestFold": "Cyclone", "parScore": 1666, "desc": "Postal route 64: 687 m with a shaded sink zone."},
    {"id": "route-65", "from": "Rooftop Run", "to": "Captain Ryo", "distance": 696, "prevailingWind": -4.41, "thermalCount": 5, "hazard": "sink", "bestFold": "Loop Master", "parScore": 1688, "desc": "Postal route 65: 696 m with a tailwind finish."},
    {"id": "route-66", "from": "Lighthouse Leap", "to": "Sister Miriam", "distance": 705, "prevailingWind": -0.17, "thermalCount": 6, "hazard": "sink", "bestFold": "Loop Master", "parScore": 1710, "desc": "Postal route 66: 705 m with a shaded sink zone."},
    {"id": "route-67", "from": "Meadow Post", "to": "Pilot June", "distance": 714, "prevailingWind": 0.83, "thermalCount": 1, "hazard": "crosswind", "bestFold": "Boomerang", "parScore": 1732, "desc": "Postal route 67: 714 m with a tailwind finish."},
    {"id": "route-68", "from": "Thermal Valley", "to": "Farmer Delgado", "distance": 723, "prevailingWind": -2.81, "thermalCount": 2, "hazard": "gulls", "bestFold": "Titan Wing", "parScore": 1754, "desc": "Postal route 68: 723 m with a tailwind finish."},
    {"id": "route-69", "from": "Meadow Post", "to": "Aunt Sable", "distance": 732, "prevailingWind": -0.1, "thermalCount": 3, "hazard": "power lines", "bestFold": "Sparrow", "parScore": 1776, "desc": "Postal route 69: 732 m with tricky rotors."},
    {"id": "route-70", "from": "Meadow Post", "to": "Grandma Lin", "distance": 741, "prevailingWind": -0.65, "thermalCount": 4, "hazard": "rain shower", "bestFold": "Sky Sail", "parScore": 1798, "desc": "Postal route 70: 741 m with reliable lift."},
    {"id": "route-71", "from": "Harbour Crossing", "to": "Old Ferryman Cho", "distance": 750, "prevailingWind": -4.7, "thermalCount": 5, "hazard": "gulls", "bestFold": "Stunt Hawk", "parScore": 1820, "desc": "Postal route 71: 750 m with a shaded sink zone."},
    {"id": "route-72", "from": "Meadow Post", "to": "Librarian Noor", "distance": 759, "prevailingWind": -0.31, "thermalCount": 6, "hazard": "chimneys", "bestFold": "Cyclone", "parScore": 1842, "desc": "Postal route 72: 759 m with a shaded sink zone."},
    {"id": "route-73", "from": "Canyon Mail", "to": "Old Ferryman Cho", "distance": 768, "prevailingWind": 0.82, "thermalCount": 1, "hazard": "sink", "bestFold": "Needle", "parScore": 1864, "desc": "Postal route 73: 768 m with reliable lift."},
    {"id": "route-74", "from": "Rooftop Run", "to": "Professor Wren", "distance": 777, "prevailingWind": -3.48, "thermalCount": 2, "hazard": "power lines", "bestFold": "Paper Crane", "parScore": 1886, "desc": "Postal route 74: 777 m with a tailwind finish."},
    {"id": "route-75", "from": "Canyon Mail", "to": "Grandma Lin", "distance": 786, "prevailingWind": -1.22, "thermalCount": 3, "hazard": "sink", "bestFold": "Classic Dart", "parScore": 1908, "desc": "Postal route 75: 786 m with a shaded sink zone."},
    {"id": "route-76", "from": "Meadow Post", "to": "Professor Wren", "distance": 795, "prevailingWind": -0.16, "thermalCount": 4, "hazard": "gulls", "bestFold": "Drifter", "parScore": 1930, "desc": "Postal route 76: 795 m with tricky rotors."},
    {"id": "route-77", "from": "Rooftop Run", "to": "Librarian Noor", "distance": 804, "prevailingWind": -0.38, "thermalCount": 5, "hazard": "chimneys", "bestFold": "Loop Master", "parScore": 1952, "desc": "Postal route 77: 804 m with reliable lift."},
    {"id": "route-78", "from": "Lighthouse Leap", "to": "Captain Ryo", "distance": 813, "prevailingWind": -0.31, "thermalCount": 6, "hazard": "rain shower", "bestFold": "Classic Dart", "parScore": 1974, "desc": "Postal route 78: 813 m with a tailwind finish."},
    {"id": "route-79", "from": "Lighthouse Leap", "to": "Aunt Sable", "distance": 822, "prevailingWind": 0.84, "thermalCount": 1, "hazard": "rain shower", "bestFold": "Needle", "parScore": 1996, "desc": "Postal route 79: 822 m with a tailwind finish."},
    {"id": "route-80", "from": "Meadow Post", "to": "Old Ferryman Cho", "distance": 831, "prevailingWind": 0.03, "thermalCount": 2, "hazard": "power lines", "bestFold": "Classic Dart", "parScore": 2018, "desc": "Postal route 80: 831 m with tricky rotors."},
    {"id": "route-81", "from": "Meadow Post", "to": "Mayor Fenn", "distance": 840, "prevailingWind": 2.78, "thermalCount": 3, "hazard": "crosswind", "bestFold": "Hammerhead", "parScore": 2040, "desc": "Postal route 81: 840 m with reliable lift."},
    {"id": "route-82", "from": "Rooftop Run", "to": "Chef Bianchi", "distance": 849, "prevailingWind": -4.39, "thermalCount": 4, "hazard": "power lines", "bestFold": "Stealth Wing", "parScore": 2062, "desc": "Postal route 82: 849 m with reliable lift."},
    {"id": "route-83", "from": "Thermal Valley", "to": "Aunt Sable", "distance": 858, "prevailingWind": 3.89, "thermalCount": 5, "hazard": "sink", "bestFold": "Boomerang", "parScore": 2084, "desc": "Postal route 83: 858 m with a shaded sink zone."},
    {"id": "route-84", "from": "Canyon Mail", "to": "The Beekeeper", "distance": 867, "prevailingWind": -4.71, "thermalCount": 6, "hazard": "chimneys", "bestFold": "Paper Crane", "parScore": 2106, "desc": "Postal route 84: 867 m with a shaded sink zone."},
    {"id": "route-85", "from": "Harbour Crossing", "to": "The Clockmaker", "distance": 876, "prevailingWind": -0.16, "thermalCount": 1, "hazard": "power lines", "bestFold": "Kite Wing", "parScore": 2128, "desc": "Postal route 85: 876 m with a tailwind finish."},
    {"id": "route-86", "from": "Rooftop Run", "to": "Professor Wren", "distance": 885, "prevailingWind": 4.42, "thermalCount": 2, "hazard": "crosswind", "bestFold": "Needle", "parScore": 2150, "desc": "Postal route 86: 885 m with a shaded sink zone."},
    {"id": "route-87", "from": "Rooftop Run", "to": "Aunt Sable", "distance": 894, "prevailingWind": -4.44, "thermalCount": 3, "hazard": "rain shower", "bestFold": "Sky Sail", "parScore": 2172, "desc": "Postal route 87: 894 m with reliable lift."},
    {"id": "route-88", "from": "Lighthouse Leap", "to": "Nurse Priya", "distance": 903, "prevailingWind": 1.01, "thermalCount": 4, "hazard": "chimneys", "bestFold": "Classic Dart", "parScore": 2194, "desc": "Postal route 88: 903 m with tricky rotors."},
    {"id": "route-89", "from": "Canyon Mail", "to": "The Beekeeper", "distance": 912, "prevailingWind": 3.8, "thermalCount": 5, "hazard": "sink", "bestFold": "Glider", "parScore": 2216, "desc": "Postal route 89: 912 m with a tailwind finish."},
    {"id": "route-90", "from": "Rooftop Run", "to": "Mina the Baker", "distance": 921, "prevailingWind": -2.59, "thermalCount": 6, "hazard": "sink", "bestFold": "Sky Sail", "parScore": 2238, "desc": "Postal route 90: 921 m with tricky rotors."},
    {"id": "route-91", "from": "Meadow Post", "to": "Aunt Sable", "distance": 930, "prevailingWind": 0.05, "thermalCount": 1, "hazard": "sink", "bestFold": "Hammerhead", "parScore": 2260, "desc": "Postal route 91: 930 m with a shaded sink zone."},
    {"id": "route-92", "from": "Canyon Mail", "to": "Mayor Fenn", "distance": 939, "prevailingWind": 2.64, "thermalCount": 2, "hazard": "power lines", "bestFold": "Hammerhead", "parScore": 2282, "desc": "Postal route 92: 939 m with a tailwind finish."},
    {"id": "route-93", "from": "Thermal Valley", "to": "Postmaster Ivo", "distance": 948, "prevailingWind": 1.08, "thermalCount": 3, "hazard": "sink", "bestFold": "Phoenix Fold", "parScore": 2304, "desc": "Postal route 93: 948 m with a shaded sink zone."},
    {"id": "route-94", "from": "Canyon Mail", "to": "Professor Wren", "distance": 957, "prevailingWind": -1.2, "thermalCount": 4, "hazard": "rain shower", "bestFold": "Glider", "parScore": 2326, "desc": "Postal route 94: 957 m with a tailwind finish."},
    {"id": "route-95", "from": "Meadow Post", "to": "The Beekeeper", "distance": 966, "prevailingWind": -3.97, "thermalCount": 5, "hazard": "sink", "bestFold": "Manta", "parScore": 2348, "desc": "Postal route 95: 966 m with tricky rotors."},
    {"id": "route-96", "from": "Meadow Post", "to": "Professor Wren", "distance": 975, "prevailingWind": 1.13, "thermalCount": 6, "hazard": "rain shower", "bestFold": "Sky Sail", "parScore": 2370, "desc": "Postal route 96: 975 m with a tailwind finish."},
    {"id": "route-97", "from": "Rooftop Run", "to": "The Lighthouse Twins", "distance": 984, "prevailingWind": -1.46, "thermalCount": 1, "hazard": "power lines", "bestFold": "Manta", "parScore": 2392, "desc": "Postal route 97: 984 m with a tailwind finish."},
    {"id": "route-98", "from": "Thermal Valley", "to": "Mayor Fenn", "distance": 993, "prevailingWind": -1.37, "thermalCount": 2, "hazard": "rain shower", "bestFold": "Cyclone", "parScore": 2414, "desc": "Postal route 98: 993 m with reliable lift."},
    {"id": "route-99", "from": "Lighthouse Leap", "to": "Professor Wren", "distance": 1002, "prevailingWind": -0.55, "thermalCount": 3, "hazard": "chimneys", "bestFold": "Drifter", "parScore": 2436, "desc": "Postal route 99: 1002 m with tricky rotors."},
    {"id": "route-100", "from": "Thermal Valley", "to": "The Beekeeper", "distance": 1011, "prevailingWind": 3.37, "thermalCount": 4, "hazard": "rain shower", "bestFold": "Sky Sail", "parScore": 2458, "desc": "Postal route 100: 1011 m with tricky rotors."},
    {"id": "route-101", "from": "Thermal Valley", "to": "Old Ferryman Cho", "distance": 1020, "prevailingWind": -0.19, "thermalCount": 5, "hazard": "crosswind", "bestFold": "Drifter", "parScore": 2480, "desc": "Postal route 101: 1020 m with tricky rotors."},
    {"id": "route-102", "from": "Thermal Valley", "to": "Dr. Alvarez", "distance": 1029, "prevailingWind": -4.09, "thermalCount": 6, "hazard": "gulls", "bestFold": "Needle", "parScore": 2502, "desc": "Postal route 102: 1029 m with tricky rotors."},
    {"id": "route-103", "from": "Harbour Crossing", "to": "Postmaster Ivo", "distance": 1038, "prevailingWind": 1.27, "thermalCount": 1, "hazard": "crosswind", "bestFold": "Needle", "parScore": 2524, "desc": "Postal route 103: 1038 m with a shaded sink zone."},
    {"id": "route-104", "from": "Meadow Post", "to": "Little Kaito", "distance": 1047, "prevailingWind": 4.41, "thermalCount": 2, "hazard": "rain shower", "bestFold": "Sparrow", "parScore": 2546, "desc": "Postal route 104: 1047 m with a tailwind finish."},
    {"id": "route-105", "from": "Thermal Valley", "to": "Pilot June", "distance": 1056, "prevailingWind": -0.08, "thermalCount": 3, "hazard": "power lines", "bestFold": "Loop Master", "parScore": 2568, "desc": "Postal route 105: 1056 m with tricky rotors."},
    {"id": "route-106", "from": "Meadow Post", "to": "Librarian Noor", "distance": 1065, "prevailingWind": 4.44, "thermalCount": 4, "hazard": "power lines", "bestFold": "Albatross", "parScore": 2590, "desc": "Postal route 106: 1065 m with tricky rotors."},
    {"id": "route-107", "from": "Canyon Mail", "to": "Farmer Delgado", "distance": 1074, "prevailingWind": 3.5, "thermalCount": 5, "hazard": "chimneys", "bestFold": "Condor", "parScore": 2612, "desc": "Postal route 107: 1074 m with tricky rotors."},
    {"id": "route-108", "from": "Harbour Crossing", "to": "Nurse Priya", "distance": 1083, "prevailingWind": -2.41, "thermalCount": 6, "hazard": "sink", "bestFold": "Boomerang", "parScore": 2634, "desc": "Postal route 108: 1083 m with a tailwind finish."},
    {"id": "route-109", "from": "Rooftop Run", "to": "The Clockmaker", "distance": 1092, "prevailingWind": 4.77, "thermalCount": 1, "hazard": "power lines", "bestFold": "Cyclone", "parScore": 2656, "desc": "Postal route 109: 1092 m with tricky rotors."},
    {"id": "route-110", "from": "Thermal Valley", "to": "Little Kaito", "distance": 1101, "prevailingWind": 2.21, "thermalCount": 2, "hazard": "power lines", "bestFold": "Stealth Wing", "parScore": 2678, "desc": "Postal route 110: 1101 m with a tailwind finish."}];
  var POLAR=[{"speed": 3.0, "sink": 0.4, "glide": 7.5, "regime": "stall"},
    {"speed": 3.35, "sink": 0.401, "glide": 8.36, "regime": "stall"},
    {"speed": 3.7, "sink": 0.403, "glide": 9.19, "regime": "stall"},
    {"speed": 4.05, "sink": 0.406, "glide": 9.97, "regime": "stall"},
    {"speed": 4.4, "sink": 0.411, "glide": 10.7, "regime": "stall"},
    {"speed": 4.75, "sink": 0.418, "glide": 11.38, "regime": "stall"},
    {"speed": 5.1, "sink": 0.425, "glide": 11.99, "regime": "stall"},
    {"speed": 5.45, "sink": 0.434, "glide": 12.55, "regime": "stall"},
    {"speed": 5.8, "sink": 0.445, "glide": 13.04, "regime": "best glide"},
    {"speed": 6.15, "sink": 0.457, "glide": 13.46, "regime": "best glide"},
    {"speed": 6.5, "sink": 0.47, "glide": 13.83, "regime": "best glide"},
    {"speed": 6.85, "sink": 0.485, "glide": 14.13, "regime": "best glide"},
    {"speed": 7.2, "sink": 0.501, "glide": 14.37, "regime": "best glide"},
    {"speed": 7.55, "sink": 0.519, "glide": 14.56, "regime": "best glide"},
    {"speed": 7.9, "sink": 0.538, "glide": 14.7, "regime": "best glide"},
    {"speed": 8.25, "sink": 0.558, "glide": 14.79, "regime": "best glide"},
    {"speed": 8.6, "sink": 0.58, "glide": 14.84, "regime": "best glide"},
    {"speed": 8.95, "sink": 0.603, "glide": 14.85, "regime": "best glide"},
    {"speed": 9.3, "sink": 0.627, "glide": 14.83, "regime": "best glide"},
    {"speed": 9.65, "sink": 0.653, "glide": 14.77, "regime": "best glide"},
    {"speed": 10.0, "sink": 0.681, "glide": 14.69, "regime": "best glide"},
    {"speed": 10.35, "sink": 0.709, "glide": 14.59, "regime": "best glide"},
    {"speed": 10.7, "sink": 0.74, "glide": 14.47, "regime": "best glide"},
    {"speed": 11.05, "sink": 0.771, "glide": 14.33, "regime": "best glide"},
    {"speed": 11.4, "sink": 0.804, "glide": 14.18, "regime": "best glide"},
    {"speed": 11.75, "sink": 0.838, "glide": 14.01, "regime": "best glide"},
    {"speed": 12.1, "sink": 0.874, "glide": 13.84, "regime": "best glide"},
    {"speed": 12.45, "sink": 0.911, "glide": 13.66, "regime": "best glide"},
    {"speed": 12.8, "sink": 0.95, "glide": 13.47, "regime": "best glide"},
    {"speed": 13.15, "sink": 0.99, "glide": 13.28, "regime": "best glide"},
    {"speed": 13.5, "sink": 1.031, "glide": 13.09, "regime": "best glide"},
    {"speed": 13.85, "sink": 1.074, "glide": 12.89, "regime": "best glide"},
    {"speed": 14.2, "sink": 1.118, "glide": 12.7, "regime": "best glide"},
    {"speed": 14.55, "sink": 1.164, "glide": 12.5, "regime": "best glide"},
    {"speed": 14.9, "sink": 1.211, "glide": 12.3, "regime": "fast cruise"},
    {"speed": 15.25, "sink": 1.259, "glide": 12.11, "regime": "fast cruise"},
    {"speed": 15.6, "sink": 1.309, "glide": 11.92, "regime": "fast cruise"},
    {"speed": 15.95, "sink": 1.36, "glide": 11.72, "regime": "fast cruise"},
    {"speed": 16.3, "sink": 1.413, "glide": 11.54, "regime": "fast cruise"},
    {"speed": 16.65, "sink": 1.467, "glide": 11.35, "regime": "fast cruise"},
    {"speed": 17.0, "sink": 1.522, "glide": 11.17, "regime": "fast cruise"},
    {"speed": 17.35, "sink": 1.579, "glide": 10.99, "regime": "fast cruise"},
    {"speed": 17.7, "sink": 1.638, "glide": 10.81, "regime": "fast cruise"},
    {"speed": 18.05, "sink": 1.697, "glide": 10.64, "regime": "fast cruise"},
    {"speed": 18.4, "sink": 1.758, "glide": 10.47, "regime": "fast cruise"},
    {"speed": 18.75, "sink": 1.821, "glide": 10.3, "regime": "fast cruise"},
    {"speed": 19.1, "sink": 1.884, "glide": 10.14, "regime": "fast cruise"},
    {"speed": 19.45, "sink": 1.95, "glide": 9.98, "regime": "fast cruise"},
    {"speed": 19.8, "sink": 2.016, "glide": 9.82, "regime": "fast cruise"},
    {"speed": 20.15, "sink": 2.084, "glide": 9.67, "regime": "fast cruise"},
    {"speed": 20.5, "sink": 2.154, "glide": 9.52, "regime": "fast cruise"},
    {"speed": 20.85, "sink": 2.225, "glide": 9.37, "regime": "fast cruise"},
    {"speed": 21.2, "sink": 2.297, "glide": 9.23, "regime": "fast cruise"},
    {"speed": 21.55, "sink": 2.371, "glide": 9.09, "regime": "fast cruise"},
    {"speed": 21.9, "sink": 2.446, "glide": 8.95, "regime": "fast cruise"},
    {"speed": 22.25, "sink": 2.522, "glide": 8.82, "regime": "fast cruise"},
    {"speed": 22.6, "sink": 2.6, "glide": 8.69, "regime": "fast cruise"},
    {"speed": 22.95, "sink": 2.679, "glide": 8.57, "regime": "fast cruise"},
    {"speed": 23.3, "sink": 2.76, "glide": 8.44, "regime": "fast cruise"},
    {"speed": 23.65, "sink": 2.842, "glide": 8.32, "regime": "fast cruise"},
    {"speed": 24.0, "sink": 2.926, "glide": 8.2, "regime": "fast cruise"},
    {"speed": 24.35, "sink": 3.01, "glide": 8.09, "regime": "fast cruise"},
    {"speed": 24.7, "sink": 3.097, "glide": 7.98, "regime": "fast cruise"},
    {"speed": 25.05, "sink": 3.184, "glide": 7.87, "regime": "fast cruise"},
    {"speed": 25.4, "sink": 3.273, "glide": 7.76, "regime": "fast cruise"},
    {"speed": 25.75, "sink": 3.364, "glide": 7.65, "regime": "fast cruise"},
    {"speed": 26.1, "sink": 3.456, "glide": 7.55, "regime": "fast cruise"},
    {"speed": 26.45, "sink": 3.549, "glide": 7.45, "regime": "fast cruise"},
    {"speed": 26.8, "sink": 3.644, "glide": 7.35, "regime": "fast cruise"},
    {"speed": 27.15, "sink": 3.74, "glide": 7.26, "regime": "fast cruise"},
    {"speed": 27.5, "sink": 3.838, "glide": 7.17, "regime": "fast cruise"},
    {"speed": 27.85, "sink": 3.936, "glide": 7.07, "regime": "fast cruise"},
    {"speed": 28.2, "sink": 4.037, "glide": 6.99, "regime": "fast cruise"},
    {"speed": 28.55, "sink": 4.138, "glide": 6.9, "regime": "fast cruise"},
    {"speed": 28.9, "sink": 4.242, "glide": 6.81, "regime": "fast cruise"},
    {"speed": 29.25, "sink": 4.346, "glide": 6.73, "regime": "fast cruise"},
    {"speed": 29.6, "sink": 4.452, "glide": 6.65, "regime": "fast cruise"},
    {"speed": 29.95, "sink": 4.559, "glide": 6.57, "regime": "fast cruise"},
    {"speed": 30.3, "sink": 4.668, "glide": 6.49, "regime": "fast cruise"},
    {"speed": 30.65, "sink": 4.778, "glide": 6.41, "regime": "fast cruise"},
    {"speed": 31.0, "sink": 4.89, "glide": 6.34, "regime": "fast cruise"},
    {"speed": 31.35, "sink": 5.003, "glide": 6.27, "regime": "fast cruise"},
    {"speed": 31.7, "sink": 5.117, "glide": 6.19, "regime": "fast cruise"},
    {"speed": 32.05, "sink": 5.233, "glide": 6.12, "regime": "fast cruise"},
    {"speed": 32.4, "sink": 5.35, "glide": 6.06, "regime": "fast cruise"},
    {"speed": 32.75, "sink": 5.469, "glide": 5.99, "regime": "fast cruise"},
    {"speed": 33.1, "sink": 5.589, "glide": 5.92, "regime": "fast cruise"},
    {"speed": 33.45, "sink": 5.71, "glide": 5.86, "regime": "fast cruise"},
    {"speed": 33.8, "sink": 5.833, "glide": 5.79, "regime": "fast cruise"},
    {"speed": 34.15, "sink": 5.957, "glide": 5.73, "regime": "fast cruise"}];

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  function glidePolar(stats){
    var rows=[];
    for(var v=3;v<=30;v+=1.5){
      var sink=(stats.stallSpeed*0.16)+Math.pow(v/(stats.glideRatio*2.2),2)*2.4/stats.lift;
      rows.push({speed:v,sink:sink,glide:v/Math.max(0.05,sink)});
    }
    return rows;
  }
  function bestGlideSpeed(stats){
    var rows=glidePolar(stats),best=rows[0];
    rows.forEach(function(r){ if(r.glide>best.glide)best=r; });
    return best;
  }
  function flightEnergy(plane){
    return 0.5*plane.speed*plane.speed+9.81*plane.y;
  }
  function analyseFlight(path){
    if(!path||path.length<2)return {distance:0,maxAlt:0,climbs:0,descents:0,turns:0};
    var maxAlt=0,climbs=0,descents=0,turns=0,prevSlope=null;
    path.forEach(function(p,i){
      maxAlt=Math.max(maxAlt,p.y);
      if(i>0){
        var slope=p.y-path[i-1].y;
        if(slope>0.05)climbs++; else if(slope<-0.05)descents++;
        if(prevSlope!=null&&Math.sign(slope)!==Math.sign(prevSlope)&&Math.abs(slope)>0.05)turns++;
        if(Math.abs(slope)>0.05)prevSlope=slope;
      }
    });
    return {distance:path[path.length-1].x,maxAlt:maxAlt,climbs:climbs,descents:descents,turns:turns,
      efficiency:maxAlt>0?path[path.length-1].x/maxAlt:0};
  }
  function solveAngle(level,stats,power){
    var PP=WBP.PaperPlane;
    if(!PP)return null;
    var env=PP.levelEnv(level),lo=-10,hi=50,best=null;
    for(var iter=0;iter<28;iter++){
      var mid=(lo+hi)/2;
      var sim=PP.simulateThrow(mid,power||0.75,stats,env,1/30,45);
      var err=sim.plane.x-level.targetX;
      if(!best||Math.abs(err)<Math.abs(best.err))best={angle:mid,err:err,landX:sim.plane.x};
      if(err<0)lo=mid; else hi=mid;
    }
    return best;
  }
  function windGrid(env,w,h,t){
    var PP=WBP.PaperPlane,out=[];
    for(var y=0;y<h;y++){ var row=[];
      for(var x=0;x<w;x++)row.push(PP?PP.windAt(env,x*20,y*12,t||0):{x:0,y:0,thermal:0});
      out.push(row);
    }
    return out;
  }
  function encodeReplay(angle,power,foldIdx,levelIdx){
    return ['PP1',Math.round(angle*10),Math.round(power*1000),foldIdx,levelIdx].join('-');
  }
  function decodeReplay(code){
    var parts=String(code||'').split('-');
    if(parts[0]!=='PP1'||parts.length<5)return null;
    return {angle:parseInt(parts[1],10)/10,power:parseInt(parts[2],10)/1000,
      foldIdx:parseInt(parts[3],10),levelIdx:parseInt(parts[4],10)};
  }
  function tournamentStandings(results){
    var table={};
    (results||[]).forEach(function(r){
      if(!table[r.player])table[r.player]={player:r.player,score:0,wins:0,throws:0,best:0};
      var t=table[r.player];
      t.score+=r.score; t.throws++; t.best=Math.max(t.best,r.score);
      if(r.delivered)t.wins++;
    });
    return Object.values(table).sort(function(a,b){ return b.score-a.score; });
  }
  function routeAdvice(route,stats){
    var headwind=route.prevailingWind<0;
    return {route:route.id,headwind:headwind,
      recommendedAngle:headwind?12:22,recommendedPower:clamp(0.55+route.distance/900,0.4,1),
      note:headwind?'Punch low through the headwind, then climb in thermals.':
        'Float high on the tailwind; watch overshoot at the target.'};
  }
  function foldRanking(folds,upgradesOwned){
    var PP=WBP.PaperPlane;
    return (folds||[]).map(function(f){
      var s=PP?PP.foldStats(f,upgradesOwned):f;
      return {name:f.name,score:s.glideRatio*10+s.lift*18-s.drag*30+s.stability*12};
    }).sort(function(a,b){ return b.score-a.score; });
  }
  var api={ROUTES:ROUTES,POLAR:POLAR,glidePolar:glidePolar,bestGlideSpeed:bestGlideSpeed,
    flightEnergy:flightEnergy,analyseFlight:analyseFlight,solveAngle:solveAngle,
    windGrid:windGrid,encodeReplay:encodeReplay,decodeReplay:decodeReplay,
    tournamentStandings:tournamentStandings,routeAdvice:routeAdvice,foldRanking:foldRanking};
  WBP.PaperPlaneSystems=api;
  if(WBP.PaperPlane)Object.assign(WBP.PaperPlane,api);


})(typeof window !== 'undefined' ? window : globalThis);

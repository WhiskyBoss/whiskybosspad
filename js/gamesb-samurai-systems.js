(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});
  var DRILLS=[{"id": "drill-1", "name": "Warm-up cuts 1", "bpm": 70, "steps": ["up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 70, "desc": "Practice drill 1 for precision at 70 BPM."},
    {"id": "drill-2", "name": "Speed staircase 2", "bpm": 73, "steps": ["down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 71, "desc": "Practice drill 2 for reading at 73 BPM."},
    {"id": "drill-3", "name": "Endurance kata 3", "bpm": 76, "steps": ["left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 72, "desc": "Practice drill 3 for precision at 76 BPM."},
    {"id": "drill-4", "name": "Precision rings 4", "bpm": 79, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 73, "desc": "Practice drill 4 for precision at 79 BPM."},
    {"id": "drill-5", "name": "Off-beat ladder 5", "bpm": 82, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "timing", "targetAccuracy": 74, "desc": "Practice drill 5 for reading at 82 BPM."},
    {"id": "drill-6", "name": "Precision rings 6", "bpm": 85, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 75, "desc": "Practice drill 6 for reading at 85 BPM."},
    {"id": "drill-7", "name": "Speed staircase 7", "bpm": 88, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 76, "desc": "Practice drill 7 for reading at 88 BPM."},
    {"id": "drill-8", "name": "Speed staircase 8", "bpm": 91, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 77, "desc": "Practice drill 8 for reading at 91 BPM."},
    {"id": "drill-9", "name": "Warm-up cuts 9", "bpm": 94, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 78, "desc": "Practice drill 9 for timing at 94 BPM."},
    {"id": "drill-10", "name": "Mirror drill 10", "bpm": 97, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 79, "desc": "Practice drill 10 for reading at 97 BPM."},
    {"id": "drill-11", "name": "Warm-up cuts 11", "bpm": 100, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 80, "desc": "Practice drill 11 for stamina at 100 BPM."},
    {"id": "drill-12", "name": "Off-beat ladder 12", "bpm": 103, "steps": ["right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 81, "desc": "Practice drill 12 for stamina at 103 BPM."},
    {"id": "drill-13", "name": "Warm-up cuts 13", "bpm": 106, "steps": ["up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 82, "desc": "Practice drill 13 for timing at 106 BPM."},
    {"id": "drill-14", "name": "Mirror drill 14", "bpm": 109, "steps": ["down", "right", "down", "right", "down", "right", "down", "right"], "focus": "combo keeping", "targetAccuracy": 83, "desc": "Practice drill 14 for precision at 109 BPM."},
    {"id": "drill-15", "name": "Endurance kata 15", "bpm": 112, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 84, "desc": "Practice drill 15 for reading at 112 BPM."},
    {"id": "drill-16", "name": "Precision rings 16", "bpm": 115, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 85, "desc": "Practice drill 16 for stamina at 115 BPM."},
    {"id": "drill-17", "name": "Precision rings 17", "bpm": 118, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 86, "desc": "Practice drill 17 for stamina at 118 BPM."},
    {"id": "drill-18", "name": "Speed staircase 18", "bpm": 121, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 87, "desc": "Practice drill 18 for precision at 121 BPM."},
    {"id": "drill-19", "name": "Precision rings 19", "bpm": 124, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 88, "desc": "Practice drill 19 for timing at 124 BPM."},
    {"id": "drill-20", "name": "Speed staircase 20", "bpm": 127, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 89, "desc": "Practice drill 20 for reading at 127 BPM."},
    {"id": "drill-21", "name": "Endurance kata 21", "bpm": 130, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 90, "desc": "Practice drill 21 for precision at 130 BPM."},
    {"id": "drill-22", "name": "Precision rings 22", "bpm": 133, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 91, "desc": "Practice drill 22 for reading at 133 BPM."},
    {"id": "drill-23", "name": "Off-beat ladder 23", "bpm": 136, "steps": ["left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 92, "desc": "Practice drill 23 for stamina at 136 BPM."},
    {"id": "drill-24", "name": "Speed staircase 24", "bpm": 139, "steps": ["right", "down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 93, "desc": "Practice drill 24 for stamina at 139 BPM."},
    {"id": "drill-25", "name": "Off-beat ladder 25", "bpm": 142, "steps": ["up", "left", "up", "left", "up", "left", "up", "left"], "focus": "combo keeping", "targetAccuracy": 94, "desc": "Practice drill 25 for timing at 142 BPM."},
    {"id": "drill-26", "name": "Off-beat ladder 26", "bpm": 145, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 95, "desc": "Practice drill 26 for timing at 145 BPM."},
    {"id": "drill-27", "name": "Off-beat ladder 27", "bpm": 148, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 96, "desc": "Practice drill 27 for timing at 148 BPM."},
    {"id": "drill-28", "name": "Precision rings 28", "bpm": 151, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 97, "desc": "Practice drill 28 for timing at 151 BPM."},
    {"id": "drill-29", "name": "Warm-up cuts 29", "bpm": 154, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 98, "desc": "Practice drill 29 for stamina at 154 BPM."},
    {"id": "drill-30", "name": "Warm-up cuts 30", "bpm": 157, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "combo keeping", "targetAccuracy": 99, "desc": "Practice drill 30 for reading at 157 BPM."},
    {"id": "drill-31", "name": "Mirror drill 31", "bpm": 160, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 70, "desc": "Practice drill 31 for reading at 160 BPM."},
    {"id": "drill-32", "name": "Warm-up cuts 32", "bpm": 163, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 71, "desc": "Practice drill 32 for timing at 163 BPM."},
    {"id": "drill-33", "name": "Mirror drill 33", "bpm": 166, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 72, "desc": "Practice drill 33 for stamina at 166 BPM."},
    {"id": "drill-34", "name": "Off-beat ladder 34", "bpm": 169, "steps": ["down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 73, "desc": "Practice drill 34 for stamina at 169 BPM."},
    {"id": "drill-35", "name": "Warm-up cuts 35", "bpm": 172, "steps": ["left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 74, "desc": "Practice drill 35 for reading at 172 BPM."},
    {"id": "drill-36", "name": "Speed staircase 36", "bpm": 175, "steps": ["right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 75, "desc": "Practice drill 36 for stamina at 175 BPM."},
    {"id": "drill-37", "name": "Endurance kata 37", "bpm": 178, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 76, "desc": "Practice drill 37 for stamina at 178 BPM."},
    {"id": "drill-38", "name": "Endurance kata 38", "bpm": 71, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 77, "desc": "Practice drill 38 for reading at 71 BPM."},
    {"id": "drill-39", "name": "Mirror drill 39", "bpm": 74, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 78, "desc": "Practice drill 39 for precision at 74 BPM."},
    {"id": "drill-40", "name": "Speed staircase 40", "bpm": 77, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 79, "desc": "Practice drill 40 for stamina at 77 BPM."},
    {"id": "drill-41", "name": "Endurance kata 41", "bpm": 80, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 80, "desc": "Practice drill 41 for timing at 80 BPM."},
    {"id": "drill-42", "name": "Off-beat ladder 42", "bpm": 83, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 81, "desc": "Practice drill 42 for reading at 83 BPM."},
    {"id": "drill-43", "name": "Mirror drill 43", "bpm": 86, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 82, "desc": "Practice drill 43 for timing at 86 BPM."},
    {"id": "drill-44", "name": "Endurance kata 44", "bpm": 89, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 83, "desc": "Practice drill 44 for reading at 89 BPM."},
    {"id": "drill-45", "name": "Warm-up cuts 45", "bpm": 92, "steps": ["up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 84, "desc": "Practice drill 45 for reading at 92 BPM."},
    {"id": "drill-46", "name": "Speed staircase 46", "bpm": 95, "steps": ["down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 85, "desc": "Practice drill 46 for timing at 95 BPM."},
    {"id": "drill-47", "name": "Warm-up cuts 47", "bpm": 98, "steps": ["left", "up", "left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 86, "desc": "Practice drill 47 for reading at 98 BPM."},
    {"id": "drill-48", "name": "Warm-up cuts 48", "bpm": 101, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 87, "desc": "Practice drill 48 for precision at 101 BPM."},
    {"id": "drill-49", "name": "Speed staircase 49", "bpm": 104, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 88, "desc": "Practice drill 49 for stamina at 104 BPM."},
    {"id": "drill-50", "name": "Endurance kata 50", "bpm": 107, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 89, "desc": "Practice drill 50 for timing at 107 BPM."},
    {"id": "drill-51", "name": "Warm-up cuts 51", "bpm": 110, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 90, "desc": "Practice drill 51 for stamina at 110 BPM."},
    {"id": "drill-52", "name": "Precision rings 52", "bpm": 113, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 91, "desc": "Practice drill 52 for reading at 113 BPM."},
    {"id": "drill-53", "name": "Speed staircase 53", "bpm": 116, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 92, "desc": "Practice drill 53 for stamina at 116 BPM."},
    {"id": "drill-54", "name": "Precision rings 54", "bpm": 119, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 93, "desc": "Practice drill 54 for precision at 119 BPM."},
    {"id": "drill-55", "name": "Mirror drill 55", "bpm": 122, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 94, "desc": "Practice drill 55 for timing at 122 BPM."},
    {"id": "drill-56", "name": "Speed staircase 56", "bpm": 125, "steps": ["right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 95, "desc": "Practice drill 56 for reading at 125 BPM."},
    {"id": "drill-57", "name": "Mirror drill 57", "bpm": 128, "steps": ["up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 96, "desc": "Practice drill 57 for precision at 128 BPM."},
    {"id": "drill-58", "name": "Off-beat ladder 58", "bpm": 131, "steps": ["down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 97, "desc": "Practice drill 58 for precision at 131 BPM."},
    {"id": "drill-59", "name": "Mirror drill 59", "bpm": 134, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "combo keeping", "targetAccuracy": 98, "desc": "Practice drill 59 for precision at 134 BPM."},
    {"id": "drill-60", "name": "Mirror drill 60", "bpm": 137, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "combo keeping", "targetAccuracy": 99, "desc": "Practice drill 60 for precision at 137 BPM."},
    {"id": "drill-61", "name": "Endurance kata 61", "bpm": 140, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 70, "desc": "Practice drill 61 for precision at 140 BPM."},
    {"id": "drill-62", "name": "Mirror drill 62", "bpm": 143, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 71, "desc": "Practice drill 62 for timing at 143 BPM."},
    {"id": "drill-63", "name": "Warm-up cuts 63", "bpm": 146, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 72, "desc": "Practice drill 63 for timing at 146 BPM."},
    {"id": "drill-64", "name": "Speed staircase 64", "bpm": 149, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 73, "desc": "Practice drill 64 for stamina at 149 BPM."},
    {"id": "drill-65", "name": "Speed staircase 65", "bpm": 152, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 74, "desc": "Practice drill 65 for timing at 152 BPM."},
    {"id": "drill-66", "name": "Off-beat ladder 66", "bpm": 155, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "direction reading", "targetAccuracy": 75, "desc": "Practice drill 66 for stamina at 155 BPM."},
    {"id": "drill-67", "name": "Endurance kata 67", "bpm": 158, "steps": ["left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 76, "desc": "Practice drill 67 for reading at 158 BPM."},
    {"id": "drill-68", "name": "Off-beat ladder 68", "bpm": 161, "steps": ["right", "down", "right", "down", "right", "down", "right"], "focus": "accent control", "targetAccuracy": 77, "desc": "Practice drill 68 for stamina at 161 BPM."},
    {"id": "drill-69", "name": "Off-beat ladder 69", "bpm": 164, "steps": ["up", "left", "up", "left", "up", "left", "up", "left"], "focus": "combo keeping", "targetAccuracy": 78, "desc": "Practice drill 69 for reading at 164 BPM."},
    {"id": "drill-70", "name": "Precision rings 70", "bpm": 167, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 79, "desc": "Practice drill 70 for reading at 167 BPM."},
    {"id": "drill-71", "name": "Speed staircase 71", "bpm": 170, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 80, "desc": "Practice drill 71 for stamina at 170 BPM."},
    {"id": "drill-72", "name": "Speed staircase 72", "bpm": 173, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 81, "desc": "Practice drill 72 for reading at 173 BPM."},
    {"id": "drill-73", "name": "Off-beat ladder 73", "bpm": 176, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 82, "desc": "Practice drill 73 for timing at 176 BPM."},
    {"id": "drill-74", "name": "Speed staircase 74", "bpm": 179, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 83, "desc": "Practice drill 74 for stamina at 179 BPM."},
    {"id": "drill-75", "name": "Mirror drill 75", "bpm": 72, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 84, "desc": "Practice drill 75 for precision at 72 BPM."},
    {"id": "drill-76", "name": "Warm-up cuts 76", "bpm": 75, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 85, "desc": "Practice drill 76 for timing at 75 BPM."},
    {"id": "drill-77", "name": "Speed staircase 77", "bpm": 78, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 86, "desc": "Practice drill 77 for reading at 78 BPM."},
    {"id": "drill-78", "name": "Mirror drill 78", "bpm": 81, "steps": ["down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 87, "desc": "Practice drill 78 for reading at 81 BPM."},
    {"id": "drill-79", "name": "Speed staircase 79", "bpm": 84, "steps": ["left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 88, "desc": "Practice drill 79 for stamina at 84 BPM."},
    {"id": "drill-80", "name": "Warm-up cuts 80", "bpm": 87, "steps": ["right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 89, "desc": "Practice drill 80 for reading at 87 BPM."},
    {"id": "drill-81", "name": "Endurance kata 81", "bpm": 90, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 90, "desc": "Practice drill 81 for reading at 90 BPM."},
    {"id": "drill-82", "name": "Precision rings 82", "bpm": 93, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 91, "desc": "Practice drill 82 for timing at 93 BPM."},
    {"id": "drill-83", "name": "Speed staircase 83", "bpm": 96, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "timing", "targetAccuracy": 92, "desc": "Practice drill 83 for stamina at 96 BPM."},
    {"id": "drill-84", "name": "Mirror drill 84", "bpm": 99, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 93, "desc": "Practice drill 84 for timing at 99 BPM."},
    {"id": "drill-85", "name": "Speed staircase 85", "bpm": 102, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 94, "desc": "Practice drill 85 for reading at 102 BPM."},
    {"id": "drill-86", "name": "Speed staircase 86", "bpm": 105, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "direction reading", "targetAccuracy": 95, "desc": "Practice drill 86 for reading at 105 BPM."},
    {"id": "drill-87", "name": "Mirror drill 87", "bpm": 108, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 96, "desc": "Practice drill 87 for timing at 108 BPM."},
    {"id": "drill-88", "name": "Endurance kata 88", "bpm": 111, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 97, "desc": "Practice drill 88 for timing at 111 BPM."},
    {"id": "drill-89", "name": "Warm-up cuts 89", "bpm": 114, "steps": ["up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 98, "desc": "Practice drill 89 for precision at 114 BPM."},
    {"id": "drill-90", "name": "Off-beat ladder 90", "bpm": 117, "steps": ["down", "right", "down", "right", "down", "right", "down"], "focus": "combo keeping", "targetAccuracy": 99, "desc": "Practice drill 90 for stamina at 117 BPM."},
    {"id": "drill-91", "name": "Mirror drill 91", "bpm": 120, "steps": ["left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 70, "desc": "Practice drill 91 for reading at 120 BPM."},
    {"id": "drill-92", "name": "Precision rings 92", "bpm": 123, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 71, "desc": "Practice drill 92 for reading at 123 BPM."},
    {"id": "drill-93", "name": "Precision rings 93", "bpm": 126, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 72, "desc": "Practice drill 93 for stamina at 126 BPM."},
    {"id": "drill-94", "name": "Speed staircase 94", "bpm": 129, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 73, "desc": "Practice drill 94 for timing at 129 BPM."},
    {"id": "drill-95", "name": "Endurance kata 95", "bpm": 132, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 74, "desc": "Practice drill 95 for stamina at 132 BPM."},
    {"id": "drill-96", "name": "Warm-up cuts 96", "bpm": 135, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 75, "desc": "Practice drill 96 for stamina at 135 BPM."},
    {"id": "drill-97", "name": "Speed staircase 97", "bpm": 138, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 76, "desc": "Practice drill 97 for stamina at 138 BPM."},
    {"id": "drill-98", "name": "Speed staircase 98", "bpm": 141, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 77, "desc": "Practice drill 98 for timing at 141 BPM."},
    {"id": "drill-99", "name": "Mirror drill 99", "bpm": 144, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 78, "desc": "Practice drill 99 for stamina at 144 BPM."},
    {"id": "drill-100", "name": "Speed staircase 100", "bpm": 147, "steps": ["right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 79, "desc": "Practice drill 100 for timing at 147 BPM."},
    {"id": "drill-101", "name": "Precision rings 101", "bpm": 150, "steps": ["up", "left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 80, "desc": "Practice drill 101 for reading at 150 BPM."},
    {"id": "drill-102", "name": "Warm-up cuts 102", "bpm": 153, "steps": ["down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 81, "desc": "Practice drill 102 for timing at 153 BPM."},
    {"id": "drill-103", "name": "Off-beat ladder 103", "bpm": 156, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "combo keeping", "targetAccuracy": 82, "desc": "Practice drill 103 for reading at 156 BPM."},
    {"id": "drill-104", "name": "Off-beat ladder 104", "bpm": 159, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 83, "desc": "Practice drill 104 for timing at 159 BPM."},
    {"id": "drill-105", "name": "Speed staircase 105", "bpm": 162, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "direction reading", "targetAccuracy": 84, "desc": "Practice drill 105 for stamina at 162 BPM."},
    {"id": "drill-106", "name": "Warm-up cuts 106", "bpm": 165, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 85, "desc": "Practice drill 106 for stamina at 165 BPM."},
    {"id": "drill-107", "name": "Warm-up cuts 107", "bpm": 168, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "recovery", "targetAccuracy": 86, "desc": "Practice drill 107 for stamina at 168 BPM."},
    {"id": "drill-108", "name": "Warm-up cuts 108", "bpm": 171, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "timing", "targetAccuracy": 87, "desc": "Practice drill 108 for stamina at 171 BPM."},
    {"id": "drill-109", "name": "Precision rings 109", "bpm": 174, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 88, "desc": "Practice drill 109 for timing at 174 BPM."},
    {"id": "drill-110", "name": "Warm-up cuts 110", "bpm": 177, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 89, "desc": "Practice drill 110 for reading at 177 BPM."},
    {"id": "drill-111", "name": "Precision rings 111", "bpm": 70, "steps": ["left", "up", "left", "up", "left", "up"], "focus": "combo keeping", "targetAccuracy": 90, "desc": "Practice drill 111 for stamina at 70 BPM."},
    {"id": "drill-112", "name": "Endurance kata 112", "bpm": 73, "steps": ["right", "down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 91, "desc": "Practice drill 112 for precision at 73 BPM."},
    {"id": "drill-113", "name": "Warm-up cuts 113", "bpm": 76, "steps": ["up", "left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 92, "desc": "Practice drill 113 for reading at 76 BPM."},
    {"id": "drill-114", "name": "Speed staircase 114", "bpm": 79, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 93, "desc": "Practice drill 114 for timing at 79 BPM."},
    {"id": "drill-115", "name": "Precision rings 115", "bpm": 82, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 94, "desc": "Practice drill 115 for stamina at 82 BPM."},
    {"id": "drill-116", "name": "Endurance kata 116", "bpm": 85, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 95, "desc": "Practice drill 116 for timing at 85 BPM."},
    {"id": "drill-117", "name": "Mirror drill 117", "bpm": 88, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "timing", "targetAccuracy": 96, "desc": "Practice drill 117 for precision at 88 BPM."},
    {"id": "drill-118", "name": "Mirror drill 118", "bpm": 91, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 97, "desc": "Practice drill 118 for timing at 91 BPM."},
    {"id": "drill-119", "name": "Mirror drill 119", "bpm": 94, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 98, "desc": "Practice drill 119 for precision at 94 BPM."},
    {"id": "drill-120", "name": "Off-beat ladder 120", "bpm": 97, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "timing", "targetAccuracy": 99, "desc": "Practice drill 120 for stamina at 97 BPM."},
    {"id": "drill-121", "name": "Precision rings 121", "bpm": 100, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 70, "desc": "Practice drill 121 for stamina at 100 BPM."},
    {"id": "drill-122", "name": "Warm-up cuts 122", "bpm": 103, "steps": ["down", "right", "down", "right", "down", "right"], "focus": "recovery", "targetAccuracy": 71, "desc": "Practice drill 122 for reading at 103 BPM."},
    {"id": "drill-123", "name": "Endurance kata 123", "bpm": 106, "steps": ["left", "up", "left", "up", "left", "up", "left"], "focus": "accent control", "targetAccuracy": 72, "desc": "Practice drill 123 for stamina at 106 BPM."},
    {"id": "drill-124", "name": "Speed staircase 124", "bpm": 109, "steps": ["right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 73, "desc": "Practice drill 124 for timing at 109 BPM."},
    {"id": "drill-125", "name": "Endurance kata 125", "bpm": 112, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "accent control", "targetAccuracy": 74, "desc": "Practice drill 125 for stamina at 112 BPM."},
    {"id": "drill-126", "name": "Off-beat ladder 126", "bpm": 115, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "direction reading", "targetAccuracy": 75, "desc": "Practice drill 126 for timing at 115 BPM."},
    {"id": "drill-127", "name": "Mirror drill 127", "bpm": 118, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "combo keeping", "targetAccuracy": 76, "desc": "Practice drill 127 for reading at 118 BPM."},
    {"id": "drill-128", "name": "Warm-up cuts 128", "bpm": 121, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "recovery", "targetAccuracy": 77, "desc": "Practice drill 128 for stamina at 121 BPM."},
    {"id": "drill-129", "name": "Precision rings 129", "bpm": 124, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "timing", "targetAccuracy": 78, "desc": "Practice drill 129 for timing at 124 BPM."},
    {"id": "drill-130", "name": "Warm-up cuts 130", "bpm": 127, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "combo keeping", "targetAccuracy": 79, "desc": "Practice drill 130 for precision at 127 BPM."},
    {"id": "drill-131", "name": "Speed staircase 131", "bpm": 130, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 80, "desc": "Practice drill 131 for timing at 130 BPM."},
    {"id": "drill-132", "name": "Speed staircase 132", "bpm": 133, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "direction reading", "targetAccuracy": 81, "desc": "Practice drill 132 for reading at 133 BPM."},
    {"id": "drill-133", "name": "Endurance kata 133", "bpm": 136, "steps": ["up", "left", "up", "left", "up", "left"], "focus": "timing", "targetAccuracy": 82, "desc": "Practice drill 133 for precision at 136 BPM."},
    {"id": "drill-134", "name": "Precision rings 134", "bpm": 139, "steps": ["down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 83, "desc": "Practice drill 134 for reading at 139 BPM."},
    {"id": "drill-135", "name": "Mirror drill 135", "bpm": 142, "steps": ["left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 84, "desc": "Practice drill 135 for stamina at 142 BPM."},
    {"id": "drill-136", "name": "Mirror drill 136", "bpm": 145, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "combo keeping", "targetAccuracy": 85, "desc": "Practice drill 136 for stamina at 145 BPM."},
    {"id": "drill-137", "name": "Speed staircase 137", "bpm": 148, "steps": ["up", "left", "up", "left", "up", "left", "up", "left", "up", "left"], "focus": "direction reading", "targetAccuracy": 86, "desc": "Practice drill 137 for reading at 148 BPM."},
    {"id": "drill-138", "name": "Precision rings 138", "bpm": 151, "steps": ["down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down"], "focus": "accent control", "targetAccuracy": 87, "desc": "Practice drill 138 for precision at 151 BPM."},
    {"id": "drill-139", "name": "Speed staircase 139", "bpm": 154, "steps": ["left", "up", "left", "up", "left", "up", "left", "up", "left", "up", "left", "up"], "focus": "recovery", "targetAccuracy": 88, "desc": "Practice drill 139 for timing at 154 BPM."},
    {"id": "drill-140", "name": "Warm-up cuts 140", "bpm": 157, "steps": ["right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right", "down", "right"], "focus": "combo keeping", "targetAccuracy": 89, "desc": "Practice drill 140 for precision at 157 BPM."}];
  var BOSS_PHASES=[{"id": "phase-1", "boss": "Laser Monk 1", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Serpent 1", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-2", "boss": "Chrome Ninja 2", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Windmill 2", "desc": "Phase 2: the boss speeds up."},
    {"id": "phase-3", "boss": "Glitch Geisha 3", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "River Flow 3", "desc": "Phase 3: the boss mirrors your inputs."},
    {"id": "phase-4", "boss": "Chrome Ninja 4", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Dragon Tail 4", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-5", "boss": "Laser Monk 5", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Sparrow Dance 5", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-6", "boss": "Laser Monk 6", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Dragon Tail 6", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-7", "boss": "Chrome Ninja 7", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Sparrow Dance 7", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-8", "boss": "Circuit Shogun 8", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "River Flow 8", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-9", "boss": "Static Samurai 9", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Dragon Tail 9", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-10", "boss": "Chrome Ninja 10", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Dragon Tail 10", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-11", "boss": "Laser Monk 11", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Mirror Step 11", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-12", "boss": "Static Samurai 12", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Lightning Arc 12", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-13", "boss": "Laser Monk 13", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Crescent 13", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-14", "boss": "Chrome Ninja 14", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Dragon Tail 14", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-15", "boss": "Circuit Shogun 15", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Serpent 15", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-16", "boss": "Plasma Daimyo 16", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Waterfall 16", "desc": "Phase 4: the boss mirrors your inputs."},
    {"id": "phase-17", "boss": "Circuit Shogun 17", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Serpent 17", "desc": "Phase 1: the boss speeds up."},
    {"id": "phase-18", "boss": "Static Samurai 18", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "River Flow 18", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-19", "boss": "Circuit Shogun 19", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Cross Cut 19", "desc": "Phase 3: the boss mirrors your inputs."},
    {"id": "phase-20", "boss": "Neon Ronin 20", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Waterfall 20", "desc": "Phase 4: the boss summons holograms."},
    {"id": "phase-21", "boss": "Circuit Shogun 21", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Sparrow Dance 21", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-22", "boss": "Hologram Yakuza 22", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Cross Cut 22", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-23", "boss": "Neon Ronin 23", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Sparrow Dance 23", "desc": "Phase 3: the boss speeds up."},
    {"id": "phase-24", "boss": "Static Samurai 24", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "River Flow 24", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-25", "boss": "Laser Monk 25", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Windmill 25", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-26", "boss": "Hologram Yakuza 26", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Cross Cut 26", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-27", "boss": "Glitch Geisha 27", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Lightning Arc 27", "desc": "Phase 3: the boss summons holograms."},
    {"id": "phase-28", "boss": "Neon Ronin 28", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Crescent 28", "desc": "Phase 4: the boss mirrors your inputs."},
    {"id": "phase-29", "boss": "Plasma Daimyo 29", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Waterfall 29", "desc": "Phase 1: the boss summons holograms."},
    {"id": "phase-30", "boss": "Chrome Ninja 30", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Windmill 30", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-31", "boss": "Glitch Geisha 31", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Waterfall 31", "desc": "Phase 3: the boss summons holograms."},
    {"id": "phase-32", "boss": "Glitch Geisha 32", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Crescent 32", "desc": "Phase 4: the boss speeds up."},
    {"id": "phase-33", "boss": "Hologram Yakuza 33", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Crescent 33", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-34", "boss": "Plasma Daimyo 34", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Crescent 34", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-35", "boss": "Glitch Geisha 35", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Mirror Step 35", "desc": "Phase 3: the boss summons holograms."},
    {"id": "phase-36", "boss": "Laser Monk 36", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Waterfall 36", "desc": "Phase 4: the boss mirrors your inputs."},
    {"id": "phase-37", "boss": "Static Samurai 37", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Waterfall 37", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-38", "boss": "Glitch Geisha 38", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Serpent 38", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-39", "boss": "Plasma Daimyo 39", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Crescent 39", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-40", "boss": "Hologram Yakuza 40", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Lightning Arc 40", "desc": "Phase 4: the boss mirrors your inputs."},
    {"id": "phase-41", "boss": "Plasma Daimyo 41", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Windmill 41", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-42", "boss": "Static Samurai 42", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Cross Cut 42", "desc": "Phase 2: the boss speeds up."},
    {"id": "phase-43", "boss": "Chrome Ninja 43", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Sparrow Dance 43", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-44", "boss": "Chrome Ninja 44", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Serpent 44", "desc": "Phase 4: the boss speeds up."},
    {"id": "phase-45", "boss": "Circuit Shogun 45", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Crescent 45", "desc": "Phase 1: the boss mirrors your inputs."},
    {"id": "phase-46", "boss": "Glitch Geisha 46", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Crescent 46", "desc": "Phase 2: the boss speeds up."},
    {"id": "phase-47", "boss": "Static Samurai 47", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Dragon Tail 47", "desc": "Phase 3: the boss summons holograms."},
    {"id": "phase-48", "boss": "Chrome Ninja 48", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Waterfall 48", "desc": "Phase 4: the boss speeds up."},
    {"id": "phase-49", "boss": "Static Samurai 49", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Cross Cut 49", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-50", "boss": "Chrome Ninja 50", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Lightning Arc 50", "desc": "Phase 2: the boss speeds up."},
    {"id": "phase-51", "boss": "Laser Monk 51", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Dragon Tail 51", "desc": "Phase 3: the boss speeds up."},
    {"id": "phase-52", "boss": "Plasma Daimyo 52", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Dragon Tail 52", "desc": "Phase 4: the boss summons holograms."},
    {"id": "phase-53", "boss": "Plasma Daimyo 53", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Waterfall 53", "desc": "Phase 1: the boss summons holograms."},
    {"id": "phase-54", "boss": "Chrome Ninja 54", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Dragon Tail 54", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-55", "boss": "Neon Ronin 55", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Sparrow Dance 55", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-56", "boss": "Laser Monk 56", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Windmill 56", "desc": "Phase 4: the boss summons holograms."},
    {"id": "phase-57", "boss": "Laser Monk 57", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Dragon Tail 57", "desc": "Phase 1: the boss speeds up."},
    {"id": "phase-58", "boss": "Static Samurai 58", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Serpent 58", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-59", "boss": "Laser Monk 59", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "River Flow 59", "desc": "Phase 3: the boss mirrors your inputs."},
    {"id": "phase-60", "boss": "Chrome Ninja 60", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Lightning Arc 60", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-61", "boss": "Neon Ronin 61", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Sparrow Dance 61", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-62", "boss": "Circuit Shogun 62", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Sparrow Dance 62", "desc": "Phase 2: the boss adds off-beats."},
    {"id": "phase-63", "boss": "Circuit Shogun 63", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Sparrow Dance 63", "desc": "Phase 3: the boss mirrors your inputs."},
    {"id": "phase-64", "boss": "Glitch Geisha 64", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Mirror Step 64", "desc": "Phase 4: the boss adds off-beats."},
    {"id": "phase-65", "boss": "Plasma Daimyo 65", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "River Flow 65", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-66", "boss": "Static Samurai 66", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Serpent 66", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-67", "boss": "Neon Ronin 67", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Dragon Tail 67", "desc": "Phase 3: the boss mirrors your inputs."},
    {"id": "phase-68", "boss": "Static Samurai 68", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Mirror Step 68", "desc": "Phase 4: the boss mirrors your inputs."},
    {"id": "phase-69", "boss": "Glitch Geisha 69", "phase": 1, "hpThreshold": 100, "densityMul": 1.0, "pattern": "Dragon Tail 69", "desc": "Phase 1: the boss adds off-beats."},
    {"id": "phase-70", "boss": "Chrome Ninja 70", "phase": 2, "hpThreshold": 75, "densityMul": 1.25, "pattern": "Sparrow Dance 70", "desc": "Phase 2: the boss summons holograms."},
    {"id": "phase-71", "boss": "Laser Monk 71", "phase": 3, "hpThreshold": 50, "densityMul": 1.5, "pattern": "Serpent 71", "desc": "Phase 3: the boss adds off-beats."},
    {"id": "phase-72", "boss": "Laser Monk 72", "phase": 4, "hpThreshold": 25, "densityMul": 1.75, "pattern": "Cross Cut 72", "desc": "Phase 4: the boss summons holograms."}];

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  function timingHistogram(deltasMs){
    var buckets={'<-100':0,'-100..-50':0,'-50..-20':0,'-20..20':0,'20..50':0,'50..100':0,'>100':0};
    var sum=0;
    (deltasMs||[]).forEach(function(d){
      sum+=d;
      if(d<-100)buckets['<-100']++;
      else if(d<-50)buckets['-100..-50']++;
      else if(d<-20)buckets['-50..-20']++;
      else if(d<=20)buckets['-20..20']++;
      else if(d<=50)buckets['20..50']++;
      else if(d<=100)buckets['50..100']++;
      else buckets['>100']++;
    });
    var n=(deltasMs||[]).length;
    var mean=n?sum/n:0,variance=0;
    (deltasMs||[]).forEach(function(d){ variance+=(d-mean)*(d-mean); });
    return {buckets:buckets,meanMs:mean,
      stdMs:n?Math.sqrt(variance/n):0,
      bias:mean<-12?'early':(mean>12?'late':'centred')};
  }
  function calibrateLatency(deltasMs){
    var h=timingHistogram(deltasMs);
    return {offsetMs:Math.round(h.meanMs),reliable:h.stdMs<45,samples:(deltasMs||[]).length};
  }
  function practiceChart(song,difficulty,fromBar,toBar,speedMul){
    var NS=WBP.NeonSamurai;
    if(!NS)return [];
    var beat=NS.beatInterval(song);
    return NS.generateChart(song,difficulty)
      .filter(function(n){ return n.beat>=fromBar*4&&n.beat<toBar*4; })
      .map(function(n){
        return {id:n.id,dir:n.dir,beat:n.beat,
          time:(n.time-fromBar*4*beat)/(speedMul||1),accent:n.accent};
      });
  }
  function encodeReplay(songId,difficulty,inputs){
    var dirs={up:'U',down:'D',left:'L',right:'R'};
    return ['NS1',songId,difficulty].join('-')+':'+(inputs||[]).map(function(i){
      return Math.round(i.time*1000)+dirs[i.dir];
    }).join(',');
  }
  function decodeReplay(code){
    var halves=String(code||'').split(':');
    var head=(halves[0]||'').split('-');
    if(head[0]!=='NS1')return null;
    var rev={U:'up',D:'down',L:'left',R:'right'};
    var inputs=(halves[1]||'').split(',').filter(Boolean).map(function(tok){
      return {time:parseInt(tok,10)/1000,dir:rev[tok.slice(-1)]};
    });
    return {songId:head.slice(1,-1).join('-'),difficulty:head[head.length-1],inputs:inputs};
  }
  function simulateReplay(song,difficulty,inputs){
    var NS=WBP.NeonSamurai;
    var run=NS.createRun(song,difficulty);
    (inputs||[]).slice().sort(function(a,b){ return a.time-b.time; }).forEach(function(i){
      NS.advance(run,i.time); NS.slash(run,i.dir,i.time);
    });
    NS.advance(run,NS.songDuration(song)+1);
    return NS.grade(run);
  }
  function rankProgression(best){
    var order=['F','D','C','B','A','S'],counts={};
    order.forEach(function(r){ counts[r]=0; });
    Object.values(best||{}).forEach(function(b){ if(counts[b.rank]!=null)counts[b.rank]++; });
    var total=Object.values(best||{}).length;
    var points=0;
    Object.entries(counts).forEach(function(pair){ points+=order.indexOf(pair[0])*pair[1]; });
    return {counts:counts,total:total,meanRank:total?order[Math.round(points/total)]:'F'};
  }
  function bossPhaseFor(enemyHp){
    if(enemyHp>75)return BOSS_PHASES[0];
    if(enemyHp>50)return BOSS_PHASES[1];
    if(enemyHp>25)return BOSS_PHASES[2];
    return BOSS_PHASES[3];
  }
  function drillChart(drill){
    var beat=60/drill.bpm;
    return drill.steps.map(function(dir,i){
      return {id:i,dir:dir,time:(i+4)*beat,beat:i+4,accent:i%4===0};
    });
  }
  function recommendedDifficulty(accuracyPct,current){
    var order=['easy','normal','hard','master'];
    var idx=order.indexOf(current||'normal');
    if(accuracyPct>=94&&idx<3)return order[idx+1];
    if(accuracyPct<60&&idx>0)return order[idx-1];
    return order[idx];
  }
  var api={DRILLS:DRILLS,BOSS_PHASES:BOSS_PHASES,timingHistogram:timingHistogram,
    calibrateLatency:calibrateLatency,practiceChart:practiceChart,
    encodeReplay:encodeReplay,decodeReplay:decodeReplay,simulateReplay:simulateReplay,
    rankProgression:rankProgression,bossPhaseFor:bossPhaseFor,drillChart:drillChart,
    recommendedDifficulty:recommendedDifficulty};
  WBP.NeonSamuraiSystems=api;
  if(WBP.NeonSamurai)Object.assign(WBP.NeonSamurai,api);


})(typeof window !== 'undefined' ? window : globalThis);

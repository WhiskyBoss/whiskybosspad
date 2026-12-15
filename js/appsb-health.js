
(function(){'use strict';
/* WhiskyBossPad Health — steps/sleep/heart charts, goals, activity rings. All data simulated （示意）. */
var EXERCISES=[
 {
  "id": "ex-1",
  "name": "Walking",
  "category": "cardio",
  "met": 2.5,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during walking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-2",
  "name": "Running",
  "category": "strength",
  "met": 6.2,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during running, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-3",
  "name": "Cycling",
  "category": "flexibility",
  "met": 9.9,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during cycling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-4",
  "name": "Swimming",
  "category": "sport",
  "met": 4.1,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during swimming, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-5",
  "name": "Yoga",
  "category": "mind-body",
  "met": 7.8,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-6",
  "name": "Pilates",
  "category": "outdoor",
  "met": 11.5,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during pilates, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-7",
  "name": "Tai Chi",
  "category": "cardio",
  "met": 5.7,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during tai chi, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-8",
  "name": "Badminton",
  "category": "strength",
  "met": 9.4,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during badminton, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-9",
  "name": "Basketball",
  "category": "flexibility",
  "met": 3.6,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during basketball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-10",
  "name": "Tennis",
  "category": "sport",
  "met": 7.3,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during tennis, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-11",
  "name": "Table Tennis",
  "category": "mind-body",
  "met": 11.0,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during table tennis, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-12",
  "name": "Hiking",
  "category": "outdoor",
  "met": 5.2,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during hiking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-13",
  "name": "Stair Climbing",
  "category": "cardio",
  "met": 8.9,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during stair climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-14",
  "name": "Jump Rope",
  "category": "strength",
  "met": 3.1,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during jump rope, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-15",
  "name": "Rowing",
  "category": "flexibility",
  "met": 6.8,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during rowing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-16",
  "name": "Elliptical",
  "category": "sport",
  "met": 10.5,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during elliptical, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-17",
  "name": "Strength Training",
  "category": "mind-body",
  "met": 4.7,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during strength training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-18",
  "name": "Stretching",
  "category": "outdoor",
  "met": 8.4,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during stretching, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-19",
  "name": "Dancing",
  "category": "cardio",
  "met": 2.6,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during dancing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-20",
  "name": "Martial Arts",
  "category": "strength",
  "met": 6.3,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during martial arts, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-21",
  "name": "Climbing",
  "category": "flexibility",
  "met": 10.0,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-22",
  "name": "Kayaking",
  "category": "sport",
  "met": 4.2,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during kayaking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-23",
  "name": "Surfing",
  "category": "mind-body",
  "met": 7.9,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during surfing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-24",
  "name": "Skateboarding",
  "category": "outdoor",
  "met": 11.6,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during skateboarding, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-25",
  "name": "Roller Skating",
  "category": "cardio",
  "met": 5.8,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during roller skating, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-26",
  "name": "Football",
  "category": "strength",
  "met": 9.5,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during football, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-27",
  "name": "Volleyball",
  "category": "flexibility",
  "met": 3.7,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during volleyball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-28",
  "name": "Baseball",
  "category": "sport",
  "met": 7.4,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during baseball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-29",
  "name": "Golf",
  "category": "mind-body",
  "met": 11.1,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during golf, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-30",
  "name": "Bowling",
  "category": "outdoor",
  "met": 5.3,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during bowling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-31",
  "name": "Archery",
  "category": "cardio",
  "met": 9.0,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during archery, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-32",
  "name": "Fencing",
  "category": "strength",
  "met": 3.2,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during fencing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-33",
  "name": "Boxing",
  "category": "flexibility",
  "met": 6.9,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during boxing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-34",
  "name": "Kickboxing",
  "category": "sport",
  "met": 10.6,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during kickboxing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-35",
  "name": "CrossFit",
  "category": "mind-body",
  "met": 4.8,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during crossfit, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-36",
  "name": "HIIT",
  "category": "outdoor",
  "met": 8.5,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during hiit, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-37",
  "name": "Core Training",
  "category": "cardio",
  "met": 2.7,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during core training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-38",
  "name": "Balance Training",
  "category": "strength",
  "met": 6.4,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during balance training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-39",
  "name": "Breathing Exercise",
  "category": "flexibility",
  "met": 10.1,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during breathing exercise, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-40",
  "name": "Meditation",
  "category": "sport",
  "met": 4.3,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during meditation, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-41",
  "name": "Gardening",
  "category": "mind-body",
  "met": 8.0,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during gardening, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-42",
  "name": "Housework",
  "category": "outdoor",
  "met": 11.7,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during housework, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-43",
  "name": "Dog Walking",
  "category": "cardio",
  "met": 5.9,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during dog walking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-44",
  "name": "Fishing",
  "category": "strength",
  "met": 9.6,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during fishing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-45",
  "name": "Horse Riding",
  "category": "flexibility",
  "met": 3.8,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during horse riding, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-46",
  "name": "Skiing",
  "category": "sport",
  "met": 7.5,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during skiing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-47",
  "name": "Snowboarding",
  "category": "mind-body",
  "met": 11.2,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during snowboarding, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-48",
  "name": "Ice Skating",
  "category": "outdoor",
  "met": 5.4,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during ice skating, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-49",
  "name": "Diving",
  "category": "cardio",
  "met": 9.1,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during diving, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-50",
  "name": "Snorkelling",
  "category": "strength",
  "met": 3.3,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during snorkelling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-51",
  "name": "Paddleboarding",
  "category": "flexibility",
  "met": 7.0,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during paddleboarding, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-52",
  "name": "Triathlon Training",
  "category": "sport",
  "met": 10.7,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during triathlon training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-53",
  "name": "Marathon Training",
  "category": "mind-body",
  "met": 4.9,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during marathon training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-54",
  "name": "Sprint Intervals",
  "category": "outdoor",
  "met": 8.6,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during sprint intervals, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-55",
  "name": "Hill Repeats",
  "category": "cardio",
  "met": 2.8,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during hill repeats, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-56",
  "name": "Tempo Run",
  "category": "strength",
  "met": 6.5,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during tempo run, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-57",
  "name": "Long Slow Run",
  "category": "flexibility",
  "met": 10.2,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during long slow run, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-58",
  "name": "Recovery Walk",
  "category": "sport",
  "met": 4.4,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during recovery walk, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-59",
  "name": "Mobility Flow",
  "category": "mind-body",
  "met": 8.1,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during mobility flow, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-60",
  "name": "Foam Rolling",
  "category": "outdoor",
  "met": 11.8,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during foam rolling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-61",
  "name": "Resistance Bands",
  "category": "cardio",
  "met": 6.0,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during resistance bands, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-62",
  "name": "Kettlebell Swing",
  "category": "strength",
  "met": 9.7,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during kettlebell swing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-63",
  "name": "Deadlift Practice",
  "category": "flexibility",
  "met": 3.9,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during deadlift practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-64",
  "name": "Squat Practice",
  "category": "sport",
  "met": 7.6,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during squat practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-65",
  "name": "Push-up Ladder",
  "category": "mind-body",
  "met": 11.3,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during push-up ladder, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-66",
  "name": "Plank Series",
  "category": "outdoor",
  "met": 5.5,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during plank series, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-67",
  "name": "Pull-up Practice",
  "category": "cardio",
  "met": 9.2,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during pull-up practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-68",
  "name": "Dumbbell Circuit",
  "category": "strength",
  "met": 3.4,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during dumbbell circuit, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-69",
  "name": "Bodyweight Circuit",
  "category": "flexibility",
  "met": 7.1,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during bodyweight circuit, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-70",
  "name": "Aquatic Aerobics",
  "category": "sport",
  "met": 10.8,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during aquatic aerobics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-71",
  "name": "Chair Yoga",
  "category": "mind-body",
  "met": 5.0,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during chair yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-72",
  "name": "Senior Fitness",
  "category": "outdoor",
  "met": 8.7,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during senior fitness, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-73",
  "name": "Kids Active Play",
  "category": "cardio",
  "met": 2.9,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during kids active play, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-74",
  "name": "Parkour Basics",
  "category": "strength",
  "met": 6.6,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during parkour basics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-75",
  "name": "Gymnastics",
  "category": "flexibility",
  "met": 10.3,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during gymnastics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-76",
  "name": "Cheer Training",
  "category": "sport",
  "met": 4.5,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during cheer training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-77",
  "name": "Ultimate Frisbee",
  "category": "mind-body",
  "met": 8.2,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during ultimate frisbee, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-78",
  "name": "Rugby Training",
  "category": "outdoor",
  "met": 11.9,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during rugby training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-79",
  "name": "Cricket Practice",
  "category": "cardio",
  "met": 6.1,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during cricket practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-80",
  "name": "Hockey Training",
  "category": "strength",
  "met": 9.8,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during hockey training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-81",
  "name": "Handball",
  "category": "flexibility",
  "met": 4.0,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during handball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-82",
  "name": "Squash",
  "category": "sport",
  "met": 7.7,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during squash, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-83",
  "name": "Racquetball",
  "category": "mind-body",
  "met": 11.4,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during racquetball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-84",
  "name": "Pickleball",
  "category": "outdoor",
  "met": 5.6,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during pickleball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-85",
  "name": "Trail Running",
  "category": "cardio",
  "met": 9.3,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during trail running, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-86",
  "name": "Mountain Biking",
  "category": "strength",
  "met": 3.5,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during mountain biking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-87",
  "name": "Road Cycling",
  "category": "flexibility",
  "met": 7.2,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during road cycling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-88",
  "name": "Spin Class",
  "category": "sport",
  "met": 10.9,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during spin class, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-89",
  "name": "Zumba",
  "category": "mind-body",
  "met": 5.1,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during zumba, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-90",
  "name": "Aerobics",
  "category": "outdoor",
  "met": 8.8,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during aerobics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-91",
  "name": "Step Aerobics",
  "category": "cardio",
  "met": 3.0,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during step aerobics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-92",
  "name": "Water Polo",
  "category": "strength",
  "met": 6.7,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during water polo, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-93",
  "name": "Synchronised Swimming",
  "category": "flexibility",
  "met": 10.4,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during synchronised swimming, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-94",
  "name": "",
  "category": "sport",
  "met": 4.6,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during , and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-95",
  "name": "Nordic Walking",
  "category": "mind-body",
  "met": 8.3,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during nordic walking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-96",
  "name": "Stand-up Paddle Yoga",
  "category": "outdoor",
  "met": 2.5,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during stand-up paddle yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-97",
  "name": "Aqua Jogging",
  "category": "cardio",
  "met": 6.2,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during aqua jogging, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-98",
  "name": "Indoor Cycling",
  "category": "strength",
  "met": 9.9,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during indoor cycling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-99",
  "name": "Trail Hiking",
  "category": "flexibility",
  "met": 4.1,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during trail hiking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-100",
  "name": "Orienteering",
  "category": "sport",
  "met": 7.8,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during orienteering, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-101",
  "name": "Geocaching Walk",
  "category": "mind-body",
  "met": 11.5,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during geocaching walk, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-102",
  "name": "Birdwatching Walk",
  "category": "outdoor",
  "met": 5.7,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during birdwatching walk, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-103",
  "name": "Photography Walk",
  "category": "cardio",
  "met": 9.4,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during photography walk, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-104",
  "name": "Beach Volleyball",
  "category": "strength",
  "met": 3.6,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during beach volleyball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-105",
  "name": "Sand Running",
  "category": "flexibility",
  "met": 7.3,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during sand running, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-106",
  "name": "Snowshoeing",
  "category": "sport",
  "met": 11.0,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during snowshoeing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-107",
  "name": "Cross-country Skiing",
  "category": "mind-body",
  "met": 5.2,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during cross-country skiing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-108",
  "name": "Ice Hockey",
  "category": "outdoor",
  "met": 8.9,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during ice hockey, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-109",
  "name": "Inline Hockey",
  "category": "cardio",
  "met": 3.1,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during inline hockey, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-110",
  "name": "Lacrosse",
  "category": "strength",
  "met": 6.8,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during lacrosse, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-111",
  "name": "Softball",
  "category": "flexibility",
  "met": 10.5,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during softball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-112",
  "name": "Kickball",
  "category": "sport",
  "met": 4.7,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during kickball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-113",
  "name": "Dodgeball",
  "category": "mind-body",
  "met": 8.4,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during dodgeball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-114",
  "name": "Capture the Flag",
  "category": "outdoor",
  "met": 2.6,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during capture the flag, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-115",
  "name": "Ultimate Training",
  "category": "cardio",
  "met": 6.3,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during ultimate training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-116",
  "name": "Disc Golf",
  "category": "strength",
  "met": 10.0,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during disc golf, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-117",
  "name": "Bowling League",
  "category": "flexibility",
  "met": 4.2,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during bowling league, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-118",
  "name": "Darts Practice",
  "category": "sport",
  "met": 7.9,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during darts practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-119",
  "name": "Billiards",
  "category": "mind-body",
  "met": 11.6,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during billiards, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-120",
  "name": "Table Shuffleboard",
  "category": "outdoor",
  "met": 5.8,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during table shuffleboard, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-121",
  "name": "Cornhole",
  "category": "cardio",
  "met": 9.5,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during cornhole, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-122",
  "name": "Bocce",
  "category": "strength",
  "met": 3.7,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during bocce, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-123",
  "name": "Petanque",
  "category": "flexibility",
  "met": 7.4,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during petanque, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-124",
  "name": "Croquet",
  "category": "sport",
  "met": 11.1,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during croquet, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-125",
  "name": "Lawn Bowls",
  "category": "mind-body",
  "met": 5.3,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during lawn bowls, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-126",
  "name": "Gateball",
  "category": "outdoor",
  "met": 9.0,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during gateball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-127",
  "name": "Woodball",
  "category": "cardio",
  "met": 3.2,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during woodball, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-128",
  "name": "Park Golf",
  "category": "strength",
  "met": 6.9,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during park golf, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-129",
  "name": "Mini Golf",
  "category": "flexibility",
  "met": 10.6,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during mini golf, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-130",
  "name": "Driving Range",
  "category": "sport",
  "met": 4.8,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during driving range, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-131",
  "name": "Putting Practice",
  "category": "mind-body",
  "met": 8.5,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during putting practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-132",
  "name": "Batting Cage",
  "category": "outdoor",
  "met": 2.7,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during batting cage, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-133",
  "name": "Pitching Practice",
  "category": "cardio",
  "met": 6.4,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during pitching practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-134",
  "name": "Fielding Drills",
  "category": "strength",
  "met": 10.1,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during fielding drills, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-135",
  "name": "Swim Drills",
  "category": "flexibility",
  "met": 4.3,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during swim drills, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-136",
  "name": "Open Water Swim",
  "category": "sport",
  "met": 8.0,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during open water swim, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-137",
  "name": "Synchronised Diving",
  "category": "mind-body",
  "met": 11.7,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during synchronised diving, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-138",
  "name": "Water Aerobics Deep",
  "category": "outdoor",
  "met": 5.9,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during water aerobics deep, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-139",
  "name": "Hydrobike",
  "category": "cardio",
  "met": 9.6,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during hydrobike, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-140",
  "name": "Rowing Ergometer",
  "category": "strength",
  "met": 3.8,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during rowing ergometer, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-141",
  "name": "Ski Ergometer",
  "category": "flexibility",
  "met": 7.5,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during ski ergometer, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-142",
  "name": "Assault Bike",
  "category": "sport",
  "met": 11.2,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during assault bike, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-143",
  "name": "Stairmaster",
  "category": "mind-body",
  "met": 5.4,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during stairmaster, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-144",
  "name": "VersaClimber",
  "category": "outdoor",
  "met": 9.1,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during versaclimber, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-145",
  "name": "Battle Ropes",
  "category": "cardio",
  "met": 3.3,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during battle ropes, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-146",
  "name": "Sled Push",
  "category": "strength",
  "met": 7.0,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during sled push, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-147",
  "name": "Farmer Carry",
  "category": "flexibility",
  "met": 10.7,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during farmer carry, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-148",
  "name": "Sandbag Training",
  "category": "sport",
  "met": 4.9,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during sandbag training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-149",
  "name": "Mace Training",
  "category": "mind-body",
  "met": 8.6,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during mace training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-150",
  "name": "Clubbell Training",
  "category": "outdoor",
  "met": 2.8,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during clubbell training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-151",
  "name": "Steel Mace Flow",
  "category": "cardio",
  "met": 6.5,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during steel mace flow, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-152",
  "name": "Animal Flow",
  "category": "strength",
  "met": 10.2,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during animal flow, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-153",
  "name": "Capoeira",
  "category": "flexibility",
  "met": 4.4,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during capoeira, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-154",
  "name": "Kung Fu Forms",
  "category": "sport",
  "met": 8.1,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during kung fu forms, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-155",
  "name": "Karate Kata",
  "category": "mind-body",
  "met": 11.8,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during karate kata, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-156",
  "name": "Judo Throws",
  "category": "outdoor",
  "met": 6.0,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during judo throws, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-157",
  "name": "Aikido Rolls",
  "category": "cardio",
  "met": 9.7,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during aikido rolls, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-158",
  "name": "Taekwondo Kicks",
  "category": "strength",
  "met": 3.9,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during taekwondo kicks, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-159",
  "name": "Muay Thai Pads",
  "category": "flexibility",
  "met": 7.6,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during muay thai pads, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-160",
  "name": "Brazilian Jiu-jitsu",
  "category": "sport",
  "met": 11.3,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during brazilian jiu-jitsu, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-161",
  "name": "Wrestling Drills",
  "category": "mind-body",
  "met": 5.5,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during wrestling drills, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-162",
  "name": "Sambo Training",
  "category": "outdoor",
  "met": 9.2,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during sambo training, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-163",
  "name": "Krav Maga",
  "category": "cardio",
  "met": 3.4,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during krav maga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-164",
  "name": "Self Defence Basics",
  "category": "strength",
  "met": 7.1,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during self defence basics, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-165",
  "name": "Tai Chi Sword",
  "category": "flexibility",
  "met": 10.8,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during tai chi sword, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-166",
  "name": "Qigong Flow",
  "category": "sport",
  "met": 5.0,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during qigong flow, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-167",
  "name": "Yin Yoga",
  "category": "mind-body",
  "met": 8.7,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during yin yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-168",
  "name": "Restorative Yoga",
  "category": "outdoor",
  "met": 2.9,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during restorative yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-169",
  "name": "Hot Yoga",
  "category": "cardio",
  "met": 6.6,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during hot yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-170",
  "name": "Power Yoga",
  "category": "strength",
  "met": 10.3,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during power yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-171",
  "name": "Aerial Yoga",
  "category": "flexibility",
  "met": 4.5,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during aerial yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-172",
  "name": "Acro Yoga",
  "category": "sport",
  "met": 8.2,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during acro yoga, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-173",
  "name": "Partner Stretching",
  "category": "mind-body",
  "met": 11.9,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during partner stretching, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-174",
  "name": "PNF Stretching",
  "category": "outdoor",
  "met": 6.1,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during pnf stretching, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-175",
  "name": "Myofascial Release",
  "category": "cardio",
  "met": 9.8,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during myofascial release, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-176",
  "name": "Breathwork Session",
  "category": "strength",
  "met": 4.0,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during breathwork session, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-177",
  "name": "Cold Plunge",
  "category": "flexibility",
  "met": 7.7,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during cold plunge, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-178",
  "name": "Sauna Session",
  "category": "sport",
  "met": 11.4,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during sauna session, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-179",
  "name": "Contrast Therapy",
  "category": "mind-body",
  "met": 5.6,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during contrast therapy, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-180",
  "name": "Float Tank",
  "category": "outdoor",
  "met": 9.3,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during float tank, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-181",
  "name": "Massage Therapy",
  "category": "cardio",
  "met": 3.5,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during massage therapy, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-182",
  "name": "Physiotherapy Exercises",
  "category": "strength",
  "met": 7.2,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during physiotherapy exercises, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-183",
  "name": "Rehab Band Work",
  "category": "flexibility",
  "met": 10.9,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during rehab band work, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-184",
  "name": "Balance Board",
  "category": "sport",
  "met": 5.1,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during balance board, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-185",
  "name": "Slacklining",
  "category": "mind-body",
  "met": 8.8,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during slacklining, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-186",
  "name": "Tightrope Practice",
  "category": "outdoor",
  "met": 3.0,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during tightrope practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-187",
  "name": "Juggling Practice",
  "category": "cardio",
  "met": 6.7,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during juggling practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-188",
  "name": "Hula Hooping",
  "category": "strength",
  "met": 10.4,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during hula hooping, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-189",
  "name": "Jump Rope Tricks",
  "category": "flexibility",
  "met": 4.6,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during jump rope tricks, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-190",
  "name": "Double Dutch",
  "category": "sport",
  "met": 8.3,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during double dutch, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-191",
  "name": "Pogo Stick",
  "category": "mind-body",
  "met": 2.5,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during pogo stick, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-192",
  "name": "Unicycle Practice",
  "category": "outdoor",
  "met": 6.2,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during unicycle practice, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-193",
  "name": "Stilt Walking",
  "category": "cardio",
  "met": 9.9,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during stilt walking, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-194",
  "name": "Trick Scooter",
  "category": "strength",
  "met": 4.1,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during trick scooter, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-195",
  "name": "BMX Track",
  "category": "flexibility",
  "met": 7.8,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during bmx track, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-196",
  "name": "Dirt Jumping",
  "category": "sport",
  "met": 11.5,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during dirt jumping, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-197",
  "name": "Pump Track",
  "category": "mind-body",
  "met": 5.7,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during pump track, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-198",
  "name": "Skate Park Session",
  "category": "outdoor",
  "met": 9.4,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during skate park session, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-199",
  "name": "Longboard Dancing",
  "category": "cardio",
  "met": 3.6,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during longboard dancing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-200",
  "name": "Surf Skate",
  "category": "strength",
  "met": 7.3,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during surf skate, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-201",
  "name": "Wakeboarding",
  "category": "flexibility",
  "met": 11.0,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during wakeboarding, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-202",
  "name": "Wakesurfing",
  "category": "sport",
  "met": 5.2,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during wakesurfing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-203",
  "name": "Kitesurfing",
  "category": "mind-body",
  "met": 8.9,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during kitesurfing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-204",
  "name": "Windsurfing",
  "category": "outdoor",
  "met": 3.1,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during windsurfing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-205",
  "name": "Wing Foiling",
  "category": "cardio",
  "met": 6.8,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during wing foiling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-206",
  "name": "Jet Ski Tour",
  "category": "strength",
  "met": 10.5,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during jet ski tour, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-207",
  "name": "Canoeing",
  "category": "flexibility",
  "met": 4.7,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during canoeing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-208",
  "name": "Whitewater Rafting",
  "category": "sport",
  "met": 8.4,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during whitewater rafting, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-209",
  "name": "Canyoning",
  "category": "mind-body",
  "met": 2.6,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during canyoning, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-210",
  "name": "Caving",
  "category": "outdoor",
  "met": 6.3,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during caving, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-211",
  "name": "Rock Scrambling",
  "category": "cardio",
  "met": 10.0,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during rock scrambling, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-212",
  "name": "Via Ferrata",
  "category": "strength",
  "met": 4.2,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during via ferrata, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-213",
  "name": "Bouldering Outdoor",
  "category": "flexibility",
  "met": 7.9,
  "impact": "high",
  "muscles": [
   "arms",
   "shoulders"
  ],
  "tip": "Warm up for five minutes, keep good form during bouldering outdoor, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-214",
  "name": "Sport Climbing",
  "category": "sport",
  "met": 11.6,
  "impact": "low",
  "muscles": [
   "full body"
  ],
  "tip": "Warm up for five minutes, keep good form during sport climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-215",
  "name": "Trad Climbing",
  "category": "mind-body",
  "met": 5.8,
  "impact": "medium",
  "muscles": [
   "heart",
   "lungs"
  ],
  "tip": "Warm up for five minutes, keep good form during trad climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-216",
  "name": "Ice Climbing",
  "category": "outdoor",
  "met": 9.5,
  "impact": "high",
  "muscles": [
   "hips",
   "balance"
  ],
  "tip": "Warm up for five minutes, keep good form during ice climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-217",
  "name": "Tree Climbing",
  "category": "cardio",
  "met": 3.7,
  "impact": "low",
  "muscles": [
   "legs",
   "glutes"
  ],
  "tip": "Warm up for five minutes, keep good form during tree climbing, and cool down with gentle stretching afterwards."
 },
 {
  "id": "ex-218",
  "name": "Rope Course",
  "category": "strength",
  "met": 7.4,
  "impact": "medium",
  "muscles": [
   "core",
   "back"
  ],
  "tip": "Warm up for five minutes, keep good form during rope course, and cool down with gentle stretching afterwards."
 }
];
var FOODS=[
 {
  "name": "Brown rice",
  "kcal": 60,
  "protein": 0.0,
  "carbs": 0.0,
  "fat": 0.0,
  "fiber": 0.0
 },
 {
  "name": "Oatmeal",
  "kcal": 113,
  "protein": 2.9,
  "carbs": 4.1,
  "fat": 1.7,
  "fiber": 1.3
 },
 {
  "name": "Sweet potato",
  "kcal": 166,
  "protein": 5.8,
  "carbs": 8.2,
  "fat": 3.4,
  "fiber": 2.6
 },
 {
  "name": "Grilled chicken",
  "kcal": 219,
  "protein": 8.7,
  "carbs": 12.3,
  "fat": 5.1,
  "fiber": 3.9
 },
 {
  "name": "Salmon",
  "kcal": 272,
  "protein": 11.6,
  "carbs": 16.4,
  "fat": 6.8,
  "fiber": 5.2
 },
 {
  "name": "Tofu",
  "kcal": 325,
  "protein": 14.5,
  "carbs": 20.5,
  "fat": 8.5,
  "fiber": 6.5
 },
 {
  "name": "Tempeh",
  "kcal": 378,
  "protein": 17.4,
  "carbs": 24.6,
  "fat": 10.2,
  "fiber": 7.8
 },
 {
  "name": "Greek yogurt",
  "kcal": 111,
  "protein": 20.3,
  "carbs": 28.7,
  "fat": 11.9,
  "fiber": 0.1
 },
 {
  "name": "Eggs",
  "kcal": 164,
  "protein": 23.2,
  "carbs": 32.8,
  "fat": 13.6,
  "fiber": 1.4
 },
 {
  "name": "Avocado",
  "kcal": 217,
  "protein": 26.1,
  "carbs": 36.9,
  "fat": 15.3,
  "fiber": 2.7
 },
 {
  "name": "Broccoli",
  "kcal": 270,
  "protein": 29.0,
  "carbs": 41.0,
  "fat": 17.0,
  "fiber": 4.0
 },
 {
  "name": "Spinach",
  "kcal": 323,
  "protein": 1.9,
  "carbs": 0.1,
  "fat": 18.7,
  "fiber": 5.3
 },
 {
  "name": "Kale",
  "kcal": 376,
  "protein": 4.8,
  "carbs": 4.2,
  "fat": 0.4,
  "fiber": 6.6
 },
 {
  "name": "Carrots",
  "kcal": 109,
  "protein": 7.7,
  "carbs": 8.3,
  "fat": 2.1,
  "fiber": 7.9
 },
 {
  "name": "Bell peppers",
  "kcal": 162,
  "protein": 10.6,
  "carbs": 12.4,
  "fat": 3.8,
  "fiber": 0.2
 },
 {
  "name": "Tomatoes",
  "kcal": 215,
  "protein": 13.5,
  "carbs": 16.5,
  "fat": 5.5,
  "fiber": 1.5
 },
 {
  "name": "Cucumber",
  "kcal": 268,
  "protein": 16.4,
  "carbs": 20.6,
  "fat": 7.2,
  "fiber": 2.8
 },
 {
  "name": "Edamame",
  "kcal": 321,
  "protein": 19.3,
  "carbs": 24.7,
  "fat": 8.9,
  "fiber": 4.1
 },
 {
  "name": "Quinoa",
  "kcal": 374,
  "protein": 22.2,
  "carbs": 28.8,
  "fat": 10.6,
  "fiber": 5.4
 },
 {
  "name": "Lentils",
  "kcal": 107,
  "protein": 25.1,
  "carbs": 32.9,
  "fat": 12.3,
  "fiber": 6.7
 },
 {
  "name": "Chickpeas",
  "kcal": 160,
  "protein": 28.0,
  "carbs": 37.0,
  "fat": 14.0,
  "fiber": 8.0
 },
 {
  "name": "Black beans",
  "kcal": 213,
  "protein": 0.9,
  "carbs": 41.1,
  "fat": 15.7,
  "fiber": 0.3
 },
 {
  "name": "Almonds",
  "kcal": 266,
  "protein": 3.8,
  "carbs": 0.2,
  "fat": 17.4,
  "fiber": 1.6
 },
 {
  "name": "Walnuts",
  "kcal": 319,
  "protein": 6.7,
  "carbs": 4.3,
  "fat": 19.1,
  "fiber": 2.9
 },
 {
  "name": "Peanuts",
  "kcal": 372,
  "protein": 9.6,
  "carbs": 8.4,
  "fat": 0.8,
  "fiber": 4.2
 },
 {
  "name": "Banana",
  "kcal": 105,
  "protein": 12.5,
  "carbs": 12.5,
  "fat": 2.5,
  "fiber": 5.5
 },
 {
  "name": "Apple",
  "kcal": 158,
  "protein": 15.4,
  "carbs": 16.6,
  "fat": 4.2,
  "fiber": 6.8
 },
 {
  "name": "Orange",
  "kcal": 211,
  "protein": 18.3,
  "carbs": 20.7,
  "fat": 5.9,
  "fiber": 8.1
 },
 {
  "name": "Berries",
  "kcal": 264,
  "protein": 21.2,
  "carbs": 24.8,
  "fat": 7.6,
  "fiber": 0.4
 },
 {
  "name": "Mango",
  "kcal": 317,
  "protein": 24.1,
  "carbs": 28.9,
  "fat": 9.3,
  "fiber": 1.7
 },
 {
  "name": "Papaya",
  "kcal": 370,
  "protein": 27.0,
  "carbs": 33.0,
  "fat": 11.0,
  "fiber": 3.0
 },
 {
  "name": "Guava",
  "kcal": 103,
  "protein": 29.9,
  "carbs": 37.1,
  "fat": 12.7,
  "fiber": 4.3
 },
 {
  "name": "Dragon fruit",
  "kcal": 156,
  "protein": 2.8,
  "carbs": 41.2,
  "fat": 14.4,
  "fiber": 5.6
 },
 {
  "name": "Whole wheat bread",
  "kcal": 209,
  "protein": 5.7,
  "carbs": 0.3,
  "fat": 16.1,
  "fiber": 6.9
 },
 {
  "name": "Noodles",
  "kcal": 262,
  "protein": 8.6,
  "carbs": 4.4,
  "fat": 17.8,
  "fiber": 8.2
 },
 {
  "name": "Dumplings",
  "kcal": 315,
  "protein": 11.5,
  "carbs": 8.5,
  "fat": 19.5,
  "fiber": 0.5
 },
 {
  "name": "Miso soup",
  "kcal": 368,
  "protein": 14.4,
  "carbs": 12.6,
  "fat": 1.2,
  "fiber": 1.8
 },
 {
  "name": "Seaweed salad",
  "kcal": 101,
  "protein": 17.3,
  "carbs": 16.7,
  "fat": 2.9,
  "fiber": 3.1
 },
 {
  "name": "Kimchi",
  "kcal": 154,
  "protein": 20.2,
  "carbs": 20.8,
  "fat": 4.6,
  "fiber": 4.4
 },
 {
  "name": "Pickled vegetables",
  "kcal": 207,
  "protein": 23.1,
  "carbs": 24.9,
  "fat": 6.3,
  "fiber": 5.7
 },
 {
  "name": "Green tea",
  "kcal": 260,
  "protein": 26.0,
  "carbs": 29.0,
  "fat": 8.0,
  "fiber": 7.0
 },
 {
  "name": "Black coffee",
  "kcal": 313,
  "protein": 28.9,
  "carbs": 33.1,
  "fat": 9.7,
  "fiber": 8.3
 },
 {
  "name": "Soy milk",
  "kcal": 366,
  "protein": 1.8,
  "carbs": 37.2,
  "fat": 11.4,
  "fiber": 0.6
 },
 {
  "name": "Oat milk",
  "kcal": 99,
  "protein": 4.7,
  "carbs": 41.3,
  "fat": 13.1,
  "fiber": 1.9
 },
 {
  "name": "Cheese",
  "kcal": 152,
  "protein": 7.6,
  "carbs": 0.4,
  "fat": 14.8,
  "fiber": 3.2
 },
 {
  "name": "Peanut butter",
  "kcal": 205,
  "protein": 10.5,
  "carbs": 4.5,
  "fat": 16.5,
  "fiber": 4.5
 },
 {
  "name": "Hummus",
  "kcal": 258,
  "protein": 13.4,
  "carbs": 8.6,
  "fat": 18.2,
  "fiber": 5.8
 },
 {
  "name": "Olive oil",
  "kcal": 311,
  "protein": 16.3,
  "carbs": 12.7,
  "fat": 19.9,
  "fiber": 7.1
 },
 {
  "name": "Honey",
  "kcal": 364,
  "protein": 19.2,
  "carbs": 16.8,
  "fat": 1.6,
  "fiber": 8.4
 },
 {
  "name": "Dark chocolate",
  "kcal": 97,
  "protein": 22.1,
  "carbs": 20.9,
  "fat": 3.3,
  "fiber": 0.7
 },
 {
  "name": "",
  "kcal": 150,
  "protein": 25.0,
  "carbs": 25.0,
  "fat": 5.0,
  "fiber": 2.0
 },
 {
  "name": "Miso salmon",
  "kcal": 203,
  "protein": 27.9,
  "carbs": 29.1,
  "fat": 6.7,
  "fiber": 3.3
 },
 {
  "name": "Grilled mackerel",
  "kcal": 256,
  "protein": 0.8,
  "carbs": 33.2,
  "fat": 8.4,
  "fiber": 4.6
 },
 {
  "name": "Steamed sea bass",
  "kcal": 309,
  "protein": 3.7,
  "carbs": 37.3,
  "fat": 10.1,
  "fiber": 5.9
 },
 {
  "name": "Shrimp stir fry",
  "kcal": 362,
  "protein": 6.6,
  "carbs": 41.4,
  "fat": 11.8,
  "fiber": 7.2
 },
 {
  "name": "Squid salad",
  "kcal": 95,
  "protein": 9.5,
  "carbs": 0.5,
  "fat": 13.5,
  "fiber": 8.5
 },
 {
  "name": "Oyster omelette",
  "kcal": 148,
  "protein": 12.4,
  "carbs": 4.6,
  "fat": 15.2,
  "fiber": 0.8
 },
 {
  "name": "Beef noodle soup",
  "kcal": 201,
  "protein": 15.3,
  "carbs": 8.7,
  "fat": 16.9,
  "fiber": 2.1
 },
 {
  "name": "Pork chop rice",
  "kcal": 254,
  "protein": 18.2,
  "carbs": 12.8,
  "fat": 18.6,
  "fiber": 3.4
 },
 {
  "name": "Chicken rice bowl",
  "kcal": 307,
  "protein": 21.1,
  "carbs": 16.9,
  "fat": 0.3,
  "fiber": 4.7
 },
 {
  "name": "Turkey sandwich",
  "kcal": 360,
  "protein": 24.0,
  "carbs": 21.0,
  "fat": 2.0,
  "fiber": 6.0
 },
 {
  "name": "Tuna salad",
  "kcal": 93,
  "protein": 26.9,
  "carbs": 25.1,
  "fat": 3.7,
  "fiber": 7.3
 },
 {
  "name": "Egg white omelette",
  "kcal": 146,
  "protein": 29.8,
  "carbs": 29.2,
  "fat": 5.4,
  "fiber": 8.6
 },
 {
  "name": "Cottage cheese",
  "kcal": 199,
  "protein": 2.7,
  "carbs": 33.3,
  "fat": 7.1,
  "fiber": 0.9
 },
 {
  "name": "Skyr",
  "kcal": 252,
  "protein": 5.6,
  "carbs": 37.4,
  "fat": 8.8,
  "fiber": 2.2
 },
 {
  "name": "Kefir",
  "kcal": 305,
  "protein": 8.5,
  "carbs": 41.5,
  "fat": 10.5,
  "fiber": 3.5
 },
 {
  "name": "Buttermilk",
  "kcal": 358,
  "protein": 11.4,
  "carbs": 0.6,
  "fat": 12.2,
  "fiber": 4.8
 },
 {
  "name": "Whey shake",
  "kcal": 91,
  "protein": 14.3,
  "carbs": 4.7,
  "fat": 13.9,
  "fiber": 6.1
 },
 {
  "name": "Protein bar",
  "kcal": 144,
  "protein": 17.2,
  "carbs": 8.8,
  "fat": 15.6,
  "fiber": 7.4
 },
 {
  "name": "Trail mix",
  "kcal": 197,
  "protein": 20.1,
  "carbs": 12.9,
  "fat": 17.3,
  "fiber": 8.7
 },
 {
  "name": "Granola",
  "kcal": 250,
  "protein": 23.0,
  "carbs": 17.0,
  "fat": 19.0,
  "fiber": 1.0
 },
 {
  "name": "Muesli",
  "kcal": 303,
  "protein": 25.9,
  "carbs": 21.1,
  "fat": 0.7,
  "fiber": 2.3
 },
 {
  "name": "Porridge",
  "kcal": 356,
  "protein": 28.8,
  "carbs": 25.2,
  "fat": 2.4,
  "fiber": 3.6
 },
 {
  "name": "Congee",
  "kcal": 89,
  "protein": 1.7,
  "carbs": 29.3,
  "fat": 4.1,
  "fiber": 4.9
 },
 {
  "name": "Rice porridge with egg",
  "kcal": 142,
  "protein": 4.6,
  "carbs": 33.4,
  "fat": 5.8,
  "fiber": 6.2
 },
 {
  "name": "Vegetable soup",
  "kcal": 195,
  "protein": 7.5,
  "carbs": 37.5,
  "fat": 7.5,
  "fiber": 7.5
 },
 {
  "name": "Tomato soup",
  "kcal": 248,
  "protein": 10.4,
  "carbs": 41.6,
  "fat": 9.2,
  "fiber": 8.8
 },
 {
  "name": "Pumpkin soup",
  "kcal": 301,
  "protein": 13.3,
  "carbs": 0.7,
  "fat": 10.9,
  "fiber": 1.1
 },
 {
  "name": "Mushroom soup",
  "kcal": 354,
  "protein": 16.2,
  "carbs": 4.8,
  "fat": 12.6,
  "fiber": 2.4
 },
 {
  "name": "Seaweed soup",
  "kcal": 87,
  "protein": 19.1,
  "carbs": 8.9,
  "fat": 14.3,
  "fiber": 3.7
 },
 {
  "name": "Hot pot vegetables",
  "kcal": 140,
  "protein": 22.0,
  "carbs": 13.0,
  "fat": 16.0,
  "fiber": 5.0
 },
 {
  "name": "Stir fried cabbage",
  "kcal": 193,
  "protein": 24.9,
  "carbs": 17.1,
  "fat": 17.7,
  "fiber": 6.3
 },
 {
  "name": "Garlic spinach",
  "kcal": 246,
  "protein": 27.8,
  "carbs": 21.2,
  "fat": 19.4,
  "fiber": 7.6
 },
 {
  "name": "Bok choy",
  "kcal": 299,
  "protein": 0.7,
  "carbs": 25.3,
  "fat": 1.1,
  "fiber": 8.9
 },
 {
  "name": "Gai lan",
  "kcal": 352,
  "protein": 3.6,
  "carbs": 29.4,
  "fat": 2.8,
  "fiber": 1.2
 },
 {
  "name": "Water spinach",
  "kcal": 85,
  "protein": 6.5,
  "carbs": 33.5,
  "fat": 4.5,
  "fiber": 2.5
 },
 {
  "name": "Sweet potato leaves",
  "kcal": 138,
  "protein": 9.4,
  "carbs": 37.6,
  "fat": 6.2,
  "fiber": 3.8
 },
 {
  "name": "Bamboo shoots",
  "kcal": 191,
  "protein": 12.3,
  "carbs": 41.7,
  "fat": 7.9,
  "fiber": 5.1
 },
 {
  "name": "Lotus root",
  "kcal": 244,
  "protein": 15.2,
  "carbs": 0.8,
  "fat": 9.6,
  "fiber": 6.4
 },
 {
  "name": "Taro",
  "kcal": 297,
  "protein": 18.1,
  "carbs": 4.9,
  "fat": 11.3,
  "fiber": 7.7
 },
 {
  "name": "Yam",
  "kcal": 350,
  "protein": 21.0,
  "carbs": 9.0,
  "fat": 13.0,
  "fiber": 0.0
 },
 {
  "name": "Corn on the cob",
  "kcal": 83,
  "protein": 23.9,
  "carbs": 13.1,
  "fat": 14.7,
  "fiber": 1.3
 },
 {
  "name": "Edamame salad",
  "kcal": 136,
  "protein": 26.8,
  "carbs": 17.2,
  "fat": 16.4,
  "fiber": 2.6
 },
 {
  "name": "Seaweed snacks",
  "kcal": 189,
  "protein": 29.7,
  "carbs": 21.3,
  "fat": 18.1,
  "fiber": 3.9
 },
 {
  "name": "Roasted chickpeas",
  "kcal": 242,
  "protein": 2.6,
  "carbs": 25.4,
  "fat": 19.8,
  "fiber": 5.2
 },
 {
  "name": "Baked tofu",
  "kcal": 295,
  "protein": 5.5,
  "carbs": 29.5,
  "fat": 1.5,
  "fiber": 6.5
 },
 {
  "name": "Stinky tofu",
  "kcal": 348,
  "protein": 8.4,
  "carbs": 33.6,
  "fat": 3.2,
  "fiber": 7.8
 },
 {
  "name": "Braised tofu",
  "kcal": 81,
  "protein": 11.3,
  "carbs": 37.7,
  "fat": 4.9,
  "fiber": 0.1
 },
 {
  "name": "Tofu pudding",
  "kcal": 134,
  "protein": 14.2,
  "carbs": 41.8,
  "fat": 6.6,
  "fiber": 1.4
 },
 {
  "name": "Soy milk pudding",
  "kcal": 187,
  "protein": 17.1,
  "carbs": 0.9,
  "fat": 8.3,
  "fiber": 2.7
 },
 {
  "name": "Almond milk",
  "kcal": 240,
  "protein": 20.0,
  "carbs": 5.0,
  "fat": 10.0,
  "fiber": 4.0
 },
 {
  "name": "Cashew milk",
  "kcal": 293,
  "protein": 22.9,
  "carbs": 9.1,
  "fat": 11.7,
  "fiber": 5.3
 },
 {
  "name": "Coconut water",
  "kcal": 346,
  "protein": 25.8,
  "carbs": 13.2,
  "fat": 13.4,
  "fiber": 6.6
 },
 {
  "name": "Herbal tea",
  "kcal": 79,
  "protein": 28.7,
  "carbs": 17.3,
  "fat": 15.1,
  "fiber": 7.9
 },
 {
  "name": "Barley tea",
  "kcal": 132,
  "protein": 1.6,
  "carbs": 21.4,
  "fat": 16.8,
  "fiber": 0.2
 },
 {
  "name": "Winter melon tea",
  "kcal": 185,
  "protein": 4.5,
  "carbs": 25.5,
  "fat": 18.5,
  "fiber": 1.5
 },
 {
  "name": "Grass jelly",
  "kcal": 238,
  "protein": 7.4,
  "carbs": 29.6,
  "fat": 0.2,
  "fiber": 2.8
 },
 {
  "name": "Ai yu jelly",
  "kcal": 291,
  "protein": 10.3,
  "carbs": 33.7,
  "fat": 1.9,
  "fiber": 4.1
 },
 {
  "name": "Mung bean soup",
  "kcal": 344,
  "protein": 13.2,
  "carbs": 37.8,
  "fat": 3.6,
  "fiber": 5.4
 },
 {
  "name": "Red bean soup",
  "kcal": 77,
  "protein": 16.1,
  "carbs": 41.9,
  "fat": 5.3,
  "fiber": 6.7
 },
 {
  "name": "Taro balls",
  "kcal": 130,
  "protein": 19.0,
  "carbs": 1.0,
  "fat": 7.0,
  "fiber": 8.0
 },
 {
  "name": "Sweet potato balls",
  "kcal": 183,
  "protein": 21.9,
  "carbs": 5.1,
  "fat": 8.7,
  "fiber": 0.3
 },
 {
  "name": "Pineapple cake",
  "kcal": 236,
  "protein": 24.8,
  "carbs": 9.2,
  "fat": 10.4,
  "fiber": 1.6
 },
 {
  "name": "Sun cake",
  "kcal": 289,
  "protein": 27.7,
  "carbs": 13.3,
  "fat": 12.1,
  "fiber": 2.9
 },
 {
  "name": "Mochi",
  "kcal": 342,
  "protein": 0.6,
  "carbs": 17.4,
  "fat": 13.8,
  "fiber": 4.2
 },
 {
  "name": "Rice cake",
  "kcal": 75,
  "protein": 3.5,
  "carbs": 21.5,
  "fat": 15.5,
  "fiber": 5.5
 },
 {
  "name": "Turnip cake",
  "kcal": 128,
  "protein": 6.4,
  "carbs": 25.6,
  "fat": 17.2,
  "fiber": 6.8
 },
 {
  "name": "Scallion pancake",
  "kcal": 181,
  "protein": 9.3,
  "carbs": 29.7,
  "fat": 18.9,
  "fiber": 8.1
 },
 {
  "name": "Dan bing",
  "kcal": 234,
  "protein": 12.2,
  "carbs": 33.8,
  "fat": 0.6,
  "fiber": 0.4
 },
 {
  "name": "Soy milk breakfast set",
  "kcal": 287,
  "protein": 15.1,
  "carbs": 37.9,
  "fat": 2.3,
  "fiber": 1.7
 },
 {
  "name": "Peanut rice milk",
  "kcal": 340,
  "protein": 18.0,
  "carbs": 42.0,
  "fat": 4.0,
  "fiber": 3.0
 },
 {
  "name": "Sesame paste noodles",
  "kcal": 73,
  "protein": 20.9,
  "carbs": 1.1,
  "fat": 5.7,
  "fiber": 4.3
 },
 {
  "name": "Zhajiang noodles",
  "kcal": 126,
  "protein": 23.8,
  "carbs": 5.2,
  "fat": 7.4,
  "fiber": 5.6
 },
 {
  "name": "Wonton soup",
  "kcal": 179,
  "protein": 26.7,
  "carbs": 9.3,
  "fat": 9.1,
  "fiber": 6.9
 },
 {
  "name": "Hot and sour soup",
  "kcal": 232,
  "protein": 29.6,
  "carbs": 13.4,
  "fat": 10.8,
  "fiber": 8.2
 },
 {
  "name": "Corn soup",
  "kcal": 285,
  "protein": 2.5,
  "carbs": 17.5,
  "fat": 12.5,
  "fiber": 0.5
 },
 {
  "name": "Clam soup",
  "kcal": 338,
  "protein": 5.4,
  "carbs": 21.6,
  "fat": 14.2,
  "fiber": 1.8
 },
 {
  "name": "Fish ball soup",
  "kcal": 71,
  "protein": 8.3,
  "carbs": 25.7,
  "fat": 15.9,
  "fiber": 3.1
 },
 {
  "name": "Meatball soup",
  "kcal": 124,
  "protein": 11.2,
  "carbs": 29.8,
  "fat": 17.6,
  "fiber": 4.4
 },
 {
  "name": "Herbal pork ribs",
  "kcal": 177,
  "protein": 14.1,
  "carbs": 33.9,
  "fat": 19.3,
  "fiber": 5.7
 },
 {
  "name": "Angelica duck",
  "kcal": 230,
  "protein": 17.0,
  "carbs": 38.0,
  "fat": 1.0,
  "fiber": 7.0
 },
 {
  "name": "Sesame oil chicken",
  "kcal": 283,
  "protein": 19.9,
  "carbs": 42.1,
  "fat": 2.7,
  "fiber": 8.3
 },
 {
  "name": "Three cup chicken",
  "kcal": 336,
  "protein": 22.8,
  "carbs": 1.2,
  "fat": 4.4,
  "fiber": 0.6
 },
 {
  "name": "Kung pao chicken",
  "kcal": 69,
  "protein": 25.7,
  "carbs": 5.3,
  "fat": 6.1,
  "fiber": 1.9
 },
 {
  "name": "Mapo tofu",
  "kcal": 122,
  "protein": 28.6,
  "carbs": 9.4,
  "fat": 7.8,
  "fiber": 3.2
 },
 {
  "name": "Dan dan noodles",
  "kcal": 175,
  "protein": 1.5,
  "carbs": 13.5,
  "fat": 9.5,
  "fiber": 4.5
 },
 {
  "name": "Lu rou fan",
  "kcal": 228,
  "protein": 4.4,
  "carbs": 17.6,
  "fat": 11.2,
  "fiber": 5.8
 },
 {
  "name": "Oyster vermicelli",
  "kcal": 281,
  "protein": 7.3,
  "carbs": 21.7,
  "fat": 12.9,
  "fiber": 7.1
 },
 {
  "name": "Stinky tofu fries",
  "kcal": 334,
  "protein": 10.2,
  "carbs": 25.8,
  "fat": 14.6,
  "fiber": 8.4
 },
 {
  "name": "Grilled corn",
  "kcal": 67,
  "protein": 13.1,
  "carbs": 29.9,
  "fat": 16.3,
  "fiber": 0.7
 },
 {
  "name": "Pepper bun",
  "kcal": 120,
  "protein": 16.0,
  "carbs": 34.0,
  "fat": 18.0,
  "fiber": 2.0
 },
 {
  "name": "Scallion bun",
  "kcal": 173,
  "protein": 18.9,
  "carbs": 38.1,
  "fat": 19.7,
  "fiber": 3.3
 },
 {
  "name": "Taro bun",
  "kcal": 226,
  "protein": 21.8,
  "carbs": 42.2,
  "fat": 1.4,
  "fiber": 4.6
 },
 {
  "name": "Custard bun",
  "kcal": 279,
  "protein": 24.7,
  "carbs": 1.3,
  "fat": 3.1,
  "fiber": 5.9
 },
 {
  "name": "Red bean bun",
  "kcal": 332,
  "protein": 27.6,
  "carbs": 5.4,
  "fat": 4.8,
  "fiber": 7.2
 },
 {
  "name": "Sesame bun",
  "kcal": 65,
  "protein": 0.5,
  "carbs": 9.5,
  "fat": 6.5,
  "fiber": 8.5
 }
];
var METRICS=[
 {
  "id": "steps",
  "name": "Steps",
  "unit": "steps",
  "color": "#fa114f",
  "goal": 10000
 },
 {
  "id": "distance",
  "name": "Distance",
  "unit": "km",
  "color": "#fa114f",
  "goal": 8
 },
 {
  "id": "calories",
  "name": "Active calories",
  "unit": "kcal",
  "color": "#fa114f",
  "goal": 600
 },
 {
  "id": "exercise",
  "name": "Exercise minutes",
  "unit": "min",
  "color": "#a6ff00",
  "goal": 30
 },
 {
  "id": "stand",
  "name": "Stand hours",
  "unit": "h",
  "color": "#04c7dd",
  "goal": 12
 },
 {
  "id": "sleep",
  "name": "Sleep",
  "unit": "h",
  "color": "#5e5ce6",
  "goal": 8
 },
 {
  "id": "heart",
  "name": "Resting heart rate",
  "unit": "bpm",
  "color": "#ff2d55",
  "goal": 62
 },
 {
  "id": "hrv",
  "name": "Heart rate variability",
  "unit": "ms",
  "color": "#bf5af2",
  "goal": 45
 },
 {
  "id": "water",
  "name": "Water",
  "unit": "mL",
  "color": "#64d2ff",
  "goal": 2000
 },
 {
  "id": "weight",
  "name": "Weight",
  "unit": "kg",
  "color": "#ffd60a",
  "goal": 65
 },
 {
  "id": "mindful",
  "name": "Mindful minutes",
  "unit": "min",
  "color": "#30d158",
  "goal": 10
 },
 {
  "id": "floors",
  "name": "Floors climbed",
  "unit": "floors",
  "color": "#ff9f0a",
  "goal": 10
 }
];
function seeded(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function dateKey(d){return d.toISOString().slice(0,10);}
function addDays(d,n){var c=new Date(d);c.setDate(c.getDate()+n);return c;}
function generateDay(seed,date){var rnd=seeded(seed+date.getTime()/86400000);
  var weekend=date.getDay()===0||date.getDay()===6;
  var steps=Math.round(4200+rnd()*7800+(weekend?1400:0));
  var sleepH=6.1+rnd()*2.4;
  var deep=sleepH*(0.16+rnd()*0.08),rem=sleepH*(0.18+rnd()*0.08),awake=0.1+rnd()*0.35;
  var core=Math.max(0,sleepH-deep-rem-awake);
  return{date:dateKey(date),steps:steps,distance:Math.round(steps*0.00072*100)/100,
    calories:Math.round(steps*0.045+rnd()*160),exercise:Math.round(8+rnd()*52),
    stand:Math.round(7+rnd()*7),floors:Math.round(rnd()*16),
    sleep:Math.round(sleepH*100)/100,sleepStages:{deep:Math.round(deep*100)/100,rem:Math.round(rem*100)/100,
      core:Math.round(core*100)/100,awake:Math.round(awake*100)/100},
    restingHeart:Math.round(56+rnd()*14),heartMin:Math.round(48+rnd()*8),
    heartMax:Math.round(118+rnd()*52),hrv:Math.round(28+rnd()*44),
    water:Math.round(900+rnd()*1700),weight:Math.round((63.5+Math.sin(date.getTime()/86400000/14)*1.1+rnd()*0.6)*10)/10,
    mindful:Math.round(rnd()*24)};}
function generateHistory(seed,days,endDate){var out=[],end=endDate||new Date();
  for(var i=days-1;i>=0;i--)out.push(generateDay(seed,addDays(end,-i)));return out;}
function average(list,key){if(!list.length)return 0;
  return list.reduce(function(s,x){return s+(x[key]||0);},0)/list.length;}
function sumKey(list,key){return list.reduce(function(s,x){return s+(x[key]||0);},0);}
function maxDay(list,key){return list.reduce(function(best,x){return!best||x[key]>best[key]?x:best;},null);}
function goalStreak(list,key,goal){var streak=0;
  for(var i=list.length-1;i>=0;i--){if(list[i][key]>=goal)streak++;else break;}return streak;}
function goalHitRate(list,key,goal){if(!list.length)return 0;
  return list.filter(function(x){return x[key]>=goal;}).length/list.length;}
function ringProgress(value,goal){return goal>0?Math.max(0,value/goal):0;}
function weeklySummary(list){var last=list.slice(-7),prev=list.slice(-14,-7);
  function pct(key){var a=average(last,key),b=average(prev,key);return b?Math.round((a-b)/b*1000)/10:0;}
  return{stepsAvg:Math.round(average(last,'steps')),stepsChange:pct('steps'),
    sleepAvg:Math.round(average(last,'sleep')*100)/100,sleepChange:pct('sleep'),
    exerciseTotal:sumKey(last,'exercise'),caloriesAvg:Math.round(average(last,'calories')),
    restingHeartAvg:Math.round(average(last,'restingHeart')),
    bestDay:maxDay(last,'steps')};}
function sleepScore(day){var dur=day.sleep;
  var durScore=dur>=7.5&&dur<=9?50:Math.max(0,50-Math.abs(dur-8.25)*22);
  var deepRatio=day.sleepStages.deep/Math.max(0.1,dur);
  var deepScore=Math.min(25,deepRatio/0.2*25);
  var awakePenalty=Math.min(15,day.sleepStages.awake*30);
  var remRatio=day.sleepStages.rem/Math.max(0.1,dur);
  var remScore=Math.min(25,remRatio/0.22*25);
  return Math.round(Math.max(0,Math.min(100,durScore+deepScore+remScore-awakePenalty)));}
function heartZones(age){var max=220-age;
  return[{name:'Zone 1 · Recovery',min:Math.round(max*0.5),max:Math.round(max*0.6),color:'#64d2ff'},
    {name:'Zone 2 · Fat burn',min:Math.round(max*0.6),max:Math.round(max*0.7),color:'#30d158'},
    {name:'Zone 3 · Aerobic',min:Math.round(max*0.7),max:Math.round(max*0.8),color:'#ffd60a'},
    {name:'Zone 4 · Threshold',min:Math.round(max*0.8),max:Math.round(max*0.9),color:'#ff9f0a'},
    {name:'Zone 5 · Peak',min:Math.round(max*0.9),max:max,color:'#ff453a'}];}
function bmi(weightKg,heightM){return weightKg/(heightM*heightM);}
function bmr(weightKg,heightCm,age,sex){var base=10*weightKg+6.25*heightCm-5*age;
  return Math.round(base+(sex==='female'?-161:5));}
function tdee(bmrValue,activity){var factors={sedentary:1.2,light:1.375,moderate:1.55,active:1.725,athlete:1.9};
  return Math.round(bmrValue*(factors[activity]||1.55));}
function caloriesBurned(exercise,weightKg,minutes){return Math.round(exercise.met*3.5*weightKg/200*minutes);}
function exerciseById(id){for(var i=0;i<EXERCISES.length;i++)if(EXERCISES[i].id===id)return EXERCISES[i];return null;}
function searchExercises(q,cat){q=String(q||'').toLowerCase();
  return EXERCISES.filter(function(e){return(!cat||cat==='all'||e.category===cat)&&
    (!q||(e.name+' '+e.muscles.join(' ')).toLowerCase().indexOf(q)>=0);});}
function foodTotals(entries){var t={kcal:0,protein:0,carbs:0,fat:0,fiber:0};
  entries.forEach(function(e){var f=FOODS.filter(function(x){return x.name===e.name;})[0];if(!f)return;
    var k=e.servings||1;t.kcal+=f.kcal*k;t.protein+=f.protein*k;t.carbs+=f.carbs*k;t.fat+=f.fat*k;t.fiber+=f.fiber*k;});
  Object.keys(t).forEach(function(k){t[k]=Math.round(t[k]*10)/10;});return t;}
function chartScale(values,height,pad){var max=Math.max.apply(null,values.concat([1]));
  var min=Math.min.apply(null,values.concat([0]));
  if(max===min)max=min+1;
  return{max:max,min:min,y:function(v){return height-pad-((v-min)/(max-min))*(height-pad*2);}};}
function trendDirection(list,key){if(list.length<14)return'flat';
  var recent=average(list.slice(-7),key),before=average(list.slice(-14,-7),key);
  if(recent>before*1.03)return'up';if(recent<before*0.97)return'down';return'flat';}
function hydrationGoal(weightKg){return Math.round(weightKg*35);}
function stepsToDistance(steps,strideM){return steps*(strideM||0.72)/1000;}
function metricById(id){for(var i=0;i<METRICS.length;i++)if(METRICS[i].id===id)return METRICS[i];return null;}
var Module={EXERCISES:EXERCISES,FOODS:FOODS,METRICS:METRICS,seeded:seeded,generateDay:generateDay,generateHistory:generateHistory,
 average:average,sumKey:sumKey,maxDay:maxDay,goalStreak:goalStreak,goalHitRate:goalHitRate,ringProgress:ringProgress,
 weeklySummary:weeklySummary,sleepScore:sleepScore,heartZones:heartZones,bmi:bmi,bmr:bmr,tdee:tdee,caloriesBurned:caloriesBurned,
 exerciseById:exerciseById,searchExercises:searchExercises,foodTotals:foodTotals,chartScale:chartScale,
 trendDirection:trendDirection,hydrationGoal:hydrationGoal,stepsToDistance:stepsToDistance,metricById:metricById};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var goals=get('health-goals',{steps:10000,exercise:30,stand:12,sleep:8,water:2000});
  var profile=get('health-profile',{weight:65,height:170,age:30,sex:'male',activity:'moderate'});
  var log=get('health-log',[]),foodLog=get('health-food',[]);
  var history=generateHistory(20261215,90),today=history[history.length-1];
  var view='today',range=14,metric='steps';
  el.innerHTML='';var root=h('div','appsb-root appsb-health');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function renderSide(){side.innerHTML='';side.appendChild(h('h2','appsb-h','❤️ Health'));
    side.appendChild(h('div','appsb-warn','模擬資料（示意）— simulated demo data, not medical advice.'));
    [['today','⭕ Today'],['charts','📈 Charts'],['sleep','🌙 Sleep'],['heart','💓 Heart'],['workouts','🏃 Workouts'],['food','🥗 Food'],['goals','🎯 Goals & Profile']].forEach(function(v){
      side.appendChild(btn(v[1],'appsb-nav'+(view===v[0]?' appsb-active':''),function(){view=v[0];render();}));});
    var wk=weeklySummary(history);
    side.appendChild(h('div','appsb-card','This week: '+wk.stepsAvg.toLocaleString()+' steps/day ('+
      (wk.stepsChange>=0?'+':'')+wk.stepsChange+'%), sleep '+wk.sleepAvg+'h, exercise '+wk.exerciseTotal+' min.'));
    side.appendChild(h('div','appsb-muted appsb-small','Step goal streak: '+goalStreak(history,'steps',goals.steps)+' days'));}
  function drawRings(canvas){var g=canvas.getContext('2d');var cx=canvas.width/2,cy=canvas.height/2;
    var rings=[{v:today.calories,goal:600,color:'#fa114f',label:'Move'},
      {v:today.exercise,goal:goals.exercise,color:'#a6ff00',label:'Exercise'},
      {v:today.stand,goal:goals.stand,color:'#04c7dd',label:'Stand'}];
    g.clearRect(0,0,canvas.width,canvas.height);
    rings.forEach(function(r,i){var radius=86-i*26;
      g.beginPath();g.arc(cx,cy,radius,0,6.283);g.strokeStyle=r.color;g.globalAlpha=0.18;g.lineWidth=20;g.stroke();
      g.globalAlpha=1;g.beginPath();
      g.arc(cx,cy,radius,-Math.PI/2,-Math.PI/2+Math.min(1,ringProgress(r.v,r.goal))*6.283);
      g.strokeStyle=r.color;g.lineCap='round';g.stroke();});
    return rings;}
  function barChart(canvas,data,key,color,goal){var g=canvas.getContext('2d');
    var values=data.map(function(d){return d[key];});
    var scale=chartScale(values.concat(goal?[goal]:[]),canvas.height,26);
    g.clearRect(0,0,canvas.width,canvas.height);
    g.strokeStyle='rgba(128,128,128,0.35)';g.beginPath();
    g.moveTo(0,canvas.height-24);g.lineTo(canvas.width,canvas.height-24);g.stroke();
    var bw=canvas.width/data.length;
    data.forEach(function(d,i){var y=scale.y(d[key]);
      g.fillStyle=color;g.globalAlpha=i===data.length-1?1:0.55;
      g.fillRect(i*bw+2,y,Math.max(2,bw-4),canvas.height-24-y);});
    g.globalAlpha=1;
    if(goal){g.strokeStyle='#ff453a';g.setLineDash([6,4]);g.beginPath();
      g.moveTo(0,scale.y(goal));g.lineTo(canvas.width,scale.y(goal));g.stroke();g.setLineDash([]);
      g.fillStyle='#ff453a';g.fillText('Goal '+goal,6,scale.y(goal)-4);}
    g.fillStyle='#888';g.fillText(data[0].date.slice(5),4,canvas.height-6);
    g.fillText(data[data.length-1].date.slice(5),canvas.width-44,canvas.height-6);}
  function lineChart(canvas,data,key,color){var g=canvas.getContext('2d');
    var values=data.map(function(d){return d[key];});
    var scale=chartScale(values,canvas.height,26);
    g.clearRect(0,0,canvas.width,canvas.height);
    g.beginPath();data.forEach(function(d,i){var x=i/(data.length-1)*canvas.width,y=scale.y(d[key]);
      if(i===0)g.moveTo(x,y);else g.lineTo(x,y);});
    g.strokeStyle=color;g.lineWidth=2.5;g.stroke();
    g.lineTo(canvas.width,canvas.height-24);g.lineTo(0,canvas.height-24);g.closePath();
    g.globalAlpha=0.15;g.fillStyle=color;g.fill();g.globalAlpha=1;
    g.fillStyle='#888';g.fillText('max '+Math.round(scale.max*10)/10,6,16);
    g.fillText('min '+Math.round(scale.min*10)/10,6,canvas.height-8);}
  function statCard(label,value,sub,color){var card=h('div','appsb-card appsb-stat');
    var dot=h('span','appsb-dot');dot.style.background=color||'#888';card.appendChild(dot);
    card.appendChild(h('div','appsb-stat-value',value));
    card.appendChild(h('div','appsb-muted appsb-small',label+(sub?' · '+sub:'')));return card;}
  function renderMain(){main.innerHTML='';
    if(view==='today'){main.appendChild(h('h3','appsb-sub','⭕ Activity rings — today（示意）'));
      var wrap=h('div','appsb-rings-wrap');
      var canvas=h('canvas','appsb-rings');canvas.width=240;canvas.height=240;wrap.appendChild(canvas);
      var legend=h('div','');
      drawRings(canvas).forEach(function(r){legend.appendChild(h('div','appsb-ring-legend',
        r.label+': '+r.v+' / '+r.goal+' ('+Math.round(ringProgress(r.v,r.goal)*100)+'%)'));});
      wrap.appendChild(legend);main.appendChild(wrap);
      var grid=h('div','appsb-grid');
      grid.appendChild(statCard('Steps',today.steps.toLocaleString(),'goal '+goals.steps.toLocaleString(),'#fa114f'));
      grid.appendChild(statCard('Distance',today.distance+' km','','#fa114f'));
      grid.appendChild(statCard('Sleep',today.sleep+' h','score '+sleepScore(today),'#5e5ce6'));
      grid.appendChild(statCard('Resting heart',today.restingHeart+' bpm',today.heartMin+'–'+today.heartMax+' range','#ff2d55'));
      grid.appendChild(statCard('Water',today.water+' mL','goal '+goals.water,'#64d2ff'));
      grid.appendChild(statCard('Weight',today.weight+' kg','BMI '+Math.round(bmi(today.weight,profile.height/100)*10)/10,'#ffd60a'));
      grid.appendChild(statCard('Mindful',today.mindful+' min','','#30d158'));
      grid.appendChild(statCard('Floors',String(today.floors),'','#ff9f0a'));
      main.appendChild(grid);
      var stepsCanvas=h('canvas','appsb-chart');stepsCanvas.width=760;stepsCanvas.height=200;
      main.appendChild(h('h3','appsb-sub','Steps — last 14 days'));main.appendChild(stepsCanvas);
      barChart(stepsCanvas,history.slice(-14),'steps','#fa114f',goals.steps);}
    else if(view==='charts'){var bar=h('div','appsb-toolbar');
      METRICS.slice(0,8).forEach(function(m){bar.appendChild(btn(m.name,'appsb-small-btn'+(metric===m.id?' appsb-active':''),function(){metric=m.id;renderMain();}));});
      [7,14,30,90].forEach(function(r){bar.appendChild(btn(r+'d','appsb-small-btn'+(range===r?' appsb-active':''),function(){range=r;renderMain();}));});
      main.appendChild(bar);
      var m=metricById(metric),data=history.slice(-range);
      main.appendChild(h('h3','appsb-sub',m.name+' ('+m.unit+') — trend '+trendDirection(history,metric)+'（示意）'));
      var c1=h('canvas','appsb-chart');c1.width=760;c1.height=240;main.appendChild(c1);
      barChart(c1,data,metric,m.color,goals[metric]);
      var c2=h('canvas','appsb-chart');c2.width=760;c2.height=180;main.appendChild(c2);
      lineChart(c2,data,metric,m.color);
      main.appendChild(h('p','','Average '+Math.round(average(data,metric)*100)/100+' '+m.unit+
        ' · best '+maxDay(data,metric)[metric]+' on '+maxDay(data,metric).date+
        (goals[metric]?' · goal hit '+Math.round(goalHitRate(data,metric,goals[metric])*100)+'% of days':'')));}
    else if(view==='sleep'){main.appendChild(h('h3','appsb-sub','🌙 Sleep — last night（示意）'));
      main.appendChild(h('p','','Total '+today.sleep+' h · score '+sleepScore(today)+'/100'));
      var stages=[['Deep',today.sleepStages.deep,'#3634a3'],['REM',today.sleepStages.rem,'#64d2ff'],
        ['Core',today.sleepStages.core,'#5e5ce6'],['Awake',today.sleepStages.awake,'#ff9f0a']];
      var barEl=h('div','appsb-sleep-bar');
      stages.forEach(function(s){var seg=h('div','appsb-sleep-seg');seg.style.background=s[2];
        seg.style.width=(s[1]/today.sleep*100)+'%';seg.title=s[0]+' '+s[1]+'h';barEl.appendChild(seg);});
      main.appendChild(barEl);
      stages.forEach(function(s){main.appendChild(h('div','appsb-stat-row',s[0]+': '+s[1]+' h'));});
      var c=h('canvas','appsb-chart');c.width=760;c.height=220;main.appendChild(c);
      barChart(c,history.slice(-30),'sleep','#5e5ce6',goals.sleep);
      main.appendChild(h('p','appsb-muted','Average sleep (30d): '+Math.round(average(history.slice(-30),'sleep')*100)/100+' h'));}
    else if(view==='heart'){main.appendChild(h('h3','appsb-sub','💓 Heart（示意）'));
      var grid2=h('div','appsb-grid');
      grid2.appendChild(statCard('Resting',today.restingHeart+' bpm','','#ff2d55'));
      grid2.appendChild(statCard('Range today',today.heartMin+'–'+today.heartMax+' bpm','','#ff6482'));
      grid2.appendChild(statCard('HRV',today.hrv+' ms','','#bf5af2'));
      grid2.appendChild(statCard('Est. max HR',(220-profile.age)+' bpm','age '+profile.age,'#ff453a'));
      main.appendChild(grid2);
      var c3=h('canvas','appsb-chart');c3.width=760;c3.height=220;main.appendChild(c3);
      lineChart(c3,history.slice(-30),'restingHeart','#ff2d55');
      main.appendChild(h('h3','appsb-sub','Training zones (age '+profile.age+')'));
      heartZones(profile.age).forEach(function(z){var row=h('div','appsb-stat-row');
        var dot=h('span','appsb-dot');dot.style.background=z.color;row.appendChild(dot);
        row.appendChild(h('span','',z.name+': '+z.min+'–'+z.max+' bpm'));main.appendChild(row);});}
    else if(view==='workouts'){main.appendChild(h('h3','appsb-sub','🏃 Workouts'));
      var search=h('input','appsb-search');search.placeholder='Search '+EXERCISES.length+' exercises…';
      var list=h('div','appsb-grid');
      function drawList(q){list.innerHTML='';
        searchExercises(q,'all').slice(0,36).forEach(function(e){var card=h('div','appsb-card');
          card.appendChild(h('div','appsb-card-title',e.name));
          card.appendChild(h('div','appsb-muted appsb-small',e.category+' · '+e.impact+' impact · MET '+e.met+' · '+e.muscles.join(', ')));
          card.appendChild(h('div','appsb-small',e.tip));
          card.appendChild(h('div','appsb-small','30 min ≈ '+caloriesBurned(e,profile.weight,30)+' kcal at '+profile.weight+' kg'));
          card.appendChild(btn('Log 30 min','appsb-primary',function(){
            log.unshift({exercise:e.name,minutes:30,kcal:caloriesBurned(e,profile.weight,30),at:new Date().toISOString()});
            set('health-log',log);if(ctx.notify)ctx.notify('Health','Logged '+e.name);renderMain();}));
          list.appendChild(card);});}
      search.addEventListener('input',function(){drawList(search.value);});
      main.appendChild(search);main.appendChild(list);drawList('');
      main.appendChild(h('h3','appsb-sub','Your log'));
      if(!log.length)main.appendChild(h('p','appsb-muted','Nothing logged yet.'));
      log.slice(0,20).forEach(function(x){main.appendChild(h('div','appsb-stat-row',
        x.at.slice(0,10)+' · '+x.exercise+' · '+x.minutes+' min · '+x.kcal+' kcal'));});}
    else if(view==='food'){main.appendChild(h('h3','appsb-sub','🥗 Food log (per serving, 示意）'));
      var totals=foodTotals(foodLog);
      main.appendChild(h('p','','Today: '+totals.kcal+' kcal · protein '+totals.protein+'g · carbs '+totals.carbs+
        'g · fat '+totals.fat+'g · fiber '+totals.fiber+'g · target ≈ '+tdee(bmr(profile.weight,profile.height,profile.age,profile.sex),profile.activity)+' kcal'));
      var grid3=h('div','appsb-grid');
      FOODS.forEach(function(f){var card=h('div','appsb-card');
        card.appendChild(h('div','appsb-card-title',f.name));
        card.appendChild(h('div','appsb-muted appsb-small',f.kcal+' kcal · P '+f.protein+'g · C '+f.carbs+'g · F '+f.fat+'g'));
        card.appendChild(btn('+ Add','appsb-small-btn',function(){foodLog.push({name:f.name,servings:1});
          set('health-food',foodLog);renderMain();}));
        grid3.appendChild(card);});
      main.appendChild(grid3);
      main.appendChild(btn('Clear food log','appsb-danger',function(){foodLog=[];set('health-food',foodLog);renderMain();}));}
    else{main.appendChild(h('h3','appsb-sub','🎯 Goals'));
      Object.keys(goals).forEach(function(k){var row=h('div','appsb-toolbar');
        row.appendChild(h('span','','Daily '+k+': '));
        var input=h('input','appsb-search');input.type='number';input.value=goals[k];
        input.addEventListener('change',function(){goals[k]=parseFloat(input.value)||goals[k];set('health-goals',goals);render();});
        row.appendChild(input);main.appendChild(row);});
      main.appendChild(h('h3','appsb-sub','Profile'));
      [['weight','Weight (kg)'],['height','Height (cm)'],['age','Age']].forEach(function(f){
        var row=h('div','appsb-toolbar');row.appendChild(h('span','',f[1]+': '));
        var input=h('input','appsb-search');input.type='number';input.value=profile[f[0]];
        input.addEventListener('change',function(){profile[f[0]]=parseFloat(input.value)||profile[f[0]];
          set('health-profile',profile);render();});
        row.appendChild(input);main.appendChild(row);});
      var b=bmr(profile.weight,profile.height,profile.age,profile.sex);
      main.appendChild(h('p','','BMI '+Math.round(bmi(profile.weight,profile.height/100)*10)/10+
        ' · BMR '+b+' kcal · TDEE ≈ '+tdee(b,profile.activity)+' kcal · water goal ≈ '+hydrationGoal(profile.weight)+' mL'));
      main.appendChild(h('p','appsb-muted appsb-small','Estimates only — not medical advice.'));}}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Health=Module;WBP.registerApp({id:'health',name:'Health',icon:'❤️',category:'Health',open:open});}
})();


(function(){'use strict';
/* WhiskyBossPad Notes — folders, markdown-ish rich text, handwriting, search, pin, share to Files. */
var FOLDERS=[
 {
  "id": "personal",
  "name": "Personal",
  "color": "#f5c542"
 },
 {
  "id": "work",
  "name": "Work",
  "color": "#4a90d9"
 },
 {
  "id": "study",
  "name": "Study",
  "color": "#7b61c9"
 },
 {
  "id": "ideas",
  "name": "Ideas",
  "color": "#e06c9f"
 },
 {
  "id": "travel",
  "name": "Travel",
  "color": "#2bb3a3"
 },
 {
  "id": "recipes",
  "name": "Recipes",
  "color": "#e07b39"
 },
 {
  "id": "projects",
  "name": "Projects",
  "color": "#5aa653"
 },
 {
  "id": "health",
  "name": "Health",
  "color": "#d94f4f"
 }
];
var TEMPLATES=[
 {
  "id": "tpl-1",
  "title": "Notes on Morning Pages",
  "folder": "personal",
  "tags": [
   "morning",
   "personal",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Notes on Morning Pages",
   "",
   "Purpose: capture the essentials about morning pages in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about morning pages",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when morning pages is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-2",
  "title": "Plan for Weekly Review",
  "folder": "work",
  "tags": [
   "weekly",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Weekly Review",
   "",
   "Purpose: capture the essentials about weekly review in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about weekly review",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when weekly review is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-3",
  "title": "Ideas: Book Club Picks",
  "folder": "study",
  "tags": [
   "book",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Book Club Picks",
   "",
   "Purpose: capture the essentials about book club picks in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about book club picks",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when book club picks is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-4",
  "title": "Checklist — Gift Ideas",
  "folder": "ideas",
  "tags": [
   "gift",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Gift Ideas",
   "",
   "Purpose: capture the essentials about gift ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about gift ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when gift ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-5",
  "title": "Review: Home Repairs",
  "folder": "travel",
  "tags": [
   "home",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Home Repairs",
   "",
   "Purpose: capture the essentials about home repairs in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about home repairs",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when home repairs is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-6",
  "title": "Draft: Garden Plan",
  "folder": "recipes",
  "tags": [
   "garden",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Garden Plan",
   "",
   "Purpose: capture the essentials about garden plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about garden plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when garden plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-7",
  "title": "Log — Photo Walk Route",
  "folder": "projects",
  "tags": [
   "photo",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Photo Walk Route",
   "",
   "Purpose: capture the essentials about photo walk route in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about photo walk route",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when photo walk route is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-8",
  "title": "Guide to Language Practice",
  "folder": "health",
  "tags": [
   "language",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Language Practice",
   "",
   "Purpose: capture the essentials about language practice in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about language practice",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when language practice is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-9",
  "title": "Notes on Budget Reset",
  "folder": "personal",
  "tags": [
   "budget",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Budget Reset",
   "",
   "Purpose: capture the essentials about budget reset in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about budget reset",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when budget reset is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-10",
  "title": "Plan for Meal Prep",
  "folder": "work",
  "tags": [
   "meal",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Meal Prep",
   "",
   "Purpose: capture the essentials about meal prep in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about meal prep",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when meal prep is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-11",
  "title": "Ideas: Packing List",
  "folder": "study",
  "tags": [
   "packing",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Packing List",
   "",
   "Purpose: capture the essentials about packing list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about packing list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when packing list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-12",
  "title": "Checklist — Birthday Plan",
  "folder": "ideas",
  "tags": [
   "birthday",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Birthday Plan",
   "",
   "Purpose: capture the essentials about birthday plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about birthday plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when birthday plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-13",
  "title": "Review: Study Sprint",
  "folder": "travel",
  "tags": [
   "study",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Study Sprint",
   "",
   "Purpose: capture the essentials about study sprint in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about study sprint",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when study sprint is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-14",
  "title": "Draft: Meeting Prep",
  "folder": "recipes",
  "tags": [
   "meeting",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Meeting Prep",
   "",
   "Purpose: capture the essentials about meeting prep in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about meeting prep",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when meeting prep is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-15",
  "title": "Log — Project Retro",
  "folder": "projects",
  "tags": [
   "project",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Project Retro",
   "",
   "Purpose: capture the essentials about project retro in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about project retro",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when project retro is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-16",
  "title": "Guide to Dream Journal",
  "folder": "health",
  "tags": [
   "dream",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Dream Journal",
   "",
   "Purpose: capture the essentials about dream journal in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about dream journal",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when dream journal is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-17",
  "title": "Notes on Gratitude Log",
  "folder": "personal",
  "tags": [
   "gratitude",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Gratitude Log",
   "",
   "Purpose: capture the essentials about gratitude log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about gratitude log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when gratitude log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-18",
  "title": "Plan for Habit Tracker",
  "folder": "work",
  "tags": [
   "habit",
   "work",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Plan for Habit Tracker",
   "",
   "Purpose: capture the essentials about habit tracker in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about habit tracker",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when habit tracker is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-19",
  "title": "Ideas: Reading List",
  "folder": "study",
  "tags": [
   "reading",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Reading List",
   "",
   "Purpose: capture the essentials about reading list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about reading list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when reading list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-20",
  "title": "Checklist — Movie Queue",
  "folder": "ideas",
  "tags": [
   "movie",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Movie Queue",
   "",
   "Purpose: capture the essentials about movie queue in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about movie queue",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when movie queue is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-21",
  "title": "Review: Playlist Notes",
  "folder": "travel",
  "tags": [
   "playlist",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Playlist Notes",
   "",
   "Purpose: capture the essentials about playlist notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about playlist notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when playlist notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-22",
  "title": "Draft: Workout Log",
  "folder": "recipes",
  "tags": [
   "workout",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Workout Log",
   "",
   "Purpose: capture the essentials about workout log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about workout log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when workout log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-23",
  "title": "Log — Sleep Routine",
  "folder": "projects",
  "tags": [
   "sleep",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Sleep Routine",
   "",
   "Purpose: capture the essentials about sleep routine in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about sleep routine",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when sleep routine is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-24",
  "title": "Guide to Coffee Tasting",
  "folder": "health",
  "tags": [
   "coffee",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Coffee Tasting",
   "",
   "Purpose: capture the essentials about coffee tasting in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about coffee tasting",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when coffee tasting is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-25",
  "title": "Notes on Tea Collection",
  "folder": "personal",
  "tags": [
   "tea",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Tea Collection",
   "",
   "Purpose: capture the essentials about tea collection in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about tea collection",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when tea collection is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-26",
  "title": "Plan for Whisky Tasting",
  "folder": "work",
  "tags": [
   "whisky",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Whisky Tasting",
   "",
   "Purpose: capture the essentials about whisky tasting in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about whisky tasting",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when whisky tasting is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-27",
  "title": "Ideas: Museum Visit",
  "folder": "study",
  "tags": [
   "museum",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Museum Visit",
   "",
   "Purpose: capture the essentials about museum visit in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about museum visit",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when museum visit is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-28",
  "title": "Checklist — Hike Checklist",
  "folder": "ideas",
  "tags": [
   "hike",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Hike Checklist",
   "",
   "Purpose: capture the essentials about hike checklist in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about hike checklist",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when hike checklist is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-29",
  "title": "Review: Bike Maintenance",
  "folder": "travel",
  "tags": [
   "bike",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Bike Maintenance",
   "",
   "Purpose: capture the essentials about bike maintenance in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about bike maintenance",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when bike maintenance is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-30",
  "title": "Draft: Desk Setup",
  "folder": "recipes",
  "tags": [
   "desk",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Desk Setup",
   "",
   "Purpose: capture the essentials about desk setup in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about desk setup",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when desk setup is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-31",
  "title": "Log — App Ideas",
  "folder": "projects",
  "tags": [
   "app",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — App Ideas",
   "",
   "Purpose: capture the essentials about app ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about app ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when app ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-32",
  "title": "Guide to Story Outline",
  "folder": "health",
  "tags": [
   "story",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Story Outline",
   "",
   "Purpose: capture the essentials about story outline in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about story outline",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when story outline is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-33",
  "title": "Notes on Poem Drafts",
  "folder": "personal",
  "tags": [
   "poem",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Poem Drafts",
   "",
   "Purpose: capture the essentials about poem drafts in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about poem drafts",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when poem drafts is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-34",
  "title": "Plan for Letter Drafts",
  "folder": "work",
  "tags": [
   "letter",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Letter Drafts",
   "",
   "Purpose: capture the essentials about letter drafts in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about letter drafts",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when letter drafts is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-35",
  "title": "Ideas: Interview Prep",
  "folder": "study",
  "tags": [
   "interview",
   "study",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Ideas: Interview Prep",
   "",
   "Purpose: capture the essentials about interview prep in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about interview prep",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when interview prep is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-36",
  "title": "Checklist — Portfolio Plan",
  "folder": "ideas",
  "tags": [
   "portfolio",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Portfolio Plan",
   "",
   "Purpose: capture the essentials about portfolio plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about portfolio plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when portfolio plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-37",
  "title": "Review: Course Notes",
  "folder": "travel",
  "tags": [
   "course",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Course Notes",
   "",
   "Purpose: capture the essentials about course notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about course notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when course notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-38",
  "title": "Draft: Research Questions",
  "folder": "recipes",
  "tags": [
   "research",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Research Questions",
   "",
   "Purpose: capture the essentials about research questions in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about research questions",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when research questions is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-39",
  "title": "Log — Experiment Log",
  "folder": "projects",
  "tags": [
   "experiment",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Experiment Log",
   "",
   "Purpose: capture the essentials about experiment log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about experiment log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when experiment log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-40",
  "title": "Guide to Recipe Tweaks",
  "folder": "health",
  "tags": [
   "recipe",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Recipe Tweaks",
   "",
   "Purpose: capture the essentials about recipe tweaks in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about recipe tweaks",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when recipe tweaks is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-41",
  "title": "Notes on Baking Schedule",
  "folder": "personal",
  "tags": [
   "baking",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Baking Schedule",
   "",
   "Purpose: capture the essentials about baking schedule in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about baking schedule",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when baking schedule is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-42",
  "title": "Plan for Soup Variations",
  "folder": "work",
  "tags": [
   "soup",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Soup Variations",
   "",
   "Purpose: capture the essentials about soup variations in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about soup variations",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when soup variations is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-43",
  "title": "Ideas: Salad Dressings",
  "folder": "study",
  "tags": [
   "salad",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Salad Dressings",
   "",
   "Purpose: capture the essentials about salad dressings in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about salad dressings",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when salad dressings is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-44",
  "title": "Checklist — Breakfast Ideas",
  "folder": "ideas",
  "tags": [
   "breakfast",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Breakfast Ideas",
   "",
   "Purpose: capture the essentials about breakfast ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about breakfast ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when breakfast ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-45",
  "title": "Review: Lunch Boxes",
  "folder": "travel",
  "tags": [
   "lunch",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Lunch Boxes",
   "",
   "Purpose: capture the essentials about lunch boxes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about lunch boxes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when lunch boxes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-46",
  "title": "Draft: Dinner Rotation",
  "folder": "recipes",
  "tags": [
   "dinner",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Dinner Rotation",
   "",
   "Purpose: capture the essentials about dinner rotation in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about dinner rotation",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when dinner rotation is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-47",
  "title": "Log — Snack Ideas",
  "folder": "projects",
  "tags": [
   "snack",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Snack Ideas",
   "",
   "Purpose: capture the essentials about snack ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about snack ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when snack ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-48",
  "title": "Guide to Pantry Inventory",
  "folder": "health",
  "tags": [
   "pantry",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Pantry Inventory",
   "",
   "Purpose: capture the essentials about pantry inventory in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about pantry inventory",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when pantry inventory is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-49",
  "title": "Notes on Freezer List",
  "folder": "personal",
  "tags": [
   "freezer",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Freezer List",
   "",
   "Purpose: capture the essentials about freezer list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about freezer list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when freezer list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-50",
  "title": "Plan for Shopping Wishlist",
  "folder": "work",
  "tags": [
   "shopping",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Shopping Wishlist",
   "",
   "Purpose: capture the essentials about shopping wishlist in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about shopping wishlist",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when shopping wishlist is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-51",
  "title": "Ideas: Travel Budget",
  "folder": "study",
  "tags": [
   "travel",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Travel Budget",
   "",
   "Purpose: capture the essentials about travel budget in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about travel budget",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when travel budget is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-52",
  "title": "Checklist — City Guide",
  "folder": "ideas",
  "tags": [
   "city",
   "ideas",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Checklist — City Guide",
   "",
   "Purpose: capture the essentials about city guide in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about city guide",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when city guide is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-53",
  "title": "Review: Train Journey",
  "folder": "travel",
  "tags": [
   "train",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Train Journey",
   "",
   "Purpose: capture the essentials about train journey in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about train journey",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when train journey is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-54",
  "title": "Draft: Beach Day",
  "folder": "recipes",
  "tags": [
   "beach",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Beach Day",
   "",
   "Purpose: capture the essentials about beach day in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about beach day",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when beach day is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-55",
  "title": "Log — Mountain Trip",
  "folder": "projects",
  "tags": [
   "mountain",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Mountain Trip",
   "",
   "Purpose: capture the essentials about mountain trip in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about mountain trip",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when mountain trip is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-56",
  "title": "Guide to Festival Plan",
  "folder": "health",
  "tags": [
   "festival",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Festival Plan",
   "",
   "Purpose: capture the essentials about festival plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about festival plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when festival plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-57",
  "title": "Notes on Camping Kit",
  "folder": "personal",
  "tags": [
   "camping",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Camping Kit",
   "",
   "Purpose: capture the essentials about camping kit in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about camping kit",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when camping kit is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-58",
  "title": "Plan for Picnic Menu",
  "folder": "work",
  "tags": [
   "picnic",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Picnic Menu",
   "",
   "Purpose: capture the essentials about picnic menu in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about picnic menu",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when picnic menu is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-59",
  "title": "Ideas: Party Plan",
  "folder": "study",
  "tags": [
   "party",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Party Plan",
   "",
   "Purpose: capture the essentials about party plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about party plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when party plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-60",
  "title": "Checklist — Wedding Notes",
  "folder": "ideas",
  "tags": [
   "wedding",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Wedding Notes",
   "",
   "Purpose: capture the essentials about wedding notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about wedding notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when wedding notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-61",
  "title": "Review: Baby Names",
  "folder": "travel",
  "tags": [
   "baby",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Baby Names",
   "",
   "Purpose: capture the essentials about baby names in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about baby names",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when baby names is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-62",
  "title": "Draft: Pet Care",
  "folder": "recipes",
  "tags": [
   "pet",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Pet Care",
   "",
   "Purpose: capture the essentials about pet care in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about pet care",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when pet care is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-63",
  "title": "Log — Plant Care",
  "folder": "projects",
  "tags": [
   "plant",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Plant Care",
   "",
   "Purpose: capture the essentials about plant care in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about plant care",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when plant care is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-64",
  "title": "Guide to Car Service",
  "folder": "health",
  "tags": [
   "car",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Car Service",
   "",
   "Purpose: capture the essentials about car service in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about car service",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when car service is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-65",
  "title": "Notes on Insurance Review",
  "folder": "personal",
  "tags": [
   "insurance",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Insurance Review",
   "",
   "Purpose: capture the essentials about insurance review in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about insurance review",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when insurance review is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-66",
  "title": "Plan for Tax Documents",
  "folder": "work",
  "tags": [
   "tax",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Tax Documents",
   "",
   "Purpose: capture the essentials about tax documents in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about tax documents",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when tax documents is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-67",
  "title": "Ideas: Password Hints",
  "folder": "study",
  "tags": [
   "password",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Password Hints",
   "",
   "Purpose: capture the essentials about password hints in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about password hints",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when password hints is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-68",
  "title": "Checklist — Backup Plan",
  "folder": "ideas",
  "tags": [
   "backup",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Backup Plan",
   "",
   "Purpose: capture the essentials about backup plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about backup plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when backup plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-69",
  "title": "Review: Security Checklist",
  "folder": "travel",
  "tags": [
   "security",
   "travel",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Review: Security Checklist",
   "",
   "Purpose: capture the essentials about security checklist in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about security checklist",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when security checklist is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-70",
  "title": "Draft: Learning Goals",
  "folder": "recipes",
  "tags": [
   "learning",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Learning Goals",
   "",
   "Purpose: capture the essentials about learning goals in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about learning goals",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when learning goals is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-71",
  "title": "Log — Career Map",
  "folder": "projects",
  "tags": [
   "career",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Career Map",
   "",
   "Purpose: capture the essentials about career map in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about career map",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when career map is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-72",
  "title": "Guide to Mentor Questions",
  "folder": "health",
  "tags": [
   "mentor",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Mentor Questions",
   "",
   "Purpose: capture the essentials about mentor questions in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about mentor questions",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when mentor questions is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-73",
  "title": "Notes on Networking Notes",
  "folder": "personal",
  "tags": [
   "networking",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Networking Notes",
   "",
   "Purpose: capture the essentials about networking notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about networking notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when networking notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-74",
  "title": "Plan for Presentation Outline",
  "folder": "work",
  "tags": [
   "presentation",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Presentation Outline",
   "",
   "Purpose: capture the essentials about presentation outline in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about presentation outline",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when presentation outline is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-75",
  "title": "Ideas: Blog Ideas",
  "folder": "study",
  "tags": [
   "blog",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Blog Ideas",
   "",
   "Purpose: capture the essentials about blog ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about blog ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when blog ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-76",
  "title": "Checklist — Video Scripts",
  "folder": "ideas",
  "tags": [
   "video",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Video Scripts",
   "",
   "Purpose: capture the essentials about video scripts in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about video scripts",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when video scripts is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-77",
  "title": "Review: Podcast Notes",
  "folder": "travel",
  "tags": [
   "podcast",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Podcast Notes",
   "",
   "Purpose: capture the essentials about podcast notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about podcast notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when podcast notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-78",
  "title": "Draft: Game Design",
  "folder": "recipes",
  "tags": [
   "game",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Game Design",
   "",
   "Purpose: capture the essentials about game design in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about game design",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when game design is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-79",
  "title": "Log — Level Sketches",
  "folder": "projects",
  "tags": [
   "level",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Level Sketches",
   "",
   "Purpose: capture the essentials about level sketches in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about level sketches",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when level sketches is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-80",
  "title": "Guide to Character Sheets",
  "folder": "health",
  "tags": [
   "character",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Character Sheets",
   "",
   "Purpose: capture the essentials about character sheets in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about character sheets",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when character sheets is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-81",
  "title": "Notes on World Building",
  "folder": "personal",
  "tags": [
   "world",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on World Building",
   "",
   "Purpose: capture the essentials about world building in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about world building",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when world building is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-82",
  "title": "Plan for Magic System",
  "folder": "work",
  "tags": [
   "magic",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Magic System",
   "",
   "Purpose: capture the essentials about magic system in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about magic system",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when magic system is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-83",
  "title": "Ideas: Map Annotations",
  "folder": "study",
  "tags": [
   "map",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Map Annotations",
   "",
   "Purpose: capture the essentials about map annotations in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about map annotations",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when map annotations is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-84",
  "title": "Checklist — History Timeline",
  "folder": "ideas",
  "tags": [
   "history",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — History Timeline",
   "",
   "Purpose: capture the essentials about history timeline in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about history timeline",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when history timeline is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-85",
  "title": "Review: Science Questions",
  "folder": "travel",
  "tags": [
   "science",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Science Questions",
   "",
   "Purpose: capture the essentials about science questions in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about science questions",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when science questions is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-86",
  "title": "Draft: Math Practice",
  "folder": "recipes",
  "tags": [
   "math",
   "recipes",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Draft: Math Practice",
   "",
   "Purpose: capture the essentials about math practice in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about math practice",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when math practice is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-87",
  "title": "Log — Code Snippets",
  "folder": "projects",
  "tags": [
   "code",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Code Snippets",
   "",
   "Purpose: capture the essentials about code snippets in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about code snippets",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when code snippets is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-88",
  "title": "Guide to Bug Log",
  "folder": "health",
  "tags": [
   "bug",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Bug Log",
   "",
   "Purpose: capture the essentials about bug log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about bug log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when bug log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-89",
  "title": "Notes on Release Checklist",
  "folder": "personal",
  "tags": [
   "release",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Release Checklist",
   "",
   "Purpose: capture the essentials about release checklist in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about release checklist",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when release checklist is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-90",
  "title": "Plan for User Feedback",
  "folder": "work",
  "tags": [
   "user",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for User Feedback",
   "",
   "Purpose: capture the essentials about user feedback in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about user feedback",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when user feedback is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-91",
  "title": "Ideas: Design Critique",
  "folder": "study",
  "tags": [
   "design",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Design Critique",
   "",
   "Purpose: capture the essentials about design critique in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about design critique",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when design critique is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-92",
  "title": "Checklist — Color Palettes",
  "folder": "ideas",
  "tags": [
   "color",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Color Palettes",
   "",
   "Purpose: capture the essentials about color palettes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about color palettes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when color palettes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-93",
  "title": "Review: Font Pairings",
  "folder": "travel",
  "tags": [
   "font",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Font Pairings",
   "",
   "Purpose: capture the essentials about font pairings in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about font pairings",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when font pairings is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-94",
  "title": "Draft: Layout Sketches",
  "folder": "recipes",
  "tags": [
   "layout",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Layout Sketches",
   "",
   "Purpose: capture the essentials about layout sketches in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about layout sketches",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when layout sketches is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-95",
  "title": "Log — Brand Names",
  "folder": "projects",
  "tags": [
   "brand",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Brand Names",
   "",
   "Purpose: capture the essentials about brand names in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about brand names",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when brand names is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-96",
  "title": "Guide to Logo Ideas",
  "folder": "health",
  "tags": [
   "logo",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Logo Ideas",
   "",
   "Purpose: capture the essentials about logo ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about logo ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when logo ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-97",
  "title": "Notes on Marketing Plan",
  "folder": "personal",
  "tags": [
   "marketing",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Marketing Plan",
   "",
   "Purpose: capture the essentials about marketing plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about marketing plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when marketing plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-98",
  "title": "Plan for Sales Script",
  "folder": "work",
  "tags": [
   "sales",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Sales Script",
   "",
   "Purpose: capture the essentials about sales script in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about sales script",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when sales script is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-99",
  "title": "Ideas: Support Replies",
  "folder": "study",
  "tags": [
   "support",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Support Replies",
   "",
   "Purpose: capture the essentials about support replies in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about support replies",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when support replies is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-100",
  "title": "Checklist — Faq Drafts",
  "folder": "ideas",
  "tags": [
   "faq",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Faq Drafts",
   "",
   "Purpose: capture the essentials about faq drafts in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about faq drafts",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when faq drafts is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-101",
  "title": "Review: Onboarding Flow",
  "folder": "travel",
  "tags": [
   "onboarding",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Onboarding Flow",
   "",
   "Purpose: capture the essentials about onboarding flow in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about onboarding flow",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when onboarding flow is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-102",
  "title": "Draft: Training Plan",
  "folder": "recipes",
  "tags": [
   "training",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Training Plan",
   "",
   "Purpose: capture the essentials about training plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about training plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when training plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-103",
  "title": "Log — Race Strategy",
  "folder": "projects",
  "tags": [
   "race",
   "projects",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Log — Race Strategy",
   "",
   "Purpose: capture the essentials about race strategy in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about race strategy",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when race strategy is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-104",
  "title": "Guide to Yoga Sequence",
  "folder": "health",
  "tags": [
   "yoga",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Yoga Sequence",
   "",
   "Purpose: capture the essentials about yoga sequence in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about yoga sequence",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when yoga sequence is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-105",
  "title": "Notes on Meditation Log",
  "folder": "personal",
  "tags": [
   "meditation",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Meditation Log",
   "",
   "Purpose: capture the essentials about meditation log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about meditation log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when meditation log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-106",
  "title": "Plan for Therapy Notes",
  "folder": "work",
  "tags": [
   "therapy",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Therapy Notes",
   "",
   "Purpose: capture the essentials about therapy notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about therapy notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when therapy notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-107",
  "title": "Ideas: Doctor Questions",
  "folder": "study",
  "tags": [
   "doctor",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Doctor Questions",
   "",
   "Purpose: capture the essentials about doctor questions in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about doctor questions",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when doctor questions is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-108",
  "title": "Checklist — Vitamin Schedule",
  "folder": "ideas",
  "tags": [
   "vitamin",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Vitamin Schedule",
   "",
   "Purpose: capture the essentials about vitamin schedule in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about vitamin schedule",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when vitamin schedule is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-109",
  "title": "Review: Allergy Log",
  "folder": "travel",
  "tags": [
   "allergy",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Allergy Log",
   "",
   "Purpose: capture the essentials about allergy log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about allergy log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when allergy log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-110",
  "title": "Draft: Mood Tracker",
  "folder": "recipes",
  "tags": [
   "mood",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Mood Tracker",
   "",
   "Purpose: capture the essentials about mood tracker in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about mood tracker",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when mood tracker is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-111",
  "title": "Log — Energy Log",
  "folder": "projects",
  "tags": [
   "energy",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Energy Log",
   "",
   "Purpose: capture the essentials about energy log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about energy log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when energy log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-112",
  "title": "Guide to Focus Sessions",
  "folder": "health",
  "tags": [
   "focus",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Focus Sessions",
   "",
   "Purpose: capture the essentials about focus sessions in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about focus sessions",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when focus sessions is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-113",
  "title": "Notes on Distraction Log",
  "folder": "personal",
  "tags": [
   "distraction",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Distraction Log",
   "",
   "Purpose: capture the essentials about distraction log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about distraction log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when distraction log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-114",
  "title": "Plan for Evening Shutdown",
  "folder": "work",
  "tags": [
   "evening",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Evening Shutdown",
   "",
   "Purpose: capture the essentials about evening shutdown in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about evening shutdown",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when evening shutdown is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-115",
  "title": "Ideas: Weekend Plan",
  "folder": "study",
  "tags": [
   "weekend",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Weekend Plan",
   "",
   "Purpose: capture the essentials about weekend plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about weekend plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when weekend plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-116",
  "title": "Checklist — Holiday Plan",
  "folder": "ideas",
  "tags": [
   "holiday",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Holiday Plan",
   "",
   "Purpose: capture the essentials about holiday plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about holiday plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when holiday plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-117",
  "title": "Review: Anniversary Ideas",
  "folder": "travel",
  "tags": [
   "anniversary",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Anniversary Ideas",
   "",
   "Purpose: capture the essentials about anniversary ideas in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about anniversary ideas",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when anniversary ideas is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-118",
  "title": "Draft: Family Recipes",
  "folder": "recipes",
  "tags": [
   "family",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Family Recipes",
   "",
   "Purpose: capture the essentials about family recipes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about family recipes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when family recipes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-119",
  "title": "Log — Grandma Stories",
  "folder": "projects",
  "tags": [
   "grandma",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Grandma Stories",
   "",
   "Purpose: capture the essentials about grandma stories in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about grandma stories",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when grandma stories is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-120",
  "title": "Guide to Childhood Memories",
  "folder": "health",
  "tags": [
   "childhood",
   "health",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Guide to Childhood Memories",
   "",
   "Purpose: capture the essentials about childhood memories in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about childhood memories",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when childhood memories is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-121",
  "title": "Notes on Future Letter",
  "folder": "personal",
  "tags": [
   "future",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Future Letter",
   "",
   "Purpose: capture the essentials about future letter in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about future letter",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when future letter is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-122",
  "title": "Plan for Bucket List",
  "folder": "work",
  "tags": [
   "bucket",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Bucket List",
   "",
   "Purpose: capture the essentials about bucket list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about bucket list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when bucket list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-123",
  "title": "Ideas: Wish List",
  "folder": "study",
  "tags": [
   "wish",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Wish List",
   "",
   "Purpose: capture the essentials about wish list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about wish list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when wish list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-124",
  "title": "Checklist — Donation List",
  "folder": "ideas",
  "tags": [
   "donation",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Donation List",
   "",
   "Purpose: capture the essentials about donation list in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about donation list",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when donation list is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-125",
  "title": "Review: Volunteer Plan",
  "folder": "travel",
  "tags": [
   "volunteer",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Volunteer Plan",
   "",
   "Purpose: capture the essentials about volunteer plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about volunteer plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when volunteer plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-126",
  "title": "Draft: Community Events",
  "folder": "recipes",
  "tags": [
   "community",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Community Events",
   "",
   "Purpose: capture the essentials about community events in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about community events",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when community events is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-127",
  "title": "Log — Neighborhood Guide",
  "folder": "projects",
  "tags": [
   "neighborhood",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Neighborhood Guide",
   "",
   "Purpose: capture the essentials about neighborhood guide in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about neighborhood guide",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when neighborhood guide is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-128",
  "title": "Guide to Local Shops",
  "folder": "health",
  "tags": [
   "local",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Local Shops",
   "",
   "Purpose: capture the essentials about local shops in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about local shops",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when local shops is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-129",
  "title": "Notes on Restaurant Reviews",
  "folder": "personal",
  "tags": [
   "restaurant",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Restaurant Reviews",
   "",
   "Purpose: capture the essentials about restaurant reviews in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about restaurant reviews",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when restaurant reviews is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-130",
  "title": "Plan for Cafe Reviews",
  "folder": "work",
  "tags": [
   "cafe",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Cafe Reviews",
   "",
   "Purpose: capture the essentials about cafe reviews in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about cafe reviews",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when cafe reviews is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-131",
  "title": "Ideas: Bakery Reviews",
  "folder": "study",
  "tags": [
   "bakery",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Bakery Reviews",
   "",
   "Purpose: capture the essentials about bakery reviews in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about bakery reviews",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when bakery reviews is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-132",
  "title": "Checklist — Market Finds",
  "folder": "ideas",
  "tags": [
   "market",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Market Finds",
   "",
   "Purpose: capture the essentials about market finds in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about market finds",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when market finds is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-133",
  "title": "Review: Antique Hunting",
  "folder": "travel",
  "tags": [
   "antique",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Antique Hunting",
   "",
   "Purpose: capture the essentials about antique hunting in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about antique hunting",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when antique hunting is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-134",
  "title": "Draft: Vinyl Collection",
  "folder": "recipes",
  "tags": [
   "vinyl",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Vinyl Collection",
   "",
   "Purpose: capture the essentials about vinyl collection in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about vinyl collection",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when vinyl collection is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-135",
  "title": "Log — Board Game Nights",
  "folder": "projects",
  "tags": [
   "board",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Board Game Nights",
   "",
   "Purpose: capture the essentials about board game nights in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about board game nights",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when board game nights is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-136",
  "title": "Guide to Puzzle Progress",
  "folder": "health",
  "tags": [
   "puzzle",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Puzzle Progress",
   "",
   "Purpose: capture the essentials about puzzle progress in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about puzzle progress",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when puzzle progress is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-137",
  "title": "Notes on Knitting Pattern",
  "folder": "personal",
  "tags": [
   "knitting",
   "personal",
   "template"
  ],
  "pinned": true,
  "body": [
   "# Notes on Knitting Pattern",
   "",
   "Purpose: capture the essentials about knitting pattern in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about knitting pattern",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when knitting pattern is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-138",
  "title": "Plan for Sewing Projects",
  "folder": "work",
  "tags": [
   "sewing",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Sewing Projects",
   "",
   "Purpose: capture the essentials about sewing projects in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about sewing projects",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when sewing projects is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-139",
  "title": "Ideas: Woodworking Plan",
  "folder": "study",
  "tags": [
   "woodworking",
   "study",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Ideas: Woodworking Plan",
   "",
   "Purpose: capture the essentials about woodworking plan in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about woodworking plan",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when woodworking plan is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-140",
  "title": "Checklist — Painting Studies",
  "folder": "ideas",
  "tags": [
   "painting",
   "ideas",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Checklist — Painting Studies",
   "",
   "Purpose: capture the essentials about painting studies in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about painting studies",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when painting studies is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-141",
  "title": "Review: Sketch Prompts",
  "folder": "travel",
  "tags": [
   "sketch",
   "travel",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Review: Sketch Prompts",
   "",
   "Purpose: capture the essentials about sketch prompts in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about sketch prompts",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when sketch prompts is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-142",
  "title": "Draft: Photography Settings",
  "folder": "recipes",
  "tags": [
   "photography",
   "recipes",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Draft: Photography Settings",
   "",
   "Purpose: capture the essentials about photography settings in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about photography settings",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when photography settings is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-143",
  "title": "Log — Astro Observations",
  "folder": "projects",
  "tags": [
   "astro",
   "projects",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Log — Astro Observations",
   "",
   "Purpose: capture the essentials about astro observations in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about astro observations",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when astro observations is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-144",
  "title": "Guide to Weather Log",
  "folder": "health",
  "tags": [
   "weather",
   "health",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Guide to Weather Log",
   "",
   "Purpose: capture the essentials about weather log in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about weather log",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when weather log is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-145",
  "title": "Notes on Bird Sightings",
  "folder": "personal",
  "tags": [
   "bird",
   "personal",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Notes on Bird Sightings",
   "",
   "Purpose: capture the essentials about bird sightings in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about bird sightings",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when bird sightings is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "tpl-146",
  "title": "Plan for Star Chart Notes",
  "folder": "work",
  "tags": [
   "star",
   "work",
   "template"
  ],
  "pinned": false,
  "body": [
   "# Plan for Star Chart Notes",
   "",
   "Purpose: capture the essentials about star chart notes in one place so nothing important is lost.",
   "",
   "- First step: list what you already know about star chart notes",
   "- Second step: note open questions and who can answer them",
   "- Third step: decide the next concrete action and a date for it",
   "",
   "Details to remember: names, dates, prices, links and preferences all belong here, written plainly.",
   "Review this note weekly; archive it when star chart notes is finished or no longer relevant.",
   "",
   "[ ] Follow up",
   "[ ] Share with someone if useful"
  ]
 },
 {
  "id": "prompt-1",
  "title": "Morning prompt: What went well today",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# What went well today",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-2",
  "title": "Evening prompt: What went well today",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# What went well today",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-3",
  "title": "Morning prompt: One thing I learned",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# One thing I learned",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-4",
  "title": "Evening prompt: One thing I learned",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# One thing I learned",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-5",
  "title": "Morning prompt: A small win worth repeating",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A small win worth repeating",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-6",
  "title": "Evening prompt: A small win worth repeating",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A small win worth repeating",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-7",
  "title": "Morning prompt: Something to let go of",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Something to let go of",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-8",
  "title": "Evening prompt: Something to let go of",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Something to let go of",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-9",
  "title": "Morning prompt: Who helped me recently",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Who helped me recently",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-10",
  "title": "Evening prompt: Who helped me recently",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Who helped me recently",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-11",
  "title": "Morning prompt: A place I want to revisit",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A place I want to revisit",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-12",
  "title": "Evening prompt: A place I want to revisit",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A place I want to revisit",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-13",
  "title": "Morning prompt: An idea to test this week",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# An idea to test this week",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-14",
  "title": "Evening prompt: An idea to test this week",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# An idea to test this week",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-15",
  "title": "Morning prompt: A skill to practise",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A skill to practise",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-16",
  "title": "Evening prompt: A skill to practise",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A skill to practise",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-17",
  "title": "Morning prompt: What my future self needs",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# What my future self needs",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-18",
  "title": "Evening prompt: What my future self needs",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# What my future self needs",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-19",
  "title": "Morning prompt: Three things I am grateful for",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Three things I am grateful for",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-20",
  "title": "Evening prompt: Three things I am grateful for",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Three things I am grateful for",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-21",
  "title": "Morning prompt: A hard conversation to prepare",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A hard conversation to prepare",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-22",
  "title": "Evening prompt: A hard conversation to prepare",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A hard conversation to prepare",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-23",
  "title": "Morning prompt: What I would do with a free day",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# What I would do with a free day",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-24",
  "title": "Evening prompt: What I would do with a free day",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# What I would do with a free day",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-25",
  "title": "Morning prompt: A fear to examine calmly",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A fear to examine calmly",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-26",
  "title": "Evening prompt: A fear to examine calmly",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A fear to examine calmly",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-27",
  "title": "Morning prompt: A habit that is working",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A habit that is working",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-28",
  "title": "Evening prompt: A habit that is working",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A habit that is working",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-29",
  "title": "Morning prompt: A habit to change",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# A habit to change",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-30",
  "title": "Evening prompt: A habit to change",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# A habit to change",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-31",
  "title": "Morning prompt: Money decision to review",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Money decision to review",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-32",
  "title": "Evening prompt: Money decision to review",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Money decision to review",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-33",
  "title": "Morning prompt: Health signal to watch",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Health signal to watch",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-34",
  "title": "Evening prompt: Health signal to watch",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Health signal to watch",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-35",
  "title": "Morning prompt: Relationship to nurture",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Relationship to nurture",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-36",
  "title": "Evening prompt: Relationship to nurture",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Relationship to nurture",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-37",
  "title": "Morning prompt: Work priority for tomorrow",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Work priority for tomorrow",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-38",
  "title": "Evening prompt: Work priority for tomorrow",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Work priority for tomorrow",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-39",
  "title": "Morning prompt: Creative spark to chase",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "morning"
  ],
  "pinned": false,
  "body": [
   "# Creative spark to chase",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 },
 {
  "id": "prompt-40",
  "title": "Evening prompt: Creative spark to chase",
  "folder": "personal",
  "tags": [
   "journal",
   "prompt",
   "evening"
  ],
  "pinned": false,
  "body": [
   "# Creative spark to chase",
   "",
   "Write for five minutes without editing. Honesty beats polish here.",
   "Start with the most concrete detail you can remember, then widen out.",
   "End with one sentence beginning: \"Tomorrow I will…\"",
   "",
   "[ ] Re-read next week"
  ]
 }
];
var PENS=[
 {
  "name": "Ink",
  "color": "#1a1a2e"
 },
 {
  "name": "Blue",
  "color": "#2563eb"
 },
 {
  "name": "Red",
  "color": "#dc2626"
 },
 {
  "name": "Green",
  "color": "#16a34a"
 },
 {
  "name": "Orange",
  "color": "#ea580c"
 },
 {
  "name": "Purple",
  "color": "#7c3aed"
 },
 {
  "name": "Pink",
  "color": "#db2777"
 },
 {
  "name": "Teal",
  "color": "#0d9488"
 },
 {
  "name": "Brown",
  "color": "#92400e"
 },
 {
  "name": "Gray",
  "color": "#6b7280"
 },
 {
  "name": "Gold",
  "color": "#ca8a04"
 },
 {
  "name": "Sky",
  "color": "#0284c7"
 }
];
var WIDTHS=[1,2,3,5,8,12,20];
function clone(o){return JSON.parse(JSON.stringify(o));}
function uid(p){return (p||'note')+'-'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e6).toString(36);}
function nowISO(){return new Date().toISOString();}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function folderById(id){for(var i=0;i<FOLDERS.length;i++)if(FOLDERS[i].id===id)return FOLDERS[i];return FOLDERS[0];}
function makeNote(title,folder,body){return{id:uid('note'),title:title||'Untitled note',folder:folder||'personal',body:body||'',tags:[],pinned:false,created:nowISO(),updated:nowISO(),strokes:[],color:folderById(folder).color};}
function seedNotes(){var out=[];for(var i=0;i<6;i++){var t=TEMPLATES[i*7];var n=makeNote(t.title,t.folder,t.body.join('\n'));n.tags=clone(t.tags);n.pinned=!!t.pinned;out.push(n);}return out;}
function wordCount(text){var m=String(text||'').trim().match(/\S+/g);return m?m.length:0;}
function charCount(text){return String(text||'').length;}
function readingMinutes(text){return Math.max(1,Math.round(wordCount(text)/200));}
function excerpt(note,len){var b=String(note.body||'').replace(/[#>*\-\[\]]/g,'').replace(/\s+/g,' ').trim();len=len||90;return b.length>len?b.slice(0,len-1)+'…':b;}
function searchScore(note,q){q=String(q||'').trim().toLowerCase();if(!q)return 1;var score=0;var title=note.title.toLowerCase(),body=String(note.body||'').toLowerCase(),tags=(note.tags||[]).join(' ').toLowerCase();
  q.split(/\s+/).forEach(function(w){if(!w)return;if(title.indexOf(w)===0)score+=12;else if(title.indexOf(w)>=0)score+=8;if(tags.indexOf(w)>=0)score+=5;var idx=body.indexOf(w),c=0;while(idx>=0&&c<5){score+=2;c++;idx=body.indexOf(w,idx+w.length);}});return score;}
function searchNotes(notes,q,folder){var out=notes.filter(function(n){return(!folder||folder==='all'||n.folder===folder)&&searchScore(n,q)>0;});
  return out.sort(function(a,b){if(a.pinned!==b.pinned)return a.pinned?-1:1;var d=searchScore(b,q)-searchScore(a,q);if(d)return d;return String(b.updated).localeCompare(String(a.updated));});}
function folderCounts(notes){var c={all:notes.length,pinned:0};FOLDERS.forEach(function(f){c[f.id]=0;});notes.forEach(function(n){if(c[n.folder]!=null)c[n.folder]++;if(n.pinned)c.pinned++;});return c;}
function sortNotes(notes,mode){var a=notes.slice();if(mode==='title')a.sort(function(x,y){return x.title.localeCompare(y.title);});
  else if(mode==='created')a.sort(function(x,y){return String(y.created).localeCompare(String(x.created));});
  else if(mode==='words')a.sort(function(x,y){return wordCount(y.body)-wordCount(x.body);});
  else a.sort(function(x,y){if(x.pinned!==y.pinned)return x.pinned?-1:1;return String(y.updated).localeCompare(String(x.updated));});return a;}
function allTags(notes){var m={};notes.forEach(function(n){(n.tags||[]).forEach(function(t){m[t]=(m[t]||0)+1;});});
  return Object.keys(m).sort().map(function(t){return{tag:t,count:m[t]};});}
function notesByTag(notes,tag){return notes.filter(function(n){return(n.tags||[]).indexOf(tag)>=0;});}
function duplicateNote(note){var c=clone(note);c.id=uid('note');c.title=note.title+' copy';c.created=nowISO();c.updated=nowISO();return c;}
function togglePin(note){note.pinned=!note.pinned;note.updated=nowISO();return note.pinned;}
function moveToFolder(note,folder){note.folder=folder;note.color=folderById(folder).color;note.updated=nowISO();return note;}
function addTag(note,tag){tag=String(tag||'').trim().toLowerCase().replace(/\s+/g,'-');if(tag&&(note.tags||[]).indexOf(tag)<0){note.tags=note.tags||[];note.tags.push(tag);}return note.tags;}
function removeTag(note,tag){note.tags=(note.tags||[]).filter(function(t){return t!==tag;});return note.tags;}
function checklistStats(body){var total=0,done=0;String(body||'').split('\n').forEach(function(l){if(/^\s*\[ \]/.test(l))total++;else if(/^\s*\[[xX]\]/.test(l)){total++;done++;}});return{total:total,done:done,pct:total?Math.round(done/total*100):0};}
function toggleChecklistLine(body,index){var lines=String(body||'').split('\n'),seen=-1;
  for(var i=0;i<lines.length;i++){if(/^\s*\[[ xX]\]/.test(lines[i])){seen++;if(seen===index){lines[i]=/\[ \]/.test(lines[i])?lines[i].replace('[ ]','[x]'):lines[i].replace(/\[[xX]\]/,'[ ]');break;}}}return lines.join('\n');}
function inlineMd(s){s=esc(s);s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');s=s.replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>');
  s=s.replace(/`([^`]+)`/g,'<code>$1</code>');s=s.replace(/~~([^~]+)~~/g,'<del>$1</del>');s=s.replace(/==([^=]+)==/g,'<mark>$1</mark>');return s;}
function renderMarkdown(body){var lines=String(body||'').split('\n'),html='',inList=false,checkIdx=-1;
  function closeList(){if(inList){html+='</ul>';inList=false;}}
  lines.forEach(function(line){var m;
    if(m=line.match(/^###\s+(.*)/)){closeList();html+='<h3>'+inlineMd(m[1])+'</h3>';}
    else if(m=line.match(/^##\s+(.*)/)){closeList();html+='<h2>'+inlineMd(m[1])+'</h2>';}
    else if(m=line.match(/^#\s+(.*)/)){closeList();html+='<h1>'+inlineMd(m[1])+'</h1>';}
    else if(m=line.match(/^\s*\[([ xX])\]\s*(.*)/)){closeList();checkIdx++;html+='<label class="appsb-check"><input type="checkbox" data-check="'+checkIdx+'"'+(m[1].toLowerCase()==='x'?' checked':'')+'> <span>'+inlineMd(m[2])+'</span></label>';}
    else if(m=line.match(/^\s*[-*]\s+(.*)/)){if(!inList){html+='<ul>';inList=true;}html+='<li>'+inlineMd(m[1])+'</li>';}
    else if(m=line.match(/^\s*\d+[.)]\s+(.*)/)){closeList();html+='<p class="appsb-ol">'+inlineMd(line.trim())+'</p>';}
    else if(m=line.match(/^>\s?(.*)/)){closeList();html+='<blockquote>'+inlineMd(m[1])+'</blockquote>';}
    else if(/^\s*---+\s*$/.test(line)){closeList();html+='<hr>';}
    else if(line.trim()===''){closeList();}
    else{closeList();html+='<p>'+inlineMd(line)+'</p>';}});
  closeList();return html||'<p class="appsb-muted">Nothing here yet.</p>';}
function plainText(note){return note.title+'\n'+'='.repeat(Math.min(60,note.title.length))+'\nFolder: '+folderById(note.folder).name+'\nTags: '+(note.tags||[]).join(', ')+'\nUpdated: '+note.updated+'\n\n'+note.body+'\n';}
function fileNameFor(note){return (note.title||'note').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-').toLowerCase()+'.md';}
function stats(notes){var words=0,strokes=0;notes.forEach(function(n){words+=wordCount(n.body);strokes+=(n.strokes||[]).length;});
  return{notes:notes.length,words:words,pinned:notes.filter(function(n){return n.pinned;}).length,strokes:strokes,tags:allTags(notes).length};}
/* Handwriting stroke model */
function makeStroke(color,width){return{color:color||'#1a1a2e',width:width||3,points:[]};}
function addPoint(stroke,x,y){var p=stroke.points[stroke.points.length-1];if(p&&Math.hypot(p[0]-x,p[1]-y)<1.5)return stroke;stroke.points.push([Math.round(x*10)/10,Math.round(y*10)/10]);return stroke;}
function strokeLength(stroke){var L=0;for(var i=1;i<stroke.points.length;i++)L+=Math.hypot(stroke.points[i][0]-stroke.points[i-1][0],stroke.points[i][1]-stroke.points[i-1][1]);return L;}
function strokeBounds(strokes){if(!strokes.length)return null;var minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  strokes.forEach(function(s){s.points.forEach(function(p){minX=Math.min(minX,p[0]);minY=Math.min(minY,p[1]);maxX=Math.max(maxX,p[0]);maxY=Math.max(maxY,p[1]);});});
  return minX>maxX?null:{minX:minX,minY:minY,maxX:maxX,maxY:maxY,width:maxX-minX,height:maxY-minY};}
function simplifyPoints(points,eps){if(points.length<3)return points.slice();eps=eps||2;var out=[points[0]];
  for(var i=1;i<points.length-1;i++){var a=out[out.length-1],b=points[i];if(Math.hypot(b[0]-a[0],b[1]-a[1])>=eps)out.push(b);}
  out.push(points[points.length-1]);return out;}
function strokeToSvgPath(stroke){if(!stroke.points.length)return'';var d='M'+stroke.points[0][0]+' '+stroke.points[0][1];
  for(var i=1;i<stroke.points.length;i++){var p=stroke.points[i-1],q=stroke.points[i];d+=' Q'+p[0]+' '+p[1]+' '+((p[0]+q[0])/2)+' '+((p[1]+q[1])/2);}return d;}
function strokesToSvg(strokes,w,h){var paths=strokes.map(function(s){return'<path d="'+strokeToSvgPath(s)+'" fill="none" stroke="'+s.color+'" stroke-width="'+s.width+'" stroke-linecap="round"/>';}).join('');
  return'<svg xmlns="http://www.w3.org/2000/svg" width="'+(w||800)+'" height="'+(h||600)+'">'+paths+'</svg>';}
function createHistory(limit){var undoStack=[],redoStack=[];return{
  push:function(state){undoStack.push(clone(state));if(undoStack.length>(limit||50))undoStack.shift();redoStack=[];},
  undo:function(current){if(!undoStack.length)return null;redoStack.push(clone(current));return undoStack.pop();},
  redo:function(current){if(!redoStack.length)return null;undoStack.push(clone(current));return redoStack.pop();},
  canUndo:function(){return undoStack.length>0;},canRedo:function(){return redoStack.length>0;},
  clear:function(){undoStack=[];redoStack=[];}};}
function templateById(id){for(var i=0;i<TEMPLATES.length;i++)if(TEMPLATES[i].id===id)return TEMPLATES[i];return null;}
function noteFromTemplate(id){var t=templateById(id);if(!t)return makeNote('Untitled note','personal','');var n=makeNote(t.title,t.folder,t.body.join('\n'));n.tags=clone(t.tags);return n;}
function suggestTitle(body){var lines=String(body||'').split('\n').filter(function(l){return l.trim();});
  if(!lines.length)return'Untitled note';return lines[0].replace(/^#+\s*/,'').slice(0,60);}
var Module={FOLDERS:FOLDERS,TEMPLATES:TEMPLATES,PENS:PENS,WIDTHS:WIDTHS,makeNote:makeNote,seedNotes:seedNotes,wordCount:wordCount,charCount:charCount,
 readingMinutes:readingMinutes,excerpt:excerpt,searchScore:searchScore,searchNotes:searchNotes,folderCounts:folderCounts,sortNotes:sortNotes,
 allTags:allTags,notesByTag:notesByTag,duplicateNote:duplicateNote,togglePin:togglePin,moveToFolder:moveToFolder,addTag:addTag,removeTag:removeTag,
 checklistStats:checklistStats,toggleChecklistLine:toggleChecklistLine,renderMarkdown:renderMarkdown,plainText:plainText,fileNameFor:fileNameFor,
 stats:stats,makeStroke:makeStroke,addPoint:addPoint,strokeLength:strokeLength,strokeBounds:strokeBounds,simplifyPoints:simplifyPoints,
 strokeToSvgPath:strokeToSvgPath,strokesToSvg:strokesToSvg,createHistory:createHistory,noteFromTemplate:noteFromTemplate,suggestTitle:suggestTitle,folderById:folderById};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function load(ctx){try{var v=ctx&&ctx.storage?ctx.storage.get('notes',null):null;if(v&&v.length)return v;}catch(e){}return seedNotes();}
function save(ctx,notes){try{if(ctx&&ctx.storage)ctx.storage.set('notes',notes);}catch(e){}}
function open(el,ctx){ctx=ctx||{};var notes=load(ctx),folder='all',query='',sortMode='updated',currentId=notes[0]&&notes[0].id,preview=false,showDraw=false;
  var pen=PENS[0].color,penWidth=3,history=createHistory(60);
  el.innerHTML='';var root=h('div','appsb-root appsb-notes');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function current(){for(var i=0;i<notes.length;i++)if(notes[i].id===currentId)return notes[i];return notes[0]||null;}
  function persist(){save(ctx,notes);}
  function renderSide(){side.innerHTML='';var head=h('div','appsb-side-head');head.appendChild(h('h2','appsb-h','📝 Notes'));
    head.appendChild(btn('+ New','appsb-primary',function(){var n=makeNote('Untitled note',folder==='all'||folder==='pinned'?'personal':folder,'# Untitled note\n\n');notes.unshift(n);currentId=n.id;persist();render();}));
    side.appendChild(head);
    var search=h('input','appsb-search');search.placeholder='Search notes, tags…';search.value=query;
    search.addEventListener('input',function(){query=search.value;renderList();});side.appendChild(search);
    var counts=folderCounts(notes),fl=h('div','appsb-folder-list');
    [{id:'all',name:'All Notes',color:'#888'},{id:'pinned',name:'📌 Pinned',color:'#f5c542'}].concat(FOLDERS).forEach(function(f){
      var item=btn('','appsb-folder'+(folder===f.id?' appsb-active':''),function(){folder=f.id;render();});
      var dot=h('span','appsb-dot');dot.style.background=f.color;item.appendChild(dot);
      item.appendChild(h('span','',f.name));item.appendChild(h('span','appsb-count',String(counts[f.id]||0)));fl.appendChild(item);});
    side.appendChild(fl);
    var sortSel=h('select','appsb-select');['updated','created','title','words'].forEach(function(m){var o=h('option','',m);o.value=m;if(m===sortMode)o.selected=true;sortSel.appendChild(o);});
    sortSel.addEventListener('change',function(){sortMode=sortSel.value;renderList();});side.appendChild(sortSel);
    var list=h('div','appsb-note-list');list.id='appsb-note-list';side.appendChild(list);
    var tplBtn=btn('📋 Templates ('+TEMPLATES.length+')','',function(){renderTemplates();});side.appendChild(tplBtn);
    var st=stats(notes);side.appendChild(h('div','appsb-muted appsb-small',st.notes+' notes · '+st.words+' words · '+st.tags+' tags'));
    renderList();}
  function visible(){var base=folder==='pinned'?notes.filter(function(n){return n.pinned;}):notes;
    return sortNotes(searchNotes(base,query,folder==='pinned'?'all':folder),sortMode);}
  function renderList(){var list=side.querySelector('#appsb-note-list');if(!list)return;list.innerHTML='';
    var vis=visible();if(!vis.length)list.appendChild(h('p','appsb-muted','No notes match.'));
    vis.forEach(function(n){var item=h('div','appsb-note-item'+(n.id===currentId?' appsb-active':''));
      item.appendChild(h('div','appsb-note-title',(n.pinned?'📌 ':'')+n.title));
      item.appendChild(h('div','appsb-muted appsb-small',excerpt(n,80)));
      var cs=checklistStats(n.body);
      item.appendChild(h('div','appsb-muted appsb-small',folderById(n.folder).name+' · '+wordCount(n.body)+' words'+(cs.total?' · ☑ '+cs.done+'/'+cs.total:'')+' · '+String(n.updated).slice(0,10)));
      item.addEventListener('click',function(){currentId=n.id;render();});list.appendChild(item);});}
  function renderTemplates(){main.innerHTML='';main.appendChild(h('h2','appsb-h','Templates'));
    var grid=h('div','appsb-grid');
    TEMPLATES.forEach(function(t){var card=h('div','appsb-card');card.appendChild(h('div','appsb-card-title',t.title));
      card.appendChild(h('div','appsb-muted appsb-small',folderById(t.folder).name+' · '+t.tags.join(', ')));
      card.appendChild(btn('Use template','appsb-primary',function(){var n=noteFromTemplate(t.id);notes.unshift(n);currentId=n.id;persist();render();}));
      grid.appendChild(card);});
    main.appendChild(grid);}
  function renderMain(){main.innerHTML='';var n=current();if(!n){main.appendChild(h('p','appsb-muted','Create a note to begin.'));return;}
    var bar=h('div','appsb-toolbar');
    bar.appendChild(btn(n.pinned?'📌 Pinned':'📍 Pin','',function(){togglePin(n);persist();render();}));
    bar.appendChild(btn(preview?'✏️ Edit':'👁 Preview','',function(){preview=!preview;renderMain();}));
    bar.appendChild(btn('✍️ Draw','',function(){showDraw=!showDraw;renderMain();}));
    bar.appendChild(btn('⧉ Duplicate','',function(){var c=duplicateNote(n);notes.unshift(c);currentId=c.id;persist();render();}));
    bar.appendChild(btn('📁 Share to Files','',function(){shareToFiles(n);}));
    bar.appendChild(btn('🗑 Delete','appsb-danger',function(){notes=notes.filter(function(x){return x.id!==n.id;});currentId=notes[0]&&notes[0].id;persist();render();
      if(ctx.notify)ctx.notify('Notes','Deleted “'+n.title+'”');}));
    main.appendChild(bar);
    var title=h('input','appsb-title-input');title.value=n.title;title.placeholder='Title';
    title.addEventListener('input',function(){n.title=title.value;n.updated=nowISO();persist();renderList();});main.appendChild(title);
    var meta=h('div','appsb-meta');
    var fsel=h('select','appsb-select');FOLDERS.forEach(function(f){var o=h('option','',f.name);o.value=f.id;if(f.id===n.folder)o.selected=true;fsel.appendChild(o);});
    fsel.addEventListener('change',function(){moveToFolder(n,fsel.value);persist();render();});meta.appendChild(fsel);
    var tagInput=h('input','appsb-tag-input');tagInput.placeholder='Add tag + Enter';
    tagInput.addEventListener('keydown',function(e){if(e.key==='Enter'){addTag(n,tagInput.value);persist();renderMain();}});meta.appendChild(tagInput);
    (n.tags||[]).forEach(function(t){var chip=btn('#'+t+' ×','appsb-chip',function(){removeTag(n,t);persist();renderMain();});meta.appendChild(chip);});
    meta.appendChild(h('span','appsb-muted appsb-small',wordCount(n.body)+' words · '+readingMinutes(n.body)+' min read'));
    main.appendChild(meta);
    if(preview){var pv=h('div','appsb-preview');pv.innerHTML=renderMarkdown(n.body);
      pv.querySelectorAll('input[data-check]').forEach(function(cb){cb.addEventListener('change',function(){
        n.body=toggleChecklistLine(n.body,Number(cb.getAttribute('data-check')));n.updated=nowISO();persist();renderMain();});});
      main.appendChild(pv);}
    else{var fmt=h('div','appsb-toolbar appsb-fmt');
      [['B','**','**'],['I','*','*'],['H1','# ',''],['H2','## ',''],['• List','- ',''],['☑ Task','[ ] ',''],['> Quote','> ',''],['Code','`','`'],['Highlight','==','==']].forEach(function(f){
        fmt.appendChild(btn(f[0],'appsb-small-btn',function(){insertFormat(f[1],f[2]);}));});
      main.appendChild(fmt);
      var ta=h('textarea','appsb-editor');ta.value=n.body;ta.placeholder='Write here… **bold**, # heading, - list, [ ] task';
      ta.addEventListener('input',function(){n.body=ta.value;n.updated=nowISO();persist();renderList();});
      main.appendChild(ta);
      function insertFormat(pre,post){var s=ta.selectionStart||0,e=ta.selectionEnd||0,sel=ta.value.slice(s,e)||'text';
        ta.value=ta.value.slice(0,s)+pre+sel+post+ta.value.slice(e);n.body=ta.value;n.updated=nowISO();persist();ta.focus();}}
    if(showDraw)renderDraw(n);}
  function renderDraw(n){var wrap=h('div','appsb-draw');var bar=h('div','appsb-toolbar');
    PENS.forEach(function(p){var b=btn('','appsb-pen'+(pen===p.color?' appsb-active':''),function(){pen=p.color;renderMain();});
      b.style.background=p.color;b.title=p.name;bar.appendChild(b);});
    WIDTHS.forEach(function(w){bar.appendChild(btn(w+'px','appsb-small-btn'+(penWidth===w?' appsb-active':''),function(){penWidth=w;renderMain();}));});
    bar.appendChild(btn('↩ Undo','',function(){var prev=history.undo(n.strokes||[]);if(prev){n.strokes=prev;persist();renderMain();}}));
    bar.appendChild(btn('↪ Redo','',function(){var nxt=history.redo(n.strokes||[]);if(nxt){n.strokes=nxt;persist();renderMain();}}));
    bar.appendChild(btn('Clear','appsb-danger',function(){history.push(n.strokes||[]);n.strokes=[];persist();renderMain();}));
    wrap.appendChild(bar);
    var canvas=h('canvas','appsb-canvas');canvas.width=900;canvas.height=420;wrap.appendChild(canvas);
    wrap.appendChild(h('div','appsb-muted appsb-small',(n.strokes||[]).length+' strokes · draw with mouse or touch'));
    main.appendChild(wrap);
    var g=canvas.getContext('2d');function redraw(){g.fillStyle='#fffdf5';g.fillRect(0,0,canvas.width,canvas.height);
      g.strokeStyle='#e8e2cf';for(var y=32;y<canvas.height;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(canvas.width,y);g.stroke();}
      (n.strokes||[]).forEach(function(s){g.strokeStyle=s.color;g.lineWidth=s.width;g.lineCap='round';g.lineJoin='round';g.beginPath();
        s.points.forEach(function(p,i){if(i===0)g.moveTo(p[0],p[1]);else g.lineTo(p[0],p[1]);});g.stroke();});}
    redraw();var drawing=null;
    function pos(e){var r=canvas.getBoundingClientRect();var cx=e.touches?e.touches[0].clientX:e.clientX,cy=e.touches?e.touches[0].clientY:e.clientY;
      return[(cx-r.left)*canvas.width/r.width,(cy-r.top)*canvas.height/r.height];}
    function start(e){e.preventDefault();history.push(n.strokes||[]);drawing=makeStroke(pen,penWidth);var p=pos(e);addPoint(drawing,p[0],p[1]);
      n.strokes=n.strokes||[];n.strokes.push(drawing);redraw();}
    function move(e){if(!drawing)return;e.preventDefault();var p=pos(e);addPoint(drawing,p[0],p[1]);redraw();}
    function end(){if(drawing){drawing.points=simplifyPoints(drawing.points,1.5);drawing=null;n.updated=nowISO();persist();}}
    canvas.addEventListener('mousedown',start);canvas.addEventListener('mousemove',move);
    canvas.addEventListener('mouseup',end);canvas.addEventListener('mouseleave',end);
    canvas.addEventListener('touchstart',start,{passive:false});canvas.addEventListener('touchmove',move,{passive:false});canvas.addEventListener('touchend',end);}
  function shareToFiles(n){var name=fileNameFor(n),content=plainText(n)+(n.strokes&&n.strokes.length?'\n\nHandwriting SVG:\n'+strokesToSvg(n.strokes):'');
    var done=false;
    try{if(ctx.fs&&ctx.fs.write){ctx.fs.write('/Documents/'+name,content);done=true;}
      else if(ctx.fs&&ctx.fs.createFile){ctx.fs.createFile('/Documents',name,content);done=true;}}catch(e){}
    if(!done){try{var shared=ctx.storage?ctx.storage.get('files-shared',[]):[];shared.push({name:name,content:content,from:'notes',at:nowISO()});
      if(ctx.storage)ctx.storage.set('files-shared',shared);done=true;}catch(e){}}
    if(ctx.notify)ctx.notify('Notes',done?'Shared '+name+' to Files':'Could not share note');
    if(done&&ctx.openApp&&confirm('Saved to Files. Open Files now?'))ctx.openApp('files');}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){persist();el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Notes=Module;WBP.registerApp({id:'notes',name:'Notes',icon:'📝',category:'Productivity',open:open});}
})();

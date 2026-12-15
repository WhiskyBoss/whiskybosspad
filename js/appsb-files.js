
(function(){'use strict';
/* WhiskyBossPad Files — VFS browser over ctx.fs (with storage fallback): folders, preview, rename/delete/move, meter, search. */
var SEED_FILES=[
 {
  "path": "/Documents/quarterly-report.md",
  "content": "# Quarterly Report\n\nThis document collects everything about quarterly report.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/meeting-minutes.txt",
  "content": "# Meeting Minutes\n\nThis document collects everything about meeting minutes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/budget-spreadsheet-notes.md",
  "content": "# Budget Spreadsheet Notes\n\nThis document collects everything about budget spreadsheet notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/travel-itinerary.txt",
  "content": "# Travel Itinerary\n\nThis document collects everything about travel itinerary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Downloads/packing-checklist.csv",
  "content": "item,value,note\npacking-0,15,entry 1 for packing checklist\npacking-1,20,entry 2 for packing checklist\npacking-2,25,entry 3 for packing checklist\npacking-3,30,entry 4 for packing checklist\npacking-4,35,entry 5 for packing checklist",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Pictures/recipe-collection.json",
  "content": "{\n  \"title\": \"Recipe Collection\",\n  \"folder\": \"Pictures\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Music/book-review.md",
  "content": "# Book Review\n\nThis document collects everything about book review.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Projects/movie-list.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Movie List</title></head>\n<body><h1>Movie List</h1><p>Notes about movie list.</p></body></html>",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/gift-ideas.md",
  "content": "# Gift Ideas\n\nThis document collects everything about gift ideas.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Archive/home-renovation-plan.txt",
  "content": "# Home Renovation Plan\n\nThis document collects everything about home renovation plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Shared/garden-journal.md",
  "content": "# Garden Journal\n\nThis document collects everything about garden journal.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Documents/workout-plan.txt",
  "content": "# Workout Plan\n\nThis document collects everything about workout plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/study-notes-physics.csv",
  "content": "item,value,note\nstudy-0,39,entry 1 for study notes physics\nstudy-1,52,entry 2 for study notes physics\nstudy-2,65,entry 3 for study notes physics\nstudy-3,78,entry 4 for study notes physics\nstudy-4,91,entry 5 for study notes physics",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/study-notes-history.json",
  "content": "{\n  \"title\": \"Study Notes History\",\n  \"folder\": \"Documents/Personal\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/language-vocabulary.md",
  "content": "# Language Vocabulary\n\nThis document collects everything about language vocabulary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Downloads/code-review-notes.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Code Review Notes</title></head>\n<body><h1>Code Review Notes</h1><p>Notes about code review notes.</p></body></html>",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Pictures/project-proposal.md",
  "content": "# Project Proposal\n\nThis document collects everything about project proposal.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Music/design-brief.txt",
  "content": "# Design Brief\n\nThis document collects everything about design brief.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Projects/user-research.md",
  "content": "# User Research\n\nThis document collects everything about user research.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/marketing-plan.txt",
  "content": "# Marketing Plan\n\nThis document collects everything about marketing plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Archive/sales-forecast.csv",
  "content": "item,value,note\nsales-0,63,entry 1 for sales forecast\nsales-1,84,entry 2 for sales forecast\nsales-2,105,entry 3 for sales forecast\nsales-3,126,entry 4 for sales forecast\nsales-4,147,entry 5 for sales forecast",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Shared/inventory-list.json",
  "content": "{\n  \"title\": \"Inventory List\",\n  \"folder\": \"Shared\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Documents/tax-checklist.md",
  "content": "# Tax Checklist\n\nThis document collects everything about tax checklist.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/insurance-summary.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Insurance Summary</title></head>\n<body><h1>Insurance Summary</h1><p>Notes about insurance summary.</p></body></html>",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/medical-records-summary.md",
  "content": "# Medical Records Summary\n\nThis document collects everything about medical records summary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/pet-vaccination-record.txt",
  "content": "# Pet Vaccination Record\n\nThis document collects everything about pet vaccination record.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Downloads/car-maintenance-log.md",
  "content": "# Car Maintenance Log\n\nThis document collects everything about car maintenance log.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Pictures/apartment-lease-notes.txt",
  "content": "# Apartment Lease Notes\n\nThis document collects everything about apartment lease notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Music/moving-checklist.csv",
  "content": "item,value,note\nmoving-0,87,entry 1 for moving checklist\nmoving-1,116,entry 2 for moving checklist\nmoving-2,145,entry 3 for moving checklist\nmoving-3,174,entry 4 for moving checklist\nmoving-4,203,entry 5 for moving checklist",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Projects/wedding-budget.json",
  "content": "{\n  \"title\": \"Wedding Budget\",\n  \"folder\": \"Projects\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/birthday-party-plan.md",
  "content": "# Birthday Party Plan\n\nThis document collects everything about birthday party plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Archive/holiday-card-list.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Holiday Card List</title></head>\n<body><h1>Holiday Card List</h1><p>Notes about holiday card list.</p></body></html>",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Shared/photo-captions.md",
  "content": "# Photo Captions\n\nThis document collects everything about photo captions.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Documents/blog-draft.txt",
  "content": "# Blog Draft\n\nThis document collects everything about blog draft.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/short-story-draft.md",
  "content": "# Short Story Draft\n\nThis document collects everything about short story draft.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/poem-collection.txt",
  "content": "# Poem Collection\n\nThis document collects everything about poem collection.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/song-lyrics.csv",
  "content": "item,value,note\nsong-0,111,entry 1 for song lyrics\nsong-1,148,entry 2 for song lyrics\nsong-2,185,entry 3 for song lyrics\nsong-3,222,entry 4 for song lyrics\nsong-4,259,entry 5 for song lyrics",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Downloads/guitar-chords.json",
  "content": "{\n  \"title\": \"Guitar Chords\",\n  \"folder\": \"Downloads\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Pictures/piano-practice-log.md",
  "content": "# Piano Practice Log\n\nThis document collects everything about piano practice log.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Music/chess-openings.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Chess Openings</title></head>\n<body><h1>Chess Openings</h1><p>Notes about chess openings.</p></body></html>",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Projects/board-game-rules-summary.md",
  "content": "# Board Game Rules Summary\n\nThis document collects everything about board game rules summary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/whisky-tasting-notes.txt",
  "content": "# Whisky Tasting Notes\n\nThis document collects everything about whisky tasting notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Archive/coffee-brewing-log.md",
  "content": "# Coffee Brewing Log\n\nThis document collects everything about coffee brewing log.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Shared/tea-tasting-notes.txt",
  "content": "# Tea Tasting Notes\n\nThis document collects everything about tea tasting notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Documents/wine-cellar-list.csv",
  "content": "item,value,note\nwine-0,135,entry 1 for wine cellar list\nwine-1,180,entry 2 for wine cellar list\nwine-2,225,entry 3 for wine cellar list\nwine-3,270,entry 4 for wine cellar list\nwine-4,315,entry 5 for wine cellar list",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/cocktail-recipes.json",
  "content": "{\n  \"title\": \"Cocktail Recipes\",\n  \"folder\": \"Documents/Work\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/baking-experiments.md",
  "content": "# Baking Experiments\n\nThis document collects everything about baking experiments.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/fermentation-log.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Fermentation Log</title></head>\n<body><h1>Fermentation Log</h1><p>Notes about fermentation log.</p></body></html>",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Downloads/hiking-trail-notes.md",
  "content": "# Hiking Trail Notes\n\nThis document collects everything about hiking trail notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Pictures/camping-gear-list.txt",
  "content": "# Camping Gear List\n\nThis document collects everything about camping gear list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Music/bird-watching-log.md",
  "content": "# Bird Watching Log\n\nThis document collects everything about bird watching log.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Projects/astronomy-observations.txt",
  "content": "# Astronomy Observations\n\nThis document collects everything about astronomy observations.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/weather-diary.csv",
  "content": "item,value,note\nweather-0,159,entry 1 for weather diary\nweather-1,212,entry 2 for weather diary\nweather-2,265,entry 3 for weather diary\nweather-3,318,entry 4 for weather diary\nweather-4,371,entry 5 for weather diary",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Archive/dream-journal.json",
  "content": "{\n  \"title\": \"Dream Journal\",\n  \"folder\": \"Archive\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Shared/gratitude-journal.md",
  "content": "# Gratitude Journal\n\nThis document collects everything about gratitude journal.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Documents/habit-tracker-export.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Habit Tracker Export</title></head>\n<body><h1>Habit Tracker Export</h1><p>Notes about habit tracker export.</p></body></html>",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/reading-list.md",
  "content": "# Reading List\n\nThis document collects everything about reading list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/podcast-notes.txt",
  "content": "# Podcast Notes\n\nThis document collects everything about podcast notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/lecture-transcript.md",
  "content": "# Lecture Transcript\n\nThis document collects everything about lecture transcript.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Downloads/course-syllabus.txt",
  "content": "# Course Syllabus\n\nThis document collects everything about course syllabus.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Pictures/exam-schedule.csv",
  "content": "item,value,note\nexam-0,183,entry 1 for exam schedule\nexam-1,244,entry 2 for exam schedule\nexam-2,305,entry 3 for exam schedule\nexam-3,366,entry 4 for exam schedule\nexam-4,427,entry 5 for exam schedule",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Music/thesis-outline.json",
  "content": "{\n  \"title\": \"Thesis Outline\",\n  \"folder\": \"Music\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Projects/research-bibliography.md",
  "content": "# Research Bibliography\n\nThis document collects everything about research bibliography.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/experiment-results.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Experiment Results</title></head>\n<body><h1>Experiment Results</h1><p>Notes about experiment results.</p></body></html>",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Archive/lab-safety-checklist.md",
  "content": "# Lab Safety Checklist\n\nThis document collects everything about lab safety checklist.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Shared/equipment-manual-summary.txt",
  "content": "# Equipment Manual Summary\n\nThis document collects everything about equipment manual summary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Documents/software-license-keys-note.md",
  "content": "# Software License Keys Note\n\nThis document collects everything about software license keys note.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/backup-strategy.txt",
  "content": "# Backup Strategy\n\nThis document collects everything about backup strategy.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/password-manager-export-note.csv",
  "content": "item,value,note\npassword-0,207,entry 1 for password manager export note\npassword-1,276,entry 2 for password manager export note\npassword-2,345,entry 3 for password manager export note\npassword-3,414,entry 4 for password manager export note\npassword-4,483,entry 5 for password manager export note",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/network-diagram-notes.json",
  "content": "{\n  \"title\": \"Network Diagram Notes\",\n  \"folder\": \"Documents/Study\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Downloads/server-config-notes.md",
  "content": "# Server Config Notes\n\nThis document collects everything about server config notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Pictures/database-schema.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Database Schema</title></head>\n<body><h1>Database Schema</h1><p>Notes about database schema.</p></body></html>",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Music/api-documentation.md",
  "content": "# Api Documentation\n\nThis document collects everything about api documentation.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Projects/release-notes.txt",
  "content": "# Release Notes\n\nThis document collects everything about release notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/bug-report.md",
  "content": "# Bug Report\n\nThis document collects everything about bug report.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Archive/feature-wishlist.txt",
  "content": "# Feature Wishlist\n\nThis document collects everything about feature wishlist.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Shared/roadmap-draft.csv",
  "content": "item,value,note\nroadmap-0,231,entry 1 for roadmap draft\nroadmap-1,308,entry 2 for roadmap draft\nroadmap-2,385,entry 3 for roadmap draft\nroadmap-3,462,entry 4 for roadmap draft\nroadmap-4,539,entry 5 for roadmap draft",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Documents/team-roster.json",
  "content": "{\n  \"title\": \"Team Roster\",\n  \"folder\": \"Documents\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/onboarding-guide.md",
  "content": "# Onboarding Guide\n\nThis document collects everything about onboarding guide.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/training-materials.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Training Materials</title></head>\n<body><h1>Training Materials</h1><p>Notes about training materials.</p></body></html>",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/presentation-outline.md",
  "content": "# Presentation Outline\n\nThis document collects everything about presentation outline.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Downloads/speech-draft.txt",
  "content": "# Speech Draft\n\nThis document collects everything about speech draft.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Pictures/letter-to-landlord.md",
  "content": "# Letter To Landlord\n\nThis document collects everything about letter to landlord.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Music/letter-to-bank.txt",
  "content": "# Letter To Bank\n\nThis document collects everything about letter to bank.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Projects/complaint-draft.csv",
  "content": "item,value,note\ncomplaint-0,255,entry 1 for complaint draft\ncomplaint-1,340,entry 2 for complaint draft\ncomplaint-2,425,entry 3 for complaint draft\ncomplaint-3,510,entry 4 for complaint draft\ncomplaint-4,595,entry 5 for complaint draft",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/thank-you-notes.json",
  "content": "{\n  \"title\": \"Thank You Notes\",\n  \"folder\": \"Projects/whiskybosspad\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Archive/invitation-list.md",
  "content": "# Invitation List\n\nThis document collects everything about invitation list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Shared/address-book-export.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Address Book Export</title></head>\n<body><h1>Address Book Export</h1><p>Notes about address book export.</p></body></html>",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Documents/calendar-export.md",
  "content": "# Calendar Export\n\nThis document collects everything about calendar export.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/contacts-backup.txt",
  "content": "# Contacts Backup\n\nThis document collects everything about contacts backup.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/bookmark-export.md",
  "content": "# Bookmark Export\n\nThis document collects everything about bookmark export.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/browser-history-summary.txt",
  "content": "# Browser History Summary\n\nThis document collects everything about browser history summary.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Downloads/download-log.csv",
  "content": "item,value,note\ndownload-0,279,entry 1 for download log\ndownload-1,372,entry 2 for download log\ndownload-2,465,entry 3 for download log\ndownload-3,558,entry 4 for download log\ndownload-4,651,entry 5 for download log",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Pictures/invoice-2026-01.json",
  "content": "{\n  \"title\": \"Invoice 2026-01\",\n  \"folder\": \"Pictures\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Music/invoice-2026-02.md",
  "content": "# Invoice 2026-02\n\nThis document collects everything about invoice 2026-02.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Projects/receipt-collection.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Receipt Collection</title></head>\n<body><h1>Receipt Collection</h1><p>Notes about receipt collection.</p></body></html>",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/warranty-cards.md",
  "content": "# Warranty Cards\n\nThis document collects everything about warranty cards.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Archive/product-manuals-list.txt",
  "content": "# Product Manuals List\n\nThis document collects everything about product manuals list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Shared/serial-numbers.md",
  "content": "# Serial Numbers\n\nThis document collects everything about serial numbers.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Documents/subscription-list.txt",
  "content": "# Subscription List\n\nThis document collects everything about subscription list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/membership-cards.csv",
  "content": "item,value,note\nmembership-0,303,entry 1 for membership cards\nmembership-1,404,entry 2 for membership cards\nmembership-2,505,entry 3 for membership cards\nmembership-3,606,entry 4 for membership cards\nmembership-4,707,entry 5 for membership cards",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/loyalty-programs.json",
  "content": "{\n  \"title\": \"Loyalty Programs\",\n  \"folder\": \"Documents/Personal\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/frequent-flyer-numbers.md",
  "content": "# Frequent Flyer Numbers\n\nThis document collects everything about frequent flyer numbers.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Downloads/hotel-reservations.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Hotel Reservations</title></head>\n<body><h1>Hotel Reservations</h1><p>Notes about hotel reservations.</p></body></html>",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Pictures/flight-bookings.md",
  "content": "# Flight Bookings\n\nThis document collects everything about flight bookings.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Music/train-tickets.txt",
  "content": "# Train Tickets\n\nThis document collects everything about train tickets.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Projects/concert-tickets.md",
  "content": "# Concert Tickets\n\nThis document collects everything about concert tickets.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/museum-passes.txt",
  "content": "# Museum Passes\n\nThis document collects everything about museum passes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Archive/library-loans.csv",
  "content": "item,value,note\nlibrary-0,327,entry 1 for library loans\nlibrary-1,436,entry 2 for library loans\nlibrary-2,545,entry 3 for library loans\nlibrary-3,654,entry 4 for library loans\nlibrary-4,763,entry 5 for library loans",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Shared/book-club-schedule.json",
  "content": "{\n  \"title\": \"Book Club Schedule\",\n  \"folder\": \"Shared\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Documents/volunteer-schedule.md",
  "content": "# Volunteer Schedule\n\nThis document collects everything about volunteer schedule.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/community-newsletter.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Community Newsletter</title></head>\n<body><h1>Community Newsletter</h1><p>Notes about community newsletter.</p></body></html>",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/neighborhood-guide.md",
  "content": "# Neighborhood Guide\n\nThis document collects everything about neighborhood guide.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/restaurant-reviews.txt",
  "content": "# Restaurant Reviews\n\nThis document collects everything about restaurant reviews.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Downloads/cafe-reviews.md",
  "content": "# Cafe Reviews\n\nThis document collects everything about cafe reviews.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Pictures/bakery-reviews.txt",
  "content": "# Bakery Reviews\n\nThis document collects everything about bakery reviews.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Music/market-shopping-list.csv",
  "content": "item,value,note\nmarket-0,351,entry 1 for market shopping list\nmarket-1,468,entry 2 for market shopping list\nmarket-2,585,entry 3 for market shopping list\nmarket-3,702,entry 4 for market shopping list\nmarket-4,819,entry 5 for market shopping list",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Projects/pantry-inventory.json",
  "content": "{\n  \"title\": \"Pantry Inventory\",\n  \"folder\": \"Projects\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/freezer-inventory.md",
  "content": "# Freezer Inventory\n\nThis document collects everything about freezer inventory.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Archive/spice-collection.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Spice Collection</title></head>\n<body><h1>Spice Collection</h1><p>Notes about spice collection.</p></body></html>",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Shared/kitchen-equipment.md",
  "content": "# Kitchen Equipment\n\nThis document collects everything about kitchen equipment.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Documents/tool-inventory.txt",
  "content": "# Tool Inventory\n\nThis document collects everything about tool inventory.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/paint-color-codes.md",
  "content": "# Paint Color Codes\n\nThis document collects everything about paint color codes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/furniture-measurements.txt",
  "content": "# Furniture Measurements\n\nThis document collects everything about furniture measurements.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/floor-plan-notes.csv",
  "content": "item,value,note\nfloor-0,375,entry 1 for floor plan notes\nfloor-1,500,entry 2 for floor plan notes\nfloor-2,625,entry 3 for floor plan notes\nfloor-3,750,entry 4 for floor plan notes\nfloor-4,875,entry 5 for floor plan notes",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Downloads/plant-care-schedule.json",
  "content": "{\n  \"title\": \"Plant Care Schedule\",\n  \"folder\": \"Downloads\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Pictures/seed-starting-calendar.md",
  "content": "# Seed Starting Calendar\n\nThis document collects everything about seed starting calendar.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Music/compost-log.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Compost Log</title></head>\n<body><h1>Compost Log</h1><p>Notes about compost log.</p></body></html>",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Projects/rain-barrel-notes.md",
  "content": "# Rain Barrel Notes\n\nThis document collects everything about rain barrel notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/solar-panel-readings.txt",
  "content": "# Solar Panel Readings\n\nThis document collects everything about solar panel readings.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Archive/electricity-usage.md",
  "content": "# Electricity Usage\n\nThis document collects everything about electricity usage.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Shared/water-usage.txt",
  "content": "# Water Usage\n\nThis document collects everything about water usage.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Documents/internet-speed-tests.csv",
  "content": "item,value,note\ninternet-0,399,entry 1 for internet speed tests\ninternet-1,532,entry 2 for internet speed tests\ninternet-2,665,entry 3 for internet speed tests\ninternet-3,798,entry 4 for internet speed tests\ninternet-4,931,entry 5 for internet speed tests",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/phone-backup-log.json",
  "content": "{\n  \"title\": \"Phone Backup Log\",\n  \"folder\": \"Documents/Work\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/photo-backup-log.md",
  "content": "# Photo Backup Log\n\nThis document collects everything about photo backup log.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/video-project-notes.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Video Project Notes</title></head>\n<body><h1>Video Project Notes</h1><p>Notes about video project notes.</p></body></html>",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Downloads/audio-recordings-list.md",
  "content": "# Audio Recordings List\n\nThis document collects everything about audio recordings list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Pictures/podcast-episode-plan.txt",
  "content": "# Podcast Episode Plan\n\nThis document collects everything about podcast episode plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Music/youtube-ideas.md",
  "content": "# Youtube Ideas\n\nThis document collects everything about youtube ideas.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Projects/stream-schedule.txt",
  "content": "# Stream Schedule\n\nThis document collects everything about stream schedule.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/game-save-notes.csv",
  "content": "item,value,note\ngame-0,423,entry 1 for game save notes\ngame-1,564,entry 2 for game save notes\ngame-2,705,entry 3 for game save notes\ngame-3,846,entry 4 for game save notes\ngame-4,987,entry 5 for game save notes",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Archive/mod-list.json",
  "content": "{\n  \"title\": \"Mod List\",\n  \"folder\": \"Archive\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Shared/character-sheets.md",
  "content": "# Character Sheets\n\nThis document collects everything about character sheets.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Documents/world-building-bible.html",
  "content": "<!DOCTYPE html>\n<html><head><title>World Building Bible</title></head>\n<body><h1>World Building Bible</h1><p>Notes about world building bible.</p></body></html>",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/map-annotations.md",
  "content": "# Map Annotations\n\nThis document collects everything about map annotations.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/timeline-draft.txt",
  "content": "# Timeline Draft\n\nThis document collects everything about timeline draft.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/family-tree-notes.md",
  "content": "# Family Tree Notes\n\nThis document collects everything about family tree notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Downloads/oral-history-transcript.txt",
  "content": "# Oral History Transcript\n\nThis document collects everything about oral history transcript.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Pictures/childhood-memories.csv",
  "content": "item,value,note\nchildhood-0,447,entry 1 for childhood memories\nchildhood-1,596,entry 2 for childhood memories\nchildhood-2,745,entry 3 for childhood memories\nchildhood-3,894,entry 4 for childhood memories\nchildhood-4,1043,entry 5 for childhood memories",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Music/future-letter.json",
  "content": "{\n  \"title\": \"Future Letter\",\n  \"folder\": \"Music\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-15T09:00:00.000Z"
 },
 {
  "path": "/Projects/bucket-list.md",
  "content": "# Bucket List\n\nThis document collects everything about bucket list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-01T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/wish-list.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Wish List</title></head>\n<body><h1>Wish List</h1><p>Notes about wish list.</p></body></html>",
  "modified": "2026-12-02T09:00:00.000Z"
 },
 {
  "path": "/Archive/donation-receipts.md",
  "content": "# Donation Receipts\n\nThis document collects everything about donation receipts.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-03T09:00:00.000Z"
 },
 {
  "path": "/Shared/charity-list.txt",
  "content": "# Charity List\n\nThis document collects everything about charity list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-04T09:00:00.000Z"
 },
 {
  "path": "/Documents/mentor-meeting-notes.md",
  "content": "# Mentor Meeting Notes\n\nThis document collects everything about mentor meeting notes.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-05T09:00:00.000Z"
 },
 {
  "path": "/Documents/Work/career-plan.txt",
  "content": "# Career Plan\n\nThis document collects everything about career plan.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-06T09:00:00.000Z"
 },
 {
  "path": "/Documents/Personal/resume-draft.csv",
  "content": "item,value,note\nresume-0,471,entry 1 for resume draft\nresume-1,628,entry 2 for resume draft\nresume-2,785,entry 3 for resume draft\nresume-3,942,entry 4 for resume draft\nresume-4,1099,entry 5 for resume draft",
  "modified": "2026-12-07T09:00:00.000Z"
 },
 {
  "path": "/Documents/Study/cover-letter-draft.json",
  "content": "{\n  \"title\": \"Cover Letter Draft\",\n  \"folder\": \"Documents/Study\",\n  \"items\": [\n    \"item-1\",\n    \"item-2\",\n    \"item-3\",\n    \"item-4\"\n  ],\n  \"updated\": \"2026-12-15\"\n}",
  "modified": "2026-12-08T09:00:00.000Z"
 },
 {
  "path": "/Downloads/portfolio-list.md",
  "content": "# Portfolio List\n\nThis document collects everything about portfolio list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-09T09:00:00.000Z"
 },
 {
  "path": "/Pictures/reference-letters.html",
  "content": "<!DOCTYPE html>\n<html><head><title>Reference Letters</title></head>\n<body><h1>Reference Letters</h1><p>Notes about reference letters.</p></body></html>",
  "modified": "2026-12-10T09:00:00.000Z"
 },
 {
  "path": "/Music/certificate-list.md",
  "content": "# Certificate List\n\nThis document collects everything about certificate list.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-11T09:00:00.000Z"
 },
 {
  "path": "/Projects/course-completions.txt",
  "content": "# Course Completions\n\nThis document collects everything about course completions.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-12T09:00:00.000Z"
 },
 {
  "path": "/Projects/whiskybosspad/skill-inventory.md",
  "content": "# Skill Inventory\n\nThis document collects everything about skill inventory.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-13T09:00:00.000Z"
 },
 {
  "path": "/Archive/language-test-scores.txt",
  "content": "# Language Test Scores\n\nThis document collects everything about language test scores.\n\n- Key point one: start with the essentials\n- Key point two: note dates, names and numbers\n- Key point three: review monthly and archive when done\n\nLast reviewed on WhiskyBossPad Files.",
  "modified": "2026-12-14T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/quarterly-report-2024.md",
  "content": "# Quarterly Report (2024 archive)\n\nArchived snapshot of quarterly report from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/quarterly-report-2025.md",
  "content": "# Quarterly Report (2025 archive)\n\nArchived snapshot of quarterly report from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/meeting-minutes-2024.md",
  "content": "# Meeting Minutes (2024 archive)\n\nArchived snapshot of meeting minutes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/meeting-minutes-2025.md",
  "content": "# Meeting Minutes (2025 archive)\n\nArchived snapshot of meeting minutes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/budget-spreadsheet-notes-2024.md",
  "content": "# Budget Spreadsheet Notes (2024 archive)\n\nArchived snapshot of budget spreadsheet notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/budget-spreadsheet-notes-2025.md",
  "content": "# Budget Spreadsheet Notes (2025 archive)\n\nArchived snapshot of budget spreadsheet notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/travel-itinerary-2024.md",
  "content": "# Travel Itinerary (2024 archive)\n\nArchived snapshot of travel itinerary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/travel-itinerary-2025.md",
  "content": "# Travel Itinerary (2025 archive)\n\nArchived snapshot of travel itinerary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/packing-checklist-2024.md",
  "content": "# Packing Checklist (2024 archive)\n\nArchived snapshot of packing checklist from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/packing-checklist-2025.md",
  "content": "# Packing Checklist (2025 archive)\n\nArchived snapshot of packing checklist from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/recipe-collection-2024.md",
  "content": "# Recipe Collection (2024 archive)\n\nArchived snapshot of recipe collection from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/recipe-collection-2025.md",
  "content": "# Recipe Collection (2025 archive)\n\nArchived snapshot of recipe collection from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/book-review-2024.md",
  "content": "# Book Review (2024 archive)\n\nArchived snapshot of book review from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/book-review-2025.md",
  "content": "# Book Review (2025 archive)\n\nArchived snapshot of book review from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/movie-list-2024.md",
  "content": "# Movie List (2024 archive)\n\nArchived snapshot of movie list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/movie-list-2025.md",
  "content": "# Movie List (2025 archive)\n\nArchived snapshot of movie list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/gift-ideas-2024.md",
  "content": "# Gift Ideas (2024 archive)\n\nArchived snapshot of gift ideas from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/gift-ideas-2025.md",
  "content": "# Gift Ideas (2025 archive)\n\nArchived snapshot of gift ideas from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/home-renovation-plan-2024.md",
  "content": "# Home Renovation Plan (2024 archive)\n\nArchived snapshot of home renovation plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/home-renovation-plan-2025.md",
  "content": "# Home Renovation Plan (2025 archive)\n\nArchived snapshot of home renovation plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/garden-journal-2024.md",
  "content": "# Garden Journal (2024 archive)\n\nArchived snapshot of garden journal from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/garden-journal-2025.md",
  "content": "# Garden Journal (2025 archive)\n\nArchived snapshot of garden journal from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/workout-plan-2024.md",
  "content": "# Workout Plan (2024 archive)\n\nArchived snapshot of workout plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/workout-plan-2025.md",
  "content": "# Workout Plan (2025 archive)\n\nArchived snapshot of workout plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/study-notes-physics-2024.md",
  "content": "# Study Notes Physics (2024 archive)\n\nArchived snapshot of study notes physics from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/study-notes-physics-2025.md",
  "content": "# Study Notes Physics (2025 archive)\n\nArchived snapshot of study notes physics from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/study-notes-history-2024.md",
  "content": "# Study Notes History (2024 archive)\n\nArchived snapshot of study notes history from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/study-notes-history-2025.md",
  "content": "# Study Notes History (2025 archive)\n\nArchived snapshot of study notes history from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/language-vocabulary-2024.md",
  "content": "# Language Vocabulary (2024 archive)\n\nArchived snapshot of language vocabulary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/language-vocabulary-2025.md",
  "content": "# Language Vocabulary (2025 archive)\n\nArchived snapshot of language vocabulary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/code-review-notes-2024.md",
  "content": "# Code Review Notes (2024 archive)\n\nArchived snapshot of code review notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/code-review-notes-2025.md",
  "content": "# Code Review Notes (2025 archive)\n\nArchived snapshot of code review notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/project-proposal-2024.md",
  "content": "# Project Proposal (2024 archive)\n\nArchived snapshot of project proposal from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/project-proposal-2025.md",
  "content": "# Project Proposal (2025 archive)\n\nArchived snapshot of project proposal from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/design-brief-2024.md",
  "content": "# Design Brief (2024 archive)\n\nArchived snapshot of design brief from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/design-brief-2025.md",
  "content": "# Design Brief (2025 archive)\n\nArchived snapshot of design brief from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/user-research-2024.md",
  "content": "# User Research (2024 archive)\n\nArchived snapshot of user research from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/user-research-2025.md",
  "content": "# User Research (2025 archive)\n\nArchived snapshot of user research from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/marketing-plan-2024.md",
  "content": "# Marketing Plan (2024 archive)\n\nArchived snapshot of marketing plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/marketing-plan-2025.md",
  "content": "# Marketing Plan (2025 archive)\n\nArchived snapshot of marketing plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/sales-forecast-2024.md",
  "content": "# Sales Forecast (2024 archive)\n\nArchived snapshot of sales forecast from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/sales-forecast-2025.md",
  "content": "# Sales Forecast (2025 archive)\n\nArchived snapshot of sales forecast from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/inventory-list-2024.md",
  "content": "# Inventory List (2024 archive)\n\nArchived snapshot of inventory list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/inventory-list-2025.md",
  "content": "# Inventory List (2025 archive)\n\nArchived snapshot of inventory list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/tax-checklist-2024.md",
  "content": "# Tax Checklist (2024 archive)\n\nArchived snapshot of tax checklist from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/tax-checklist-2025.md",
  "content": "# Tax Checklist (2025 archive)\n\nArchived snapshot of tax checklist from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/insurance-summary-2024.md",
  "content": "# Insurance Summary (2024 archive)\n\nArchived snapshot of insurance summary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/insurance-summary-2025.md",
  "content": "# Insurance Summary (2025 archive)\n\nArchived snapshot of insurance summary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/medical-records-summary-2024.md",
  "content": "# Medical Records Summary (2024 archive)\n\nArchived snapshot of medical records summary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/medical-records-summary-2025.md",
  "content": "# Medical Records Summary (2025 archive)\n\nArchived snapshot of medical records summary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/pet-vaccination-record-2024.md",
  "content": "# Pet Vaccination Record (2024 archive)\n\nArchived snapshot of pet vaccination record from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/pet-vaccination-record-2025.md",
  "content": "# Pet Vaccination Record (2025 archive)\n\nArchived snapshot of pet vaccination record from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/car-maintenance-log-2024.md",
  "content": "# Car Maintenance Log (2024 archive)\n\nArchived snapshot of car maintenance log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/car-maintenance-log-2025.md",
  "content": "# Car Maintenance Log (2025 archive)\n\nArchived snapshot of car maintenance log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/apartment-lease-notes-2024.md",
  "content": "# Apartment Lease Notes (2024 archive)\n\nArchived snapshot of apartment lease notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/apartment-lease-notes-2025.md",
  "content": "# Apartment Lease Notes (2025 archive)\n\nArchived snapshot of apartment lease notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/moving-checklist-2024.md",
  "content": "# Moving Checklist (2024 archive)\n\nArchived snapshot of moving checklist from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/moving-checklist-2025.md",
  "content": "# Moving Checklist (2025 archive)\n\nArchived snapshot of moving checklist from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/wedding-budget-2024.md",
  "content": "# Wedding Budget (2024 archive)\n\nArchived snapshot of wedding budget from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/wedding-budget-2025.md",
  "content": "# Wedding Budget (2025 archive)\n\nArchived snapshot of wedding budget from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/birthday-party-plan-2024.md",
  "content": "# Birthday Party Plan (2024 archive)\n\nArchived snapshot of birthday party plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/birthday-party-plan-2025.md",
  "content": "# Birthday Party Plan (2025 archive)\n\nArchived snapshot of birthday party plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/holiday-card-list-2024.md",
  "content": "# Holiday Card List (2024 archive)\n\nArchived snapshot of holiday card list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/holiday-card-list-2025.md",
  "content": "# Holiday Card List (2025 archive)\n\nArchived snapshot of holiday card list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/photo-captions-2024.md",
  "content": "# Photo Captions (2024 archive)\n\nArchived snapshot of photo captions from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/photo-captions-2025.md",
  "content": "# Photo Captions (2025 archive)\n\nArchived snapshot of photo captions from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/blog-draft-2024.md",
  "content": "# Blog Draft (2024 archive)\n\nArchived snapshot of blog draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/blog-draft-2025.md",
  "content": "# Blog Draft (2025 archive)\n\nArchived snapshot of blog draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/short-story-draft-2024.md",
  "content": "# Short Story Draft (2024 archive)\n\nArchived snapshot of short story draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/short-story-draft-2025.md",
  "content": "# Short Story Draft (2025 archive)\n\nArchived snapshot of short story draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/poem-collection-2024.md",
  "content": "# Poem Collection (2024 archive)\n\nArchived snapshot of poem collection from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/poem-collection-2025.md",
  "content": "# Poem Collection (2025 archive)\n\nArchived snapshot of poem collection from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/song-lyrics-2024.md",
  "content": "# Song Lyrics (2024 archive)\n\nArchived snapshot of song lyrics from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/song-lyrics-2025.md",
  "content": "# Song Lyrics (2025 archive)\n\nArchived snapshot of song lyrics from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/guitar-chords-2024.md",
  "content": "# Guitar Chords (2024 archive)\n\nArchived snapshot of guitar chords from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/guitar-chords-2025.md",
  "content": "# Guitar Chords (2025 archive)\n\nArchived snapshot of guitar chords from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/piano-practice-log-2024.md",
  "content": "# Piano Practice Log (2024 archive)\n\nArchived snapshot of piano practice log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/piano-practice-log-2025.md",
  "content": "# Piano Practice Log (2025 archive)\n\nArchived snapshot of piano practice log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/chess-openings-2024.md",
  "content": "# Chess Openings (2024 archive)\n\nArchived snapshot of chess openings from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/chess-openings-2025.md",
  "content": "# Chess Openings (2025 archive)\n\nArchived snapshot of chess openings from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/board-game-rules-summary-2024.md",
  "content": "# Board Game Rules Summary (2024 archive)\n\nArchived snapshot of board game rules summary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/board-game-rules-summary-2025.md",
  "content": "# Board Game Rules Summary (2025 archive)\n\nArchived snapshot of board game rules summary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/whisky-tasting-notes-2024.md",
  "content": "# Whisky Tasting Notes (2024 archive)\n\nArchived snapshot of whisky tasting notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/whisky-tasting-notes-2025.md",
  "content": "# Whisky Tasting Notes (2025 archive)\n\nArchived snapshot of whisky tasting notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/coffee-brewing-log-2024.md",
  "content": "# Coffee Brewing Log (2024 archive)\n\nArchived snapshot of coffee brewing log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/coffee-brewing-log-2025.md",
  "content": "# Coffee Brewing Log (2025 archive)\n\nArchived snapshot of coffee brewing log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/tea-tasting-notes-2024.md",
  "content": "# Tea Tasting Notes (2024 archive)\n\nArchived snapshot of tea tasting notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/tea-tasting-notes-2025.md",
  "content": "# Tea Tasting Notes (2025 archive)\n\nArchived snapshot of tea tasting notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/wine-cellar-list-2024.md",
  "content": "# Wine Cellar List (2024 archive)\n\nArchived snapshot of wine cellar list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/wine-cellar-list-2025.md",
  "content": "# Wine Cellar List (2025 archive)\n\nArchived snapshot of wine cellar list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/cocktail-recipes-2024.md",
  "content": "# Cocktail Recipes (2024 archive)\n\nArchived snapshot of cocktail recipes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/cocktail-recipes-2025.md",
  "content": "# Cocktail Recipes (2025 archive)\n\nArchived snapshot of cocktail recipes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/baking-experiments-2024.md",
  "content": "# Baking Experiments (2024 archive)\n\nArchived snapshot of baking experiments from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/baking-experiments-2025.md",
  "content": "# Baking Experiments (2025 archive)\n\nArchived snapshot of baking experiments from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/fermentation-log-2024.md",
  "content": "# Fermentation Log (2024 archive)\n\nArchived snapshot of fermentation log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/fermentation-log-2025.md",
  "content": "# Fermentation Log (2025 archive)\n\nArchived snapshot of fermentation log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/hiking-trail-notes-2024.md",
  "content": "# Hiking Trail Notes (2024 archive)\n\nArchived snapshot of hiking trail notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/hiking-trail-notes-2025.md",
  "content": "# Hiking Trail Notes (2025 archive)\n\nArchived snapshot of hiking trail notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/camping-gear-list-2024.md",
  "content": "# Camping Gear List (2024 archive)\n\nArchived snapshot of camping gear list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/camping-gear-list-2025.md",
  "content": "# Camping Gear List (2025 archive)\n\nArchived snapshot of camping gear list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/bird-watching-log-2024.md",
  "content": "# Bird Watching Log (2024 archive)\n\nArchived snapshot of bird watching log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/bird-watching-log-2025.md",
  "content": "# Bird Watching Log (2025 archive)\n\nArchived snapshot of bird watching log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/astronomy-observations-2024.md",
  "content": "# Astronomy Observations (2024 archive)\n\nArchived snapshot of astronomy observations from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/astronomy-observations-2025.md",
  "content": "# Astronomy Observations (2025 archive)\n\nArchived snapshot of astronomy observations from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/weather-diary-2024.md",
  "content": "# Weather Diary (2024 archive)\n\nArchived snapshot of weather diary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/weather-diary-2025.md",
  "content": "# Weather Diary (2025 archive)\n\nArchived snapshot of weather diary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/dream-journal-2024.md",
  "content": "# Dream Journal (2024 archive)\n\nArchived snapshot of dream journal from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/dream-journal-2025.md",
  "content": "# Dream Journal (2025 archive)\n\nArchived snapshot of dream journal from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/gratitude-journal-2024.md",
  "content": "# Gratitude Journal (2024 archive)\n\nArchived snapshot of gratitude journal from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/gratitude-journal-2025.md",
  "content": "# Gratitude Journal (2025 archive)\n\nArchived snapshot of gratitude journal from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/habit-tracker-export-2024.md",
  "content": "# Habit Tracker Export (2024 archive)\n\nArchived snapshot of habit tracker export from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/habit-tracker-export-2025.md",
  "content": "# Habit Tracker Export (2025 archive)\n\nArchived snapshot of habit tracker export from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/reading-list-2024.md",
  "content": "# Reading List (2024 archive)\n\nArchived snapshot of reading list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/reading-list-2025.md",
  "content": "# Reading List (2025 archive)\n\nArchived snapshot of reading list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/podcast-notes-2024.md",
  "content": "# Podcast Notes (2024 archive)\n\nArchived snapshot of podcast notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/podcast-notes-2025.md",
  "content": "# Podcast Notes (2025 archive)\n\nArchived snapshot of podcast notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/lecture-transcript-2024.md",
  "content": "# Lecture Transcript (2024 archive)\n\nArchived snapshot of lecture transcript from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/lecture-transcript-2025.md",
  "content": "# Lecture Transcript (2025 archive)\n\nArchived snapshot of lecture transcript from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/course-syllabus-2024.md",
  "content": "# Course Syllabus (2024 archive)\n\nArchived snapshot of course syllabus from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/course-syllabus-2025.md",
  "content": "# Course Syllabus (2025 archive)\n\nArchived snapshot of course syllabus from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/exam-schedule-2024.md",
  "content": "# Exam Schedule (2024 archive)\n\nArchived snapshot of exam schedule from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/exam-schedule-2025.md",
  "content": "# Exam Schedule (2025 archive)\n\nArchived snapshot of exam schedule from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/thesis-outline-2024.md",
  "content": "# Thesis Outline (2024 archive)\n\nArchived snapshot of thesis outline from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/thesis-outline-2025.md",
  "content": "# Thesis Outline (2025 archive)\n\nArchived snapshot of thesis outline from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/research-bibliography-2024.md",
  "content": "# Research Bibliography (2024 archive)\n\nArchived snapshot of research bibliography from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/research-bibliography-2025.md",
  "content": "# Research Bibliography (2025 archive)\n\nArchived snapshot of research bibliography from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/experiment-results-2024.md",
  "content": "# Experiment Results (2024 archive)\n\nArchived snapshot of experiment results from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/experiment-results-2025.md",
  "content": "# Experiment Results (2025 archive)\n\nArchived snapshot of experiment results from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/lab-safety-checklist-2024.md",
  "content": "# Lab Safety Checklist (2024 archive)\n\nArchived snapshot of lab safety checklist from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/lab-safety-checklist-2025.md",
  "content": "# Lab Safety Checklist (2025 archive)\n\nArchived snapshot of lab safety checklist from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/equipment-manual-summary-2024.md",
  "content": "# Equipment Manual Summary (2024 archive)\n\nArchived snapshot of equipment manual summary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/equipment-manual-summary-2025.md",
  "content": "# Equipment Manual Summary (2025 archive)\n\nArchived snapshot of equipment manual summary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/software-license-keys-note-2024.md",
  "content": "# Software License Keys Note (2024 archive)\n\nArchived snapshot of software license keys note from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/software-license-keys-note-2025.md",
  "content": "# Software License Keys Note (2025 archive)\n\nArchived snapshot of software license keys note from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/backup-strategy-2024.md",
  "content": "# Backup Strategy (2024 archive)\n\nArchived snapshot of backup strategy from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/backup-strategy-2025.md",
  "content": "# Backup Strategy (2025 archive)\n\nArchived snapshot of backup strategy from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/password-manager-export-note-2024.md",
  "content": "# Password Manager Export Note (2024 archive)\n\nArchived snapshot of password manager export note from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/password-manager-export-note-2025.md",
  "content": "# Password Manager Export Note (2025 archive)\n\nArchived snapshot of password manager export note from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/network-diagram-notes-2024.md",
  "content": "# Network Diagram Notes (2024 archive)\n\nArchived snapshot of network diagram notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/network-diagram-notes-2025.md",
  "content": "# Network Diagram Notes (2025 archive)\n\nArchived snapshot of network diagram notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/server-config-notes-2024.md",
  "content": "# Server Config Notes (2024 archive)\n\nArchived snapshot of server config notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/server-config-notes-2025.md",
  "content": "# Server Config Notes (2025 archive)\n\nArchived snapshot of server config notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/database-schema-2024.md",
  "content": "# Database Schema (2024 archive)\n\nArchived snapshot of database schema from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/database-schema-2025.md",
  "content": "# Database Schema (2025 archive)\n\nArchived snapshot of database schema from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/api-documentation-2024.md",
  "content": "# Api Documentation (2024 archive)\n\nArchived snapshot of api documentation from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/api-documentation-2025.md",
  "content": "# Api Documentation (2025 archive)\n\nArchived snapshot of api documentation from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/release-notes-2024.md",
  "content": "# Release Notes (2024 archive)\n\nArchived snapshot of release notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/release-notes-2025.md",
  "content": "# Release Notes (2025 archive)\n\nArchived snapshot of release notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/bug-report-2024.md",
  "content": "# Bug Report (2024 archive)\n\nArchived snapshot of bug report from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/bug-report-2025.md",
  "content": "# Bug Report (2025 archive)\n\nArchived snapshot of bug report from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/feature-wishlist-2024.md",
  "content": "# Feature Wishlist (2024 archive)\n\nArchived snapshot of feature wishlist from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/feature-wishlist-2025.md",
  "content": "# Feature Wishlist (2025 archive)\n\nArchived snapshot of feature wishlist from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/roadmap-draft-2024.md",
  "content": "# Roadmap Draft (2024 archive)\n\nArchived snapshot of roadmap draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/roadmap-draft-2025.md",
  "content": "# Roadmap Draft (2025 archive)\n\nArchived snapshot of roadmap draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/team-roster-2024.md",
  "content": "# Team Roster (2024 archive)\n\nArchived snapshot of team roster from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/team-roster-2025.md",
  "content": "# Team Roster (2025 archive)\n\nArchived snapshot of team roster from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/onboarding-guide-2024.md",
  "content": "# Onboarding Guide (2024 archive)\n\nArchived snapshot of onboarding guide from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/onboarding-guide-2025.md",
  "content": "# Onboarding Guide (2025 archive)\n\nArchived snapshot of onboarding guide from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/training-materials-2024.md",
  "content": "# Training Materials (2024 archive)\n\nArchived snapshot of training materials from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/training-materials-2025.md",
  "content": "# Training Materials (2025 archive)\n\nArchived snapshot of training materials from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/presentation-outline-2024.md",
  "content": "# Presentation Outline (2024 archive)\n\nArchived snapshot of presentation outline from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/presentation-outline-2025.md",
  "content": "# Presentation Outline (2025 archive)\n\nArchived snapshot of presentation outline from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/speech-draft-2024.md",
  "content": "# Speech Draft (2024 archive)\n\nArchived snapshot of speech draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/speech-draft-2025.md",
  "content": "# Speech Draft (2025 archive)\n\nArchived snapshot of speech draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/letter-to-landlord-2024.md",
  "content": "# Letter To Landlord (2024 archive)\n\nArchived snapshot of letter to landlord from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/letter-to-landlord-2025.md",
  "content": "# Letter To Landlord (2025 archive)\n\nArchived snapshot of letter to landlord from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/letter-to-bank-2024.md",
  "content": "# Letter To Bank (2024 archive)\n\nArchived snapshot of letter to bank from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/letter-to-bank-2025.md",
  "content": "# Letter To Bank (2025 archive)\n\nArchived snapshot of letter to bank from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/complaint-draft-2024.md",
  "content": "# Complaint Draft (2024 archive)\n\nArchived snapshot of complaint draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/complaint-draft-2025.md",
  "content": "# Complaint Draft (2025 archive)\n\nArchived snapshot of complaint draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/thank-you-notes-2024.md",
  "content": "# Thank You Notes (2024 archive)\n\nArchived snapshot of thank you notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/thank-you-notes-2025.md",
  "content": "# Thank You Notes (2025 archive)\n\nArchived snapshot of thank you notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/invitation-list-2024.md",
  "content": "# Invitation List (2024 archive)\n\nArchived snapshot of invitation list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/invitation-list-2025.md",
  "content": "# Invitation List (2025 archive)\n\nArchived snapshot of invitation list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/address-book-export-2024.md",
  "content": "# Address Book Export (2024 archive)\n\nArchived snapshot of address book export from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/address-book-export-2025.md",
  "content": "# Address Book Export (2025 archive)\n\nArchived snapshot of address book export from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/calendar-export-2024.md",
  "content": "# Calendar Export (2024 archive)\n\nArchived snapshot of calendar export from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/calendar-export-2025.md",
  "content": "# Calendar Export (2025 archive)\n\nArchived snapshot of calendar export from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/contacts-backup-2024.md",
  "content": "# Contacts Backup (2024 archive)\n\nArchived snapshot of contacts backup from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/contacts-backup-2025.md",
  "content": "# Contacts Backup (2025 archive)\n\nArchived snapshot of contacts backup from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/bookmark-export-2024.md",
  "content": "# Bookmark Export (2024 archive)\n\nArchived snapshot of bookmark export from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/bookmark-export-2025.md",
  "content": "# Bookmark Export (2025 archive)\n\nArchived snapshot of bookmark export from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/browser-history-summary-2024.md",
  "content": "# Browser History Summary (2024 archive)\n\nArchived snapshot of browser history summary from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/browser-history-summary-2025.md",
  "content": "# Browser History Summary (2025 archive)\n\nArchived snapshot of browser history summary from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/download-log-2024.md",
  "content": "# Download Log (2024 archive)\n\nArchived snapshot of download log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/download-log-2025.md",
  "content": "# Download Log (2025 archive)\n\nArchived snapshot of download log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/invoice-2026-01-2024.md",
  "content": "# Invoice 2026-01 (2024 archive)\n\nArchived snapshot of invoice 2026-01 from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/invoice-2026-01-2025.md",
  "content": "# Invoice 2026-01 (2025 archive)\n\nArchived snapshot of invoice 2026-01 from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/invoice-2026-02-2024.md",
  "content": "# Invoice 2026-02 (2024 archive)\n\nArchived snapshot of invoice 2026-02 from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/invoice-2026-02-2025.md",
  "content": "# Invoice 2026-02 (2025 archive)\n\nArchived snapshot of invoice 2026-02 from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/receipt-collection-2024.md",
  "content": "# Receipt Collection (2024 archive)\n\nArchived snapshot of receipt collection from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/receipt-collection-2025.md",
  "content": "# Receipt Collection (2025 archive)\n\nArchived snapshot of receipt collection from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/warranty-cards-2024.md",
  "content": "# Warranty Cards (2024 archive)\n\nArchived snapshot of warranty cards from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/warranty-cards-2025.md",
  "content": "# Warranty Cards (2025 archive)\n\nArchived snapshot of warranty cards from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/product-manuals-list-2024.md",
  "content": "# Product Manuals List (2024 archive)\n\nArchived snapshot of product manuals list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/product-manuals-list-2025.md",
  "content": "# Product Manuals List (2025 archive)\n\nArchived snapshot of product manuals list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/serial-numbers-2024.md",
  "content": "# Serial Numbers (2024 archive)\n\nArchived snapshot of serial numbers from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/serial-numbers-2025.md",
  "content": "# Serial Numbers (2025 archive)\n\nArchived snapshot of serial numbers from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/subscription-list-2024.md",
  "content": "# Subscription List (2024 archive)\n\nArchived snapshot of subscription list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/subscription-list-2025.md",
  "content": "# Subscription List (2025 archive)\n\nArchived snapshot of subscription list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/membership-cards-2024.md",
  "content": "# Membership Cards (2024 archive)\n\nArchived snapshot of membership cards from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/membership-cards-2025.md",
  "content": "# Membership Cards (2025 archive)\n\nArchived snapshot of membership cards from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/loyalty-programs-2024.md",
  "content": "# Loyalty Programs (2024 archive)\n\nArchived snapshot of loyalty programs from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/loyalty-programs-2025.md",
  "content": "# Loyalty Programs (2025 archive)\n\nArchived snapshot of loyalty programs from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/frequent-flyer-numbers-2024.md",
  "content": "# Frequent Flyer Numbers (2024 archive)\n\nArchived snapshot of frequent flyer numbers from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/frequent-flyer-numbers-2025.md",
  "content": "# Frequent Flyer Numbers (2025 archive)\n\nArchived snapshot of frequent flyer numbers from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/hotel-reservations-2024.md",
  "content": "# Hotel Reservations (2024 archive)\n\nArchived snapshot of hotel reservations from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/hotel-reservations-2025.md",
  "content": "# Hotel Reservations (2025 archive)\n\nArchived snapshot of hotel reservations from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/flight-bookings-2024.md",
  "content": "# Flight Bookings (2024 archive)\n\nArchived snapshot of flight bookings from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/flight-bookings-2025.md",
  "content": "# Flight Bookings (2025 archive)\n\nArchived snapshot of flight bookings from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/train-tickets-2024.md",
  "content": "# Train Tickets (2024 archive)\n\nArchived snapshot of train tickets from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/train-tickets-2025.md",
  "content": "# Train Tickets (2025 archive)\n\nArchived snapshot of train tickets from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/concert-tickets-2024.md",
  "content": "# Concert Tickets (2024 archive)\n\nArchived snapshot of concert tickets from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/concert-tickets-2025.md",
  "content": "# Concert Tickets (2025 archive)\n\nArchived snapshot of concert tickets from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/museum-passes-2024.md",
  "content": "# Museum Passes (2024 archive)\n\nArchived snapshot of museum passes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/museum-passes-2025.md",
  "content": "# Museum Passes (2025 archive)\n\nArchived snapshot of museum passes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/library-loans-2024.md",
  "content": "# Library Loans (2024 archive)\n\nArchived snapshot of library loans from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/library-loans-2025.md",
  "content": "# Library Loans (2025 archive)\n\nArchived snapshot of library loans from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/book-club-schedule-2024.md",
  "content": "# Book Club Schedule (2024 archive)\n\nArchived snapshot of book club schedule from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/book-club-schedule-2025.md",
  "content": "# Book Club Schedule (2025 archive)\n\nArchived snapshot of book club schedule from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/volunteer-schedule-2024.md",
  "content": "# Volunteer Schedule (2024 archive)\n\nArchived snapshot of volunteer schedule from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/volunteer-schedule-2025.md",
  "content": "# Volunteer Schedule (2025 archive)\n\nArchived snapshot of volunteer schedule from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/community-newsletter-2024.md",
  "content": "# Community Newsletter (2024 archive)\n\nArchived snapshot of community newsletter from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/community-newsletter-2025.md",
  "content": "# Community Newsletter (2025 archive)\n\nArchived snapshot of community newsletter from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/neighborhood-guide-2024.md",
  "content": "# Neighborhood Guide (2024 archive)\n\nArchived snapshot of neighborhood guide from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/neighborhood-guide-2025.md",
  "content": "# Neighborhood Guide (2025 archive)\n\nArchived snapshot of neighborhood guide from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/restaurant-reviews-2024.md",
  "content": "# Restaurant Reviews (2024 archive)\n\nArchived snapshot of restaurant reviews from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/restaurant-reviews-2025.md",
  "content": "# Restaurant Reviews (2025 archive)\n\nArchived snapshot of restaurant reviews from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/cafe-reviews-2024.md",
  "content": "# Cafe Reviews (2024 archive)\n\nArchived snapshot of cafe reviews from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/cafe-reviews-2025.md",
  "content": "# Cafe Reviews (2025 archive)\n\nArchived snapshot of cafe reviews from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/bakery-reviews-2024.md",
  "content": "# Bakery Reviews (2024 archive)\n\nArchived snapshot of bakery reviews from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/bakery-reviews-2025.md",
  "content": "# Bakery Reviews (2025 archive)\n\nArchived snapshot of bakery reviews from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/market-shopping-list-2024.md",
  "content": "# Market Shopping List (2024 archive)\n\nArchived snapshot of market shopping list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/market-shopping-list-2025.md",
  "content": "# Market Shopping List (2025 archive)\n\nArchived snapshot of market shopping list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/pantry-inventory-2024.md",
  "content": "# Pantry Inventory (2024 archive)\n\nArchived snapshot of pantry inventory from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/pantry-inventory-2025.md",
  "content": "# Pantry Inventory (2025 archive)\n\nArchived snapshot of pantry inventory from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/freezer-inventory-2024.md",
  "content": "# Freezer Inventory (2024 archive)\n\nArchived snapshot of freezer inventory from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/freezer-inventory-2025.md",
  "content": "# Freezer Inventory (2025 archive)\n\nArchived snapshot of freezer inventory from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/spice-collection-2024.md",
  "content": "# Spice Collection (2024 archive)\n\nArchived snapshot of spice collection from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/spice-collection-2025.md",
  "content": "# Spice Collection (2025 archive)\n\nArchived snapshot of spice collection from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/kitchen-equipment-2024.md",
  "content": "# Kitchen Equipment (2024 archive)\n\nArchived snapshot of kitchen equipment from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/kitchen-equipment-2025.md",
  "content": "# Kitchen Equipment (2025 archive)\n\nArchived snapshot of kitchen equipment from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/tool-inventory-2024.md",
  "content": "# Tool Inventory (2024 archive)\n\nArchived snapshot of tool inventory from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/tool-inventory-2025.md",
  "content": "# Tool Inventory (2025 archive)\n\nArchived snapshot of tool inventory from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/paint-color-codes-2024.md",
  "content": "# Paint Color Codes (2024 archive)\n\nArchived snapshot of paint color codes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/paint-color-codes-2025.md",
  "content": "# Paint Color Codes (2025 archive)\n\nArchived snapshot of paint color codes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/furniture-measurements-2024.md",
  "content": "# Furniture Measurements (2024 archive)\n\nArchived snapshot of furniture measurements from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/furniture-measurements-2025.md",
  "content": "# Furniture Measurements (2025 archive)\n\nArchived snapshot of furniture measurements from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/floor-plan-notes-2024.md",
  "content": "# Floor Plan Notes (2024 archive)\n\nArchived snapshot of floor plan notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/floor-plan-notes-2025.md",
  "content": "# Floor Plan Notes (2025 archive)\n\nArchived snapshot of floor plan notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/plant-care-schedule-2024.md",
  "content": "# Plant Care Schedule (2024 archive)\n\nArchived snapshot of plant care schedule from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/plant-care-schedule-2025.md",
  "content": "# Plant Care Schedule (2025 archive)\n\nArchived snapshot of plant care schedule from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/seed-starting-calendar-2024.md",
  "content": "# Seed Starting Calendar (2024 archive)\n\nArchived snapshot of seed starting calendar from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/seed-starting-calendar-2025.md",
  "content": "# Seed Starting Calendar (2025 archive)\n\nArchived snapshot of seed starting calendar from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/compost-log-2024.md",
  "content": "# Compost Log (2024 archive)\n\nArchived snapshot of compost log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/compost-log-2025.md",
  "content": "# Compost Log (2025 archive)\n\nArchived snapshot of compost log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/rain-barrel-notes-2024.md",
  "content": "# Rain Barrel Notes (2024 archive)\n\nArchived snapshot of rain barrel notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/rain-barrel-notes-2025.md",
  "content": "# Rain Barrel Notes (2025 archive)\n\nArchived snapshot of rain barrel notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/solar-panel-readings-2024.md",
  "content": "# Solar Panel Readings (2024 archive)\n\nArchived snapshot of solar panel readings from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/solar-panel-readings-2025.md",
  "content": "# Solar Panel Readings (2025 archive)\n\nArchived snapshot of solar panel readings from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/electricity-usage-2024.md",
  "content": "# Electricity Usage (2024 archive)\n\nArchived snapshot of electricity usage from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/electricity-usage-2025.md",
  "content": "# Electricity Usage (2025 archive)\n\nArchived snapshot of electricity usage from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/water-usage-2024.md",
  "content": "# Water Usage (2024 archive)\n\nArchived snapshot of water usage from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/water-usage-2025.md",
  "content": "# Water Usage (2025 archive)\n\nArchived snapshot of water usage from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/internet-speed-tests-2024.md",
  "content": "# Internet Speed Tests (2024 archive)\n\nArchived snapshot of internet speed tests from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/internet-speed-tests-2025.md",
  "content": "# Internet Speed Tests (2025 archive)\n\nArchived snapshot of internet speed tests from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/phone-backup-log-2024.md",
  "content": "# Phone Backup Log (2024 archive)\n\nArchived snapshot of phone backup log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/phone-backup-log-2025.md",
  "content": "# Phone Backup Log (2025 archive)\n\nArchived snapshot of phone backup log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/photo-backup-log-2024.md",
  "content": "# Photo Backup Log (2024 archive)\n\nArchived snapshot of photo backup log from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/photo-backup-log-2025.md",
  "content": "# Photo Backup Log (2025 archive)\n\nArchived snapshot of photo backup log from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/video-project-notes-2024.md",
  "content": "# Video Project Notes (2024 archive)\n\nArchived snapshot of video project notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/video-project-notes-2025.md",
  "content": "# Video Project Notes (2025 archive)\n\nArchived snapshot of video project notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/audio-recordings-list-2024.md",
  "content": "# Audio Recordings List (2024 archive)\n\nArchived snapshot of audio recordings list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/audio-recordings-list-2025.md",
  "content": "# Audio Recordings List (2025 archive)\n\nArchived snapshot of audio recordings list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/podcast-episode-plan-2024.md",
  "content": "# Podcast Episode Plan (2024 archive)\n\nArchived snapshot of podcast episode plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/podcast-episode-plan-2025.md",
  "content": "# Podcast Episode Plan (2025 archive)\n\nArchived snapshot of podcast episode plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/youtube-ideas-2024.md",
  "content": "# Youtube Ideas (2024 archive)\n\nArchived snapshot of youtube ideas from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/youtube-ideas-2025.md",
  "content": "# Youtube Ideas (2025 archive)\n\nArchived snapshot of youtube ideas from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/stream-schedule-2024.md",
  "content": "# Stream Schedule (2024 archive)\n\nArchived snapshot of stream schedule from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/stream-schedule-2025.md",
  "content": "# Stream Schedule (2025 archive)\n\nArchived snapshot of stream schedule from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/game-save-notes-2024.md",
  "content": "# Game Save Notes (2024 archive)\n\nArchived snapshot of game save notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/game-save-notes-2025.md",
  "content": "# Game Save Notes (2025 archive)\n\nArchived snapshot of game save notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/mod-list-2024.md",
  "content": "# Mod List (2024 archive)\n\nArchived snapshot of mod list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/mod-list-2025.md",
  "content": "# Mod List (2025 archive)\n\nArchived snapshot of mod list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/character-sheets-2024.md",
  "content": "# Character Sheets (2024 archive)\n\nArchived snapshot of character sheets from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/character-sheets-2025.md",
  "content": "# Character Sheets (2025 archive)\n\nArchived snapshot of character sheets from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/world-building-bible-2024.md",
  "content": "# World Building Bible (2024 archive)\n\nArchived snapshot of world building bible from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/world-building-bible-2025.md",
  "content": "# World Building Bible (2025 archive)\n\nArchived snapshot of world building bible from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/map-annotations-2024.md",
  "content": "# Map Annotations (2024 archive)\n\nArchived snapshot of map annotations from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/map-annotations-2025.md",
  "content": "# Map Annotations (2025 archive)\n\nArchived snapshot of map annotations from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/timeline-draft-2024.md",
  "content": "# Timeline Draft (2024 archive)\n\nArchived snapshot of timeline draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/timeline-draft-2025.md",
  "content": "# Timeline Draft (2025 archive)\n\nArchived snapshot of timeline draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/family-tree-notes-2024.md",
  "content": "# Family Tree Notes (2024 archive)\n\nArchived snapshot of family tree notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/family-tree-notes-2025.md",
  "content": "# Family Tree Notes (2025 archive)\n\nArchived snapshot of family tree notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/oral-history-transcript-2024.md",
  "content": "# Oral History Transcript (2024 archive)\n\nArchived snapshot of oral history transcript from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/oral-history-transcript-2025.md",
  "content": "# Oral History Transcript (2025 archive)\n\nArchived snapshot of oral history transcript from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/childhood-memories-2024.md",
  "content": "# Childhood Memories (2024 archive)\n\nArchived snapshot of childhood memories from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/childhood-memories-2025.md",
  "content": "# Childhood Memories (2025 archive)\n\nArchived snapshot of childhood memories from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/future-letter-2024.md",
  "content": "# Future Letter (2024 archive)\n\nArchived snapshot of future letter from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/future-letter-2025.md",
  "content": "# Future Letter (2025 archive)\n\nArchived snapshot of future letter from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/bucket-list-2024.md",
  "content": "# Bucket List (2024 archive)\n\nArchived snapshot of bucket list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/bucket-list-2025.md",
  "content": "# Bucket List (2025 archive)\n\nArchived snapshot of bucket list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/wish-list-2024.md",
  "content": "# Wish List (2024 archive)\n\nArchived snapshot of wish list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/wish-list-2025.md",
  "content": "# Wish List (2025 archive)\n\nArchived snapshot of wish list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/donation-receipts-2024.md",
  "content": "# Donation Receipts (2024 archive)\n\nArchived snapshot of donation receipts from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/donation-receipts-2025.md",
  "content": "# Donation Receipts (2025 archive)\n\nArchived snapshot of donation receipts from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/charity-list-2024.md",
  "content": "# Charity List (2024 archive)\n\nArchived snapshot of charity list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/charity-list-2025.md",
  "content": "# Charity List (2025 archive)\n\nArchived snapshot of charity list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/mentor-meeting-notes-2024.md",
  "content": "# Mentor Meeting Notes (2024 archive)\n\nArchived snapshot of mentor meeting notes from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/mentor-meeting-notes-2025.md",
  "content": "# Mentor Meeting Notes (2025 archive)\n\nArchived snapshot of mentor meeting notes from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/career-plan-2024.md",
  "content": "# Career Plan (2024 archive)\n\nArchived snapshot of career plan from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/career-plan-2025.md",
  "content": "# Career Plan (2025 archive)\n\nArchived snapshot of career plan from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/resume-draft-2024.md",
  "content": "# Resume Draft (2024 archive)\n\nArchived snapshot of resume draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/resume-draft-2025.md",
  "content": "# Resume Draft (2025 archive)\n\nArchived snapshot of resume draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/cover-letter-draft-2024.md",
  "content": "# Cover Letter Draft (2024 archive)\n\nArchived snapshot of cover letter draft from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/cover-letter-draft-2025.md",
  "content": "# Cover Letter Draft (2025 archive)\n\nArchived snapshot of cover letter draft from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/portfolio-list-2024.md",
  "content": "# Portfolio List (2024 archive)\n\nArchived snapshot of portfolio list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/portfolio-list-2025.md",
  "content": "# Portfolio List (2025 archive)\n\nArchived snapshot of portfolio list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/reference-letters-2024.md",
  "content": "# Reference Letters (2024 archive)\n\nArchived snapshot of reference letters from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/reference-letters-2025.md",
  "content": "# Reference Letters (2025 archive)\n\nArchived snapshot of reference letters from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/certificate-list-2024.md",
  "content": "# Certificate List (2024 archive)\n\nArchived snapshot of certificate list from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/certificate-list-2025.md",
  "content": "# Certificate List (2025 archive)\n\nArchived snapshot of certificate list from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/course-completions-2024.md",
  "content": "# Course Completions (2024 archive)\n\nArchived snapshot of course completions from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/course-completions-2025.md",
  "content": "# Course Completions (2025 archive)\n\nArchived snapshot of course completions from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/skill-inventory-2024.md",
  "content": "# Skill Inventory (2024 archive)\n\nArchived snapshot of skill inventory from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/skill-inventory-2025.md",
  "content": "# Skill Inventory (2025 archive)\n\nArchived snapshot of skill inventory from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2024/language-test-scores-2024.md",
  "content": "# Language Test Scores (2024 archive)\n\nArchived snapshot of language test scores from 2024. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2024-12-31T09:00:00.000Z"
 },
 {
  "path": "/Archive/2025/language-test-scores-2025.md",
  "content": "# Language Test Scores (2025 archive)\n\nArchived snapshot of language test scores from 2025. Kept for reference; the current version lives in Documents.\n\n- Archived during the annual tidy-up\n- Searchable from Files\n- Safe to delete if space is needed",
  "modified": "2025-12-31T09:00:00.000Z"
 }
];
var SEED_FOLDERS=[
 "Documents",
 "Documents/Work",
 "Documents/Personal",
 "Documents/Study",
 "Downloads",
 "Pictures",
 "Music",
 "Projects",
 "Projects/whiskybosspad",
 "Archive",
 "Shared"
];
var FILE_TYPES=[
 {
  "ext": "txt",
  "kind": "text",
  "icon": "📄"
 },
 {
  "ext": "md",
  "kind": "text",
  "icon": "📝"
 },
 {
  "ext": "csv",
  "kind": "table",
  "icon": "📊"
 },
 {
  "ext": "json",
  "kind": "code",
  "icon": "🧩"
 },
 {
  "ext": "html",
  "kind": "code",
  "icon": "🌐"
 },
 {
  "ext": "css",
  "kind": "code",
  "icon": "🎨"
 },
 {
  "ext": "js",
  "kind": "code",
  "icon": "⚙️"
 },
 {
  "ext": "png",
  "kind": "image",
  "icon": "🖼️"
 },
 {
  "ext": "jpg",
  "kind": "image",
  "icon": "🖼️"
 },
 {
  "ext": "jpeg",
  "kind": "image",
  "icon": "🖼️"
 },
 {
  "ext": "gif",
  "kind": "image",
  "icon": "🎞️"
 },
 {
  "ext": "svg",
  "kind": "image",
  "icon": "✒️"
 },
 {
  "ext": "mp3",
  "kind": "audio",
  "icon": "🎵"
 },
 {
  "ext": "wav",
  "kind": "audio",
  "icon": "🎵"
 },
 {
  "ext": "mp4",
  "kind": "video",
  "icon": "🎬"
 },
 {
  "ext": "mov",
  "kind": "video",
  "icon": "🎬"
 },
 {
  "ext": "pdf",
  "kind": "document",
  "icon": "📕"
 },
 {
  "ext": "doc",
  "kind": "document",
  "icon": "📘"
 },
 {
  "ext": "docx",
  "kind": "document",
  "icon": "📘"
 },
 {
  "ext": "xls",
  "kind": "table",
  "icon": "📗"
 },
 {
  "ext": "xlsx",
  "kind": "table",
  "icon": "📗"
 },
 {
  "ext": "ppt",
  "kind": "document",
  "icon": "📙"
 },
 {
  "ext": "zip",
  "kind": "archive",
  "icon": "🗜️"
 },
 {
  "ext": "tar",
  "kind": "archive",
  "icon": "🗜️"
 },
 {
  "ext": "gz",
  "kind": "archive",
  "icon": "🗜️"
 },
 {
  "ext": "epub",
  "kind": "book",
  "icon": "📚"
 },
 {
  "ext": "mobi",
  "kind": "book",
  "icon": "📚"
 }
];
var QUOTA_BYTES=64*1024*1024;
function normalizePath(p){p=String(p||'/').replace(/\\/g,'/');
  if(p[0]!=='/')p='/'+p;
  var parts=[];p.split('/').forEach(function(seg){
    if(!seg||seg==='.')return;
    if(seg==='..')parts.pop();else parts.push(seg);});
  return'/'+parts.join('/');}
function parentPath(p){p=normalizePath(p);if(p==='/')return'/';
  var i=p.lastIndexOf('/');return i===0?'/':p.slice(0,i);}
function baseName(p){p=normalizePath(p);return p==='/'?'':p.slice(p.lastIndexOf('/')+1);}
function joinPath(dir,name){return normalizePath((dir==='/'?'':dir)+'/'+name);}
function extension(name){var i=String(name).lastIndexOf('.');
  return i>0?String(name).slice(i+1).toLowerCase():'';}
function fileType(name){var ext=extension(name);
  for(var i=0;i<FILE_TYPES.length;i++)if(FILE_TYPES[i].ext===ext)return FILE_TYPES[i];
  return{ext:ext,kind:'file',icon:'📄'};}
function isTextKind(kind){return['text','table','code'].indexOf(kind)>=0;}
function formatSize(bytes){if(bytes<1024)return bytes+' B';
  if(bytes<1024*1024)return(bytes/1024).toFixed(1)+' KB';
  if(bytes<1024*1024*1024)return(bytes/1048576).toFixed(2)+' MB';
  return(bytes/1073741824).toFixed(2)+' GB';}
function byteLength(s){return new Blob([String(s)]).size||String(s).length;}
function createVfs(seedFiles,seedFolders){var files={},folders={'/':true};
  (seedFolders||[]).forEach(function(f){folders[normalizePath('/'+f)]=true;});
  (seedFiles||[]).forEach(function(f){var p=normalizePath(f.path);
    files[p]={path:p,content:f.content,modified:f.modified||new Date().toISOString()};
    var dir=parentPath(p);while(dir!=='/'){folders[dir]=true;dir=parentPath(dir);}});
  function ensureParents(p){var dir=parentPath(p);var chain=[];
    while(dir!=='/'){chain.push(dir);dir=parentPath(dir);}
    chain.reverse().forEach(function(d){folders[d]=true;});}
  return{
    list:function(dir){dir=normalizePath(dir);var out=[];
      Object.keys(folders).forEach(function(f){if(f!==dir&&parentPath(f)===dir)
        out.push({name:baseName(f),path:f,type:'folder',size:0});});
      Object.keys(files).forEach(function(p){if(parentPath(p)===dir)
        out.push({name:baseName(p),path:p,type:'file',size:byteLength(files[p].content),
          modified:files[p].modified,kind:fileType(p).kind,icon:fileType(p).icon});});
      return out;},
    exists:function(p){p=normalizePath(p);return!!(files[p]||folders[p]);},
    isFolder:function(p){return!!folders[normalizePath(p)];},
    read:function(p){var f=files[normalizePath(p)];return f?f.content:null;},
    write:function(p,content){p=normalizePath(p);ensureParents(p);
      files[p]={path:p,content:String(content),modified:new Date().toISOString()};return p;},
    mkdir:function(p){p=normalizePath(p);ensureParents(p);folders[p]=true;return p;},
    remove:function(p){p=normalizePath(p);if(p==='/')return false;var removed=false;
      if(files[p]){delete files[p];removed=true;}
      if(folders[p]){Object.keys(files).forEach(function(f){
          if(f===p||f.indexOf(p+'/')===0){delete files[f];removed=true;}});
        Object.keys(folders).forEach(function(f){
          if(f===p||f.indexOf(p+'/')===0){delete folders[f];removed=true;}});}
      return removed;},
    rename:function(p,newName){p=normalizePath(p);
      if(!newName||newName.indexOf('/')>=0)throw new Error('Invalid name');
      var dest=joinPath(parentPath(p),newName);
      if(this.exists(dest))throw new Error('Already exists: '+newName);
      return this.move(p,dest);},
    move:function(p,dest){p=normalizePath(p);dest=normalizePath(dest);
      if(p==='/')throw new Error('Cannot move root');
      if(dest===p||dest.indexOf(p+'/')===0)throw new Error('Cannot move into itself');
      if(files[p]){files[dest]={path:dest,content:files[p].content,modified:new Date().toISOString()};
        delete files[p];ensureParents(dest);return dest;}
      if(folders[p]){var fileMoves=[],folderMoves=[];
        Object.keys(files).forEach(function(f){if(f.indexOf(p+'/')===0)fileMoves.push(f);});
        Object.keys(folders).forEach(function(f){if(f===p||f.indexOf(p+'/')===0)folderMoves.push(f);});
        folderMoves.forEach(function(f){folders[dest+f.slice(p.length)]=true;delete folders[f];});
        fileMoves.forEach(function(f){var np=dest+f.slice(p.length);
          files[np]={path:np,content:files[f].content,modified:files[f].modified};delete files[f];});
        ensureParents(dest);return dest;}
      throw new Error('Not found: '+p);},
    copy:function(p,dest){p=normalizePath(p);dest=normalizePath(dest);
      if(files[p]){this.write(dest,files[p].content);return dest;}
      throw new Error('Only files can be copied');},
    duplicate:function(p){p=normalizePath(p);var name=baseName(p),ext=extension(name);
      var stem=ext?name.slice(0,-(ext.length+1)):name;
      var candidate=joinPath(parentPath(p),stem+' copy'+(ext?'.'+ext:''));
      var n=2;while(this.exists(candidate)){candidate=joinPath(parentPath(p),stem+' copy '+n+(ext?'.'+ext:''));n++;}
      return this.copy(p,candidate);},
    search:function(q){q=String(q||'').toLowerCase();if(!q)return[];
      var out=[];
      Object.keys(files).forEach(function(p){
        if(p.toLowerCase().indexOf(q)>=0||files[p].content.toLowerCase().indexOf(q)>=0)
          out.push({name:baseName(p),path:p,type:'file',size:byteLength(files[p].content),
            modified:files[p].modified,kind:fileType(p).kind,icon:fileType(p).icon,
            snippet:snippetFor(files[p].content,q)});});
      Object.keys(folders).forEach(function(f){
        if(f!=='/'&&f.toLowerCase().indexOf(q)>=0)
          out.push({name:baseName(f),path:f,type:'folder',size:0});});
      return out.sort(function(a,b){return a.path.localeCompare(b.path);});},
    allFiles:function(){return Object.keys(files).sort().map(function(p){
      return{path:p,size:byteLength(files[p].content),modified:files[p].modified};});},
    allFolders:function(){return Object.keys(folders).sort();},
    totalSize:function(){return Object.keys(files).reduce(function(s,p){
      return s+byteLength(files[p].content);},0);},
    count:function(){return{files:Object.keys(files).length,
      folders:Object.keys(folders).length-1};},
    serialize:function(){return{files:Object.keys(files).map(function(p){return files[p];}),
      folders:Object.keys(folders)};},
    folderSize:function(dir){dir=normalizePath(dir);
      return Object.keys(files).reduce(function(s,p){
        return p.indexOf(dir==='/'?'':dir+'/')===0||dir==='/'?s+byteLength(files[p].content):s;},0);}
  };}
function snippetFor(content,q){var idx=content.toLowerCase().indexOf(q);
  if(idx<0)return content.slice(0,80).replace(/\n/g,' ');
  return'…'+content.slice(Math.max(0,idx-30),idx+60).replace(/\n/g,' ')+'…';}
function sortEntries(entries,mode){var a=entries.slice();
  a.sort(function(x,y){if(x.type!==y.type)return x.type==='folder'?-1:1;
    if(mode==='size')return y.size-x.size;
    if(mode==='modified')return String(y.modified||'').localeCompare(String(x.modified||''));
    if(mode==='kind')return String(x.kind||'').localeCompare(String(y.kind||''))||x.name.localeCompare(y.name);
    return x.name.localeCompare(y.name);});return a;}
function breadcrumbs(p){p=normalizePath(p);var out=[{name:'Files',path:'/'}];
  if(p==='/')return out;var acc='';
  p.slice(1).split('/').forEach(function(seg){acc+='/'+seg;out.push({name:seg,path:acc});});
  return out;}
function storageBreakdown(vfs){var byKind={};
  vfs.allFiles().forEach(function(f){var k=fileType(f.path).kind;
    byKind[k]=(byKind[k]||0)+f.size;});
  return Object.keys(byKind).sort(function(a,b){return byKind[b]-byKind[a];})
    .map(function(k){return{kind:k,bytes:byKind[k]};});}
function previewKind(name){var k=fileType(name).kind;
  if(k==='image')return'image';if(k==='audio')return'audio';if(k==='video')return'video';
  if(isTextKind(k))return'text';return'binary';}
function csvToRows(content){return String(content).trim().split('\n')
  .map(function(line){return line.split(',').map(function(c){return c.trim();});});}
function wordCount(content){var m=String(content).match(/\S+/g);return m?m.length:0;}
var Module={SEED_FILES:SEED_FILES,SEED_FOLDERS:SEED_FOLDERS,FILE_TYPES:FILE_TYPES,QUOTA_BYTES:QUOTA_BYTES,
 normalizePath:normalizePath,parentPath:parentPath,baseName:baseName,joinPath:joinPath,extension:extension,
 fileType:fileType,formatSize:formatSize,createVfs:createVfs,sortEntries:sortEntries,breadcrumbs:breadcrumbs,
 storageBreakdown:storageBreakdown,previewKind:previewKind,csvToRows:csvToRows,wordCount:wordCount,snippetFor:snippetFor};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var saved=get('files-vfs',null);
  var vfs=saved&&saved.files?createVfs(saved.files,saved.folders.map(function(f){return f.slice(1);}).filter(Boolean))
    :createVfs(SEED_FILES,SEED_FOLDERS);
  /* Merge anything shared from Notes / other apps */
  var shared=get('files-shared',[]);
  shared.forEach(function(s){var p=joinPath('/Documents',s.name);
    if(!vfs.exists(p))vfs.write(p,s.content);});
  /* Best-effort mirror to core ctx.fs when it exposes write/list */
  function mirror(path,content){try{
    if(ctx.fs&&ctx.fs.write)ctx.fs.write(path,content);
    else if(ctx.fs&&ctx.fs.createFile)ctx.fs.createFile(parentPath(path),baseName(path),content);
  }catch(e){}}
  function persist(){set('files-vfs',vfs.serialize());}
  var cwd='/',selected=null,query='',sortMode='name',gridView=false,editing=false;
  el.innerHTML='';var root=h('div','appsb-root appsb-files');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function renderSide(){side.innerHTML='';side.appendChild(h('h2','appsb-h','📁 Files'));
    var roots=[['/','🗂 All Files'],['/Documents','📄 Documents'],['/Downloads','⬇ Downloads'],
      ['/Pictures','🖼 Pictures'],['/Music','🎵 Music'],['/Projects','🛠 Projects'],['/Archive','🗄 Archive'],['/Shared','👥 Shared']];
    roots.forEach(function(r){side.appendChild(btn(r[1],'appsb-nav'+(cwd===r[0]&&!query?' appsb-active':''),function(){
      cwd=r[0];query='';selected=null;render();}));});
    var counts=vfs.count(),used=vfs.totalSize();
    side.appendChild(h('h3','appsb-sub','Storage'));
    var meter=h('div','appsb-meter');var fill=h('div','appsb-meter-fill');
    fill.style.width=Math.min(100,used/QUOTA_BYTES*100)+'%';meter.appendChild(fill);side.appendChild(meter);
    side.appendChild(h('div','appsb-muted appsb-small',formatSize(used)+' of '+formatSize(QUOTA_BYTES)+
      ' · '+counts.files+' files · '+counts.folders+' folders'));
    storageBreakdown(vfs).forEach(function(b){
      side.appendChild(h('div','appsb-stat-row',b.kind+': '+formatSize(b.bytes)));});
    side.appendChild(btn('↺ Reset demo files','appsb-danger',function(){
      vfs=createVfs(SEED_FILES,SEED_FOLDERS);cwd='/';selected=null;persist();render();}));}
  function entryRow(entry){var row=h('div','appsb-file-row'+(selected===entry.path?' appsb-active':''));
    row.appendChild(h('span','appsb-file-icon',entry.type==='folder'?'📁':entry.icon||'📄'));
    var info=h('div','appsb-file-info');
    info.appendChild(h('div','appsb-card-title',entry.name));
    info.appendChild(h('div','appsb-muted appsb-small',entry.type==='folder'?'Folder':
      formatSize(entry.size)+' · '+String(entry.modified||'').slice(0,10)+(entry.snippet?' · '+entry.snippet:'')));
    row.appendChild(info);
    row.addEventListener('click',function(){selected=entry.path;editing=false;renderMain();});
    row.addEventListener('dblclick',function(){if(entry.type==='folder'){cwd=entry.path;query='';selected=null;render();}});
    return row;}
  function renderMain(){main.innerHTML='';
    var crumbs=h('div','appsb-breadcrumbs');
    breadcrumbs(query?'/':cwd).forEach(function(c,i,arr){
      crumbs.appendChild(btn(c.name,'appsb-link',function(){cwd=c.path;query='';selected=null;render();}));
      if(i<arr.length-1)crumbs.appendChild(h('span','appsb-muted',' › '));});
    if(query)crumbs.appendChild(h('span','',' › Search: “'+query+'”'));
    main.appendChild(crumbs);
    var bar=h('div','appsb-toolbar');
    var search=h('input','appsb-search');search.placeholder='Search files & contents…';search.value=query;
    search.addEventListener('input',function(){query=search.value;renderMain();
      var s=main.querySelector('.appsb-search');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}});
    bar.appendChild(search);
    var sortSel=h('select','appsb-select');
    ['name','size','modified','kind'].forEach(function(m){var o=h('option','',m);o.value=m;if(m===sortMode)o.selected=true;sortSel.appendChild(o);});
    sortSel.addEventListener('change',function(){sortMode=sortSel.value;renderMain();});bar.appendChild(sortSel);
    bar.appendChild(btn(gridView?'☰ List':'▦ Grid','appsb-small-btn',function(){gridView=!gridView;renderMain();}));
    bar.appendChild(btn('📁+ Folder','',function(){var name=prompt('Folder name:');if(!name)return;
      try{vfs.mkdir(joinPath(cwd,name));persist();render();}catch(e){alert(e.message);}}));
    bar.appendChild(btn('📄+ File','appsb-primary',function(){var name=prompt('File name (e.g. notes.md):');if(!name)return;
      var p=joinPath(cwd,name);if(vfs.exists(p)){alert('Already exists');return;}
      vfs.write(p,'# '+name+'\n\n');mirror(p,'');persist();selected=p;editing=true;render();}));
    main.appendChild(bar);
    var entries=sortEntries(query?vfs.search(query):vfs.list(cwd),sortMode);
    main.appendChild(h('div','appsb-muted appsb-small',entries.length+' items'+(query?' matching search':' in '+cwd)));
    var list=h('div',gridView?'appsb-grid':'appsb-file-list');
    if(!entries.length)list.appendChild(h('p','appsb-muted','This folder is empty.'));
    entries.forEach(function(e){list.appendChild(entryRow(e));});
    main.appendChild(list);
    if(selected&&vfs.exists(selected))renderPreview(selected);}
  function renderPreview(path){var panel=h('div','appsb-preview-panel');
    var isFolder=vfs.isFolder(path);
    panel.appendChild(h('h3','appsb-sub',(isFolder?'📁 ':'📄 ')+baseName(path)));
    panel.appendChild(h('div','appsb-muted appsb-small',path));
    var actions=h('div','appsb-toolbar');
    if(isFolder)actions.appendChild(btn('Open folder','appsb-primary',function(){cwd=path;query='';selected=null;render();}));
    actions.appendChild(btn('✏️ Rename','',function(){var name=prompt('New name:',baseName(path));if(!name)return;
      try{selected=vfs.rename(path,name);persist();render();}catch(e){alert(e.message);}}));
    actions.appendChild(btn('↪ Move…','',function(){
      var dest=prompt('Move to folder:',parentPath(path));if(!dest)return;
      try{selected=vfs.move(path,joinPath(dest,baseName(path)));persist();render();}catch(e){alert(e.message);}}));
    if(!isFolder)actions.appendChild(btn('⧉ Duplicate','',function(){
      selected=vfs.duplicate(path);persist();render();}));
    if(!isFolder)actions.appendChild(btn('⬇ Download','',function(){download(path);}));
    actions.appendChild(btn('🗑 Delete','appsb-danger',function(){
      if(!confirm('Delete '+baseName(path)+'?'))return;
      vfs.remove(path);selected=null;persist();render();
      if(ctx.notify)ctx.notify('Files','Deleted '+baseName(path));}));
    panel.appendChild(actions);
    if(!isFolder){var content=vfs.read(path)||'';
      panel.appendChild(h('div','appsb-muted appsb-small',formatSize(byteLength(content))+' · '+
        wordCount(content)+' words · '+fileType(path).kind));
      var kind=previewKind(path);
      if(extension(path)==='csv'){var table=h('table','appsb-table');
        csvToRows(content).forEach(function(row,i){var tr=h('tr','');
          row.forEach(function(cell){tr.appendChild(h(i===0?'th':'td','',cell));});table.appendChild(tr);});
        panel.appendChild(table);}
      else if(kind==='text'&&!editing){var pre=h('pre','appsb-file-preview',content.slice(0,6000));
        panel.appendChild(pre);
        panel.appendChild(btn('✏️ Edit','appsb-primary',function(){editing=true;renderMain();}));}
      else if(kind==='text'&&editing){var ta=h('textarea','appsb-editor');ta.value=content;panel.appendChild(ta);
        var row=h('div','appsb-toolbar');
        row.appendChild(btn('💾 Save','appsb-primary',function(){vfs.write(path,ta.value);
          mirror(path,ta.value);persist();editing=false;render();
          if(ctx.notify)ctx.notify('Files','Saved '+baseName(path));}));
        row.appendChild(btn('Cancel','',function(){editing=false;renderMain();}));
        panel.appendChild(row);}
      else panel.appendChild(h('p','appsb-muted','No preview for '+fileType(path).kind+' files — download to open elsewhere.'));}
    main.appendChild(panel);}
  function download(path){var content=vfs.read(path)||'';
    var blob=new Blob([content],{type:'text/plain'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download=baseName(path);document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){persist();el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Files=Module;WBP.registerApp({id:'files',name:'Files',icon:'📁',category:'Productivity',open:open});}
})();

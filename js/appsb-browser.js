
(function(){'use strict';
/* WhiskyBossPad Browser — mini browser over built-in original sites: tabs, history, bookmarks, address bar. */
var SITES=[
 {
  "domain": "whiskyboss.example",
  "name": "WhiskyBoss Home",
  "category": "portal",
  "tagline": "The front door of the WhiskyBoss web",
  "color": "#2563eb",
  "visits": 1000,
  "sections": [
   {
    "heading": "Welcome to WhiskyBoss Home",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers distilleries, maps and a thousand small websites. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on distilleries."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "atlas.example",
   "deepfield.example",
   "oceanlab.example"
  ]
 },
 {
  "domain": "atlas.example",
  "name": "Pocket Atlas",
  "category": "reference",
  "tagline": "Countries, capitals and curious geography",
  "color": "#16a34a",
  "visits": 8919,
  "sections": [
   {
    "heading": "Welcome to Pocket Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers mountains, rivers, borders and the stories behind place names. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on mountains."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "orbit.example",
   "gardenlog.example",
   "bakery.example"
  ]
 },
 {
  "domain": "orbit.example",
  "name": "Orbit Weekly",
  "category": "science",
  "tagline": "Spaceflight and astronomy, explained plainly",
  "color": "#9333ea",
  "visits": 16838,
  "sections": [
   {
    "heading": "Welcome to Orbit Weekly",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers rockets, telescopes, exoplanets and the occasional comet. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on rockets."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "ferment.example",
   "typefoundry.example",
   "historydesk.example"
  ]
 },
 {
  "domain": "ferment.example",
  "name": "The Ferment Journal",
  "category": "food",
  "tagline": "Bread, pickles, miso and everything bubbling",
  "color": "#ea580c",
  "visits": 24757,
  "sections": [
   {
    "heading": "Welcome to The Ferment Journal",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers starter care, brine ratios and patient flavour building. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on starter care."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "casknotes.example",
   "soundlab.example",
   "codegarden.example"
  ]
 },
 {
  "domain": "casknotes.example",
  "name": "Cask Notes",
  "category": "whisky",
  "tagline": "Tasting notes without the snobbery",
  "color": "#0891b2",
  "visits": 32676,
  "sections": [
   {
    "heading": "Welcome to Cask Notes",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers barley, oak, peat smoke and how to nose a dram properly. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on barley."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "trailhead.example",
   "chessclub.example",
   "birdwatch.example"
  ]
 },
 {
  "domain": "trailhead.example",
  "name": "Trailhead TW",
  "category": "travel",
  "tagline": "Taiwan hikes, hot springs and island ferries",
  "color": "#db2777",
  "visits": 40595,
  "sections": [
   {
    "heading": "Welcome to Trailhead TW",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers trail grades, weather windows and post-hike noodle stops. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on trail grades."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "pixelforge.example",
   "railfan.example",
   "staratlas.example"
  ]
 },
 {
  "domain": "pixelforge.example",
  "name": "Pixel Forge",
  "category": "tech",
  "tagline": "Making tiny games and generative art",
  "color": "#2563eb",
  "visits": 48514,
  "sections": [
   {
    "heading": "Welcome to Pixel Forge",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers canvas tricks, shaders, chiptune and procedural worlds. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on canvas tricks."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "deepfield.example",
   "oceanlab.example",
   "teahouse.example"
  ]
 },
 {
  "domain": "deepfield.example",
  "name": "Deep Field",
  "category": "science",
  "tagline": "Astronomy photographs and what they mean",
  "color": "#16a34a",
  "visits": 56433,
  "sections": [
   {
    "heading": "Welcome to Deep Field",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers nebulae, galaxy clusters and very patient exposure times. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on nebulae."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "gardenlog.example",
   "bakery.example",
   "boardroom.example"
  ]
 },
 {
  "domain": "gardenlog.example",
  "name": "The Garden Log",
  "category": "home",
  "tagline": "Vegetables, herbs and honest failures",
  "color": "#9333ea",
  "visits": 64352,
  "sections": [
   {
    "heading": "Welcome to The Garden Log",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers soil, seasons, companion planting and slug diplomacy. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on soil."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "typefoundry.example",
   "historydesk.example",
   "photoessays.example"
  ]
 },
 {
  "domain": "typefoundry.example",
  "name": "Type Foundry",
  "category": "design",
  "tagline": "Fonts, letterforms and readable interfaces",
  "color": "#ea580c",
  "visits": 72271,
  "sections": [
   {
    "heading": "Welcome to Type Foundry",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers kerning, x-height and why some type feels friendly. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on kerning."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "soundlab.example",
   "codegarden.example",
   "volcano.example"
  ]
 },
 {
  "domain": "soundlab.example",
  "name": "Sound Lab",
  "category": "music",
  "tagline": "Synthesis, acoustics and listening tests",
  "color": "#0891b2",
  "visits": 80190,
  "sections": [
   {
    "heading": "Welcome to Sound Lab",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers oscillators, filters, room modes and ear training. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on oscillators."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "chessclub.example",
   "birdwatch.example",
   "lighthouse.example"
  ]
 },
 {
  "domain": "chessclub.example",
  "name": "The Quiet Chess Club",
  "category": "games",
  "tagline": "Openings, endgames and friendly analysis",
  "color": "#db2777",
  "visits": 88109,
  "sections": [
   {
    "heading": "Welcome to The Quiet Chess Club",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers pawn structures, rook endings and blunder avoidance. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on pawn structures."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "railfan.example",
   "staratlas.example",
   "synthmuseum.example"
  ]
 },
 {
  "domain": "railfan.example",
  "name": "Railfan Atlas",
  "category": "travel",
  "tagline": "Trains of the world, line by line",
  "color": "#2563eb",
  "visits": 6028,
  "sections": [
   {
    "heading": "Welcome to Railfan Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers mountain railways, night trains and station architecture. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on mountain railways."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "oceanlab.example",
   "teahouse.example",
   "mathcorner.example"
  ]
 },
 {
  "domain": "oceanlab.example",
  "name": "Ocean Lab",
  "category": "science",
  "tagline": "Tides, currents and deep-sea creatures",
  "color": "#16a34a",
  "visits": 13947,
  "sections": [
   {
    "heading": "Welcome to Ocean Lab",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers thermoclines, whale songs and hydrothermal vents. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on thermoclines."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "bakery.example",
   "boardroom.example",
   "craftpaper.example"
  ]
 },
 {
  "domain": "bakery.example",
  "name": "Crumb & Craft",
  "category": "food",
  "tagline": "Baking science for home ovens",
  "color": "#9333ea",
  "visits": 21866,
  "sections": [
   {
    "heading": "Welcome to Crumb & Craft",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers hydration, lamination and the Maillard reaction. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on hydration."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "historydesk.example",
   "photoessays.example",
   "weatherroom.example"
  ]
 },
 {
  "domain": "historydesk.example",
  "name": "The History Desk",
  "category": "reference",
  "tagline": "Short histories of everyday things",
  "color": "#ea580c",
  "visits": 29785,
  "sections": [
   {
    "heading": "Welcome to The History Desk",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers buttons, maps, calendars and the invention of weekends. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on buttons."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "codegarden.example",
   "volcano.example",
   "islandferry.example"
  ]
 },
 {
  "domain": "codegarden.example",
  "name": "Code Garden",
  "category": "tech",
  "tagline": "Small programs, grown slowly",
  "color": "#0891b2",
  "visits": 37704,
  "sections": [
   {
    "heading": "Welcome to Code Garden",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers algorithms, data structures and refactoring with kindness. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on algorithms."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "birdwatch.example",
   "lighthouse.example",
   "robotics.example"
  ]
 },
 {
  "domain": "birdwatch.example",
  "name": "Birdwatch Notes",
  "category": "nature",
  "tagline": "Identifying birds by sight and sound",
  "color": "#db2777",
  "visits": 45623,
  "sections": [
   {
    "heading": "Welcome to Birdwatch Notes",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers migration timing, field marks and dawn chorus etiquette. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on migration timing."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "staratlas.example",
   "synthmuseum.example",
   "fungi.example"
  ]
 },
 {
  "domain": "staratlas.example",
  "name": "Star Atlas",
  "category": "science",
  "tagline": "Constellations for every season",
  "color": "#2563eb",
  "visits": 53542,
  "sections": [
   {
    "heading": "Welcome to Star Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers star hopping, magnitude scales and dark-sky manners. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on star hopping."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "teahouse.example",
   "mathcorner.example",
   "calligraphy.example"
  ]
 },
 {
  "domain": "teahouse.example",
  "name": "The Tea House",
  "category": "food",
  "tagline": "Oolong, pu-erh and careful brewing",
  "color": "#16a34a",
  "visits": 61461,
  "sections": [
   {
    "heading": "Welcome to The Tea House",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers water temperature, vessel choice and mountain teas. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on water temperature."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "boardroom.example",
   "craftpaper.example",
   "coffeeatlas.example"
  ]
 },
 {
  "domain": "boardroom.example",
  "name": "Board Game Shelf",
  "category": "games",
  "tagline": "Reviews and strategy for tabletop nights",
  "color": "#9333ea",
  "visits": 69380,
  "sections": [
   {
    "heading": "Welcome to Board Game Shelf",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers engine builders, trick-taking and teaching games well. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on engine builders."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "photoessays.example",
   "weatherroom.example",
   "geology.example"
  ]
 },
 {
  "domain": "photoessays.example",
  "name": "Photo Essays",
  "category": "art",
  "tagline": "Stories told in twelve frames",
  "color": "#ea580c",
  "visits": 77299,
  "sections": [
   {
    "heading": "Welcome to Photo Essays",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers street photography, sequencing and honest captions. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on street photography."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "volcano.example",
   "islandferry.example",
   "astronaut.example"
  ]
 },
 {
  "domain": "volcano.example",
  "name": "Volcano Watch",
  "category": "science",
  "tagline": "Eruptions, lava and island building",
  "color": "#0891b2",
  "visits": 85218,
  "sections": [
   {
    "heading": "Welcome to Volcano Watch",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers shield volcanoes, ash plumes and monitoring networks. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on shield volcanoes."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "lighthouse.example",
   "robotics.example",
   "cycling.example"
  ]
 },
 {
  "domain": "lighthouse.example",
  "name": "Lighthouse Society",
  "category": "travel",
  "tagline": "Beacons, keepers and wild coastlines",
  "color": "#db2777",
  "visits": 3137,
  "sections": [
   {
    "heading": "Welcome to Lighthouse Society",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers Fresnel lenses, fog signals and lighthouse stays. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on Fresnel lenses."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "synthmuseum.example",
   "fungi.example",
   "marathon.example"
  ]
 },
 {
  "domain": "synthmuseum.example",
  "name": "Synth Museum",
  "category": "music",
  "tagline": "Electronic instruments through the decades",
  "color": "#2563eb",
  "visits": 11056,
  "sections": [
   {
    "heading": "Welcome to Synth Museum",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers modular systems, drum machines and tape loops. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on modular systems."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "mathcorner.example",
   "calligraphy.example",
   "sourdough.example"
  ]
 },
 {
  "domain": "mathcorner.example",
  "name": "Math Corner",
  "category": "reference",
  "tagline": "Puzzles and proofs for curious minds",
  "color": "#16a34a",
  "visits": 18975,
  "sections": [
   {
    "heading": "Welcome to Math Corner",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers number theory, geometry tricks and probability traps. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on number theory."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "craftpaper.example",
   "coffeeatlas.example",
   "aquarium.example"
  ]
 },
 {
  "domain": "craftpaper.example",
  "name": "Paper Craft Co",
  "category": "art",
  "tagline": "Origami, bookbinding and paper engineering",
  "color": "#9333ea",
  "visits": 26894,
  "sections": [
   {
    "heading": "Welcome to Paper Craft Co",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers crease patterns, pop-up mechanisms and paper choice. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on crease patterns."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "weatherroom.example",
   "geology.example",
   "beekeeping.example"
  ]
 },
 {
  "domain": "weatherroom.example",
  "name": "The Weather Room",
  "category": "science",
  "tagline": "How forecasts are actually made",
  "color": "#ea580c",
  "visits": 34813,
  "sections": [
   {
    "heading": "Welcome to The Weather Room",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers ensemble models, radar loops and cloud reading. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on ensemble models."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "islandferry.example",
   "astronaut.example",
   "woodwork.example"
  ]
 },
 {
  "domain": "islandferry.example",
  "name": "Island Ferry Guide",
  "category": "travel",
  "tagline": "Schedules and sea conditions for small islands",
  "color": "#0891b2",
  "visits": 42732,
  "sections": [
   {
    "heading": "Welcome to Island Ferry Guide",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers swell forecasts, harbour etiquette and seasickness tips. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on swell forecasts."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "robotics.example",
   "cycling.example",
   "knitting.example"
  ]
 },
 {
  "domain": "robotics.example",
  "name": "Robotics Bench",
  "category": "tech",
  "tagline": "Motors, sensors and small autonomous things",
  "color": "#db2777",
  "visits": 50651,
  "sections": [
   {
    "heading": "Welcome to Robotics Bench",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers PID control, line following and battery budgets. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on PID control."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "fungi.example",
   "marathon.example",
   "astronomy.example"
  ]
 },
 {
  "domain": "fungi.example",
  "name": "Fungi Field Guide",
  "category": "nature",
  "tagline": "Mushrooms, moulds and mycelial networks",
  "color": "#2563eb",
  "visits": 58570,
  "sections": [
   {
    "heading": "Welcome to Fungi Field Guide",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers spore prints, edibility caution and forest ecology. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on spore prints."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "calligraphy.example",
   "sourdough.example",
   "linguistics.example"
  ]
 },
 {
  "domain": "calligraphy.example",
  "name": "Ink & Brush",
  "category": "art",
  "tagline": "Calligraphy practice and lettering history",
  "color": "#16a34a",
  "visits": 66489,
  "sections": [
   {
    "heading": "Welcome to Ink & Brush",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers stroke order, ink grinding and composition. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on stroke order."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "coffeeatlas.example",
   "aquarium.example",
   "cartography.example"
  ]
 },
 {
  "domain": "coffeeatlas.example",
  "name": "Coffee Atlas",
  "category": "food",
  "tagline": "Origins, roasting and brewing ratios",
  "color": "#9333ea",
  "visits": 74408,
  "sections": [
   {
    "heading": "Welcome to Coffee Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers altitude, processing methods and extraction curves. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on altitude."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "geology.example",
   "beekeeping.example",
   "filmclub.example"
  ]
 },
 {
  "domain": "geology.example",
  "name": "Rock Garden",
  "category": "science",
  "tagline": "Minerals, faults and deep time",
  "color": "#ea580c",
  "visits": 82327,
  "sections": [
   {
    "heading": "Welcome to Rock Garden",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers crystal systems, plate tectonics and fossil hunting. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on crystal systems."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "astronaut.example",
   "woodwork.example",
   "jazzarchive.example"
  ]
 },
 {
  "domain": "astronaut.example",
  "name": "Crew Notes",
  "category": "science",
  "tagline": "Life aboard a space station",
  "color": "#0891b2",
  "visits": 90246,
  "sections": [
   {
    "heading": "Welcome to Crew Notes",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers exercise rigs, water recycling and orbital sunrises. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on exercise rigs."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "cycling.example",
   "knitting.example",
   "climbing.example"
  ]
 },
 {
  "domain": "cycling.example",
  "name": "The Cycling Page",
  "category": "sport",
  "tagline": "Routes, repairs and riding farther",
  "color": "#db2777",
  "visits": 8165,
  "sections": [
   {
    "heading": "Welcome to The Cycling Page",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers gear ratios, tyre pressure and climbing pacing. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on gear ratios."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "marathon.example",
   "astronomy.example",
   "sailing.example"
  ]
 },
 {
  "domain": "marathon.example",
  "name": "Marathon Mind",
  "category": "sport",
  "tagline": "Training science for long distances",
  "color": "#2563eb",
  "visits": 16084,
  "sections": [
   {
    "heading": "Welcome to Marathon Mind",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers heart-rate zones, fuelling and taper week nerves. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on heart-rate zones."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "sourdough.example",
   "linguistics.example",
   "photography.example"
  ]
 },
 {
  "domain": "sourdough.example",
  "name": "Sourdough School",
  "category": "food",
  "tagline": "One starter, endless loaves",
  "color": "#16a34a",
  "visits": 24003,
  "sections": [
   {
    "heading": "Welcome to Sourdough School",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers feeding schedules, shaping tension and scoring patterns. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on feeding schedules."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "aquarium.example",
   "cartography.example",
   "gardendesign.example"
  ]
 },
 {
  "domain": "aquarium.example",
  "name": "The Quiet Aquarium",
  "category": "nature",
  "tagline": "Freshwater tanks and patient fishkeeping",
  "color": "#9333ea",
  "visits": 31922,
  "sections": [
   {
    "heading": "Welcome to The Quiet Aquarium",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers nitrogen cycle, aquascaping and plant lighting. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on nitrogen cycle."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "beekeeping.example",
   "filmclub.example",
   "homelab.example"
  ]
 },
 {
  "domain": "beekeeping.example",
  "name": "Bee Yard",
  "category": "nature",
  "tagline": "Hives, honey and pollinator gardens",
  "color": "#ea580c",
  "visits": 39841,
  "sections": [
   {
    "heading": "Welcome to Bee Yard",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers queen cells, varroa management and honey extraction. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on queen cells."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "woodwork.example",
   "jazzarchive.example",
   "retrocomputing.example"
  ]
 },
 {
  "domain": "woodwork.example",
  "name": "Bench & Chisel",
  "category": "craft",
  "tagline": "Joinery, sharpening and timber choice",
  "color": "#0891b2",
  "visits": 47760,
  "sections": [
   {
    "heading": "Welcome to Bench & Chisel",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers dovetails, grain direction and finishing oils. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on dovetails."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "knitting.example",
   "climbing.example",
   "boardgames.example"
  ]
 },
 {
  "domain": "knitting.example",
  "name": "The Knitting Circle",
  "category": "craft",
  "tagline": "Patterns, yarn maths and fixing mistakes",
  "color": "#db2777",
  "visits": 55679,
  "sections": [
   {
    "heading": "Welcome to The Knitting Circle",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers gauge swatches, lace charts and blocking. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on gauge swatches."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "astronomy.example",
   "sailing.example",
   "puzzlepost.example"
  ]
 },
 {
  "domain": "astronomy.example",
  "name": "Backyard Astronomy",
  "category": "science",
  "tagline": "Telescopes for small balconies",
  "color": "#2563eb",
  "visits": 63598,
  "sections": [
   {
    "heading": "Welcome to Backyard Astronomy",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers collimation, eyepieces and light pollution filters. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on collimation."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "linguistics.example",
   "photography.example",
   "noodlelab.example"
  ]
 },
 {
  "domain": "linguistics.example",
  "name": "Word Roots",
  "category": "reference",
  "tagline": "Etymology and language families",
  "color": "#16a34a",
  "visits": 71517,
  "sections": [
   {
    "heading": "Welcome to Word Roots",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers sound change, loanwords and false friends. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on sound change."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "cartography.example",
   "gardendesign.example",
   "dumpling.example"
  ]
 },
 {
  "domain": "cartography.example",
  "name": "Map Room",
  "category": "reference",
  "tagline": "How maps lie and why that is useful",
  "color": "#9333ea",
  "visits": 79436,
  "sections": [
   {
    "heading": "Welcome to Map Room",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers projections, scale bars and thematic mapping. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on projections."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "filmclub.example",
   "homelab.example",
   "nightmarket.example"
  ]
 },
 {
  "domain": "filmclub.example",
  "name": "The Film Club",
  "category": "art",
  "tagline": "Cinema history and weekly screenings",
  "color": "#ea580c",
  "visits": 87355,
  "sections": [
   {
    "heading": "Welcome to The Film Club",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers montage, aspect ratios and restoration stories. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on montage."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "jazzarchive.example",
   "retrocomputing.example",
   "hotspring.example"
  ]
 },
 {
  "domain": "jazzarchive.example",
  "name": "Jazz Archive",
  "category": "music",
  "tagline": "Recordings, sidemen and lost sessions",
  "color": "#0891b2",
  "visits": 5274,
  "sections": [
   {
    "heading": "Welcome to Jazz Archive",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers bebop harmony, rhythm sections and reissue notes. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on bebop harmony."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "climbing.example",
   "boardgames.example",
   "teatrail.example"
  ]
 },
 {
  "domain": "climbing.example",
  "name": "Boulder & Rope",
  "category": "sport",
  "tagline": "Climbing technique and route setting",
  "color": "#db2777",
  "visits": 13193,
  "sections": [
   {
    "heading": "Welcome to Boulder & Rope",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers footwork, dynamic moves and finger training. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on footwork."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "sailing.example",
   "puzzlepost.example",
   "whiskytrail.example"
  ]
 },
 {
  "domain": "sailing.example",
  "name": "Harbour Lights Sailing",
  "category": "sport",
  "tagline": "Small boats and coastal navigation",
  "color": "#2563eb",
  "visits": 21112,
  "sections": [
   {
    "heading": "Welcome to Harbour Lights Sailing",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers points of sail, anchoring and weather routing. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on points of sail."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "photography.example",
   "noodlelab.example",
   "barrelworks.example"
  ]
 },
 {
  "domain": "photography.example",
  "name": "Exposure Triangle",
  "category": "art",
  "tagline": "Camera craft from first principles",
  "color": "#16a34a",
  "visits": 29031,
  "sections": [
   {
    "heading": "Welcome to Exposure Triangle",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers aperture, shutter, ISO and honest histograms. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on aperture."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "gardendesign.example",
   "dumpling.example",
   "maltings.example"
  ]
 },
 {
  "domain": "gardendesign.example",
  "name": "Garden Design Studio",
  "category": "home",
  "tagline": "Layouts for small urban gardens",
  "color": "#9333ea",
  "visits": 36950,
  "sections": [
   {
    "heading": "Welcome to Garden Design Studio",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers borrowed scenery, paths and year-round structure. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on borrowed scenery."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "homelab.example",
   "nightmarket.example",
   "cocktail.example"
  ]
 },
 {
  "domain": "homelab.example",
  "name": "Home Lab",
  "category": "tech",
  "tagline": "Servers under the stairs",
  "color": "#ea580c",
  "visits": 44869,
  "sections": [
   {
    "heading": "Welcome to Home Lab",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers virtualisation, backups and quiet cooling. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on virtualisation."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "retrocomputing.example",
   "hotspring.example",
   "vinyl.example"
  ]
 },
 {
  "domain": "retrocomputing.example",
  "name": "Retro Computing",
  "category": "tech",
  "tagline": "Eight-bit machines and their keepers",
  "color": "#0891b2",
  "visits": 52788,
  "sections": [
   {
    "heading": "Welcome to Retro Computing",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers sprite limits, tape loading and demoscene tricks. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on sprite limits."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "boardgames.example",
   "teatrail.example",
   "choral.example"
  ]
 },
 {
  "domain": "boardgames.example",
  "name": "Meeple Metrics",
  "category": "games",
  "tagline": "Statistics of board game design",
  "color": "#db2777",
  "visits": 60707,
  "sections": [
   {
    "heading": "Welcome to Meeple Metrics",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers randomness, catch-up mechanics and playtesting. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on randomness."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "puzzlepost.example",
   "whiskytrail.example",
   "opera.example"
  ]
 },
 {
  "domain": "puzzlepost.example",
  "name": "The Puzzle Post",
  "category": "games",
  "tagline": "Crosswords, logic grids and riddles",
  "color": "#2563eb",
  "visits": 68626,
  "sections": [
   {
    "heading": "Welcome to The Puzzle Post",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers cryptic clues, Sudoku variants and puzzle hunts. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on cryptic clues."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "noodlelab.example",
   "barrelworks.example",
   "ballet.example"
  ]
 },
 {
  "domain": "noodlelab.example",
  "name": "Noodle Lab",
  "category": "food",
  "tagline": "Hand-pulled, knife-cut and everything slurpable",
  "color": "#16a34a",
  "visits": 76545,
  "sections": [
   {
    "heading": "Welcome to Noodle Lab",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers dough hydration, alkaline salts and broth clarity. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on dough hydration."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "dumpling.example",
   "maltings.example",
   "pottery.example"
  ]
 },
 {
  "domain": "dumpling.example",
  "name": "Dumpling Diaries",
  "category": "food",
  "tagline": "Folds, fillings and dipping sauces",
  "color": "#9333ea",
  "visits": 84464,
  "sections": [
   {
    "heading": "Welcome to Dumpling Diaries",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers pleating technique, wrapper thickness and steamer timing. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on pleating technique."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "nightmarket.example",
   "cocktail.example",
   "glassblowing.example"
  ]
 },
 {
  "domain": "nightmarket.example",
  "name": "Night Market Guide",
  "category": "travel",
  "tagline": "Stalls, snacks and how to pace yourself",
  "color": "#ea580c",
  "visits": 2383,
  "sections": [
   {
    "heading": "Welcome to Night Market Guide",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers pepper buns, oyster omelettes and queue strategy. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on pepper buns."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "hotspring.example",
   "vinyl.example",
   "bookbinding.example"
  ]
 },
 {
  "domain": "hotspring.example",
  "name": "Hot Spring Atlas",
  "category": "travel",
  "tagline": "Onsen and beitou-style bathing",
  "color": "#0891b2",
  "visits": 10302,
  "sections": [
   {
    "heading": "Welcome to Hot Spring Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers water chemistry, etiquette and mountain springs. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on water chemistry."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "teatrail.example",
   "choral.example",
   "fern.example"
  ]
 },
 {
  "domain": "teatrail.example",
  "name": "Tea Trail",
  "category": "travel",
  "tagline": "High-mountain tea country",
  "color": "#db2777",
  "visits": 18221,
  "sections": [
   {
    "heading": "Welcome to Tea Trail",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers Alishan gardens, roasting houses and tasting flights. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on Alishan gardens."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "whiskytrail.example",
   "opera.example",
   "tide.example"
  ]
 },
 {
  "domain": "whiskytrail.example",
  "name": "Whisky Trail",
  "category": "whisky",
  "tagline": "Distilleries worth the detour",
  "color": "#2563eb",
  "visits": 26140,
  "sections": [
   {
    "heading": "Welcome to Whisky Trail",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers still shapes, warehouse tours and cask strength pours. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on still shapes."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "barrelworks.example",
   "ballet.example",
   "sourdough2.example"
  ]
 },
 {
  "domain": "barrelworks.example",
  "name": "Barrel Works",
  "category": "whisky",
  "tagline": "Cooperages and the life of an oak cask",
  "color": "#16a34a",
  "visits": 34059,
  "sections": [
   {
    "heading": "Welcome to Barrel Works",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers toasting levels, stave seasoning and cask repair. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on toasting levels."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "maltings.example",
   "pottery.example",
   "origami2.example"
  ]
 },
 {
  "domain": "maltings.example",
  "name": "The Maltings",
  "category": "whisky",
  "tagline": "Barley, germination and kilning",
  "color": "#9333ea",
  "visits": 41978,
  "sections": [
   {
    "heading": "Welcome to The Maltings",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers peat smoke chemistry and floor malting. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on peat smoke chemistry and floor malting."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "cocktail.example",
   "glassblowing.example",
   "astro2.example"
  ]
 },
 {
  "domain": "cocktail.example",
  "name": "The Mixing Glass",
  "category": "food",
  "tagline": "Cocktail technique and balance",
  "color": "#ea580c",
  "visits": 49897,
  "sections": [
   {
    "heading": "Welcome to The Mixing Glass",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers dilution, citrus oils and ice management. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on dilution."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "vinyl.example",
   "bookbinding.example",
   "rail2.example"
  ]
 },
 {
  "domain": "vinyl.example",
  "name": "Vinyl Corner",
  "category": "music",
  "tagline": "Records, turntables and listening rooms",
  "color": "#0891b2",
  "visits": 57816,
  "sections": [
   {
    "heading": "Welcome to Vinyl Corner",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers cartridge alignment, pressing quality and crate digging. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on cartridge alignment."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "choral.example",
   "fern.example",
   "tea2.example"
  ]
 },
 {
  "domain": "choral.example",
  "name": "Choral Society",
  "category": "music",
  "tagline": "Singing in parts, joyfully",
  "color": "#db2777",
  "visits": 65735,
  "sections": [
   {
    "heading": "Welcome to Choral Society",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers breath support, blend and rehearsal discipline. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on breath support."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "opera.example",
   "tide.example",
   "code2.example"
  ]
 },
 {
  "domain": "opera.example",
  "name": "Opera Notes",
  "category": "music",
  "tagline": "Stories, voices and staging",
  "color": "#2563eb",
  "visits": 73654,
  "sections": [
   {
    "heading": "Welcome to Opera Notes",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers voice types, surtitles and famous arias. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on voice types."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "ballet.example",
   "sourdough2.example",
   "bird2.example"
  ]
 },
 {
  "domain": "ballet.example",
  "name": "Ballet Studio",
  "category": "art",
  "tagline": "Technique, repertoire and pointe work",
  "color": "#16a34a",
  "visits": 81573,
  "sections": [
   {
    "heading": "Welcome to Ballet Studio",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers turnout, port de bras and injury prevention. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on turnout."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "pottery.example",
   "origami2.example",
   "map2.example"
  ]
 },
 {
  "domain": "pottery.example",
  "name": "Kiln & Clay",
  "category": "craft",
  "tagline": "Throwing, glazing and firing",
  "color": "#9333ea",
  "visits": 89492,
  "sections": [
   {
    "heading": "Welcome to Kiln & Clay",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers centring, cone temperatures and glaze chemistry. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on centring."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "glassblowing.example",
   "astro2.example",
   "film2.example"
  ]
 },
 {
  "domain": "glassblowing.example",
  "name": "Glass Studio",
  "category": "craft",
  "tagline": "Hot glass and cold working",
  "color": "#ea580c",
  "visits": 7411,
  "sections": [
   {
    "heading": "Welcome to Glass Studio",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers gathering, annealing and colour rods. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on gathering."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "bookbinding.example",
   "rail2.example",
   "jazz2.example"
  ]
 },
 {
  "domain": "bookbinding.example",
  "name": "Bound by Hand",
  "category": "craft",
  "tagline": "Sewn bindings and beautiful endpapers",
  "color": "#0891b2",
  "visits": 15330,
  "sections": [
   {
    "heading": "Welcome to Bound by Hand",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers signatures, headbands and leather paring. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on signatures."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "fern.example",
   "tea2.example",
   "climb2.example"
  ]
 },
 {
  "domain": "fern.example",
  "name": "Ferns & Moss",
  "category": "nature",
  "tagline": "Notes and guides on shade gardens",
  "color": "#db2777",
  "visits": 23249,
  "sections": [
   {
    "heading": "Welcome to Ferns & Moss",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers shade gardens, spore propagation and terrarium building. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on shade gardens."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "tide.example",
   "code2.example",
   "sail2.example"
  ]
 },
 {
  "domain": "tide.example",
  "name": "Tide Tables",
  "category": "science",
  "tagline": "Notes and guides on tidal harmonics",
  "color": "#2563eb",
  "visits": 31168,
  "sections": [
   {
    "heading": "Welcome to Tide Tables",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers tidal harmonics, moon phases and safe rockpooling. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on tidal harmonics."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "sourdough2.example",
   "bird2.example",
   "photo2.example"
  ]
 },
 {
  "domain": "sourdough2.example",
  "name": "Crust Science",
  "category": "food",
  "tagline": "Notes and guides on oven spring",
  "color": "#16a34a",
  "visits": 39087,
  "sections": [
   {
    "heading": "Welcome to Crust Science",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers oven spring, scoring angles and steam injection. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on oven spring."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "origami2.example",
   "map2.example",
   "garden2.example"
  ]
 },
 {
  "domain": "origami2.example",
  "name": "Fold Patterns",
  "category": "art",
  "tagline": "Notes and guides on crease patterns",
  "color": "#9333ea",
  "visits": 47006,
  "sections": [
   {
    "heading": "Welcome to Fold Patterns",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers crease patterns, tessellations and wet folding. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on crease patterns."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "astro2.example",
   "film2.example",
   "lab2.example"
  ]
 },
 {
  "domain": "astro2.example",
  "name": "Comet Watch",
  "category": "science",
  "tagline": "Notes and guides on comet orbits",
  "color": "#ea580c",
  "visits": 54925,
  "sections": [
   {
    "heading": "Welcome to Comet Watch",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers comet orbits, tail physics and observation logs. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on comet orbits."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "rail2.example",
   "jazz2.example",
   "retro2.example"
  ]
 },
 {
  "domain": "rail2.example",
  "name": "Station Architecture",
  "category": "travel",
  "tagline": "Notes and guides on canopies",
  "color": "#0891b2",
  "visits": 62844,
  "sections": [
   {
    "heading": "Welcome to Station Architecture",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers canopies, clock towers and platform design. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on canopies."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "tea2.example",
   "climb2.example",
   "puzzle2.example"
  ]
 },
 {
  "domain": "tea2.example",
  "name": "High Mountain Tea",
  "category": "food",
  "tagline": "Notes and guides on altitude",
  "color": "#db2777",
  "visits": 70763,
  "sections": [
   {
    "heading": "Welcome to High Mountain Tea",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers altitude, mist and slow oxidation. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on altitude."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "code2.example",
   "sail2.example",
   "noodle2.example"
  ]
 },
 {
  "domain": "code2.example",
  "name": "Tiny Compilers",
  "category": "tech",
  "tagline": "Notes and guides on lexers",
  "color": "#2563eb",
  "visits": 78682,
  "sections": [
   {
    "heading": "Welcome to Tiny Compilers",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers lexers, parsers and bytecode for fun. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on lexers."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "bird2.example",
   "photo2.example",
   "market2.example"
  ]
 },
 {
  "domain": "bird2.example",
  "name": "Dawn Chorus",
  "category": "nature",
  "tagline": "Notes and guides on song identification and territory mapping",
  "color": "#16a34a",
  "visits": 86601,
  "sections": [
   {
    "heading": "Welcome to Dawn Chorus",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers song identification and territory mapping. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on song identification and territory mapping."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "map2.example",
   "garden2.example",
   "spring2.example"
  ]
 },
 {
  "domain": "map2.example",
  "name": "Old Maps",
  "category": "reference",
  "tagline": "Notes and guides on antique cartography and vanished coastlines",
  "color": "#9333ea",
  "visits": 4520,
  "sections": [
   {
    "heading": "Welcome to Old Maps",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers antique cartography and vanished coastlines. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on antique cartography and vanished coastlines."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "film2.example",
   "lab2.example",
   "whisky2.example"
  ]
 },
 {
  "domain": "film2.example",
  "name": "Silent Cinema",
  "category": "art",
  "tagline": "Notes and guides on intertitles",
  "color": "#ea580c",
  "visits": 12439,
  "sections": [
   {
    "heading": "Welcome to Silent Cinema",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers intertitles, tinting and live accompaniment. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on intertitles."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "jazz2.example",
   "retro2.example",
   "barrel2.example"
  ]
 },
 {
  "domain": "jazz2.example",
  "name": "Bebop Harmony",
  "category": "music",
  "tagline": "Notes and guides on tritone substitution and rhythm changes",
  "color": "#0891b2",
  "visits": 20358,
  "sections": [
   {
    "heading": "Welcome to Bebop Harmony",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers tritone substitution and rhythm changes. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on tritone substitution and rhythm changes."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "climb2.example",
   "puzzle2.example",
   "malt2.example"
  ]
 },
 {
  "domain": "climb2.example",
  "name": "Route Setting",
  "category": "sport",
  "tagline": "Notes and guides on hold selection",
  "color": "#db2777",
  "visits": 28277,
  "sections": [
   {
    "heading": "Welcome to Route Setting",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers hold selection, flow and grading honesty. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on hold selection."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "sail2.example",
   "noodle2.example",
   "cocktail2.example"
  ]
 },
 {
  "domain": "sail2.example",
  "name": "Knot Library",
  "category": "sport",
  "tagline": "Notes and guides on bowlines",
  "color": "#2563eb",
  "visits": 36196,
  "sections": [
   {
    "heading": "Welcome to Knot Library",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers bowlines, hitches and splicing rope. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on bowlines."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "photo2.example",
   "market2.example",
   "vinyl2.example"
  ]
 },
 {
  "domain": "photo2.example",
  "name": "Film Photography",
  "category": "art",
  "tagline": "Notes and guides on emulsions",
  "color": "#16a34a",
  "visits": 44115,
  "sections": [
   {
    "heading": "Welcome to Film Photography",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers emulsions, development and scanning. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on emulsions."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "garden2.example",
   "spring2.example",
   "choral2.example"
  ]
 },
 {
  "domain": "garden2.example",
  "name": "Herb Spiral",
  "category": "home",
  "tagline": "Notes and guides on microclimates and companion herbs",
  "color": "#9333ea",
  "visits": 52034,
  "sections": [
   {
    "heading": "Welcome to Herb Spiral",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers microclimates and companion herbs. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on microclimates and companion herbs."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "lab2.example",
   "whisky2.example",
   "opera2.example"
  ]
 },
 {
  "domain": "lab2.example",
  "name": "Home Server",
  "category": "tech",
  "tagline": "Notes and guides on containers",
  "color": "#ea580c",
  "visits": 59953,
  "sections": [
   {
    "heading": "Welcome to Home Server",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers containers, reverse proxies and backups. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on containers."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "retro2.example",
   "barrel2.example",
   "ballet2.example"
  ]
 },
 {
  "domain": "retro2.example",
  "name": "CRT Corner",
  "category": "tech",
  "tagline": "Notes and guides on scanlines",
  "color": "#0891b2",
  "visits": 67872,
  "sections": [
   {
    "heading": "Welcome to CRT Corner",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers scanlines, phosphors and calibration. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on scanlines."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "puzzle2.example",
   "malt2.example",
   "pottery2.example"
  ]
 },
 {
  "domain": "puzzle2.example",
  "name": "Logic Puzzles",
  "category": "games",
  "tagline": "Notes and guides on nonograms",
  "color": "#db2777",
  "visits": 75791,
  "sections": [
   {
    "heading": "Welcome to Logic Puzzles",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers nonograms, nurikabe and slitherlink. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on nonograms."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "noodle2.example",
   "cocktail2.example",
   "glass2.example"
  ]
 },
 {
  "domain": "noodle2.example",
  "name": "Broth Basics",
  "category": "food",
  "tagline": "Notes and guides on clarity",
  "color": "#2563eb",
  "visits": 83710,
  "sections": [
   {
    "heading": "Welcome to Broth Basics",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers clarity, emulsification and tare. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on clarity."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "market2.example",
   "vinyl2.example",
   "book2.example"
  ]
 },
 {
  "domain": "market2.example",
  "name": "Morning Markets",
  "category": "travel",
  "tagline": "Notes and guides on wet markets",
  "color": "#16a34a",
  "visits": 1629,
  "sections": [
   {
    "heading": "Welcome to Morning Markets",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers wet markets, bargaining and seasonal produce. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on wet markets."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "spring2.example",
   "choral2.example",
   "knit2.example"
  ]
 },
 {
  "domain": "spring2.example",
  "name": "Mountain Springs",
  "category": "travel",
  "tagline": "Notes and guides on source water",
  "color": "#9333ea",
  "visits": 9548,
  "sections": [
   {
    "heading": "Welcome to Mountain Springs",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers source water, minerals and bathing etiquette. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on source water."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "whisky2.example",
   "opera2.example",
   "wood2.example"
  ]
 },
 {
  "domain": "whisky2.example",
  "name": "Warehouse Science",
  "category": "whisky",
  "tagline": "Notes and guides on temperature gradients and angel share",
  "color": "#ea580c",
  "visits": 17467,
  "sections": [
   {
    "heading": "Welcome to Warehouse Science",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers temperature gradients and angel share. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on temperature gradients and angel share."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "barrel2.example",
   "ballet2.example",
   "bee2.example"
  ]
 },
 {
  "domain": "barrel2.example",
  "name": "Oak Species",
  "category": "whisky",
  "tagline": "Notes and guides on American vs European oak and seasoning",
  "color": "#0891b2",
  "visits": 25386,
  "sections": [
   {
    "heading": "Welcome to Oak Species",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers American vs European oak and seasoning. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on American vs European oak and seasoning."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "malt2.example",
   "pottery2.example",
   "aqua2.example"
  ]
 },
 {
  "domain": "malt2.example",
  "name": "Barley Varieties",
  "category": "whisky",
  "tagline": "Notes and guides on heritage grains and flavour precursors",
  "color": "#db2777",
  "visits": 33305,
  "sections": [
   {
    "heading": "Welcome to Barley Varieties",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers heritage grains and flavour precursors. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on heritage grains and flavour precursors."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "cocktail2.example",
   "glass2.example",
   "fungi2.example"
  ]
 },
 {
  "domain": "cocktail2.example",
  "name": "Ice Programme",
  "category": "food",
  "tagline": "Notes and guides on clear ice",
  "color": "#2563eb",
  "visits": 41224,
  "sections": [
   {
    "heading": "Welcome to Ice Programme",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers clear ice, dilution curves and glassware. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on clear ice."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "vinyl2.example",
   "book2.example",
   "robot2.example"
  ]
 },
 {
  "domain": "vinyl2.example",
  "name": "Turntable Setup",
  "category": "music",
  "tagline": "Notes and guides on tracking force",
  "color": "#16a34a",
  "visits": 49143,
  "sections": [
   {
    "heading": "Welcome to Turntable Setup",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers tracking force, azimuth and anti-skate. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on tracking force."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "choral2.example",
   "knit2.example",
   "weather2.example"
  ]
 },
 {
  "domain": "choral2.example",
  "name": "Sight Singing",
  "category": "music",
  "tagline": "Notes and guides on intervals",
  "color": "#9333ea",
  "visits": 57062,
  "sections": [
   {
    "heading": "Welcome to Sight Singing",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers intervals, solfege and rhythm reading. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on intervals."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "opera2.example",
   "wood2.example",
   "whiskyboss.example"
  ]
 },
 {
  "domain": "opera2.example",
  "name": "Voice Types",
  "category": "music",
  "tagline": "Notes and guides on fach system and famous roles",
  "color": "#ea580c",
  "visits": 64981,
  "sections": [
   {
    "heading": "Welcome to Voice Types",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers fach system and famous roles. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on fach system and famous roles."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "ballet2.example",
   "bee2.example",
   "atlas.example"
  ]
 },
 {
  "domain": "ballet2.example",
  "name": "Pointe Work",
  "category": "art",
  "tagline": "Notes and guides on shoe fitting",
  "color": "#0891b2",
  "visits": 72900,
  "sections": [
   {
    "heading": "Welcome to Pointe Work",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers shoe fitting, strength and injury care. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on shoe fitting."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "pottery2.example",
   "aqua2.example",
   "orbit.example"
  ]
 },
 {
  "domain": "pottery2.example",
  "name": "Glaze Chemistry",
  "category": "craft",
  "tagline": "Notes and guides on fluxes",
  "color": "#db2777",
  "visits": 80819,
  "sections": [
   {
    "heading": "Welcome to Glaze Chemistry",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers fluxes, colourants and firing schedules. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on fluxes."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "glass2.example",
   "fungi2.example",
   "ferment.example"
  ]
 },
 {
  "domain": "glass2.example",
  "name": "Lampworking",
  "category": "craft",
  "tagline": "Notes and guides on borosilicate",
  "color": "#2563eb",
  "visits": 88738,
  "sections": [
   {
    "heading": "Welcome to Lampworking",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers borosilicate, annealing and colour. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on borosilicate."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "book2.example",
   "robot2.example",
   "casknotes.example"
  ]
 },
 {
  "domain": "book2.example",
  "name": "Endpapers",
  "category": "craft",
  "tagline": "Notes and guides on marbling",
  "color": "#16a34a",
  "visits": 6657,
  "sections": [
   {
    "heading": "Welcome to Endpapers",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers marbling, paste paper and design. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on marbling."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "knit2.example",
   "weather2.example",
   "trailhead.example"
  ]
 },
 {
  "domain": "knit2.example",
  "name": "Lace Charts",
  "category": "craft",
  "tagline": "Notes and guides on yarn overs",
  "color": "#9333ea",
  "visits": 14576,
  "sections": [
   {
    "heading": "Welcome to Lace Charts",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers yarn overs, decreases and blocking. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on yarn overs."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "wood2.example",
   "whiskyboss.example",
   "pixelforge.example"
  ]
 },
 {
  "domain": "wood2.example",
  "name": "Sharpening",
  "category": "craft",
  "tagline": "Notes and guides on stones",
  "color": "#ea580c",
  "visits": 22495,
  "sections": [
   {
    "heading": "Welcome to Sharpening",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers stones, strops and edge geometry. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on stones."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "bee2.example",
   "atlas.example",
   "deepfield.example"
  ]
 },
 {
  "domain": "bee2.example",
  "name": "Pollinator Garden",
  "category": "nature",
  "tagline": "Notes and guides on native plants and nesting habitat",
  "color": "#0891b2",
  "visits": 30414,
  "sections": [
   {
    "heading": "Welcome to Pollinator Garden",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers native plants and nesting habitat. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on native plants and nesting habitat."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "aqua2.example",
   "orbit.example",
   "gardenlog.example"
  ]
 },
 {
  "domain": "aqua2.example",
  "name": "Aquascape",
  "category": "nature",
  "tagline": "Notes and guides on hardscape",
  "color": "#db2777",
  "visits": 38333,
  "sections": [
   {
    "heading": "Welcome to Aquascape",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers hardscape, plant choice and algae control. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on hardscape."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "fungi2.example",
   "ferment.example",
   "typefoundry.example"
  ]
 },
 {
  "domain": "fungi2.example",
  "name": "Mycelium",
  "category": "nature",
  "tagline": "Notes and guides on substrates",
  "color": "#2563eb",
  "visits": 46252,
  "sections": [
   {
    "heading": "Welcome to Mycelium",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers substrates, fruiting and forest networks. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on substrates."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "robot2.example",
   "casknotes.example",
   "soundlab.example"
  ]
 },
 {
  "domain": "robot2.example",
  "name": "Line Followers",
  "category": "tech",
  "tagline": "Notes and guides on sensors",
  "color": "#16a34a",
  "visits": 54171,
  "sections": [
   {
    "heading": "Welcome to Line Followers",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers sensors, PID tuning and chassis design. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on sensors."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "weather2.example",
   "trailhead.example",
   "chessclub.example"
  ]
 },
 {
  "domain": "weather2.example",
  "name": "Cloud Atlas",
  "category": "science",
  "tagline": "Notes and guides on cumulus",
  "color": "#9333ea",
  "visits": 62090,
  "sections": [
   {
    "heading": "Welcome to Cloud Atlas",
    "text": "This is an original miniature website built into WhiskyBossPad. It covers cumulus, cirrus and storm signs. Everything here is written for this tablet OS — no network needed, no tracking, just reading."
   },
   {
    "heading": "Getting started",
    "text": "Start with the basics, then follow the links at the bottom of the page. Readers usually begin with an overview, try one small project, and only then dive into the deep reference material on cumulus."
   },
   {
    "heading": "Deep dive",
    "text": "The advanced material rewards patience: worked examples, common mistakes, and the reasoning behind each recommendation. Keep a notebook nearby and revisit this page after your first attempt."
   },
   {
    "heading": "Community notes",
    "text": "Members share photos, corrections and variations. The golden rule is to show your work, credit your sources, and be kind to beginners asking the questions everyone once asked."
   }
  ],
  "links": [
   "whiskyboss.example",
   "pixelforge.example",
   "railfan.example"
  ]
 }
];
var HOME='whiskyboss.example';
function siteByDomain(d){d=String(d||'').toLowerCase();for(var i=0;i<SITES.length;i++)if(SITES[i].domain===d)return SITES[i];return null;}
function normalizeUrl(input){var s=String(input||'').trim().toLowerCase();
  if(!s)return HOME;
  s=s.replace(/^https?:\/\//,'').replace(/^www\./,'');
  var slash=s.indexOf('/');var host=slash>=0?s.slice(0,slash):s;var path=slash>=0?s.slice(slash):'';
  if(host.indexOf('.')<0){var guess=host+'.example';if(siteByDomain(guess))return guess+path;return 'search:'+String(input).trim();}
  if(siteByDomain(host))return host+path;
  return 'search:'+String(input).trim();}
function parseUrl(url){url=String(url||'');
  if(url.indexOf('search:')===0)return{type:'search',query:url.slice(7)};
  var slash=url.indexOf('/');var host=slash>=0?url.slice(0,slash):url;
  var path=slash>=0?url.slice(slash+1):'';
  return{type:'site',host:host,path:path,site:siteByDomain(host)};}
function isSearchUrl(url){return String(url).indexOf('search:')===0;}
function searchSites(q){q=String(q||'').trim().toLowerCase();if(!q)return SITES.slice();
  var words=q.split(/\s+/);
  return SITES.map(function(s){var hay=(s.name+' '+s.domain+' '+s.category+' '+s.tagline+' '+
      s.sections.map(function(x){return x.heading+' '+x.text;}).join(' ')).toLowerCase();var score=0;
      words.forEach(function(w){if(s.name.toLowerCase().indexOf(w)>=0)score+=8;
        if(s.domain.indexOf(w)>=0)score+=6;if(s.category.indexOf(w)>=0)score+=4;
        var idx=hay.indexOf(w),c=0;while(idx>=0&&c<4){score+=1;c++;idx=hay.indexOf(w,idx+w.length);}});
      return{site:s,score:score};})
    .filter(function(x){return x.score>0;}).sort(function(a,b){return b.score-a.score;})
    .map(function(x){return x.site;});}
function autocomplete(prefix,limit){prefix=String(prefix||'').trim().toLowerCase();if(!prefix)return[];
  var out=[];SITES.forEach(function(s){if(s.domain.indexOf(prefix)===0||s.name.toLowerCase().indexOf(prefix)===0)out.push(s.domain);});
  return out.slice(0,limit||6);}
function categories(){var m={};SITES.forEach(function(s){m[s.category]=(m[s.category]||0)+1;});
  return Object.keys(m).sort().map(function(c){return{name:c,count:m[c]};});}
function sitesInCategory(cat){return SITES.filter(function(s){return s.category===cat;});}
function popularSites(n){return SITES.slice().sort(function(a,b){return b.visits-a.visits;}).slice(0,n||8);}
function readingMinutes(site){var words=site.sections.reduce(function(s,x){return s+x.text.split(/\s+/).length;},0);
  return Math.max(1,Math.round(words/200));}
function findInSite(site,term){term=String(term||'').toLowerCase();if(!term)return[];
  var hits=[];site.sections.forEach(function(sec,i){var idx=sec.text.toLowerCase().indexOf(term);
    if(idx>=0)hits.push({section:i,heading:sec.heading,snippet:sec.text.slice(Math.max(0,idx-40),idx+80)});});
  return hits;}
function createTab(url){return{id:'tab-'+Date.now().toString(36)+Math.floor(Math.random()*99999),
  url:url||HOME,history:[url||HOME],index:0,title:titleFor(url||HOME)};}
function titleFor(url){var p=parseUrl(url);if(p.type==='search')return'Search: '+p.query;
  return p.site?p.site.name:'Not found';}
function tabNavigate(tab,url){tab.history=tab.history.slice(0,tab.index+1);tab.history.push(url);
  tab.index=tab.history.length-1;tab.url=url;tab.title=titleFor(url);return tab;}
function tabBack(tab){if(tab.index>0){tab.index--;tab.url=tab.history[tab.index];tab.title=titleFor(tab.url);}return tab;}
function tabForward(tab){if(tab.index<tab.history.length-1){tab.index++;tab.url=tab.history[tab.index];tab.title=titleFor(tab.url);}return tab;}
function canBack(tab){return tab.index>0;}
function canForward(tab){return tab.index<tab.history.length-1;}
function createBrowserState(){var t=createTab(HOME);return{tabs:[t],activeId:t.id};}
function activeTab(state){for(var i=0;i<state.tabs.length;i++)if(state.tabs[i].id===state.activeId)return state.tabs[i];return state.tabs[0];}
function addTab(state,url){var t=createTab(url);state.tabs.push(t);state.activeId=t.id;return t;}
function closeTab(state,id){var idx=state.tabs.findIndex(function(t){return t.id===id;});if(idx<0)return state;
  state.tabs.splice(idx,1);
  if(!state.tabs.length){var t=createTab(HOME);state.tabs.push(t);state.activeId=t.id;}
  else if(state.activeId===id)state.activeId=state.tabs[Math.max(0,idx-1)].id;
  return state;}
function toggleBookmark(bookmarks,url){var i=bookmarks.indexOf(url);
  if(i>=0)bookmarks.splice(i,1);else bookmarks.push(url);return bookmarks;}
function recordVisit(history,url){history.unshift({url:url,title:titleFor(url),at:new Date().toISOString()});
  return history.slice(0,200);}
function historySearch(history,q){q=String(q||'').toLowerCase();
  return history.filter(function(x){return!q||(x.url+' '+x.title).toLowerCase().indexOf(q)>=0;});}
function topSites(history,n){var counts={};history.forEach(function(x){counts[x.url]=(counts[x.url]||0)+1;});
  return Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];}).slice(0,n||8)
    .map(function(u){return{url:u,title:titleFor(u),visits:counts[u]};});}
var Module={SITES:SITES,HOME:HOME,siteByDomain:siteByDomain,normalizeUrl:normalizeUrl,parseUrl:parseUrl,isSearchUrl:isSearchUrl,
 searchSites:searchSites,autocomplete:autocomplete,categories:categories,sitesInCategory:sitesInCategory,popularSites:popularSites,
 readingMinutes:readingMinutes,findInSite:findInSite,createTab:createTab,titleFor:titleFor,tabNavigate:tabNavigate,tabBack:tabBack,
 tabForward:tabForward,canBack:canBack,canForward:canForward,createBrowserState:createBrowserState,activeTab:activeTab,addTab:addTab,
 closeTab:closeTab,toggleBookmark:toggleBookmark,recordVisit:recordVisit,historySearch:historySearch,topSites:topSites};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var state=createBrowserState(),bookmarks=get('browser-bookmarks',[]),history=get('browser-history',[]);
  var panel=null,findTerm='',zoom=1;
  el.innerHTML='';var root=h('div','appsb-root appsb-browser');el.appendChild(root);
  function navigate(url){var tab=activeTab(state);tabNavigate(tab,url);
    history=recordVisit(history,url);set('browser-history',history);render();}
  function render(){root.innerHTML='';var tab=activeTab(state);
    var tabbar=h('div','appsb-tabbar');
    state.tabs.forEach(function(t){var tb=h('div','appsb-tab'+(t.id===state.activeId?' appsb-active':''));
      tb.appendChild(h('span','appsb-tab-title',t.title));
      var x=btn('✕','appsb-tab-close',function(e){e.stopPropagation();closeTab(state,t.id);render();});
      tb.appendChild(x);tb.addEventListener('click',function(){state.activeId=t.id;render();});tabbar.appendChild(tb);});
    tabbar.appendChild(btn('+','appsb-icon-btn',function(){addTab(state);render();}));
    root.appendChild(tabbar);
    var bar=h('div','appsb-addressbar');
    bar.appendChild(btn('‹','appsb-icon-btn',function(){tabBack(tab);render();}));
    bar.appendChild(btn('›','appsb-icon-btn',function(){tabForward(tab);render();}));
    bar.appendChild(btn('⟳','appsb-icon-btn',function(){render();}));
    bar.appendChild(btn('🏠','appsb-icon-btn',function(){navigate(HOME);}));
    var addrWrap=h('div','appsb-addr-wrap');
    var addr=h('input','appsb-address');addr.value=isSearchUrl(tab.url)?tab.url.slice(7):tab.url;
    addr.placeholder='Search or enter a built-in site (e.g. casknotes)';
    var sugg=h('div','appsb-suggest');sugg.style.display='none';
    addr.addEventListener('input',function(){var list=autocomplete(addr.value,6);sugg.innerHTML='';
      sugg.style.display=list.length?'block':'none';
      list.forEach(function(d){var item=btn(d,'appsb-suggest-item',function(){navigate(d);});sugg.appendChild(item);});});
    addr.addEventListener('keydown',function(e){if(e.key==='Enter')navigate(normalizeUrl(addr.value));});
    addrWrap.appendChild(addr);addrWrap.appendChild(sugg);bar.appendChild(addrWrap);
    bar.appendChild(btn(bookmarks.indexOf(tab.url)>=0?'★':'☆','appsb-icon-btn',function(){
      toggleBookmark(bookmarks,tab.url);set('browser-bookmarks',bookmarks);render();}));
    bar.appendChild(btn('🔖','appsb-icon-btn',function(){panel=panel==='bookmarks'?null:'bookmarks';render();}));
    bar.appendChild(btn('🕘','appsb-icon-btn',function(){panel=panel==='history'?null:'history';render();}));
    bar.appendChild(btn('A−','appsb-small-btn',function(){zoom=Math.max(0.7,zoom-0.1);render();}));
    bar.appendChild(btn('A+','appsb-small-btn',function(){zoom=Math.min(1.6,zoom+0.1);render();}));
    root.appendChild(bar);
    var body=h('div','appsb-browser-body');
    var page=h('div','appsb-page');page.style.fontSize=(zoom*100)+'%';
    renderPage(page,tab);body.appendChild(page);
    if(panel)body.appendChild(renderPanel());
    root.appendChild(body);}
  function renderPanel(){var p=h('aside','appsb-panel');
    if(panel==='bookmarks'){p.appendChild(h('h3','appsb-sub','🔖 Bookmarks'));
      if(!bookmarks.length)p.appendChild(h('p','appsb-muted','Tap ☆ to bookmark a page.'));
      bookmarks.forEach(function(u){var row=h('div','appsb-panel-row');
        row.appendChild(btn(titleFor(u),'appsb-link',function(){navigate(u);}));
        row.appendChild(btn('✕','appsb-icon-btn',function(){toggleBookmark(bookmarks,u);set('browser-bookmarks',bookmarks);render();}));
        p.appendChild(row);});}
    else{p.appendChild(h('h3','appsb-sub','🕘 History'));
      var search=h('input','appsb-search');search.placeholder='Filter history…';p.appendChild(search);
      var list=h('div','');p.appendChild(list);
      function draw(q){list.innerHTML='';historySearch(history,q).slice(0,60).forEach(function(x){
        var row=h('div','appsb-panel-row');row.appendChild(btn(x.title,'appsb-link',function(){navigate(x.url);}));
        row.appendChild(h('span','appsb-muted appsb-small',x.at.slice(0,10)));list.appendChild(row);});}
      search.addEventListener('input',function(){draw(search.value);});draw('');
      p.appendChild(btn('Clear history','appsb-danger',function(){history=[];set('browser-history',history);render();}));
      p.appendChild(h('h3','appsb-sub','Most visited'));
      topSites(history,6).forEach(function(x){p.appendChild(btn(x.title+' ('+x.visits+')','appsb-link',function(){navigate(x.url);}));});}
    return p;}
  function siteCard(s){var card=h('div','appsb-site-card');
    var badge=h('div','appsb-site-badge',s.name.slice(0,1));badge.style.background=s.color;card.appendChild(badge);
    card.appendChild(h('div','appsb-card-title',s.name));
    card.appendChild(h('div','appsb-muted appsb-small',s.domain+' · '+s.category));
    card.appendChild(h('div','appsb-small',s.tagline));
    card.addEventListener('click',function(){navigate(s.domain);});return card;}
  function renderPage(page,tab){var parsed=parseUrl(tab.url);
    if(parsed.type==='search'){page.appendChild(h('h2','appsb-page-h','Search results for “'+parsed.query+'”'));
      var results=searchSites(parsed.query);
      page.appendChild(h('p','appsb-muted',results.length+' built-in sites match. This mini browser works fully offline.'));
      if(!results.length)page.appendChild(h('p','','No matches. Try “whisky”, “space”, “baking” or “games”.'));
      var grid=h('div','appsb-grid');results.forEach(function(s){grid.appendChild(siteCard(s));});page.appendChild(grid);return;}
    var site=parsed.site;
    if(!site){page.appendChild(h('h2','appsb-page-h','🧭 Page not found'));
      page.appendChild(h('p','','“'+parsed.host+'” is not one of the '+SITES.length+' built-in sites. Try a search instead.'));
      page.appendChild(btn('Go home','appsb-primary',function(){navigate(HOME);}));return;}
    var hero=h('div','appsb-hero');hero.style.background=site.color;
    hero.appendChild(h('h1','appsb-hero-title',site.name));
    hero.appendChild(h('div','appsb-hero-tag',site.tagline));
    hero.appendChild(h('div','appsb-small',site.domain+' · '+site.category+' · '+readingMinutes(site)+' min read'));
    page.appendChild(hero);
    if(site.domain===HOME){page.appendChild(h('h2','appsb-page-h','Popular on the WhiskyBoss web'));
      var grid2=h('div','appsb-grid');popularSites(9).forEach(function(s){grid2.appendChild(siteCard(s));});page.appendChild(grid2);
      page.appendChild(h('h2','appsb-page-h','Browse by category'));
      categories().forEach(function(c){var row=h('div','appsb-toolbar');
        row.appendChild(h('strong','',c.name+' ('+c.count+')'));
        sitesInCategory(c.name).forEach(function(s){row.appendChild(btn(s.name,'appsb-chip',function(){navigate(s.domain);}));});
        page.appendChild(row);});}
    var findBar=h('div','appsb-toolbar');
    var findInput=h('input','appsb-search');findInput.placeholder='Find on this page…';findInput.value=findTerm;
    var findOut=h('div','appsb-muted appsb-small');
    findInput.addEventListener('input',function(){findTerm=findInput.value;var hits=findInSite(site,findTerm);
      findOut.textContent=findTerm?(hits.length?hits.length+' match(es): '+hits[0].snippet+'…':'No matches'):'';});
    findBar.appendChild(findInput);page.appendChild(findBar);page.appendChild(findOut);
    site.sections.forEach(function(sec){page.appendChild(h('h2','appsb-page-h',sec.heading));
      page.appendChild(h('p','appsb-page-p',sec.text));});
    page.appendChild(h('h2','appsb-page-h','Keep exploring'));
    var grid3=h('div','appsb-grid');
    site.links.forEach(function(d){var s=siteByDomain(d);if(s)grid3.appendChild(siteCard(s));});
    page.appendChild(grid3);
    page.appendChild(h('p','appsb-muted appsb-small','Original built-in content · WhiskyBossPad Browser · works offline'));}
  render();
  return{destroy:function(){el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Browser=Module;WBP.registerApp({id:'browser',name:'Browser',icon:'🧭',category:'Internet',open:open});}
})();

/* BossCatch — item data
   Copyright (c) WhiskyBoss, All Rights Reserved. Original monsters, names and art.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};
  BC.ITEMS = [
    {
      id: "bossball",
      name: "BossBall",
      category: "ball",
      price: 200,
      sellPrice: 100,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "bossball"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "great-bossball",
      name: "Great BossBall",
      category: "ball",
      price: 600,
      sellPrice: 300,
      effect: {
        kind: "ball",
        multiplier: 1.5,
        condition: "great"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1.5. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "ultra-bossball",
      name: "Ultra BossBall",
      category: "ball",
      price: 1200,
      sellPrice: 600,
      effect: {
        kind: "ball",
        multiplier: 2,
        condition: "ultra"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x2. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "master-bossball",
      name: "Master BossBall",
      category: "ball",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "ball",
        multiplier: 255,
        condition: "master"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x255. Never fails.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "quick-bossball",
      name: "Quick BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "quick"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "dusk-bossball",
      name: "Dusk BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "dusk"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "net-bossball",
      name: "Net BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "net"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "heal-bossball",
      name: "Heal BossBall",
      category: "ball",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "heal"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "luxury-bossball",
      name: "Luxury BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "luxury"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "timer-bossball",
      name: "Timer BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "timer"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "repeat-bossball",
      name: "Repeat BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "repeat"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "nest-bossball",
      name: "Nest BossBall",
      category: "ball",
      price: 1000,
      sellPrice: 500,
      effect: {
        kind: "ball",
        multiplier: 1,
        condition: "nest"
      },
      description: "A catching ball for wild monsters. Base catch multiplier x1. Works best with a well-timed throw.",
      icon: "◉",
      usableInBattle: true,
      usableInField: false
    },
    {
      id: "potion",
      name: "Potion",
      category: "medicine",
      price: 200,
      sellPrice: 100,
      effect: {
        kind: "heal",
        amount: 20,
        curesStatus: false
      },
      description: "Restores 20 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "super-potion",
      name: "Super Potion",
      category: "medicine",
      price: 700,
      sellPrice: 350,
      effect: {
        kind: "heal",
        amount: 50,
        curesStatus: false
      },
      description: "Restores 50 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "hyper-potion",
      name: "Hyper Potion",
      category: "medicine",
      price: 1500,
      sellPrice: 750,
      effect: {
        kind: "heal",
        amount: 120,
        curesStatus: false
      },
      description: "Restores 120 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "max-potion",
      name: "Max Potion",
      category: "medicine",
      price: 2500,
      sellPrice: 1250,
      effect: {
        kind: "heal",
        amount: 9999,
        curesStatus: false
      },
      description: "Restores all HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "fresh-water",
      name: "Fresh Water",
      category: "medicine",
      price: 200,
      sellPrice: 100,
      effect: {
        kind: "heal",
        amount: 30,
        curesStatus: false
      },
      description: "Restores 30 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "soda-pop",
      name: "Soda Pop",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "heal",
        amount: 60,
        curesStatus: false
      },
      description: "Restores 60 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "lemonade",
      name: "Lemonade",
      category: "medicine",
      price: 350,
      sellPrice: 175,
      effect: {
        kind: "heal",
        amount: 80,
        curesStatus: false
      },
      description: "Restores 80 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "bossberry-juice",
      name: "Bossberry Juice",
      category: "medicine",
      price: 250,
      sellPrice: 125,
      effect: {
        kind: "heal",
        amount: 40,
        curesStatus: false
      },
      description: "Restores 40 HP to one monster.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "full-restore",
      name: "Full Restore",
      category: "medicine",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "heal",
        amount: 9999,
        curesStatus: true
      },
      description: "Restores all HP to one monster. Also cures status.",
      icon: "✚",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "antidote",
      name: "Antidote",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "poison"
      },
      description: "Cures poison status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "burn-heal",
      name: "Burn Heal",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "burn"
      },
      description: "Cures burn status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "ice-heal",
      name: "Ice Heal",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "freeze"
      },
      description: "Cures freeze status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "awakening",
      name: "Awakening",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "sleep"
      },
      description: "Cures sleep status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "paralyze-heal",
      name: "Paralyze Heal",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "paralyze"
      },
      description: "Cures paralyze status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "full-heal",
      name: "Full Heal",
      category: "medicine",
      price: 300,
      sellPrice: 150,
      effect: {
        kind: "cure",
        status: "all"
      },
      description: "Cures all status on one monster.",
      icon: "✿",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "revive",
      name: "Revive",
      category: "medicine",
      price: 1500,
      sellPrice: 750,
      effect: {
        kind: "revive",
        fraction: 0.5
      },
      description: "Revives a fainted monster with 50% HP.",
      icon: "★",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "max-revive",
      name: "Max Revive",
      category: "medicine",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "revive",
        fraction: 1
      },
      description: "Revives a fainted monster with 100% HP.",
      icon: "★",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "ether",
      name: "Ether",
      category: "medicine",
      price: 1200,
      sellPrice: 600,
      effect: {
        kind: "pp",
        amount: 10,
        allMoves: false
      },
      description: "Restores PP of moves.",
      icon: "◆",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "max-ether",
      name: "Max Ether",
      category: "medicine",
      price: 1200,
      sellPrice: 600,
      effect: {
        kind: "pp",
        amount: 99,
        allMoves: false
      },
      description: "Restores PP of moves.",
      icon: "◆",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "elixir",
      name: "Elixir",
      category: "medicine",
      price: 1200,
      sellPrice: 600,
      effect: {
        kind: "pp",
        amount: 10,
        allMoves: true
      },
      description: "Restores PP of moves.",
      icon: "◆",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "max-elixir",
      name: "Max Elixir",
      category: "medicine",
      price: 1200,
      sellPrice: 600,
      effect: {
        kind: "pp",
        amount: 99,
        allMoves: true
      },
      description: "Restores PP of moves.",
      icon: "◆",
      usableInBattle: true,
      usableInField: true
    },
    {
      id: "ember-stone",
      name: "Ember Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "fire"
      },
      description: "A stone radiating fire energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "tide-stone",
      name: "Tide Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "water"
      },
      description: "A stone radiating water energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "leaf-stone",
      name: "Leaf Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "leaf"
      },
      description: "A stone radiating leaf energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "volt-stone",
      name: "Volt Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "electric"
      },
      description: "A stone radiating electric energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "frost-stone",
      name: "Frost Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "ice"
      },
      description: "A stone radiating ice energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "dusk-stone",
      name: "Dusk Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "ghost"
      },
      description: "A stone radiating ghost energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "dawn-stone",
      name: "Dawn Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "normal"
      },
      description: "A stone radiating normal energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "dragon-stone",
      name: "Dragon Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "dragon"
      },
      description: "A stone radiating dragon energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "shiny-stone",
      name: "Shiny Stone",
      category: "evolution",
      price: 3000,
      sellPrice: 1500,
      effect: {
        kind: "evolve",
        type: "rock"
      },
      description: "A stone radiating rock energy. Evolves certain monsters.",
      icon: "⬢",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "oran-berry",
      name: "Oran Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "heal",
        amount: 10
      },
      description: "A berry that triggers automatically when held (heal).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "sitrus-berry",
      name: "Sitrus Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "heal-frac",
        amount: 0.25
      },
      description: "A berry that triggers automatically when held (heal-frac).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "cheri-berry",
      name: "Cheri Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-paralyze",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-paralyze).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "chesto-berry",
      name: "Chesto Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-sleep",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-sleep).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "pecha-berry",
      name: "Pecha Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-poison",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-poison).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "rawst-berry",
      name: "Rawst Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-burn",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-burn).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "aspear-berry",
      name: "Aspear Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-freeze",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-freeze).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "lum-berry",
      name: "Lum Berry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "cure-all",
        amount: 0
      },
      description: "A berry that triggers automatically when held (cure-all).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "bossberry",
      name: "Bossberry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "friendship",
        amount: 10
      },
      description: "A berry that triggers automatically when held (friendship).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "golden-bossberry",
      name: "Golden Bossberry",
      category: "berry",
      price: 100,
      sellPrice: 20,
      effect: {
        kind: "friendship",
        amount: 30
      },
      description: "A berry that triggers automatically when held (friendship).",
      icon: "●",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "choice-band",
      name: "Choice Band",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "atk",
        value: 1.5
      },
      description: "Held item: atk effect (x1.5).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "choice-specs",
      name: "Choice Specs",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "spa",
        value: 1.5
      },
      description: "Held item: spa effect (x1.5).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "choice-scarf",
      name: "Choice Scarf",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "spe",
        value: 1.5
      },
      description: "Held item: spe effect (x1.5).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "leftovers",
      name: "Leftovers",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "regen",
        value: 0.0625
      },
      description: "Held item: regen effect (x0.0625).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "focus-sash",
      name: "Focus Sash",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "sash",
        value: 1
      },
      description: "Held item: sash effect (x1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "life-orb",
      name: "Life Orb",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "damage",
        value: 1.3
      },
      description: "Held item: damage effect (x1.3).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "expert-belt",
      name: "Expert Belt",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "super-effective",
        value: 1.2
      },
      description: "Held item: super-effective effect (x1.2).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "muscle-band",
      name: "Muscle Band",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "physical",
        value: 1.1
      },
      description: "Held item: physical effect (x1.1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "wise-glasses",
      name: "Wise Glasses",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "special",
        value: 1.1
      },
      description: "Held item: special effect (x1.1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "quick-claw",
      name: "Quick Claw",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "priority-chance",
        value: 20
      },
      description: "Held item: priority-chance effect (x20).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "kings-rock",
      name: "King Rock",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "flinch-chance",
        value: 10
      },
      description: "Held item: flinch-chance effect (x10).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "scope-lens",
      name: "Scope Lens",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "crit",
        value: 1
      },
      description: "Held item: crit effect (x1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "shell-bell",
      name: "Shell Bell",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "drain",
        value: 0.125
      },
      description: "Held item: drain effect (x0.125).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "rocky-helmet",
      name: "Rocky Helmet",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "contact-damage",
        value: 0.1667
      },
      description: "Held item: contact-damage effect (x0.1667).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "air-balloon",
      name: "Air Balloon",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "levitate",
        value: 1
      },
      description: "Held item: levitate effect (x1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "everstone",
      name: "Everstone",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "no-evolve",
        value: 1
      },
      description: "Held item: no-evolve effect (x1).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "exp-share",
      name: "Exp Share",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "exp-share",
        value: 0.5
      },
      description: "Held item: exp-share effect (x0.5).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "amulet-coin",
      name: "Amulet Coin",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "money",
        value: 2
      },
      description: "Held item: money effect (x2).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "lucky-egg",
      name: "Lucky Egg",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "exp",
        value: 1.5
      },
      description: "Held item: exp effect (x1.5).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "soothe-bell",
      name: "Soothe Bell",
      category: "held",
      price: 4000,
      sellPrice: 2000,
      effect: {
        kind: "friendship",
        value: 2
      },
      description: "Held item: friendship effect (x2).",
      icon: "⬣",
      usableInBattle: false,
      usableInField: true,
      holdable: true
    },
    {
      id: "bossdex",
      name: "BossDex",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Records seen and caught monsters.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "town-map",
      name: "Town Map",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Shows the Whisky Isles region.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "fishing-rod",
      name: "Fishing Rod",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Fish in water tiles for encounters.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "bicycle",
      name: "Bicycle",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Move faster outdoors.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "running-shoes",
      name: "Running Shoes",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Hold to run.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "vs-seeker",
      name: "VS Seeker",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Rematch route trainers.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "coin-case",
      name: "Coin Case",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Holds arcade coins.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "old-amber",
      name: "Old Amber",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "A fossilised wing in amber.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "dome-fossil",
      name: "Dome Fossil",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "A fossilised shell.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "helix-fossil",
      name: "Helix Fossil",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "A fossilised spiral.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "gym-badge-case",
      name: "Badge Case",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Holds gym badges.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "champion-key",
      name: "Champion Key",
      category: "key",
      price: 0,
      sellPrice: 0,
      effect: {
        kind: "key"
      },
      description: "Opens the summit gate.",
      icon: "⚿",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "hp-up",
      name: "HP Up",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "hp",
        amount: 10
      },
      description: "Raises base HP training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "protein",
      name: "Protein",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "atk",
        amount: 10
      },
      description: "Raises base ATK training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "iron",
      name: "Iron",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "def",
        amount: 10
      },
      description: "Raises base DEF training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "calcium",
      name: "Calcium",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "spa",
        amount: 10
      },
      description: "Raises base SPA training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "zinc",
      name: "Zinc",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "spd",
        amount: 10
      },
      description: "Raises base SPD training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    },
    {
      id: "carbos",
      name: "Carbos",
      category: "vitamin",
      price: 9800,
      sellPrice: 4900,
      effect: {
        kind: "ev",
        stat: "spe",
        amount: 10
      },
      description: "Raises base SPE training by 10.",
      icon: "⬟",
      usableInBattle: false,
      usableInField: true
    }
  ];
  BC.itemById = {}; BC.ITEMS.forEach(function (i) { BC.itemById[i.id] = i; });

})();

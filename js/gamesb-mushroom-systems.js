(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});
  var INTERACTIONS=[{"id": "interaction-1", "a": "Embercap", "b": "Chanterelle", "kind": "competition", "strength": -0.124, "desc": "Embercap and Chanterelle compete for root sugars."},
    {"id": "interaction-2", "a": "Moonmilk", "b": "Embercap Minor", "kind": "symbiosis", "strength": 0.225, "desc": "Moonmilk and Embercap Minor contest the same log."},
    {"id": "interaction-3", "a": "Velvet Antler", "b": "Witch's Butter Minor", "kind": "competition", "strength": -0.704, "desc": "Velvet Antler and Witch's Butter Minor compete for root sugars."},
    {"id": "interaction-4", "a": "Ghost Pipe", "b": "Morel Minor", "kind": "parasitism", "strength": -0.577, "desc": "Ghost Pipe and Morel Minor shelter each other from drought."},
    {"id": "interaction-5", "a": "Honey Fungus", "b": "Moonmilk Major", "kind": "parasitism", "strength": 0.89, "desc": "Honey Fungus and Moonmilk Major exchange nutrients through shared cords."},
    {"id": "interaction-6", "a": "Indigo Milkcap", "b": "Lion's Mane Major", "kind": "competition", "strength": 0.112, "desc": "Indigo Milkcap and Lion's Mane Major contest the same log."},
    {"id": "interaction-7", "a": "Coral Tooth", "b": "Truffle Heart Major", "kind": "parasitism", "strength": 0.71, "desc": "Coral Tooth and Truffle Heart Major shelter each other from drought."},
    {"id": "interaction-8", "a": "Witch's Butter", "b": "Velvet Antler Royal", "kind": "commensalism", "strength": -0.464, "desc": "Witch's Butter and Velvet Antler Royal compete for root sugars."},
    {"id": "interaction-9", "a": "Lion's Mane", "b": "Turkey Tail Royal", "kind": "neutral", "strength": -0.464, "desc": "Lion's Mane and Turkey Tail Royal exchange nutrients through shared cords."},
    {"id": "interaction-10", "a": "Turkey Tail", "b": "Bioluminescent Foxfire Royal", "kind": "competition", "strength": 0.985, "desc": "Turkey Tail and Bioluminescent Foxfire Royal exchange nutrients through shared cords."},
    {"id": "interaction-11", "a": "Amethyst Deceiver", "b": "Ghost Pipe Wild", "kind": "parasitism", "strength": 0.657, "desc": "Amethyst Deceiver and Ghost Pipe Wild compete for root sugars."},
    {"id": "interaction-12", "a": "Shaggy Inkcap", "b": "Amethyst Deceiver Wild", "kind": "symbiosis", "strength": -0.065, "desc": "Shaggy Inkcap and Amethyst Deceiver Wild contest the same log."},
    {"id": "interaction-13", "a": "Fly Agaric", "b": "Stinkhorn Wild", "kind": "parasitism", "strength": -0.0, "desc": "Fly Agaric and Stinkhorn Wild shelter each other from drought."},
    {"id": "interaction-14", "a": "Chanterelle", "b": "Honey Fungus Pale", "kind": "commensalism", "strength": -0.668, "desc": "Chanterelle and Honey Fungus Pale contest the same log."},
    {"id": "interaction-15", "a": "Morel", "b": "Shaggy Inkcap Pale", "kind": "commensalism", "strength": -0.45, "desc": "Morel and Shaggy Inkcap Pale shelter each other from drought."},
    {"id": "interaction-16", "a": "Truffle Heart", "b": "Puffball Pale", "kind": "commensalism", "strength": 0.727, "desc": "Truffle Heart and Puffball Pale exchange nutrients through shared cords."},
    {"id": "interaction-17", "a": "Bioluminescent Foxfire", "b": "Indigo Milkcap Deep", "kind": "parasitism", "strength": -0.665, "desc": "Bioluminescent Foxfire and Indigo Milkcap Deep compete for root sugars."},
    {"id": "interaction-18", "a": "Stinkhorn", "b": "Fly Agaric Deep", "kind": "symbiosis", "strength": 0.069, "desc": "Stinkhorn and Fly Agaric Deep compete for root sugars."},
    {"id": "interaction-19", "a": "Puffball", "b": "Shelf Conk Deep", "kind": "commensalism", "strength": 0.129, "desc": "Puffball and Shelf Conk Deep shelter each other from drought."},
    {"id": "interaction-20", "a": "Shelf Conk", "b": "Coral Tooth Prime", "kind": "commensalism", "strength": 0.538, "desc": "Shelf Conk and Coral Tooth Prime shelter each other from drought."},
    {"id": "interaction-21", "a": "Embercap Minor", "b": "Chanterelle Prime", "kind": "neutral", "strength": 0.935, "desc": "Embercap Minor and Chanterelle Prime shelter each other from drought."},
    {"id": "interaction-22", "a": "Moonmilk Minor", "b": "Embercap Minor", "kind": "symbiosis", "strength": 0.455, "desc": "Moonmilk Minor and Embercap Minor compete for root sugars."},
    {"id": "interaction-23", "a": "Velvet Antler Minor", "b": "Witch's Butter Minor", "kind": "competition", "strength": -0.736, "desc": "Velvet Antler Minor and Witch's Butter Minor compete for root sugars."},
    {"id": "interaction-24", "a": "Ghost Pipe Minor", "b": "Velvet Antler", "kind": "commensalism", "strength": 0.194, "desc": "Ghost Pipe Minor and Velvet Antler compete for root sugars."},
    {"id": "interaction-25", "a": "Honey Fungus Minor", "b": "Turkey Tail", "kind": "neutral", "strength": -0.781, "desc": "Honey Fungus Minor and Turkey Tail shelter each other from drought."},
    {"id": "interaction-26", "a": "Indigo Milkcap Minor", "b": "Bioluminescent Foxfire", "kind": "competition", "strength": -0.869, "desc": "Indigo Milkcap Minor and Bioluminescent Foxfire contest the same log."},
    {"id": "interaction-27", "a": "Coral Tooth Minor", "b": "Ghost Pipe Minor", "kind": "commensalism", "strength": -0.505, "desc": "Coral Tooth Minor and Ghost Pipe Minor shelter each other from drought."},
    {"id": "interaction-28", "a": "Witch's Butter Minor", "b": "Amethyst Deceiver Minor", "kind": "commensalism", "strength": 0.758, "desc": "Witch's Butter Minor and Amethyst Deceiver Minor exchange nutrients through shared cords."},
    {"id": "interaction-29", "a": "Lion's Mane Minor", "b": "Stinkhorn Minor", "kind": "commensalism", "strength": -0.929, "desc": "Lion's Mane Minor and Stinkhorn Minor contest the same log."},
    {"id": "interaction-30", "a": "Turkey Tail Minor", "b": "Honey Fungus Major", "kind": "symbiosis", "strength": -0.755, "desc": "Turkey Tail Minor and Honey Fungus Major exchange nutrients through shared cords."},
    {"id": "interaction-31", "a": "Amethyst Deceiver Minor", "b": "Shaggy Inkcap Major", "kind": "commensalism", "strength": 0.689, "desc": "Amethyst Deceiver Minor and Shaggy Inkcap Major contest the same log."},
    {"id": "interaction-32", "a": "Shaggy Inkcap Minor", "b": "Puffball Major", "kind": "neutral", "strength": 0.616, "desc": "Shaggy Inkcap Minor and Puffball Major contest the same log."},
    {"id": "interaction-33", "a": "Fly Agaric Minor", "b": "Indigo Milkcap Royal", "kind": "parasitism", "strength": -0.331, "desc": "Fly Agaric Minor and Indigo Milkcap Royal contest the same log."},
    {"id": "interaction-34", "a": "Chanterelle Minor", "b": "Fly Agaric Royal", "kind": "competition", "strength": 0.294, "desc": "Chanterelle Minor and Fly Agaric Royal compete for root sugars."},
    {"id": "interaction-35", "a": "Morel Minor", "b": "Shelf Conk Royal", "kind": "neutral", "strength": -0.44, "desc": "Morel Minor and Shelf Conk Royal exchange nutrients through shared cords."},
    {"id": "interaction-36", "a": "Truffle Heart Minor", "b": "Coral Tooth Wild", "kind": "commensalism", "strength": 0.158, "desc": "Truffle Heart Minor and Coral Tooth Wild contest the same log."},
    {"id": "interaction-37", "a": "Bioluminescent Foxfire Minor", "b": "Chanterelle Wild", "kind": "symbiosis", "strength": 0.286, "desc": "Bioluminescent Foxfire Minor and Chanterelle Wild contest the same log."},
    {"id": "interaction-38", "a": "Stinkhorn Minor", "b": "Embercap Pale", "kind": "parasitism", "strength": 0.631, "desc": "Stinkhorn Minor and Embercap Pale shelter each other from drought."},
    {"id": "interaction-39", "a": "Puffball Minor", "b": "Witch's Butter Pale", "kind": "competition", "strength": -0.948, "desc": "Puffball Minor and Witch's Butter Pale exchange nutrients through shared cords."},
    {"id": "interaction-40", "a": "Shelf Conk Minor", "b": "Morel Pale", "kind": "symbiosis", "strength": 0.279, "desc": "Shelf Conk Minor and Morel Pale contest the same log."},
    {"id": "interaction-41", "a": "Embercap Major", "b": "Moonmilk Deep", "kind": "neutral", "strength": 0.582, "desc": "Embercap Major and Moonmilk Deep compete for root sugars."},
    {"id": "interaction-42", "a": "Moonmilk Major", "b": "Lion's Mane Deep", "kind": "commensalism", "strength": 0.59, "desc": "Moonmilk Major and Lion's Mane Deep exchange nutrients through shared cords."},
    {"id": "interaction-43", "a": "Velvet Antler Major", "b": "Truffle Heart Deep", "kind": "commensalism", "strength": -0.446, "desc": "Velvet Antler Major and Truffle Heart Deep contest the same log."},
    {"id": "interaction-44", "a": "Ghost Pipe Major", "b": "Velvet Antler Prime", "kind": "symbiosis", "strength": -0.391, "desc": "Ghost Pipe Major and Velvet Antler Prime compete for root sugars."},
    {"id": "interaction-45", "a": "Honey Fungus Major", "b": "Turkey Tail Prime", "kind": "neutral", "strength": -0.812, "desc": "Honey Fungus Major and Turkey Tail Prime shelter each other from drought."},
    {"id": "interaction-46", "a": "Indigo Milkcap Major", "b": "Bioluminescent Foxfire Prime", "kind": "symbiosis", "strength": -0.227, "desc": "Indigo Milkcap Major and Bioluminescent Foxfire Prime exchange nutrients through shared cords."},
    {"id": "interaction-47", "a": "Coral Tooth Major", "b": "Ghost Pipe Minor", "kind": "symbiosis", "strength": -0.728, "desc": "Coral Tooth Major and Ghost Pipe Minor contest the same log."},
    {"id": "interaction-48", "a": "Witch's Butter Major", "b": "Amethyst Deceiver Minor", "kind": "symbiosis", "strength": 0.858, "desc": "Witch's Butter Major and Amethyst Deceiver Minor compete for root sugars."},
    {"id": "interaction-49", "a": "Lion's Mane Major", "b": "Indigo Milkcap", "kind": "competition", "strength": 0.509, "desc": "Lion's Mane Major and Indigo Milkcap shelter each other from drought."},
    {"id": "interaction-50", "a": "Turkey Tail Major", "b": "Fly Agaric", "kind": "symbiosis", "strength": -0.892, "desc": "Turkey Tail Major and Fly Agaric exchange nutrients through shared cords."},
    {"id": "interaction-51", "a": "Amethyst Deceiver Major", "b": "Shelf Conk", "kind": "neutral", "strength": 0.921, "desc": "Amethyst Deceiver Major and Shelf Conk compete for root sugars."},
    {"id": "interaction-52", "a": "Shaggy Inkcap Major", "b": "Coral Tooth Minor", "kind": "competition", "strength": 0.14, "desc": "Shaggy Inkcap Major and Coral Tooth Minor shelter each other from drought."},
    {"id": "interaction-53", "a": "Fly Agaric Major", "b": "Chanterelle Minor", "kind": "neutral", "strength": 0.959, "desc": "Fly Agaric Major and Chanterelle Minor contest the same log."},
    {"id": "interaction-54", "a": "Chanterelle Major", "b": "Embercap Major", "kind": "symbiosis", "strength": 0.596, "desc": "Chanterelle Major and Embercap Major exchange nutrients through shared cords."},
    {"id": "interaction-55", "a": "Morel Major", "b": "Witch's Butter Major", "kind": "neutral", "strength": -0.1, "desc": "Morel Major and Witch's Butter Major contest the same log."},
    {"id": "interaction-56", "a": "Truffle Heart Major", "b": "Morel Major", "kind": "symbiosis", "strength": -0.291, "desc": "Truffle Heart Major and Morel Major shelter each other from drought."},
    {"id": "interaction-57", "a": "Bioluminescent Foxfire Major", "b": "Moonmilk Royal", "kind": "commensalism", "strength": 0.918, "desc": "Bioluminescent Foxfire Major and Moonmilk Royal compete for root sugars."},
    {"id": "interaction-58", "a": "Stinkhorn Major", "b": "Lion's Mane Royal", "kind": "competition", "strength": -0.776, "desc": "Stinkhorn Major and Lion's Mane Royal exchange nutrients through shared cords."},
    {"id": "interaction-59", "a": "Puffball Major", "b": "Truffle Heart Royal", "kind": "neutral", "strength": -0.4, "desc": "Puffball Major and Truffle Heart Royal shelter each other from drought."},
    {"id": "interaction-60", "a": "Shelf Conk Major", "b": "Velvet Antler Wild", "kind": "competition", "strength": 0.451, "desc": "Shelf Conk Major and Velvet Antler Wild exchange nutrients through shared cords."},
    {"id": "interaction-61", "a": "Embercap Royal", "b": "Turkey Tail Wild", "kind": "neutral", "strength": 0.817, "desc": "Embercap Royal and Turkey Tail Wild shelter each other from drought."},
    {"id": "interaction-62", "a": "Moonmilk Royal", "b": "Bioluminescent Foxfire Wild", "kind": "parasitism", "strength": -0.496, "desc": "Moonmilk Royal and Bioluminescent Foxfire Wild contest the same log."},
    {"id": "interaction-63", "a": "Velvet Antler Royal", "b": "Ghost Pipe Pale", "kind": "commensalism", "strength": -0.49, "desc": "Velvet Antler Royal and Ghost Pipe Pale shelter each other from drought."},
    {"id": "interaction-64", "a": "Ghost Pipe Royal", "b": "Amethyst Deceiver Pale", "kind": "commensalism", "strength": 0.024, "desc": "Ghost Pipe Royal and Amethyst Deceiver Pale shelter each other from drought."},
    {"id": "interaction-65", "a": "Honey Fungus Royal", "b": "Stinkhorn Pale", "kind": "neutral", "strength": 0.819, "desc": "Honey Fungus Royal and Stinkhorn Pale contest the same log."},
    {"id": "interaction-66", "a": "Indigo Milkcap Royal", "b": "Honey Fungus Deep", "kind": "neutral", "strength": -0.411, "desc": "Indigo Milkcap Royal and Honey Fungus Deep shelter each other from drought."},
    {"id": "interaction-67", "a": "Coral Tooth Royal", "b": "Shaggy Inkcap Deep", "kind": "neutral", "strength": -0.311, "desc": "Coral Tooth Royal and Shaggy Inkcap Deep shelter each other from drought."},
    {"id": "interaction-68", "a": "Witch's Butter Royal", "b": "Puffball Deep", "kind": "parasitism", "strength": 0.175, "desc": "Witch's Butter Royal and Puffball Deep shelter each other from drought."},
    {"id": "interaction-69", "a": "Lion's Mane Royal", "b": "Indigo Milkcap Prime", "kind": "competition", "strength": -0.247, "desc": "Lion's Mane Royal and Indigo Milkcap Prime contest the same log."},
    {"id": "interaction-70", "a": "Turkey Tail Royal", "b": "Fly Agaric Prime", "kind": "competition", "strength": 0.332, "desc": "Turkey Tail Royal and Fly Agaric Prime shelter each other from drought."},
    {"id": "interaction-71", "a": "Amethyst Deceiver Royal", "b": "Shelf Conk Prime", "kind": "commensalism", "strength": 0.665, "desc": "Amethyst Deceiver Royal and Shelf Conk Prime shelter each other from drought."},
    {"id": "interaction-72", "a": "Shaggy Inkcap Royal", "b": "Coral Tooth Minor", "kind": "commensalism", "strength": 0.813, "desc": "Shaggy Inkcap Royal and Coral Tooth Minor exchange nutrients through shared cords."},
    {"id": "interaction-73", "a": "Fly Agaric Royal", "b": "Moonmilk", "kind": "commensalism", "strength": -0.485, "desc": "Fly Agaric Royal and Moonmilk exchange nutrients through shared cords."},
    {"id": "interaction-74", "a": "Chanterelle Royal", "b": "Lion's Mane", "kind": "symbiosis", "strength": 0.371, "desc": "Chanterelle Royal and Lion's Mane shelter each other from drought."},
    {"id": "interaction-75", "a": "Morel Royal", "b": "Truffle Heart", "kind": "parasitism", "strength": 0.32, "desc": "Morel Royal and Truffle Heart contest the same log."},
    {"id": "interaction-76", "a": "Truffle Heart Royal", "b": "Velvet Antler Minor", "kind": "parasitism", "strength": 0.372, "desc": "Truffle Heart Royal and Velvet Antler Minor compete for root sugars."},
    {"id": "interaction-77", "a": "Bioluminescent Foxfire Royal", "b": "Turkey Tail Minor", "kind": "competition", "strength": -0.601, "desc": "Bioluminescent Foxfire Royal and Turkey Tail Minor exchange nutrients through shared cords."},
    {"id": "interaction-78", "a": "Stinkhorn Royal", "b": "Bioluminescent Foxfire Minor", "kind": "symbiosis", "strength": -0.698, "desc": "Stinkhorn Royal and Bioluminescent Foxfire Minor exchange nutrients through shared cords."},
    {"id": "interaction-79", "a": "Puffball Royal", "b": "Ghost Pipe Major", "kind": "parasitism", "strength": -0.908, "desc": "Puffball Royal and Ghost Pipe Major contest the same log."},
    {"id": "interaction-80", "a": "Shelf Conk Royal", "b": "Amethyst Deceiver Major", "kind": "parasitism", "strength": -0.026, "desc": "Shelf Conk Royal and Amethyst Deceiver Major compete for root sugars."},
    {"id": "interaction-81", "a": "Embercap Wild", "b": "Stinkhorn Major", "kind": "parasitism", "strength": -0.672, "desc": "Embercap Wild and Stinkhorn Major compete for root sugars."},
    {"id": "interaction-82", "a": "Moonmilk Wild", "b": "Honey Fungus Royal", "kind": "competition", "strength": -0.974, "desc": "Moonmilk Wild and Honey Fungus Royal compete for root sugars."},
    {"id": "interaction-83", "a": "Velvet Antler Wild", "b": "Shaggy Inkcap Royal", "kind": "competition", "strength": -0.411, "desc": "Velvet Antler Wild and Shaggy Inkcap Royal exchange nutrients through shared cords."},
    {"id": "interaction-84", "a": "Ghost Pipe Wild", "b": "Puffball Royal", "kind": "parasitism", "strength": -0.578, "desc": "Ghost Pipe Wild and Puffball Royal exchange nutrients through shared cords."},
    {"id": "interaction-85", "a": "Honey Fungus Wild", "b": "Indigo Milkcap Wild", "kind": "competition", "strength": 0.861, "desc": "Honey Fungus Wild and Indigo Milkcap Wild exchange nutrients through shared cords."},
    {"id": "interaction-86", "a": "Indigo Milkcap Wild", "b": "Fly Agaric Wild", "kind": "competition", "strength": -0.162, "desc": "Indigo Milkcap Wild and Fly Agaric Wild exchange nutrients through shared cords."},
    {"id": "interaction-87", "a": "Coral Tooth Wild", "b": "Shelf Conk Wild", "kind": "neutral", "strength": -0.211, "desc": "Coral Tooth Wild and Shelf Conk Wild shelter each other from drought."},
    {"id": "interaction-88", "a": "Witch's Butter Wild", "b": "Coral Tooth Pale", "kind": "competition", "strength": 0.472, "desc": "Witch's Butter Wild and Coral Tooth Pale exchange nutrients through shared cords."},
    {"id": "interaction-89", "a": "Lion's Mane Wild", "b": "Chanterelle Pale", "kind": "neutral", "strength": -0.956, "desc": "Lion's Mane Wild and Chanterelle Pale compete for root sugars."},
    {"id": "interaction-90", "a": "Turkey Tail Wild", "b": "Embercap Deep", "kind": "competition", "strength": 0.899, "desc": "Turkey Tail Wild and Embercap Deep contest the same log."},
    {"id": "interaction-91", "a": "Amethyst Deceiver Wild", "b": "Witch's Butter Deep", "kind": "parasitism", "strength": -0.885, "desc": "Amethyst Deceiver Wild and Witch's Butter Deep exchange nutrients through shared cords."},
    {"id": "interaction-92", "a": "Shaggy Inkcap Wild", "b": "Morel Deep", "kind": "symbiosis", "strength": 0.248, "desc": "Shaggy Inkcap Wild and Morel Deep exchange nutrients through shared cords."},
    {"id": "interaction-93", "a": "Fly Agaric Wild", "b": "Moonmilk Prime", "kind": "symbiosis", "strength": 0.955, "desc": "Fly Agaric Wild and Moonmilk Prime contest the same log."},
    {"id": "interaction-94", "a": "Chanterelle Wild", "b": "Lion's Mane Prime", "kind": "parasitism", "strength": 0.947, "desc": "Chanterelle Wild and Lion's Mane Prime contest the same log."},
    {"id": "interaction-95", "a": "Morel Wild", "b": "Truffle Heart Prime", "kind": "neutral", "strength": -0.206, "desc": "Morel Wild and Truffle Heart Prime shelter each other from drought."},
    {"id": "interaction-96", "a": "Truffle Heart Wild", "b": "Velvet Antler Minor", "kind": "commensalism", "strength": 0.115, "desc": "Truffle Heart Wild and Velvet Antler Minor compete for root sugars."},
    {"id": "interaction-97", "a": "Bioluminescent Foxfire Wild", "b": "Turkey Tail Minor", "kind": "commensalism", "strength": 0.17, "desc": "Bioluminescent Foxfire Wild and Turkey Tail Minor compete for root sugars."},
    {"id": "interaction-98", "a": "Stinkhorn Wild", "b": "Honey Fungus", "kind": "neutral", "strength": -0.547, "desc": "Stinkhorn Wild and Honey Fungus exchange nutrients through shared cords."},
    {"id": "interaction-99", "a": "Puffball Wild", "b": "Shaggy Inkcap", "kind": "competition", "strength": -0.908, "desc": "Puffball Wild and Shaggy Inkcap shelter each other from drought."},
    {"id": "interaction-100", "a": "Shelf Conk Wild", "b": "Puffball", "kind": "parasitism", "strength": -0.026, "desc": "Shelf Conk Wild and Puffball contest the same log."},
    {"id": "interaction-101", "a": "Embercap Pale", "b": "Indigo Milkcap Minor", "kind": "symbiosis", "strength": -0.868, "desc": "Embercap Pale and Indigo Milkcap Minor contest the same log."},
    {"id": "interaction-102", "a": "Moonmilk Pale", "b": "Fly Agaric Minor", "kind": "competition", "strength": -0.727, "desc": "Moonmilk Pale and Fly Agaric Minor shelter each other from drought."},
    {"id": "interaction-103", "a": "Velvet Antler Pale", "b": "Shelf Conk Minor", "kind": "parasitism", "strength": 0.666, "desc": "Velvet Antler Pale and Shelf Conk Minor contest the same log."},
    {"id": "interaction-104", "a": "Ghost Pipe Pale", "b": "Coral Tooth Major", "kind": "commensalism", "strength": -0.672, "desc": "Ghost Pipe Pale and Coral Tooth Major shelter each other from drought."},
    {"id": "interaction-105", "a": "Honey Fungus Pale", "b": "Chanterelle Major", "kind": "neutral", "strength": -0.454, "desc": "Honey Fungus Pale and Chanterelle Major contest the same log."},
    {"id": "interaction-106", "a": "Indigo Milkcap Pale", "b": "Embercap Royal", "kind": "neutral", "strength": -0.155, "desc": "Indigo Milkcap Pale and Embercap Royal shelter each other from drought."},
    {"id": "interaction-107", "a": "Coral Tooth Pale", "b": "Witch's Butter Royal", "kind": "competition", "strength": 0.1, "desc": "Coral Tooth Pale and Witch's Butter Royal compete for root sugars."},
    {"id": "interaction-108", "a": "Witch's Butter Pale", "b": "Morel Royal", "kind": "parasitism", "strength": 0.565, "desc": "Witch's Butter Pale and Morel Royal exchange nutrients through shared cords."},
    {"id": "interaction-109", "a": "Lion's Mane Pale", "b": "Moonmilk Wild", "kind": "neutral", "strength": -0.504, "desc": "Lion's Mane Pale and Moonmilk Wild shelter each other from drought."},
    {"id": "interaction-110", "a": "Turkey Tail Pale", "b": "Lion's Mane Wild", "kind": "symbiosis", "strength": -0.105, "desc": "Turkey Tail Pale and Lion's Mane Wild exchange nutrients through shared cords."},
    {"id": "interaction-111", "a": "Amethyst Deceiver Pale", "b": "Truffle Heart Wild", "kind": "neutral", "strength": 0.41, "desc": "Amethyst Deceiver Pale and Truffle Heart Wild compete for root sugars."},
    {"id": "interaction-112", "a": "Shaggy Inkcap Pale", "b": "Velvet Antler Pale", "kind": "parasitism", "strength": 0.66, "desc": "Shaggy Inkcap Pale and Velvet Antler Pale contest the same log."},
    {"id": "interaction-113", "a": "Fly Agaric Pale", "b": "Turkey Tail Pale", "kind": "parasitism", "strength": -0.908, "desc": "Fly Agaric Pale and Turkey Tail Pale compete for root sugars."},
    {"id": "interaction-114", "a": "Chanterelle Pale", "b": "Bioluminescent Foxfire Pale", "kind": "neutral", "strength": 0.688, "desc": "Chanterelle Pale and Bioluminescent Foxfire Pale shelter each other from drought."},
    {"id": "interaction-115", "a": "Morel Pale", "b": "Ghost Pipe Deep", "kind": "neutral", "strength": -0.131, "desc": "Morel Pale and Ghost Pipe Deep shelter each other from drought."},
    {"id": "interaction-116", "a": "Truffle Heart Pale", "b": "Amethyst Deceiver Deep", "kind": "competition", "strength": -0.912, "desc": "Truffle Heart Pale and Amethyst Deceiver Deep contest the same log."},
    {"id": "interaction-117", "a": "Bioluminescent Foxfire Pale", "b": "Stinkhorn Deep", "kind": "competition", "strength": 0.979, "desc": "Bioluminescent Foxfire Pale and Stinkhorn Deep compete for root sugars."},
    {"id": "interaction-118", "a": "Stinkhorn Pale", "b": "Honey Fungus Prime", "kind": "parasitism", "strength": -0.001, "desc": "Stinkhorn Pale and Honey Fungus Prime contest the same log."},
    {"id": "interaction-119", "a": "Puffball Pale", "b": "Shaggy Inkcap Prime", "kind": "symbiosis", "strength": 0.834, "desc": "Puffball Pale and Shaggy Inkcap Prime exchange nutrients through shared cords."},
    {"id": "interaction-120", "a": "Shelf Conk Pale", "b": "Puffball Prime", "kind": "competition", "strength": -0.978, "desc": "Shelf Conk Pale and Puffball Prime exchange nutrients through shared cords."},
    {"id": "interaction-121", "a": "Embercap Deep", "b": "Indigo Milkcap Minor", "kind": "competition", "strength": 0.147, "desc": "Embercap Deep and Indigo Milkcap Minor shelter each other from drought."},
    {"id": "interaction-122", "a": "Moonmilk Deep", "b": "Embercap", "kind": "parasitism", "strength": 0.354, "desc": "Moonmilk Deep and Embercap shelter each other from drought."},
    {"id": "interaction-123", "a": "Velvet Antler Deep", "b": "Witch's Butter", "kind": "commensalism", "strength": 0.621, "desc": "Velvet Antler Deep and Witch's Butter compete for root sugars."},
    {"id": "interaction-124", "a": "Ghost Pipe Deep", "b": "Morel", "kind": "commensalism", "strength": -0.304, "desc": "Ghost Pipe Deep and Morel contest the same log."},
    {"id": "interaction-125", "a": "Honey Fungus Deep", "b": "Moonmilk Minor", "kind": "neutral", "strength": -0.582, "desc": "Honey Fungus Deep and Moonmilk Minor compete for root sugars."},
    {"id": "interaction-126", "a": "Indigo Milkcap Deep", "b": "Lion's Mane Minor", "kind": "symbiosis", "strength": -0.607, "desc": "Indigo Milkcap Deep and Lion's Mane Minor shelter each other from drought."},
    {"id": "interaction-127", "a": "Coral Tooth Deep", "b": "Truffle Heart Minor", "kind": "competition", "strength": -0.077, "desc": "Coral Tooth Deep and Truffle Heart Minor shelter each other from drought."},
    {"id": "interaction-128", "a": "Witch's Butter Deep", "b": "Velvet Antler Major", "kind": "parasitism", "strength": 0.747, "desc": "Witch's Butter Deep and Velvet Antler Major shelter each other from drought."},
    {"id": "interaction-129", "a": "Lion's Mane Deep", "b": "Turkey Tail Major", "kind": "symbiosis", "strength": -0.468, "desc": "Lion's Mane Deep and Turkey Tail Major shelter each other from drought."},
    {"id": "interaction-130", "a": "Turkey Tail Deep", "b": "Bioluminescent Foxfire Major", "kind": "symbiosis", "strength": -0.881, "desc": "Turkey Tail Deep and Bioluminescent Foxfire Major shelter each other from drought."},
    {"id": "interaction-131", "a": "Amethyst Deceiver Deep", "b": "Ghost Pipe Royal", "kind": "competition", "strength": 0.155, "desc": "Amethyst Deceiver Deep and Ghost Pipe Royal compete for root sugars."},
    {"id": "interaction-132", "a": "Shaggy Inkcap Deep", "b": "Amethyst Deceiver Royal", "kind": "commensalism", "strength": 0.074, "desc": "Shaggy Inkcap Deep and Amethyst Deceiver Royal contest the same log."},
    {"id": "interaction-133", "a": "Fly Agaric Deep", "b": "Stinkhorn Royal", "kind": "neutral", "strength": 0.196, "desc": "Fly Agaric Deep and Stinkhorn Royal exchange nutrients through shared cords."},
    {"id": "interaction-134", "a": "Chanterelle Deep", "b": "Honey Fungus Wild", "kind": "symbiosis", "strength": -0.813, "desc": "Chanterelle Deep and Honey Fungus Wild compete for root sugars."},
    {"id": "interaction-135", "a": "Morel Deep", "b": "Shaggy Inkcap Wild", "kind": "commensalism", "strength": -0.649, "desc": "Morel Deep and Shaggy Inkcap Wild contest the same log."},
    {"id": "interaction-136", "a": "Truffle Heart Deep", "b": "Puffball Wild", "kind": "competition", "strength": 0.583, "desc": "Truffle Heart Deep and Puffball Wild shelter each other from drought."},
    {"id": "interaction-137", "a": "Bioluminescent Foxfire Deep", "b": "Indigo Milkcap Pale", "kind": "symbiosis", "strength": -0.603, "desc": "Bioluminescent Foxfire Deep and Indigo Milkcap Pale exchange nutrients through shared cords."},
    {"id": "interaction-138", "a": "Stinkhorn Deep", "b": "Fly Agaric Pale", "kind": "symbiosis", "strength": 0.379, "desc": "Stinkhorn Deep and Fly Agaric Pale shelter each other from drought."},
    {"id": "interaction-139", "a": "Puffball Deep", "b": "Shelf Conk Pale", "kind": "symbiosis", "strength": 0.874, "desc": "Puffball Deep and Shelf Conk Pale exchange nutrients through shared cords."},
    {"id": "interaction-140", "a": "Shelf Conk Deep", "b": "Coral Tooth Deep", "kind": "competition", "strength": -0.112, "desc": "Shelf Conk Deep and Coral Tooth Deep exchange nutrients through shared cords."},
    {"id": "interaction-141", "a": "Embercap Prime", "b": "Chanterelle Deep", "kind": "parasitism", "strength": 0.39, "desc": "Embercap Prime and Chanterelle Deep exchange nutrients through shared cords."},
    {"id": "interaction-142", "a": "Moonmilk Prime", "b": "Embercap Prime", "kind": "commensalism", "strength": -0.11, "desc": "Moonmilk Prime and Embercap Prime compete for root sugars."},
    {"id": "interaction-143", "a": "Velvet Antler Prime", "b": "Witch's Butter Prime", "kind": "competition", "strength": 0.626, "desc": "Velvet Antler Prime and Witch's Butter Prime compete for root sugars."},
    {"id": "interaction-144", "a": "Ghost Pipe Prime", "b": "Morel Prime", "kind": "competition", "strength": -0.38, "desc": "Ghost Pipe Prime and Morel Prime exchange nutrients through shared cords."},
    {"id": "interaction-145", "a": "Honey Fungus Prime", "b": "Moonmilk Minor", "kind": "competition", "strength": -0.351, "desc": "Honey Fungus Prime and Moonmilk Minor compete for root sugars."},
    {"id": "interaction-146", "a": "Indigo Milkcap Prime", "b": "Lion's Mane Minor", "kind": "symbiosis", "strength": 0.413, "desc": "Indigo Milkcap Prime and Lion's Mane Minor shelter each other from drought."},
    {"id": "interaction-147", "a": "Coral Tooth Prime", "b": "Ghost Pipe", "kind": "competition", "strength": 0.793, "desc": "Coral Tooth Prime and Ghost Pipe compete for root sugars."},
    {"id": "interaction-148", "a": "Witch's Butter Prime", "b": "Amethyst Deceiver", "kind": "parasitism", "strength": -0.051, "desc": "Witch's Butter Prime and Amethyst Deceiver exchange nutrients through shared cords."},
    {"id": "interaction-149", "a": "Lion's Mane Prime", "b": "Stinkhorn", "kind": "symbiosis", "strength": 0.669, "desc": "Lion's Mane Prime and Stinkhorn shelter each other from drought."},
    {"id": "interaction-150", "a": "Turkey Tail Prime", "b": "Honey Fungus Minor", "kind": "parasitism", "strength": 0.378, "desc": "Turkey Tail Prime and Honey Fungus Minor compete for root sugars."}];
  var SUCCESSION=[{"stage": 1, "name": "Pioneer moulds 1", "coverageNeeded": 0.0, "nutrientFlow": 1.0, "desc": "Succession stage 1: trees join the network."},
    {"stage": 2, "name": "Pioneer moulds 1", "coverageNeeded": 1.6, "nutrientFlow": 1.35, "desc": "Succession stage 2: the glade becomes one organism."},
    {"stage": 3, "name": "Primary decomposers 1", "coverageNeeded": 3.2, "nutrientFlow": 1.7, "desc": "Succession stage 3: simple sugars first."},
    {"stage": 4, "name": "Fairy-ring elders 1", "coverageNeeded": 4.8, "nutrientFlow": 2.05, "desc": "Succession stage 4: trees join the network."},
    {"stage": 5, "name": "Mycorrhizal web 1", "coverageNeeded": 6.4, "nutrientFlow": 2.4, "desc": "Succession stage 5: lignin specialists arrive."},
    {"stage": 6, "name": "Cord formers 1", "coverageNeeded": 8.0, "nutrientFlow": 2.75, "desc": "Succession stage 6: lignin specialists arrive."},
    {"stage": 7, "name": "Primary decomposers 1", "coverageNeeded": 9.6, "nutrientFlow": 3.1, "desc": "Succession stage 7: the glade becomes one organism."},
    {"stage": 8, "name": "Cord formers 1", "coverageNeeded": 11.2, "nutrientFlow": 3.45, "desc": "Succession stage 8: the glade becomes one organism."},
    {"stage": 9, "name": "Primary decomposers 1", "coverageNeeded": 12.8, "nutrientFlow": 3.8, "desc": "Succession stage 9: trees join the network."},
    {"stage": 10, "name": "Fairy-ring elders 1", "coverageNeeded": 14.4, "nutrientFlow": 4.15, "desc": "Succession stage 10: simple sugars first."},
    {"stage": 11, "name": "Primary decomposers 2", "coverageNeeded": 16.0, "nutrientFlow": 4.5, "desc": "Succession stage 11: lignin specialists arrive."},
    {"stage": 12, "name": "Mycorrhizal web 2", "coverageNeeded": 17.6, "nutrientFlow": 4.85, "desc": "Succession stage 12: trees join the network."},
    {"stage": 13, "name": "Cord formers 2", "coverageNeeded": 19.2, "nutrientFlow": 5.2, "desc": "Succession stage 13: trees join the network."},
    {"stage": 14, "name": "Primary decomposers 2", "coverageNeeded": 20.8, "nutrientFlow": 5.55, "desc": "Succession stage 14: the glade becomes one organism."},
    {"stage": 15, "name": "Ancient network 2", "coverageNeeded": 22.4, "nutrientFlow": 5.9, "desc": "Succession stage 15: the glade becomes one organism."},
    {"stage": 16, "name": "Ancient network 2", "coverageNeeded": 24.0, "nutrientFlow": 6.25, "desc": "Succession stage 16: simple sugars first."},
    {"stage": 17, "name": "Pioneer moulds 2", "coverageNeeded": 25.6, "nutrientFlow": 6.6, "desc": "Succession stage 17: the glade becomes one organism."},
    {"stage": 18, "name": "Primary decomposers 2", "coverageNeeded": 27.2, "nutrientFlow": 6.95, "desc": "Succession stage 18: lignin specialists arrive."},
    {"stage": 19, "name": "Cord formers 2", "coverageNeeded": 28.8, "nutrientFlow": 7.3, "desc": "Succession stage 19: lignin specialists arrive."},
    {"stage": 20, "name": "Fairy-ring elders 2", "coverageNeeded": 30.4, "nutrientFlow": 7.65, "desc": "Succession stage 20: simple sugars first."},
    {"stage": 21, "name": "Primary decomposers 3", "coverageNeeded": 32.0, "nutrientFlow": 8.0, "desc": "Succession stage 21: lignin specialists arrive."},
    {"stage": 22, "name": "Ancient network 3", "coverageNeeded": 33.6, "nutrientFlow": 8.35, "desc": "Succession stage 22: trees join the network."},
    {"stage": 23, "name": "Pioneer moulds 3", "coverageNeeded": 35.2, "nutrientFlow": 8.7, "desc": "Succession stage 23: simple sugars first."},
    {"stage": 24, "name": "Ancient network 3", "coverageNeeded": 36.8, "nutrientFlow": 9.05, "desc": "Succession stage 24: the glade becomes one organism."},
    {"stage": 25, "name": "Mycorrhizal web 3", "coverageNeeded": 38.4, "nutrientFlow": 9.4, "desc": "Succession stage 25: simple sugars first."},
    {"stage": 26, "name": "Mycorrhizal web 3", "coverageNeeded": 40.0, "nutrientFlow": 9.75, "desc": "Succession stage 26: trees join the network."},
    {"stage": 27, "name": "Cord formers 3", "coverageNeeded": 41.6, "nutrientFlow": 10.1, "desc": "Succession stage 27: the glade becomes one organism."},
    {"stage": 28, "name": "Fairy-ring elders 3", "coverageNeeded": 43.2, "nutrientFlow": 10.45, "desc": "Succession stage 28: lignin specialists arrive."},
    {"stage": 29, "name": "Ancient network 3", "coverageNeeded": 44.8, "nutrientFlow": 10.8, "desc": "Succession stage 29: simple sugars first."},
    {"stage": 30, "name": "Fairy-ring elders 3", "coverageNeeded": 46.4, "nutrientFlow": 11.15, "desc": "Succession stage 30: simple sugars first."},
    {"stage": 31, "name": "Mycorrhizal web 4", "coverageNeeded": 48.0, "nutrientFlow": 11.5, "desc": "Succession stage 31: lignin specialists arrive."},
    {"stage": 32, "name": "Cord formers 4", "coverageNeeded": 49.6, "nutrientFlow": 11.85, "desc": "Succession stage 32: trees join the network."},
    {"stage": 33, "name": "Primary decomposers 4", "coverageNeeded": 51.2, "nutrientFlow": 12.2, "desc": "Succession stage 33: lignin specialists arrive."},
    {"stage": 34, "name": "Fairy-ring elders 4", "coverageNeeded": 52.8, "nutrientFlow": 12.55, "desc": "Succession stage 34: the glade becomes one organism."},
    {"stage": 35, "name": "Mycorrhizal web 4", "coverageNeeded": 54.4, "nutrientFlow": 12.9, "desc": "Succession stage 35: lignin specialists arrive."},
    {"stage": 36, "name": "Fairy-ring elders 4", "coverageNeeded": 56.0, "nutrientFlow": 13.25, "desc": "Succession stage 36: trees join the network."},
    {"stage": 37, "name": "Primary decomposers 4", "coverageNeeded": 57.6, "nutrientFlow": 13.6, "desc": "Succession stage 37: trees join the network."},
    {"stage": 38, "name": "Primary decomposers 4", "coverageNeeded": 59.2, "nutrientFlow": 13.95, "desc": "Succession stage 38: lignin specialists arrive."},
    {"stage": 39, "name": "Pioneer moulds 4", "coverageNeeded": 60.8, "nutrientFlow": 14.3, "desc": "Succession stage 39: trees join the network."},
    {"stage": 40, "name": "Mycorrhizal web 4", "coverageNeeded": 62.4, "nutrientFlow": 14.65, "desc": "Succession stage 40: simple sugars first."},
    {"stage": 41, "name": "Ancient network 5", "coverageNeeded": 64.0, "nutrientFlow": 15.0, "desc": "Succession stage 41: lignin specialists arrive."},
    {"stage": 42, "name": "Fairy-ring elders 5", "coverageNeeded": 65.6, "nutrientFlow": 15.35, "desc": "Succession stage 42: lignin specialists arrive."},
    {"stage": 43, "name": "Mycorrhizal web 5", "coverageNeeded": 67.2, "nutrientFlow": 15.7, "desc": "Succession stage 43: the glade becomes one organism."},
    {"stage": 44, "name": "Ancient network 5", "coverageNeeded": 68.8, "nutrientFlow": 16.05, "desc": "Succession stage 44: lignin specialists arrive."},
    {"stage": 45, "name": "Primary decomposers 5", "coverageNeeded": 70.4, "nutrientFlow": 16.4, "desc": "Succession stage 45: lignin specialists arrive."},
    {"stage": 46, "name": "Primary decomposers 5", "coverageNeeded": 72.0, "nutrientFlow": 16.75, "desc": "Succession stage 46: lignin specialists arrive."},
    {"stage": 47, "name": "Primary decomposers 5", "coverageNeeded": 73.6, "nutrientFlow": 17.1, "desc": "Succession stage 47: lignin specialists arrive."},
    {"stage": 48, "name": "Mycorrhizal web 5", "coverageNeeded": 75.2, "nutrientFlow": 17.45, "desc": "Succession stage 48: trees join the network."},
    {"stage": 49, "name": "Primary decomposers 5", "coverageNeeded": 76.8, "nutrientFlow": 17.8, "desc": "Succession stage 49: trees join the network."},
    {"stage": 50, "name": "Mycorrhizal web 5", "coverageNeeded": 78.4, "nutrientFlow": 18.15, "desc": "Succession stage 50: simple sugars first."},
    {"stage": 51, "name": "Cord formers 6", "coverageNeeded": 80.0, "nutrientFlow": 18.5, "desc": "Succession stage 51: lignin specialists arrive."},
    {"stage": 52, "name": "Primary decomposers 6", "coverageNeeded": 81.6, "nutrientFlow": 18.85, "desc": "Succession stage 52: lignin specialists arrive."},
    {"stage": 53, "name": "Mycorrhizal web 6", "coverageNeeded": 83.2, "nutrientFlow": 19.2, "desc": "Succession stage 53: the glade becomes one organism."},
    {"stage": 54, "name": "Mycorrhizal web 6", "coverageNeeded": 84.8, "nutrientFlow": 19.55, "desc": "Succession stage 54: the glade becomes one organism."},
    {"stage": 55, "name": "Ancient network 6", "coverageNeeded": 86.4, "nutrientFlow": 19.9, "desc": "Succession stage 55: the glade becomes one organism."},
    {"stage": 56, "name": "Cord formers 6", "coverageNeeded": 88.0, "nutrientFlow": 20.25, "desc": "Succession stage 56: the glade becomes one organism."},
    {"stage": 57, "name": "Fairy-ring elders 6", "coverageNeeded": 89.6, "nutrientFlow": 20.6, "desc": "Succession stage 57: lignin specialists arrive."},
    {"stage": 58, "name": "Cord formers 6", "coverageNeeded": 91.2, "nutrientFlow": 20.95, "desc": "Succession stage 58: the glade becomes one organism."},
    {"stage": 59, "name": "Primary decomposers 6", "coverageNeeded": 92.8, "nutrientFlow": 21.3, "desc": "Succession stage 59: trees join the network."},
    {"stage": 60, "name": "Primary decomposers 6", "coverageNeeded": 94.4, "nutrientFlow": 21.65, "desc": "Succession stage 60: the glade becomes one organism."}];

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  function MK(){ return WBP.MushroomKingdom; }
  // Connected components of the hyphal network (BFS).
  function networkComponents(grid){
    var seen={},components=[];
    grid.cells.forEach(function(c){
      var key=c.x+','+c.y;
      if(c.hypha<=0.25||seen[key])return;
      var queue=[c],cells=[]; seen[key]=true;
      while(queue.length){
        var cur=queue.pop(); cells.push(cur);
        MK().neighbours(grid,cur.x,cur.y).forEach(function(n){
          var nk=n.x+','+n.y;
          if(n.hypha>0.25&&!seen[nk]){ seen[nk]=true; queue.push(n); }
        });
      }
      components.push({size:cells.length,
        species:Array.from(new Set(cells.map(function(x){ return x.speciesIdx; }))),
        fruitReady:cells.filter(function(x){ return x.fruit>=0.85; }).length});
    });
    return components.sort(function(a,b){ return b.size-a.size; });
  }
  function transportPath(grid,from,to){
    // Dijkstra over hypha cells; cost falls with hypha density.
    var key=function(x,y){ return x+','+y; };
    var dist={},prev={},visited={},start=key(from.x,from.y);
    dist[start]=0;
    var frontier=[{x:from.x,y:from.y,d:0}];
    while(frontier.length){
      frontier.sort(function(a,b){ return a.d-b.d; });
      var cur=frontier.shift(),ck=key(cur.x,cur.y);
      if(visited[ck])continue; visited[ck]=true;
      if(cur.x===to.x&&cur.y===to.y)break;
      MK().neighbours(grid,cur.x,cur.y).forEach(function(n){
        if(n.hypha<=0.1)return;
        var cost=1/(0.15+n.hypha)+n.blight*4;
        var nk=key(n.x,n.y),nd=cur.d+cost;
        if(dist[nk]==null||nd<dist[nk]){
          dist[nk]=nd; prev[nk]=ck;
          frontier.push({x:n.x,y:n.y,d:nd});
        }
      });
    }
    var target=key(to.x,to.y);
    if(dist[target]==null)return null;
    var path=[],k=target;
    while(k){ var parts=k.split(','); path.unshift({x:+parts[0],y:+parts[1]}); k=prev[k]; }
    return {path:path,cost:dist[target],hops:path.length-1};
  }
  function nutrientFlow(grid){
    var total=0,edges=0;
    grid.cells.forEach(function(c){
      if(c.hypha<=0.1)return;
      MK().neighbours(grid,c.x,c.y).forEach(function(n){
        if(n.hypha>0.1&&(n.x>c.x||n.y>c.y)){
          total+=Math.min(c.hypha,n.hypha)*(1-Math.max(c.blight,n.blight));
          edges++;
        }
      });
    });
    return {flow:total,edges:edges,meanEdge:edges?total/edges:0};
  }
  function soilChemistry(grid){
    var moisture=0,nutrients=0,blight=0,n=grid.cells.length;
    grid.cells.forEach(function(c){ moisture+=c.moisture; nutrients+=c.nutrients; blight+=c.blight; });
    moisture/=n; nutrients/=n; blight/=n;
    return {moisture:moisture,nutrients:nutrients,blight:blight,
      ph:clamp(7.2-nutrients*0.9+blight*1.4,3.5,8.5),
      health:clamp(moisture*0.4+clamp(nutrients,0,1)*0.4+(1-blight)*0.2,0,1)};
  }
  function harvestForecast(grid,days){
    var clone=MK().deserialize(MK().serialize(grid));
    var rng=GB.seededRng?GB.seededRng(99):Math.random;
    for(var i=0;i<(days||7)*2;i++)MK().tick(clone,0.5,rng,[]);
    var s=MK().stats(clone);
    return {inDays:days||7,coverage:s.coverage,fruitReady:s.fruitReady,
      blightPct:s.blightPct,spores:s.spores};
  }
  function successionStage(grid){
    var s=MK().stats(grid),stage=SUCCESSION[0];
    SUCCESSION.forEach(function(row){ if(s.coverage>=row.coverageNeeded)stage=row; });
    return stage;
  }
  function interactionBetween(nameA,nameB){
    return INTERACTIONS.filter(function(i){
      return (i.a===nameA&&i.b===nameB)||(i.a===nameB&&i.b===nameA);
    })[0]||null;
  }
  function blightRisk(grid){
    var s=MK().stats(grid),season=MK().seasonOf(grid);
    var risk=clamp(s.blightPct/40+(season.blightMul-0.8)*0.25+
      (s.coverage>60?0.15:0),0,1);
    return {risk:risk,label:risk>0.66?'severe':(risk>0.4?'rising':(risk>0.18?'watch':'low'))};
  }
  function diversityIndex(grid){
    var counts={},total=0;
    grid.cells.forEach(function(c){
      if(c.hypha>0.25&&c.speciesIdx>=0){ counts[c.speciesIdx]=(counts[c.speciesIdx]||0)+1; total++; }
    });
    if(!total)return 0;
    var shannon=0;
    Object.values(counts).forEach(function(n){ var p=n/total; shannon-=p*Math.log(p); });
    return shannon;
  }
  var api={INTERACTIONS:INTERACTIONS,SUCCESSION:SUCCESSION,
    networkComponents:networkComponents,transportPath:transportPath,
    nutrientFlow:nutrientFlow,soilChemistry:soilChemistry,
    harvestForecast:harvestForecast,successionStage:successionStage,
    interactionBetween:interactionBetween,blightRisk:blightRisk,diversityIndex:diversityIndex};
  WBP.MushroomSystems=api;
  if(WBP.MushroomKingdom)Object.assign(WBP.MushroomKingdom,api);


})(typeof window !== 'undefined' ? window : globalThis);

/* WhiskyBossPad FaceTime — simulated video calls.
   Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hash(str) {
    var h = 2166136261 >>> 0, i;
    str = String(str);
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) {
    var a = (typeof seed === 'string' ? hash(seed) : seed >>> 0) || 135792468;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
    var CONTACTS = [
    {"id": "c1", "name": "江家豪", "relation": "家人", "city": "台北", "tz": "Asia/Taipei", "lang": "中文", "hue": 175, "favorite": true, "online": true, "lastCallDays": 59, "hair": 0, "skin": 4, "accessory": "hat", "mood": "想念"},
    {"id": "c2", "name": "Kevin 吳", "relation": "好友", "city": "台中", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 294, "favorite": false, "online": true, "lastCallDays": 86, "hair": 3, "skin": 3, "accessory": "earrings", "mood": "想念"},
    {"id": "c3", "name": "Ava 吳", "relation": "同事", "city": "高雄", "tz": "Asia/Taipei", "lang": "English", "hue": 118, "favorite": false, "online": false, "lastCallDays": 2, "hair": 2, "skin": 2, "accessory": "earrings", "mood": "想念"},
    {"id": "c4", "name": "Evelyn 廖", "relation": "同學", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文 / 日本語", "hue": 314, "favorite": false, "online": true, "lastCallDays": 89, "hair": 5, "skin": 3, "accessory": "headphones", "mood": "忙碌"},
    {"id": "c5", "name": "陳宗翰", "relation": "鄰居", "city": "首爾", "tz": "Asia/Seoul", "lang": "English / 中文", "hue": 321, "favorite": false, "online": true, "lastCallDays": 11, "hair": 4, "skin": 3, "accessory": "earrings", "mood": "想念"},
    {"id": "c6", "name": "黃小夫", "relation": "表親", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文", "hue": 113, "favorite": false, "online": false, "lastCallDays": 64, "hair": 4, "skin": 4, "accessory": "hat", "mood": "忙碌"},
    {"id": "c7", "name": "許阿書", "relation": "工作夥伴", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文 / English", "hue": 181, "favorite": false, "online": false, "lastCallDays": 20, "hair": 4, "skin": 1, "accessory": "none", "mood": "放鬆"},
    {"id": "c8", "name": "郭詩涵", "relation": "社團朋友", "city": "倫敦", "tz": "Europe/London", "lang": "English", "hue": 217, "favorite": true, "online": true, "lastCallDays": 77, "hair": 0, "skin": 0, "accessory": "bow", "mood": "平靜"},
    {"id": "c9", "name": "鄭建宏", "relation": "家人", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文 / 日本語", "hue": 2, "favorite": false, "online": true, "lastCallDays": 69, "hair": 3, "skin": 1, "accessory": "glasses", "mood": "開心"},
    {"id": "c10", "name": "Ivy 吳", "relation": "好友", "city": "紐約", "tz": "America/New_York", "lang": "English / 中文", "hue": 52, "favorite": false, "online": true, "lastCallDays": 30, "hair": 2, "skin": 4, "accessory": "none", "mood": "想念"},
    {"id": "c11", "name": "許大雄", "relation": "同事", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文", "hue": 169, "favorite": false, "online": true, "lastCallDays": 58, "hair": 0, "skin": 4, "accessory": "none", "mood": "開心"},
    {"id": "c12", "name": "Ryan 徐", "relation": "同學", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文 / English", "hue": 228, "favorite": false, "online": true, "lastCallDays": 33, "hair": 2, "skin": 4, "accessory": "glasses", "mood": "平靜"},
    {"id": "c13", "name": "王阿海", "relation": "鄰居", "city": "台北", "tz": "Asia/Taipei", "lang": "English", "hue": 257, "favorite": false, "online": false, "lastCallDays": 76, "hair": 3, "skin": 3, "accessory": "glasses", "mood": "平靜"},
    {"id": "c14", "name": "高子軒", "relation": "表親", "city": "台中", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 78, "favorite": false, "online": true, "lastCallDays": 64, "hair": 2, "skin": 2, "accessory": "headphones", "mood": "放鬆"},
    {"id": "c15", "name": "Leo 曾", "relation": "工作夥伴", "city": "高雄", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 247, "favorite": true, "online": true, "lastCallDays": 12, "hair": 1, "skin": 4, "accessory": "hat", "mood": "興奮"},
    {"id": "c16", "name": "謝志豪", "relation": "社團朋友", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文", "hue": 125, "favorite": false, "online": true, "lastCallDays": 40, "hair": 4, "skin": 4, "accessory": "earrings", "mood": "興奮"},
    {"id": "c17", "name": "張建宏", "relation": "家人", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文 / English", "hue": 351, "favorite": false, "online": true, "lastCallDays": 10, "hair": 5, "skin": 2, "accessory": "hat", "mood": "興奮"},
    {"id": "c18", "name": "許佳穎", "relation": "好友", "city": "新加坡", "tz": "Asia/Singapore", "lang": "English", "hue": 0, "favorite": false, "online": false, "lastCallDays": 59, "hair": 2, "skin": 2, "accessory": "none", "mood": "興奮"},
    {"id": "c19", "name": "周小芬", "relation": "同事", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文 / 日本語", "hue": 343, "favorite": false, "online": false, "lastCallDays": 23, "hair": 0, "skin": 3, "accessory": "glasses", "mood": "放鬆"},
    {"id": "c20", "name": "蕭美玲", "relation": "同學", "city": "倫敦", "tz": "Europe/London", "lang": "English / 中文", "hue": 100, "favorite": false, "online": true, "lastCallDays": 16, "hair": 0, "skin": 2, "accessory": "earrings", "mood": "平靜"},
    {"id": "c21", "name": "楊若曦", "relation": "鄰居", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文", "hue": 312, "favorite": false, "online": true, "lastCallDays": 19, "hair": 3, "skin": 3, "accessory": "earrings", "mood": "放鬆"},
    {"id": "c22", "name": "Sophia 鄭", "relation": "表親", "city": "紐約", "tz": "America/New_York", "lang": "中文 / English", "hue": 286, "favorite": true, "online": true, "lastCallDays": 22, "hair": 1, "skin": 3, "accessory": "hat", "mood": "忙碌"},
    {"id": "c23", "name": "洪心怡", "relation": "工作夥伴", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "English", "hue": 146, "favorite": false, "online": true, "lastCallDays": 1, "hair": 4, "skin": 2, "accessory": "headphones", "mood": "平靜"},
    {"id": "c24", "name": "David 蔡", "relation": "社團朋友", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文 / 日本語", "hue": 56, "favorite": false, "online": true, "lastCallDays": 54, "hair": 3, "skin": 3, "accessory": "bow", "mood": "忙碌"},
    {"id": "c25", "name": "高思妤", "relation": "家人", "city": "台北", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 340, "favorite": false, "online": true, "lastCallDays": 68, "hair": 3, "skin": 3, "accessory": "bow", "mood": "忙碌"},
    {"id": "c26", "name": "Ethan 羅", "relation": "好友", "city": "台中", "tz": "Asia/Taipei", "lang": "中文", "hue": 107, "favorite": false, "online": true, "lastCallDays": 86, "hair": 2, "skin": 2, "accessory": "none", "mood": "興奮"},
    {"id": "c27", "name": "廖春嬌", "relation": "同事", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 331, "favorite": false, "online": false, "lastCallDays": 80, "hair": 5, "skin": 2, "accessory": "none", "mood": "平靜"},
    {"id": "c28", "name": "黃靜宜", "relation": "同學", "city": "東京", "tz": "Asia/Tokyo", "lang": "English", "hue": 236, "favorite": false, "online": false, "lastCallDays": 75, "hair": 1, "skin": 3, "accessory": "glasses", "mood": "忙碌"},
    {"id": "c29", "name": "吳阿國", "relation": "鄰居", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文 / 日本語", "hue": 29, "favorite": true, "online": true, "lastCallDays": 16, "hair": 3, "skin": 0, "accessory": "glasses", "mood": "開心"},
    {"id": "c30", "name": "高春嬌", "relation": "表親", "city": "新加坡", "tz": "Asia/Singapore", "lang": "English / 中文", "hue": 22, "favorite": false, "online": true, "lastCallDays": 6, "hair": 3, "skin": 3, "accessory": "glasses", "mood": "想念"},
    {"id": "c31", "name": "廖翔宇", "relation": "工作夥伴", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文", "hue": 166, "favorite": false, "online": true, "lastCallDays": 47, "hair": 4, "skin": 3, "accessory": "hat", "mood": "放鬆"},
    {"id": "c32", "name": "James 呂", "relation": "社團朋友", "city": "倫敦", "tz": "Europe/London", "lang": "中文 / English", "hue": 184, "favorite": false, "online": false, "lastCallDays": 68, "hair": 0, "skin": 2, "accessory": "earrings", "mood": "開心"},
    {"id": "c33", "name": "洪阿書", "relation": "家人", "city": "巴黎", "tz": "Europe/Paris", "lang": "English", "hue": 258, "favorite": false, "online": true, "lastCallDays": 38, "hair": 4, "skin": 1, "accessory": "headphones", "mood": "放鬆"},
    {"id": "c34", "name": "黃小華", "relation": "好友", "city": "紐約", "tz": "America/New_York", "lang": "中文 / 日本語", "hue": 195, "favorite": false, "online": true, "lastCallDays": 55, "hair": 1, "skin": 0, "accessory": "hat", "mood": "忙碌"},
    {"id": "c35", "name": "Grace 江", "relation": "同事", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "English / 中文", "hue": 87, "favorite": false, "online": false, "lastCallDays": 53, "hair": 4, "skin": 2, "accessory": "headphones", "mood": "忙碌"},
    {"id": "c36", "name": "鄭天宇", "relation": "同學", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文", "hue": 229, "favorite": true, "online": true, "lastCallDays": 81, "hair": 1, "skin": 2, "accessory": "headphones", "mood": "放鬆"},
    {"id": "c37", "name": "Jack 廖", "relation": "鄰居", "city": "台北", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 210, "favorite": false, "online": false, "lastCallDays": 75, "hair": 5, "skin": 0, "accessory": "none", "mood": "放鬆"},
    {"id": "c38", "name": "Mia 謝", "relation": "表親", "city": "台中", "tz": "Asia/Taipei", "lang": "English", "hue": 290, "favorite": false, "online": true, "lastCallDays": 90, "hair": 3, "skin": 0, "accessory": "glasses", "mood": "想念"},
    {"id": "c39", "name": "高小芬", "relation": "工作夥伴", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 344, "favorite": false, "online": true, "lastCallDays": 35, "hair": 0, "skin": 0, "accessory": "hat", "mood": "放鬆"},
    {"id": "c40", "name": "林惠如", "relation": "社團朋友", "city": "東京", "tz": "Asia/Tokyo", "lang": "English / 中文", "hue": 74, "favorite": false, "online": true, "lastCallDays": 29, "hair": 0, "skin": 0, "accessory": "earrings", "mood": "想念"},
    {"id": "c41", "name": "周宗翰", "relation": "家人", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文", "hue": 295, "favorite": false, "online": false, "lastCallDays": 72, "hair": 1, "skin": 2, "accessory": "none", "mood": "想念"},
    {"id": "c42", "name": "Noah 劉", "relation": "好友", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文 / English", "hue": 43, "favorite": false, "online": true, "lastCallDays": 66, "hair": 1, "skin": 4, "accessory": "none", "mood": "平靜"},
    {"id": "c43", "name": "王怡君", "relation": "同事", "city": "雪梨", "tz": "Australia/Sydney", "lang": "English", "hue": 310, "favorite": true, "online": true, "lastCallDays": 74, "hair": 3, "skin": 2, "accessory": "none", "mood": "平靜"},
    {"id": "c44", "name": "Kevin 洪", "relation": "同學", "city": "倫敦", "tz": "Europe/London", "lang": "中文 / 日本語", "hue": 308, "favorite": false, "online": false, "lastCallDays": 67, "hair": 3, "skin": 2, "accessory": "none", "mood": "想念"},
    {"id": "c45", "name": "Jack 曾", "relation": "鄰居", "city": "巴黎", "tz": "Europe/Paris", "lang": "English / 中文", "hue": 273, "favorite": false, "online": true, "lastCallDays": 47, "hair": 5, "skin": 1, "accessory": "none", "mood": "忙碌"},
    {"id": "c46", "name": "葉阿山", "relation": "表親", "city": "紐約", "tz": "America/New_York", "lang": "中文", "hue": 352, "favorite": false, "online": true, "lastCallDays": 41, "hair": 1, "skin": 0, "accessory": "glasses", "mood": "開心"},
    {"id": "c47", "name": "David 賴", "relation": "工作夥伴", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文 / English", "hue": 291, "favorite": false, "online": false, "lastCallDays": 51, "hair": 4, "skin": 1, "accessory": "hat", "mood": "平靜"},
    {"id": "c48", "name": "江小芬", "relation": "社團朋友", "city": "溫哥華", "tz": "America/Vancouver", "lang": "English", "hue": 182, "favorite": false, "online": false, "lastCallDays": 56, "hair": 3, "skin": 0, "accessory": "headphones", "mood": "開心"},
    {"id": "c49", "name": "蕭阿月", "relation": "家人", "city": "台北", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 162, "favorite": false, "online": true, "lastCallDays": 24, "hair": 0, "skin": 2, "accessory": "hat", "mood": "開心"},
    {"id": "c50", "name": "鄭柏翰", "relation": "好友", "city": "台中", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 125, "favorite": true, "online": true, "lastCallDays": 8, "hair": 4, "skin": 1, "accessory": "none", "mood": "開心"},
    {"id": "c51", "name": "高惠如", "relation": "同事", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文", "hue": 55, "favorite": false, "online": false, "lastCallDays": 62, "hair": 1, "skin": 4, "accessory": "none", "mood": "興奮"},
    {"id": "c52", "name": "葉佳穎", "relation": "同學", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文 / English", "hue": 211, "favorite": false, "online": true, "lastCallDays": 64, "hair": 5, "skin": 4, "accessory": "none", "mood": "忙碌"},
    {"id": "c53", "name": "Evelyn 郭", "relation": "鄰居", "city": "首爾", "tz": "Asia/Seoul", "lang": "English", "hue": 88, "favorite": false, "online": false, "lastCallDays": 22, "hair": 4, "skin": 1, "accessory": "none", "mood": "平靜"},
    {"id": "c54", "name": "邱雅婷", "relation": "表親", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文 / 日本語", "hue": 93, "favorite": false, "online": false, "lastCallDays": 7, "hair": 1, "skin": 4, "accessory": "hat", "mood": "忙碌"},
    {"id": "c55", "name": "曾惠如", "relation": "工作夥伴", "city": "雪梨", "tz": "Australia/Sydney", "lang": "English / 中文", "hue": 237, "favorite": false, "online": false, "lastCallDays": 63, "hair": 3, "skin": 3, "accessory": "glasses", "mood": "平靜"},
    {"id": "c56", "name": "邱小雲", "relation": "社團朋友", "city": "倫敦", "tz": "Europe/London", "lang": "中文", "hue": 128, "favorite": false, "online": false, "lastCallDays": 37, "hair": 1, "skin": 3, "accessory": "glasses", "mood": "想念"},
    {"id": "c57", "name": "周小明", "relation": "家人", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文 / English", "hue": 310, "favorite": true, "online": true, "lastCallDays": 68, "hair": 4, "skin": 4, "accessory": "glasses", "mood": "想念"},
    {"id": "c58", "name": "高小陽", "relation": "好友", "city": "紐約", "tz": "America/New_York", "lang": "English", "hue": 62, "favorite": false, "online": true, "lastCallDays": 3, "hair": 5, "skin": 1, "accessory": "hat", "mood": "興奮"},
    {"id": "c59", "name": "David 蘇", "relation": "同事", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文 / 日本語", "hue": 124, "favorite": false, "online": false, "lastCallDays": 11, "hair": 4, "skin": 0, "accessory": "bow", "mood": "平靜"},
    {"id": "c60", "name": "邱怡君", "relation": "同學", "city": "溫哥華", "tz": "America/Vancouver", "lang": "English / 中文", "hue": 192, "favorite": false, "online": true, "lastCallDays": 19, "hair": 1, "skin": 3, "accessory": "bow", "mood": "放鬆"},
    {"id": "c61", "name": "高承恩", "relation": "鄰居", "city": "台北", "tz": "Asia/Taipei", "lang": "中文", "hue": 327, "favorite": false, "online": true, "lastCallDays": 11, "hair": 1, "skin": 1, "accessory": "headphones", "mood": "開心"},
    {"id": "c62", "name": "高語嫣", "relation": "表親", "city": "台中", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 329, "favorite": false, "online": true, "lastCallDays": 69, "hair": 1, "skin": 3, "accessory": "hat", "mood": "開心"},
    {"id": "c63", "name": "Nora 謝", "relation": "工作夥伴", "city": "高雄", "tz": "Asia/Taipei", "lang": "English", "hue": 302, "favorite": false, "online": true, "lastCallDays": 81, "hair": 5, "skin": 3, "accessory": "none", "mood": "想念"},
    {"id": "c64", "name": "謝宇航", "relation": "社團朋友", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文 / 日本語", "hue": 103, "favorite": true, "online": false, "lastCallDays": 0, "hair": 3, "skin": 3, "accessory": "glasses", "mood": "放鬆"},
    {"id": "c65", "name": "高胖虎", "relation": "家人", "city": "首爾", "tz": "Asia/Seoul", "lang": "English / 中文", "hue": 62, "favorite": false, "online": false, "lastCallDays": 60, "hair": 1, "skin": 4, "accessory": "bow", "mood": "開心"},
    {"id": "c66", "name": "蔡小雲", "relation": "好友", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文", "hue": 16, "favorite": false, "online": false, "lastCallDays": 79, "hair": 5, "skin": 1, "accessory": "glasses", "mood": "興奮"},
    {"id": "c67", "name": "陳柏翰", "relation": "同事", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文 / English", "hue": 20, "favorite": false, "online": true, "lastCallDays": 8, "hair": 1, "skin": 3, "accessory": "glasses", "mood": "開心"},
    {"id": "c68", "name": "郭阿音", "relation": "同學", "city": "倫敦", "tz": "Europe/London", "lang": "English", "hue": 239, "favorite": false, "online": true, "lastCallDays": 84, "hair": 3, "skin": 0, "accessory": "earrings", "mood": "平靜"},
    {"id": "c69", "name": "蘇阿海", "relation": "鄰居", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文 / 日本語", "hue": 59, "favorite": false, "online": false, "lastCallDays": 29, "hair": 2, "skin": 2, "accessory": "bow", "mood": "興奮"},
    {"id": "c70", "name": "高淑芬", "relation": "表親", "city": "紐約", "tz": "America/New_York", "lang": "English / 中文", "hue": 228, "favorite": false, "online": true, "lastCallDays": 65, "hair": 1, "skin": 2, "accessory": "glasses", "mood": "想念"},
    {"id": "c71", "name": "莊承恩", "relation": "工作夥伴", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文", "hue": 330, "favorite": true, "online": false, "lastCallDays": 84, "hair": 1, "skin": 3, "accessory": "headphones", "mood": "平靜"},
    {"id": "c72", "name": "黃小星", "relation": "社團朋友", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文 / English", "hue": 215, "favorite": false, "online": false, "lastCallDays": 58, "hair": 5, "skin": 3, "accessory": "glasses", "mood": "忙碌"},
    {"id": "c73", "name": "劉志明", "relation": "家人", "city": "台北", "tz": "Asia/Taipei", "lang": "English", "hue": 143, "favorite": false, "online": true, "lastCallDays": 68, "hair": 3, "skin": 3, "accessory": "glasses", "mood": "興奮"},
    {"id": "c74", "name": "陳俊傑", "relation": "好友", "city": "台中", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 267, "favorite": false, "online": false, "lastCallDays": 57, "hair": 0, "skin": 2, "accessory": "none", "mood": "興奮"},
    {"id": "c75", "name": "楊佳穎", "relation": "同事", "city": "高雄", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 67, "favorite": false, "online": true, "lastCallDays": 62, "hair": 2, "skin": 3, "accessory": "none", "mood": "興奮"},
    {"id": "c76", "name": "李小陽", "relation": "同學", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文", "hue": 165, "favorite": false, "online": true, "lastCallDays": 14, "hair": 2, "skin": 0, "accessory": "bow", "mood": "平靜"},
    {"id": "c77", "name": "Ethan 劉", "relation": "鄰居", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文 / English", "hue": 235, "favorite": false, "online": true, "lastCallDays": 87, "hair": 3, "skin": 2, "accessory": "earrings", "mood": "忙碌"},
    {"id": "c78", "name": "楊阿光", "relation": "表親", "city": "新加坡", "tz": "Asia/Singapore", "lang": "English", "hue": 101, "favorite": true, "online": true, "lastCallDays": 41, "hair": 0, "skin": 4, "accessory": "glasses", "mood": "忙碌"},
    {"id": "c79", "name": "David 周", "relation": "工作夥伴", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文 / 日本語", "hue": 314, "favorite": false, "online": true, "lastCallDays": 52, "hair": 5, "skin": 3, "accessory": "headphones", "mood": "平靜"},
    {"id": "c80", "name": "Grace 周", "relation": "社團朋友", "city": "倫敦", "tz": "Europe/London", "lang": "English / 中文", "hue": 94, "favorite": false, "online": false, "lastCallDays": 3, "hair": 1, "skin": 0, "accessory": "bow", "mood": "放鬆"},
    {"id": "c81", "name": "鄭阿書", "relation": "家人", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文", "hue": 94, "favorite": false, "online": true, "lastCallDays": 28, "hair": 0, "skin": 4, "accessory": "bow", "mood": "興奮"},
    {"id": "c82", "name": "劉小雪", "relation": "好友", "city": "紐約", "tz": "America/New_York", "lang": "中文 / English", "hue": 149, "favorite": false, "online": true, "lastCallDays": 26, "hair": 4, "skin": 4, "accessory": "glasses", "mood": "平靜"},
    {"id": "c83", "name": "林靜宜", "relation": "同事", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "English", "hue": 6, "favorite": false, "online": true, "lastCallDays": 56, "hair": 2, "skin": 0, "accessory": "bow", "mood": "興奮"},
    {"id": "c84", "name": "江阿哲", "relation": "同學", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文 / 日本語", "hue": 206, "favorite": false, "online": false, "lastCallDays": 36, "hair": 0, "skin": 2, "accessory": "earrings", "mood": "開心"},
    {"id": "c85", "name": "張詩涵", "relation": "鄰居", "city": "台北", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 204, "favorite": true, "online": false, "lastCallDays": 17, "hair": 3, "skin": 1, "accessory": "bow", "mood": "平靜"},
    {"id": "c86", "name": "Isabella 蘇", "relation": "表親", "city": "台中", "tz": "Asia/Taipei", "lang": "中文", "hue": 282, "favorite": false, "online": true, "lastCallDays": 86, "hair": 3, "skin": 0, "accessory": "earrings", "mood": "忙碌"},
    {"id": "c87", "name": "李淑芬", "relation": "工作夥伴", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 165, "favorite": false, "online": true, "lastCallDays": 18, "hair": 5, "skin": 3, "accessory": "bow", "mood": "想念"},
    {"id": "c88", "name": "高天宇", "relation": "社團朋友", "city": "東京", "tz": "Asia/Tokyo", "lang": "English", "hue": 223, "favorite": false, "online": true, "lastCallDays": 70, "hair": 2, "skin": 2, "accessory": "headphones", "mood": "放鬆"},
    {"id": "c89", "name": "蕭子軒", "relation": "家人", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文 / 日本語", "hue": 248, "favorite": false, "online": true, "lastCallDays": 22, "hair": 1, "skin": 4, "accessory": "glasses", "mood": "放鬆"},
    {"id": "c90", "name": "何阿山", "relation": "好友", "city": "新加坡", "tz": "Asia/Singapore", "lang": "English / 中文", "hue": 211, "favorite": false, "online": true, "lastCallDays": 59, "hair": 2, "skin": 0, "accessory": "none", "mood": "開心"},
    {"id": "c91", "name": "葉阿花", "relation": "同事", "city": "雪梨", "tz": "Australia/Sydney", "lang": "中文", "hue": 110, "favorite": false, "online": true, "lastCallDays": 72, "hair": 1, "skin": 1, "accessory": "hat", "mood": "平靜"},
    {"id": "c92", "name": "Chloe 葉", "relation": "同學", "city": "倫敦", "tz": "Europe/London", "lang": "中文 / English", "hue": 52, "favorite": true, "online": true, "lastCallDays": 13, "hair": 0, "skin": 2, "accessory": "hat", "mood": "放鬆"},
    {"id": "c93", "name": "王淑芬", "relation": "鄰居", "city": "巴黎", "tz": "Europe/Paris", "lang": "English", "hue": 136, "favorite": false, "online": true, "lastCallDays": 75, "hair": 2, "skin": 4, "accessory": "glasses", "mood": "想念"},
    {"id": "c94", "name": "蕭語嫣", "relation": "表親", "city": "紐約", "tz": "America/New_York", "lang": "中文 / 日本語", "hue": 13, "favorite": false, "online": false, "lastCallDays": 30, "hair": 0, "skin": 0, "accessory": "earrings", "mood": "想念"},
    {"id": "c95", "name": "Ava 邱", "relation": "工作夥伴", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "English / 中文", "hue": 246, "favorite": false, "online": true, "lastCallDays": 76, "hair": 1, "skin": 4, "accessory": "headphones", "mood": "忙碌"},
    {"id": "c96", "name": "鄭思妤", "relation": "社團朋友", "city": "溫哥華", "tz": "America/Vancouver", "lang": "中文", "hue": 14, "favorite": false, "online": true, "lastCallDays": 23, "hair": 5, "skin": 4, "accessory": "glasses", "mood": "開心"},
    {"id": "c97", "name": "Emma 鄭", "relation": "家人", "city": "台北", "tz": "Asia/Taipei", "lang": "中文 / English", "hue": 57, "favorite": false, "online": true, "lastCallDays": 19, "hair": 5, "skin": 2, "accessory": "glasses", "mood": "興奮"},
    {"id": "c98", "name": "Ryan 曾", "relation": "好友", "city": "台中", "tz": "Asia/Taipei", "lang": "English", "hue": 133, "favorite": false, "online": true, "lastCallDays": 88, "hair": 4, "skin": 4, "accessory": "hat", "mood": "想念"},
    {"id": "c99", "name": "Jack 吳", "relation": "同事", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 164, "favorite": true, "online": true, "lastCallDays": 26, "hair": 2, "skin": 3, "accessory": "headphones", "mood": "放鬆"},
    {"id": "c100", "name": "James 鄭", "relation": "同學", "city": "東京", "tz": "Asia/Tokyo", "lang": "English / 中文", "hue": 23, "favorite": false, "online": false, "lastCallDays": 73, "hair": 3, "skin": 4, "accessory": "bow", "mood": "平靜"},
    {"id": "c101", "name": "陳阿光", "relation": "鄰居", "city": "首爾", "tz": "Asia/Seoul", "lang": "中文", "hue": 329, "favorite": false, "online": true, "lastCallDays": 45, "hair": 3, "skin": 2, "accessory": "earrings", "mood": "放鬆"},
    {"id": "c102", "name": "鄭春嬌", "relation": "表親", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文 / English", "hue": 339, "favorite": false, "online": false, "lastCallDays": 56, "hair": 5, "skin": 0, "accessory": "none", "mood": "想念"},
    {"id": "c103", "name": "陳志明", "relation": "工作夥伴", "city": "雪梨", "tz": "Australia/Sydney", "lang": "English", "hue": 128, "favorite": false, "online": true, "lastCallDays": 19, "hair": 0, "skin": 3, "accessory": "glasses", "mood": "興奮"},
    {"id": "c104", "name": "羅小龍", "relation": "社團朋友", "city": "倫敦", "tz": "Europe/London", "lang": "中文 / 日本語", "hue": 32, "favorite": false, "online": true, "lastCallDays": 54, "hair": 3, "skin": 1, "accessory": "bow", "mood": "想念"},
    {"id": "c105", "name": "張小星", "relation": "家人", "city": "巴黎", "tz": "Europe/Paris", "lang": "English / 中文", "hue": 116, "favorite": false, "online": true, "lastCallDays": 5, "hair": 5, "skin": 0, "accessory": "hat", "mood": "忙碌"},
    {"id": "c106", "name": "黃靜香", "relation": "好友", "city": "紐約", "tz": "America/New_York", "lang": "中文", "hue": 265, "favorite": true, "online": true, "lastCallDays": 5, "hair": 4, "skin": 0, "accessory": "hat", "mood": "開心"},
    {"id": "c107", "name": "王天宇", "relation": "同事", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文 / English", "hue": 328, "favorite": false, "online": true, "lastCallDays": 79, "hair": 5, "skin": 0, "accessory": "glasses", "mood": "放鬆"},
    {"id": "c108", "name": "Grace 蕭", "relation": "同學", "city": "溫哥華", "tz": "America/Vancouver", "lang": "English", "hue": 199, "favorite": false, "online": true, "lastCallDays": 13, "hair": 4, "skin": 3, "accessory": "glasses", "mood": "放鬆"},
    {"id": "c109", "name": "蔡小星", "relation": "鄰居", "city": "台北", "tz": "Asia/Taipei", "lang": "中文 / 日本語", "hue": 207, "favorite": false, "online": false, "lastCallDays": 12, "hair": 5, "skin": 1, "accessory": "hat", "mood": "放鬆"},
    {"id": "c110", "name": "Ruby 吳", "relation": "表親", "city": "台中", "tz": "Asia/Taipei", "lang": "English / 中文", "hue": 158, "favorite": false, "online": true, "lastCallDays": 31, "hair": 2, "skin": 4, "accessory": "none", "mood": "興奮"},
    {"id": "c111", "name": "郭欣怡", "relation": "工作夥伴", "city": "高雄", "tz": "Asia/Taipei", "lang": "中文", "hue": 145, "favorite": false, "online": true, "lastCallDays": 21, "hair": 3, "skin": 2, "accessory": "bow", "mood": "忙碌"},
    {"id": "c112", "name": "Ivy 徐", "relation": "社團朋友", "city": "東京", "tz": "Asia/Tokyo", "lang": "中文 / English", "hue": 63, "favorite": false, "online": true, "lastCallDays": 2, "hair": 3, "skin": 2, "accessory": "hat", "mood": "開心"},
    {"id": "c113", "name": "洪美玲", "relation": "家人", "city": "首爾", "tz": "Asia/Seoul", "lang": "English", "hue": 32, "favorite": true, "online": false, "lastCallDays": 41, "hair": 1, "skin": 3, "accessory": "bow", "mood": "放鬆"},
    {"id": "c114", "name": "何小詩", "relation": "好友", "city": "新加坡", "tz": "Asia/Singapore", "lang": "中文 / 日本語", "hue": 190, "favorite": false, "online": true, "lastCallDays": 18, "hair": 2, "skin": 0, "accessory": "none", "mood": "開心"},
    {"id": "c115", "name": "蘇承恩", "relation": "同事", "city": "雪梨", "tz": "Australia/Sydney", "lang": "English / 中文", "hue": 290, "favorite": false, "online": true, "lastCallDays": 21, "hair": 3, "skin": 3, "accessory": "earrings", "mood": "平靜"},
    {"id": "c116", "name": "郭雅婷", "relation": "同學", "city": "倫敦", "tz": "Europe/London", "lang": "中文", "hue": 342, "favorite": false, "online": false, "lastCallDays": 35, "hair": 3, "skin": 3, "accessory": "bow", "mood": "想念"},
    {"id": "c117", "name": "曾阿月", "relation": "鄰居", "city": "巴黎", "tz": "Europe/Paris", "lang": "中文 / English", "hue": 207, "favorite": false, "online": true, "lastCallDays": 46, "hair": 1, "skin": 0, "accessory": "glasses", "mood": "想念"},
    {"id": "c118", "name": "邱阿書", "relation": "表親", "city": "紐約", "tz": "America/New_York", "lang": "English", "hue": 91, "favorite": false, "online": true, "lastCallDays": 9, "hair": 0, "skin": 4, "accessory": "hat", "mood": "興奮"},
    {"id": "c119", "name": "許俊傑", "relation": "工作夥伴", "city": "洛杉磯", "tz": "America/Los_Angeles", "lang": "中文 / 日本語", "hue": 129, "favorite": false, "online": true, "lastCallDays": 24, "hair": 4, "skin": 1, "accessory": "headphones", "mood": "平靜"},
    {"id": "c120", "name": "徐小雪", "relation": "社團朋友", "city": "溫哥華", "tz": "America/Vancouver", "lang": "English / 中文", "hue": 318, "favorite": true, "online": true, "lastCallDays": 72, "hair": 4, "skin": 3, "accessory": "none", "mood": "平靜"},
  ];
  var DIALOGUE = [
    {"topic": "日常", "text": "今天過得怎麼樣？"},
    {"topic": "日常", "text": "我剛吃完午餐，你呢？"},
    {"topic": "日常", "text": "最近天氣變化好大，要注意保暖。"},
    {"topic": "日常", "text": "我今天去台北走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去台南走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去高雄走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去花蓮走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去台東走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去宜蘭走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去京都走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去東京走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去首爾走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去新加坡走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去雪梨走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去倫敦走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去巴黎走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去紐約走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去海邊走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去山上走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去夜市走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去老街走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去溫泉鄉走走，拍了好多照片。"},
    {"topic": "日常", "text": "我今天去離島走走，拍了好多照片。"},
    {"topic": "日常", "text": "你看起來氣色很好耶！"},
    {"topic": "日常", "text": "週末有什麼計畫嗎？"},
    {"topic": "日常", "text": "我最近在學彈吉他，超有趣的。"},
    {"topic": "日常", "text": "我最近在學畫畫，超有趣的。"},
    {"topic": "日常", "text": "我最近在學攝影，超有趣的。"},
    {"topic": "日常", "text": "我最近在學烹飪，超有趣的。"},
    {"topic": "日常", "text": "我最近在學瑜珈，超有趣的。"},
    {"topic": "日常", "text": "我最近在學跑步，超有趣的。"},
    {"topic": "日常", "text": "我最近在學游泳，超有趣的。"},
    {"topic": "日常", "text": "我最近在學下棋，超有趣的。"},
    {"topic": "日常", "text": "我最近在學寫書法，超有趣的。"},
    {"topic": "日常", "text": "我最近在學園藝，超有趣的。"},
    {"topic": "日常", "text": "我最近在學跳舞，超有趣的。"},
    {"topic": "日常", "text": "我最近在學唱歌，超有趣的。"},
    {"topic": "日常", "text": "我最近在學木工，超有趣的。"},
    {"topic": "日常", "text": "我最近在學編織，超有趣的。"},
    {"topic": "日常", "text": "我最近在學烘焙，超有趣的。"},
    {"topic": "日常", "text": "我最近在學爬山，超有趣的。"},
    {"topic": "日常", "text": "我最近在學釣魚，超有趣的。"},
    {"topic": "日常", "text": "我最近在學滑板，超有趣的。"},
    {"topic": "日常", "text": "我最近在學羽球，超有趣的。"},
    {"topic": "日常", "text": "我最近在學桌球，超有趣的。"},
    {"topic": "日常", "text": "昨天晚上我做了個奇怪的夢。"},
    {"topic": "日常", "text": "你那邊現在幾點？"},
    {"topic": "日常", "text": "好久沒聊天了，最近忙什麼？"},
    {"topic": "美食", "text": "我剛發現一家超好吃的牛肉麵店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的珍珠奶茶店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的小籠包店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的蚵仔煎店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的滷肉飯店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的芒果冰店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的鳳梨酥店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的鹽酥雞店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的火鍋店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的壽司店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的拉麵店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的披薩店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的義大利麵店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的咖哩飯店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的三明治店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的蛋糕店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的冰淇淋店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的蔥抓餅店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的臭豆腐店！"},
    {"topic": "美食", "text": "我剛發現一家超好吃的雞排店！"},
    {"topic": "美食", "text": "你吃過牛肉麵嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過珍珠奶茶嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過小籠包嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過蚵仔煎嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過滷肉飯嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過芒果冰嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過鳳梨酥嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過鹽酥雞嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過火鍋嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過壽司嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過拉麵嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過披薩嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過義大利麵嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過咖哩飯嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過三明治嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過蛋糕嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過冰淇淋嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過蔥抓餅嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過臭豆腐嗎？下次一起去。"},
    {"topic": "美食", "text": "你吃過雞排嗎？下次一起去。"},
    {"topic": "美食", "text": "我今天自己煮了牛肉麵，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了珍珠奶茶，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了小籠包，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了蚵仔煎，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了滷肉飯，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了芒果冰，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了鳳梨酥，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了鹽酥雞，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了火鍋，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了壽司，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了拉麵，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了披薩，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了義大利麵，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了咖哩飯，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了三明治，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了蛋糕，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了冰淇淋，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了蔥抓餅，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了臭豆腐，居然成功了。"},
    {"topic": "美食", "text": "我今天自己煮了雞排，居然成功了。"},
    {"topic": "美食", "text": "夜市的牛肉麵還是最好吃的。"},
    {"topic": "美食", "text": "夜市的珍珠奶茶還是最好吃的。"},
    {"topic": "美食", "text": "夜市的小籠包還是最好吃的。"},
    {"topic": "美食", "text": "夜市的蚵仔煎還是最好吃的。"},
    {"topic": "美食", "text": "夜市的滷肉飯還是最好吃的。"},
    {"topic": "美食", "text": "夜市的芒果冰還是最好吃的。"},
    {"topic": "美食", "text": "夜市的鳳梨酥還是最好吃的。"},
    {"topic": "美食", "text": "夜市的鹽酥雞還是最好吃的。"},
    {"topic": "美食", "text": "夜市的火鍋還是最好吃的。"},
    {"topic": "美食", "text": "夜市的壽司還是最好吃的。"},
    {"topic": "美食", "text": "夜市的拉麵還是最好吃的。"},
    {"topic": "美食", "text": "夜市的披薩還是最好吃的。"},
    {"topic": "美食", "text": "夜市的義大利麵還是最好吃的。"},
    {"topic": "美食", "text": "夜市的咖哩飯還是最好吃的。"},
    {"topic": "美食", "text": "夜市的三明治還是最好吃的。"},
    {"topic": "美食", "text": "夜市的蛋糕還是最好吃的。"},
    {"topic": "美食", "text": "夜市的冰淇淋還是最好吃的。"},
    {"topic": "美食", "text": "夜市的蔥抓餅還是最好吃的。"},
    {"topic": "美食", "text": "夜市的臭豆腐還是最好吃的。"},
    {"topic": "美食", "text": "夜市的雞排還是最好吃的。"},
    {"topic": "美食", "text": "我最近迷上做牛肉麵，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做珍珠奶茶，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做小籠包，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做蚵仔煎，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做滷肉飯，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做芒果冰，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做鳳梨酥，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做鹽酥雞，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做火鍋，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做壽司，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做拉麵，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做披薩，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做義大利麵，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做咖哩飯，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做三明治，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做蛋糕，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做冰淇淋，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做蔥抓餅，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做臭豆腐，已經連做三天了。"},
    {"topic": "美食", "text": "我最近迷上做雞排，已經連做三天了。"},
    {"topic": "美食", "text": "這家餐廳的牛肉麵一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的珍珠奶茶一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的小籠包一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的蚵仔煎一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的滷肉飯一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的芒果冰一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的鳳梨酥一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的鹽酥雞一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的火鍋一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的壽司一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的拉麵一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的披薩一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的義大利麵一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的咖哩飯一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的三明治一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的蛋糕一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的冰淇淋一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的蔥抓餅一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的臭豆腐一定要試試。"},
    {"topic": "美食", "text": "這家餐廳的雞排一定要試試。"},
    {"topic": "美食", "text": "你覺得牛肉麵加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得珍珠奶茶加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得小籠包加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得蚵仔煎加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得滷肉飯加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得芒果冰加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得鳳梨酥加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得鹽酥雞加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得火鍋加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得壽司加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得拉麵加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得披薩加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得義大利麵加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得咖哩飯加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得三明治加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得蛋糕加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得冰淇淋加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得蔥抓餅加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得臭豆腐加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "你覺得雞排加辣好吃還是不加辣？"},
    {"topic": "美食", "text": "我奶奶做的牛肉麵是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的珍珠奶茶是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的小籠包是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的蚵仔煎是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的滷肉飯是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的芒果冰是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的鳳梨酥是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的鹽酥雞是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的火鍋是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的壽司是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的拉麵是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的披薩是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的義大利麵是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的咖哩飯是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的三明治是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的蛋糕是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的冰淇淋是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的蔥抓餅是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的臭豆腐是全世界最好吃的。"},
    {"topic": "美食", "text": "我奶奶做的雞排是全世界最好吃的。"},
    {"topic": "美食", "text": "下次見面我請你吃牛肉麵。"},
    {"topic": "美食", "text": "下次見面我請你吃珍珠奶茶。"},
    {"topic": "美食", "text": "下次見面我請你吃小籠包。"},
    {"topic": "美食", "text": "下次見面我請你吃蚵仔煎。"},
    {"topic": "美食", "text": "下次見面我請你吃滷肉飯。"},
    {"topic": "美食", "text": "下次見面我請你吃芒果冰。"},
    {"topic": "美食", "text": "下次見面我請你吃鳳梨酥。"},
    {"topic": "美食", "text": "下次見面我請你吃鹽酥雞。"},
    {"topic": "美食", "text": "下次見面我請你吃火鍋。"},
    {"topic": "美食", "text": "下次見面我請你吃壽司。"},
    {"topic": "美食", "text": "下次見面我請你吃拉麵。"},
    {"topic": "美食", "text": "下次見面我請你吃披薩。"},
    {"topic": "美食", "text": "下次見面我請你吃義大利麵。"},
    {"topic": "美食", "text": "下次見面我請你吃咖哩飯。"},
    {"topic": "美食", "text": "下次見面我請你吃三明治。"},
    {"topic": "美食", "text": "下次見面我請你吃蛋糕。"},
    {"topic": "美食", "text": "下次見面我請你吃冰淇淋。"},
    {"topic": "美食", "text": "下次見面我請你吃蔥抓餅。"},
    {"topic": "美食", "text": "下次見面我請你吃臭豆腐。"},
    {"topic": "美食", "text": "下次見面我請你吃雞排。"},
    {"topic": "美食", "text": "看到你吃牛肉麵，我也餓了。"},
    {"topic": "美食", "text": "看到你吃珍珠奶茶，我也餓了。"},
    {"topic": "美食", "text": "看到你吃小籠包，我也餓了。"},
    {"topic": "美食", "text": "看到你吃蚵仔煎，我也餓了。"},
    {"topic": "美食", "text": "看到你吃滷肉飯，我也餓了。"},
    {"topic": "美食", "text": "看到你吃芒果冰，我也餓了。"},
    {"topic": "美食", "text": "看到你吃鳳梨酥，我也餓了。"},
    {"topic": "美食", "text": "看到你吃鹽酥雞，我也餓了。"},
    {"topic": "美食", "text": "看到你吃火鍋，我也餓了。"},
    {"topic": "美食", "text": "看到你吃壽司，我也餓了。"},
    {"topic": "美食", "text": "看到你吃拉麵，我也餓了。"},
    {"topic": "美食", "text": "看到你吃披薩，我也餓了。"},
    {"topic": "美食", "text": "看到你吃義大利麵，我也餓了。"},
    {"topic": "美食", "text": "看到你吃咖哩飯，我也餓了。"},
    {"topic": "美食", "text": "看到你吃三明治，我也餓了。"},
    {"topic": "美食", "text": "看到你吃蛋糕，我也餓了。"},
    {"topic": "美食", "text": "看到你吃冰淇淋，我也餓了。"},
    {"topic": "美食", "text": "看到你吃蔥抓餅，我也餓了。"},
    {"topic": "美食", "text": "看到你吃臭豆腐，我也餓了。"},
    {"topic": "美食", "text": "看到你吃雞排，我也餓了。"},
    {"topic": "旅行", "text": "我下個月要去台北旅行！"},
    {"topic": "旅行", "text": "我下個月要去台南旅行！"},
    {"topic": "旅行", "text": "我下個月要去高雄旅行！"},
    {"topic": "旅行", "text": "我下個月要去花蓮旅行！"},
    {"topic": "旅行", "text": "我下個月要去台東旅行！"},
    {"topic": "旅行", "text": "我下個月要去宜蘭旅行！"},
    {"topic": "旅行", "text": "我下個月要去京都旅行！"},
    {"topic": "旅行", "text": "我下個月要去東京旅行！"},
    {"topic": "旅行", "text": "我下個月要去首爾旅行！"},
    {"topic": "旅行", "text": "我下個月要去新加坡旅行！"},
    {"topic": "旅行", "text": "我下個月要去雪梨旅行！"},
    {"topic": "旅行", "text": "我下個月要去倫敦旅行！"},
    {"topic": "旅行", "text": "我下個月要去巴黎旅行！"},
    {"topic": "旅行", "text": "我下個月要去紐約旅行！"},
    {"topic": "旅行", "text": "我下個月要去海邊旅行！"},
    {"topic": "旅行", "text": "我下個月要去山上旅行！"},
    {"topic": "旅行", "text": "我下個月要去夜市旅行！"},
    {"topic": "旅行", "text": "我下個月要去老街旅行！"},
    {"topic": "旅行", "text": "我下個月要去溫泉鄉旅行！"},
    {"topic": "旅行", "text": "我下個月要去離島旅行！"},
    {"topic": "旅行", "text": "台北的風景真的太美了。"},
    {"topic": "旅行", "text": "台南的風景真的太美了。"},
    {"topic": "旅行", "text": "高雄的風景真的太美了。"},
    {"topic": "旅行", "text": "花蓮的風景真的太美了。"},
    {"topic": "旅行", "text": "台東的風景真的太美了。"},
    {"topic": "旅行", "text": "宜蘭的風景真的太美了。"},
    {"topic": "旅行", "text": "京都的風景真的太美了。"},
    {"topic": "旅行", "text": "東京的風景真的太美了。"},
    {"topic": "旅行", "text": "首爾的風景真的太美了。"},
    {"topic": "旅行", "text": "新加坡的風景真的太美了。"},
    {"topic": "旅行", "text": "雪梨的風景真的太美了。"},
    {"topic": "旅行", "text": "倫敦的風景真的太美了。"},
    {"topic": "旅行", "text": "巴黎的風景真的太美了。"},
    {"topic": "旅行", "text": "紐約的風景真的太美了。"},
    {"topic": "旅行", "text": "海邊的風景真的太美了。"},
    {"topic": "旅行", "text": "山上的風景真的太美了。"},
    {"topic": "旅行", "text": "夜市的風景真的太美了。"},
    {"topic": "旅行", "text": "老街的風景真的太美了。"},
    {"topic": "旅行", "text": "溫泉鄉的風景真的太美了。"},
    {"topic": "旅行", "text": "離島的風景真的太美了。"},
    {"topic": "旅行", "text": "你去過台北嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過台南嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過高雄嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過花蓮嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過台東嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過宜蘭嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過京都嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過東京嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過首爾嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過新加坡嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過雪梨嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過倫敦嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過巴黎嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過紐約嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過海邊嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過山上嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過夜市嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過老街嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過溫泉鄉嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "你去過離島嗎？有什麼推薦的？"},
    {"topic": "旅行", "text": "這次去台北，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去台南，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去高雄，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去花蓮，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去台東，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去宜蘭，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去京都，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去東京，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去首爾，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去新加坡，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去雪梨，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去倫敦，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去巴黎，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去紐約，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去海邊，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去山上，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去夜市，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去老街，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去溫泉鄉，我拍了五百張照片。"},
    {"topic": "旅行", "text": "這次去離島，我拍了五百張照片。"},
    {"topic": "旅行", "text": "台北的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "台南的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "高雄的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "花蓮的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "台東的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "宜蘭的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "京都的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "東京的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "首爾的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "新加坡的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "雪梨的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "倫敦的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "巴黎的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "紐約的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "海邊的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "山上的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "夜市的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "老街的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "溫泉鄉的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "離島的食物讓我念念不忘。"},
    {"topic": "旅行", "text": "我們什麼時候一起去台北？"},
    {"topic": "旅行", "text": "我們什麼時候一起去台南？"},
    {"topic": "旅行", "text": "我們什麼時候一起去高雄？"},
    {"topic": "旅行", "text": "我們什麼時候一起去花蓮？"},
    {"topic": "旅行", "text": "我們什麼時候一起去台東？"},
    {"topic": "旅行", "text": "我們什麼時候一起去宜蘭？"},
    {"topic": "旅行", "text": "我們什麼時候一起去京都？"},
    {"topic": "旅行", "text": "我們什麼時候一起去東京？"},
    {"topic": "旅行", "text": "我們什麼時候一起去首爾？"},
    {"topic": "旅行", "text": "我們什麼時候一起去新加坡？"},
    {"topic": "旅行", "text": "我們什麼時候一起去雪梨？"},
    {"topic": "旅行", "text": "我們什麼時候一起去倫敦？"},
    {"topic": "旅行", "text": "我們什麼時候一起去巴黎？"},
    {"topic": "旅行", "text": "我們什麼時候一起去紐約？"},
    {"topic": "旅行", "text": "我們什麼時候一起去海邊？"},
    {"topic": "旅行", "text": "我們什麼時候一起去山上？"},
    {"topic": "旅行", "text": "我們什麼時候一起去夜市？"},
    {"topic": "旅行", "text": "我們什麼時候一起去老街？"},
    {"topic": "旅行", "text": "我們什麼時候一起去溫泉鄉？"},
    {"topic": "旅行", "text": "我們什麼時候一起去離島？"},
    {"topic": "旅行", "text": "在台北看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在台南看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在高雄看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在花蓮看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在台東看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在宜蘭看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在京都看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在東京看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在首爾看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在新加坡看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在雪梨看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在倫敦看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在巴黎看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在紐約看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在海邊看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在山上看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在夜市看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在老街看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在溫泉鄉看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "在離島看日出是我最難忘的回憶。"},
    {"topic": "旅行", "text": "去台北記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去台南記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去高雄記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去花蓮記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去台東記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去宜蘭記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去京都記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去東京記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去首爾記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去新加坡記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去雪梨記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去倫敦記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去巴黎記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去紐約記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去海邊記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去山上記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去夜市記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去老街記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去溫泉鄉記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "去離島記得帶外套，晚上很涼。"},
    {"topic": "旅行", "text": "台北的夜景值得一看。"},
    {"topic": "旅行", "text": "台南的夜景值得一看。"},
    {"topic": "旅行", "text": "高雄的夜景值得一看。"},
    {"topic": "旅行", "text": "花蓮的夜景值得一看。"},
    {"topic": "旅行", "text": "台東的夜景值得一看。"},
    {"topic": "旅行", "text": "宜蘭的夜景值得一看。"},
    {"topic": "旅行", "text": "京都的夜景值得一看。"},
    {"topic": "旅行", "text": "東京的夜景值得一看。"},
    {"topic": "旅行", "text": "首爾的夜景值得一看。"},
    {"topic": "旅行", "text": "新加坡的夜景值得一看。"},
    {"topic": "旅行", "text": "雪梨的夜景值得一看。"},
    {"topic": "旅行", "text": "倫敦的夜景值得一看。"},
    {"topic": "旅行", "text": "巴黎的夜景值得一看。"},
    {"topic": "旅行", "text": "紐約的夜景值得一看。"},
    {"topic": "旅行", "text": "海邊的夜景值得一看。"},
    {"topic": "旅行", "text": "山上的夜景值得一看。"},
    {"topic": "旅行", "text": "夜市的夜景值得一看。"},
    {"topic": "旅行", "text": "老街的夜景值得一看。"},
    {"topic": "旅行", "text": "溫泉鄉的夜景值得一看。"},
    {"topic": "旅行", "text": "離島的夜景值得一看。"},
    {"topic": "旅行", "text": "旅行回來了，帶了紀念品給你。"},
    {"topic": "工作", "text": "最近專案進行得還順利嗎？"},
    {"topic": "工作", "text": "我今天開了三個會，累壞了。"},
    {"topic": "工作", "text": "新同事很厲害，學東西超快。"},
    {"topic": "工作", "text": "這個月的業績達標了，開心！"},
    {"topic": "工作", "text": "我在準備明天的簡報，有點緊張。"},
    {"topic": "工作", "text": "老闆說下個月要去台北出差。"},
    {"topic": "工作", "text": "老闆說下個月要去台南出差。"},
    {"topic": "工作", "text": "老闆說下個月要去高雄出差。"},
    {"topic": "工作", "text": "老闆說下個月要去花蓮出差。"},
    {"topic": "工作", "text": "老闆說下個月要去台東出差。"},
    {"topic": "工作", "text": "老闆說下個月要去宜蘭出差。"},
    {"topic": "工作", "text": "老闆說下個月要去京都出差。"},
    {"topic": "工作", "text": "老闆說下個月要去東京出差。"},
    {"topic": "工作", "text": "老闆說下個月要去首爾出差。"},
    {"topic": "工作", "text": "老闆說下個月要去新加坡出差。"},
    {"topic": "工作", "text": "老闆說下個月要去雪梨出差。"},
    {"topic": "工作", "text": "老闆說下個月要去倫敦出差。"},
    {"topic": "工作", "text": "老闆說下個月要去巴黎出差。"},
    {"topic": "工作", "text": "老闆說下個月要去紐約出差。"},
    {"topic": "工作", "text": "老闆說下個月要去海邊出差。"},
    {"topic": "工作", "text": "老闆說下個月要去山上出差。"},
    {"topic": "工作", "text": "老闆說下個月要去夜市出差。"},
    {"topic": "工作", "text": "老闆說下個月要去老街出差。"},
    {"topic": "工作", "text": "老闆說下個月要去溫泉鄉出差。"},
    {"topic": "工作", "text": "老闆說下個月要去離島出差。"},
    {"topic": "工作", "text": "遠端工作久了，有點想念辦公室。"},
    {"topic": "工作", "text": "我學會了新的彈吉他技能。"},
    {"topic": "工作", "text": "我學會了新的畫畫技能。"},
    {"topic": "工作", "text": "我學會了新的攝影技能。"},
    {"topic": "工作", "text": "我學會了新的烹飪技能。"},
    {"topic": "工作", "text": "我學會了新的瑜珈技能。"},
    {"topic": "工作", "text": "我學會了新的跑步技能。"},
    {"topic": "工作", "text": "我學會了新的游泳技能。"},
    {"topic": "工作", "text": "我學會了新的下棋技能。"},
    {"topic": "工作", "text": "我學會了新的寫書法技能。"},
    {"topic": "工作", "text": "我學會了新的園藝技能。"},
    {"topic": "工作", "text": "我學會了新的跳舞技能。"},
    {"topic": "工作", "text": "我學會了新的唱歌技能。"},
    {"topic": "工作", "text": "我學會了新的木工技能。"},
    {"topic": "工作", "text": "我學會了新的編織技能。"},
    {"topic": "工作", "text": "我學會了新的烘焙技能。"},
    {"topic": "工作", "text": "我學會了新的爬山技能。"},
    {"topic": "工作", "text": "我學會了新的釣魚技能。"},
    {"topic": "工作", "text": "我學會了新的滑板技能。"},
    {"topic": "工作", "text": "我學會了新的羽球技能。"},
    {"topic": "工作", "text": "我學會了新的桌球技能。"},
    {"topic": "工作", "text": "團隊合作真的很重要。"},
    {"topic": "工作", "text": "下班後一起去吃牛肉麵慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃珍珠奶茶慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃小籠包慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃蚵仔煎慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃滷肉飯慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃芒果冰慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃鳳梨酥慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃鹽酥雞慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃火鍋慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃壽司慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃拉麵慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃披薩慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃義大利麵慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃咖哩飯慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃三明治慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃蛋糕慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃冰淇淋慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃蔥抓餅慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃臭豆腐慶祝吧。"},
    {"topic": "工作", "text": "下班後一起去吃雞排慶祝吧。"},
    {"topic": "家人", "text": "媽媽問你什麼時候回家吃飯。"},
    {"topic": "家人", "text": "爸爸最近迷上彈吉他，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上畫畫，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上攝影，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上烹飪，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上瑜珈，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上跑步，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上游泳，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上下棋，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上寫書法，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上園藝，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上跳舞，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上唱歌，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上木工，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上編織，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上烘焙，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上爬山，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上釣魚，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上滑板，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上羽球，每天都很開心。"},
    {"topic": "家人", "text": "爸爸最近迷上桌球，每天都很開心。"},
    {"topic": "家人", "text": "小朋友長好快，已經會走路了。"},
    {"topic": "家人", "text": "奶奶身體很好，還能自己去市場。"},
    {"topic": "家人", "text": "全家下個月要去台北玩。"},
    {"topic": "家人", "text": "全家下個月要去台南玩。"},
    {"topic": "家人", "text": "全家下個月要去高雄玩。"},
    {"topic": "家人", "text": "全家下個月要去花蓮玩。"},
    {"topic": "家人", "text": "全家下個月要去台東玩。"},
    {"topic": "家人", "text": "全家下個月要去宜蘭玩。"},
    {"topic": "家人", "text": "全家下個月要去京都玩。"},
    {"topic": "家人", "text": "全家下個月要去東京玩。"},
    {"topic": "家人", "text": "全家下個月要去首爾玩。"},
    {"topic": "家人", "text": "全家下個月要去新加坡玩。"},
    {"topic": "家人", "text": "全家下個月要去雪梨玩。"},
    {"topic": "家人", "text": "全家下個月要去倫敦玩。"},
    {"topic": "家人", "text": "全家下個月要去巴黎玩。"},
    {"topic": "家人", "text": "全家下個月要去紐約玩。"},
    {"topic": "家人", "text": "全家下個月要去海邊玩。"},
    {"topic": "家人", "text": "全家下個月要去山上玩。"},
    {"topic": "家人", "text": "全家下個月要去夜市玩。"},
    {"topic": "家人", "text": "全家下個月要去老街玩。"},
    {"topic": "家人", "text": "全家下個月要去溫泉鄉玩。"},
    {"topic": "家人", "text": "全家下個月要去離島玩。"},
    {"topic": "家人", "text": "弟弟考試進步很多，大家都很開心。"},
    {"topic": "家人", "text": "媽媽煮的牛肉麵還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的珍珠奶茶還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的小籠包還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的蚵仔煎還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的滷肉飯還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的芒果冰還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的鳳梨酥還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的鹽酥雞還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的火鍋還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的壽司還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的拉麵還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的披薩還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的義大利麵還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的咖哩飯還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的三明治還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的蛋糕還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的冰淇淋還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的蔥抓餅還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的臭豆腐還是最對味。"},
    {"topic": "家人", "text": "媽媽煮的雞排還是最對味。"},
    {"topic": "家人", "text": "家裡的貓最近變得超黏人。"},
    {"topic": "家人", "text": "姐姐要結婚了，忙著準備婚禮。"},
    {"topic": "家人", "text": "有空多打電話回家，爸媽會很開心。"},
    {"topic": "興趣", "text": "我最近在看一本關於彈吉他的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於畫畫的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於攝影的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於烹飪的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於瑜珈的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於跑步的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於游泳的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於下棋的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於寫書法的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於園藝的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於跳舞的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於唱歌的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於木工的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於編織的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於烘焙的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於爬山的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於釣魚的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於滑板的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於羽球的書。"},
    {"topic": "興趣", "text": "我最近在看一本關於桌球的書。"},
    {"topic": "興趣", "text": "你聽過那首新歌嗎？旋律超洗腦。"},
    {"topic": "興趣", "text": "我開始學彈吉他了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學畫畫了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學攝影了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學烹飪了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學瑜珈了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學跑步了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學游泳了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學下棋了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學寫書法了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學園藝了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學跳舞了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學唱歌了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學木工了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學編織了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學烘焙了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學爬山了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學釣魚了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學滑板了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學羽球了，手指好痠。"},
    {"topic": "興趣", "text": "我開始學桌球了，手指好痠。"},
    {"topic": "興趣", "text": "那部電影的結局我完全沒猜到。"},
    {"topic": "興趣", "text": "週末去台北拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去台南拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去高雄拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去花蓮拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去台東拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去宜蘭拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去京都拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去東京拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去首爾拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去新加坡拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去雪梨拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去倫敦拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去巴黎拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去紐約拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去海邊拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去山上拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去夜市拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去老街拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去溫泉鄉拍照，光線超美。"},
    {"topic": "興趣", "text": "週末去離島拍照，光線超美。"},
    {"topic": "興趣", "text": "我種的植物開花了，好有成就感。"},
    {"topic": "興趣", "text": "最近迷上彈吉他，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上畫畫，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上攝影，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上烹飪，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上瑜珈，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上跑步，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上游泳，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上下棋，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上寫書法，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上園藝，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上跳舞，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上唱歌，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上木工，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上編織，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上烘焙，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上爬山，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上釣魚，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上滑板，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上羽球，裝備買了一堆。"},
    {"topic": "興趣", "text": "最近迷上桌球，裝備買了一堆。"},
    {"topic": "興趣", "text": "那場演唱會的票我搶到了！"},
    {"topic": "興趣", "text": "你推薦的書我看完了，超好看。"},
    {"topic": "興趣", "text": "我們組個彈吉他社團吧。"},
    {"topic": "興趣", "text": "我們組個畫畫社團吧。"},
    {"topic": "興趣", "text": "我們組個攝影社團吧。"},
    {"topic": "興趣", "text": "我們組個烹飪社團吧。"},
    {"topic": "興趣", "text": "我們組個瑜珈社團吧。"},
    {"topic": "興趣", "text": "我們組個跑步社團吧。"},
    {"topic": "興趣", "text": "我們組個游泳社團吧。"},
    {"topic": "興趣", "text": "我們組個下棋社團吧。"},
    {"topic": "興趣", "text": "我們組個寫書法社團吧。"},
    {"topic": "興趣", "text": "我們組個園藝社團吧。"},
    {"topic": "興趣", "text": "我們組個跳舞社團吧。"},
    {"topic": "興趣", "text": "我們組個唱歌社團吧。"},
    {"topic": "興趣", "text": "我們組個木工社團吧。"},
    {"topic": "興趣", "text": "我們組個編織社團吧。"},
    {"topic": "興趣", "text": "我們組個烘焙社團吧。"},
    {"topic": "興趣", "text": "我們組個爬山社團吧。"},
    {"topic": "興趣", "text": "我們組個釣魚社團吧。"},
    {"topic": "興趣", "text": "我們組個滑板社團吧。"},
    {"topic": "興趣", "text": "我們組個羽球社團吧。"},
    {"topic": "興趣", "text": "我們組個桌球社團吧。"},
    {"topic": "健康", "text": "最近有在運動嗎？我開始每天跑步了。"},
    {"topic": "健康", "text": "記得早點睡，熬夜對身體不好。"},
    {"topic": "健康", "text": "我去健檢了，一切正常，放心。"},
    {"topic": "健康", "text": "多喝水，天氣熱容易中暑。"},
    {"topic": "健康", "text": "我開始自己煮健康餐了。"},
    {"topic": "健康", "text": "瑜珈真的很放鬆，你也試試。"},
    {"topic": "健康", "text": "眼睛看螢幕久了要休息一下。"},
    {"topic": "健康", "text": "我戒掉手搖飲一個月了，覺得身體變輕盈。"},
    {"topic": "健康", "text": "感冒好點了嗎？要多休息。"},
    {"topic": "健康", "text": "散步是最簡單的運動，每天走三十分鐘。"},
    {"topic": "回憶", "text": "還記得我們在台北的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在台南的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在高雄的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在花蓮的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在台東的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在宜蘭的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在京都的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在東京的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在首爾的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在新加坡的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在雪梨的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在倫敦的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在巴黎的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在紐約的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在海邊的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在山上的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在夜市的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在老街的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在溫泉鄉的那次旅行嗎？"},
    {"topic": "回憶", "text": "還記得我們在離島的那次旅行嗎？"},
    {"topic": "回憶", "text": "小時候一起吃牛肉麵的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃珍珠奶茶的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃小籠包的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃蚵仔煎的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃滷肉飯的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃芒果冰的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃鳳梨酥的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃鹽酥雞的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃火鍋的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃壽司的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃拉麵的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃披薩的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃義大利麵的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃咖哩飯的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃三明治的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃蛋糕的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃冰淇淋的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃蔥抓餅的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃臭豆腐的日子真懷念。"},
    {"topic": "回憶", "text": "小時候一起吃雞排的日子真懷念。"},
    {"topic": "回憶", "text": "那張合照我還留著，大家都好年輕。"},
    {"topic": "回憶", "text": "以前一起彈吉他的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起畫畫的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起攝影的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起烹飪的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起瑜珈的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起跑步的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起游泳的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起下棋的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起寫書法的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起園藝的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起跳舞的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起唱歌的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起木工的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起編織的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起烘焙的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起爬山的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起釣魚的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起滑板的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起羽球的時候真的好快樂。"},
    {"topic": "回憶", "text": "以前一起桌球的時候真的好快樂。"},
    {"topic": "回憶", "text": "時間過得好快，轉眼就這麼多年了。"},
    {"topic": "回憶", "text": "你還記得那首我們常唱的歌嗎？"},
    {"topic": "回憶", "text": "老家的那棵樹還在，長得更高了。"},
    {"topic": "回憶", "text": "畢業那天哭得好慘，現在想起來很好笑。"},
    {"topic": "回憶", "text": "我們第一次見面是在台北，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在台南，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在高雄，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在花蓮，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在台東，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在宜蘭，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在京都，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在東京，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在首爾，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在新加坡，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在雪梨，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在倫敦，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在巴黎，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在紐約，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在海邊，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在山上，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在夜市，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在老街，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在溫泉鄉，你還記得嗎？"},
    {"topic": "回憶", "text": "我們第一次見面是在離島，你還記得嗎？"},
    {"topic": "回憶", "text": "那些一起熬夜的日子，現在想想都是寶藏。"},
    {"topic": "回應", "text": "真的嗎？快跟我說說。"},
    {"topic": "回應", "text": "哈哈，我懂那種感覺。"},
    {"topic": "回應", "text": "聽起來很棒耶！"},
    {"topic": "回應", "text": "我也是這樣想的。"},
    {"topic": "回應", "text": "然後呢？後來怎麼樣？"},
    {"topic": "回應", "text": "太好了，替你開心。"},
    {"topic": "回應", "text": "下次一定要約出來聊。"},
    {"topic": "回應", "text": "你說得對，我完全同意。"},
    {"topic": "回應", "text": "哇，這我倒是沒想到。"},
    {"topic": "回應", "text": "記得拍照給我看。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去台北，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去台南，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去高雄，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去花蓮，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去台東，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去宜蘭，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去京都，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去東京，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去首爾，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去新加坡，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去雪梨，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去倫敦，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去巴黎，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去紐約，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去海邊，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去山上，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去夜市，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去老街，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去溫泉鄉，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃牛肉麵。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃珍珠奶茶。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃小籠包。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃蚵仔煎。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃滷肉飯。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃芒果冰。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃鳳梨酥。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃鹽酥雞。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃火鍋。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃壽司。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃拉麵。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃披薩。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃義大利麵。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃咖哩飯。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃三明治。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃蛋糕。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃冰淇淋。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃蔥抓餅。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃臭豆腐。"},
    {"topic": "約定", "text": "下次去離島，記得帶我一起吃雞排。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起彈吉他？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起畫畫？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起攝影？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烹飪？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起瑜珈？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跑步？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起游泳？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起下棋？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起寫書法？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起園藝？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起跳舞？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起唱歌？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起木工？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起編織？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起烘焙？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起爬山？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起釣魚？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起滑板？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起羽球？地點就約在離島吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在台北吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在台南吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在高雄吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在花蓮吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在台東吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在宜蘭吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在京都吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在東京吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在首爾吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在新加坡吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在雪梨吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在倫敦吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在巴黎吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在紐約吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在海邊吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在山上吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在夜市吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在老街吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在溫泉鄉吧。"},
    {"topic": "約定", "text": "這個週末要不要一起桌球？地點就約在離島吧。"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去彈吉他，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去畫畫，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去攝影，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烹飪，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去瑜珈，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跑步，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去游泳，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去下棋，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去園藝，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去跳舞，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去唱歌，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去烘焙，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去爬山，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去釣魚，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去羽球，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去桌球，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去寫作，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去閱讀，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去冥想，結束後一起吃豆花怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃牛肉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃珍珠奶茶怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃小籠包怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃蚵仔煎怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃滷肉飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃芒果冰怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃鳳梨酥怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃鹽酥雞怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃火鍋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃壽司怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃拉麵怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃披薩怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃咖哩飯怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃三明治怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃蛋糕怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃冰淇淋怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃蔥抓餅怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃臭豆腐怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃雞排怎麼樣？"},
    {"topic": "生活", "text": "等一下要去露營，結束後一起吃豆花怎麼樣？"},
  ];
  var EFFECTS = [
    {"id": "none", "name": "無效果", "icon": "✨", "particle": false},
    {"id": "hearts", "name": "愛心飄浮", "icon": "💖", "particle": true},
    {"id": "stars", "name": "星星閃爍", "icon": "⭐", "particle": true},
    {"id": "confetti", "name": "彩帶慶祝", "icon": "🎉", "particle": true},
    {"id": "bubbles", "name": "夢幻泡泡", "icon": "🫧", "particle": true},
    {"id": "snow", "name": "雪花紛飛", "icon": "❄️", "particle": true},
    {"id": "petals", "name": "櫻花花瓣", "icon": "🌸", "particle": true},
    {"id": "fireworks", "name": "煙火綻放", "icon": "🎆", "particle": true},
    {"id": "rainbow", "name": "彩虹光暈", "icon": "🌈", "particle": false},
    {"id": "sparkle", "name": "閃亮濾鏡", "icon": "✨", "particle": false},
    {"id": "vintage", "name": "復古膠片", "icon": "🎞️", "particle": false},
    {"id": "noir", "name": "黑白電影", "icon": "🎬", "particle": false},
    {"id": "warm", "name": "溫暖陽光", "icon": "☀️", "particle": false},
    {"id": "cool", "name": "清涼藍調", "icon": "🧊", "particle": false},
    {"id": "party", "name": "派對燈光", "icon": "🪩", "particle": false},
    {"id": "cat", "name": "貓咪耳朵", "icon": "🐱", "particle": false},
    {"id": "dog", "name": "狗狗耳朵", "icon": "🐶", "particle": false},
    {"id": "crown", "name": "皇冠加冕", "icon": "👑", "particle": false},
    {"id": "sunglasses", "name": "墨鏡酷炫", "icon": "🕶️", "particle": false},
    {"id": "hat", "name": "派對帽", "icon": "🎩", "particle": false},
  ];
  var BACKGROUNDS = [
    {"id": "room", "name": "溫馨房間", "hue": 28},
    {"id": "beach", "name": "海灘假期", "hue": 195},
    {"id": "mountain", "name": "高山雲海", "hue": 160},
    {"id": "city", "name": "城市夜景", "hue": 250},
    {"id": "cafe", "name": "咖啡廳", "hue": 32},
    {"id": "library", "name": "圖書館", "hue": 38},
    {"id": "garden", "name": "花園", "hue": 120},
    {"id": "space", "name": "太空站", "hue": 265},
    {"id": "forest", "name": "森林小屋", "hue": 140},
    {"id": "sunset", "name": "夕陽海邊", "hue": 18},
    {"id": "snow", "name": "雪地", "hue": 210},
    {"id": "office", "name": "辦公室", "hue": 220},
    {"id": "nightmarket", "name": "夜市", "hue": 350},
    {"id": "temple", "name": "寺廟", "hue": 45},
    {"id": "train", "name": "火車窗外", "hue": 180},
    {"id": "studio", "name": "直播間", "hue": 300},
  ];
  var REACTIONS = [
    {"id": "like", "name": "讚", "icon": "👍"},
    {"id": "love", "name": "愛心", "icon": "❤️"},
    {"id": "haha", "name": "大笑", "icon": "😂"},
    {"id": "wow", "name": "驚訝", "icon": "😮"},
    {"id": "sad", "name": "難過", "icon": "😢"},
    {"id": "angry", "name": "生氣", "icon": "😠"},
    {"id": "clap", "name": "拍手", "icon": "👏"},
    {"id": "party", "name": "慶祝", "icon": "🎉"},
    {"id": "fire", "name": "火熱", "icon": "🔥"},
    {"id": "star", "name": "星星", "icon": "⭐"},
    {"id": "wave", "name": "揮手", "icon": "👋"},
    {"id": "ok", "name": "OK", "icon": "👌"},
  ];
  var RINGTONES = [
    {"name": "經典鈴聲", "notes": [69, 72, 76, 72, 69, 72, 76, 79]},
    {"name": "海島風情", "notes": [72, 74, 76, 79, 76, 74, 72, 69]},
    {"name": "電子節拍", "notes": [60, 60, 67, 60, 60, 72, 67, 64]},
    {"name": "鋼琴小品", "notes": [76, 74, 72, 74, 76, 76, 76, 0]},
    {"name": "星空夜曲", "notes": [79, 76, 72, 76, 79, 84, 79, 76]},
    {"name": "晨光序曲", "notes": [64, 67, 72, 76, 79, 76, 72, 67]},
  ];
  var byId = {};
  CONTACTS.forEach(function (c) { byId[c.id] = c; });
  var TOPICS = [];
  DIALOGUE.forEach(function (d) { if (TOPICS.indexOf(d.topic) < 0) TOPICS.push(d.topic); });
  var CALL_STATES = ['idle', 'ringing', 'connecting', 'inCall', 'ended'];
  var TRANSITIONS = {
    idle: ['ringing'],
    ringing: ['connecting', 'ended', 'idle'],
    connecting: ['inCall', 'ended'],
    inCall: ['ended'],
    ended: ['idle', 'ringing']
  };
  function canTransition(from, to) {
    return (TRANSITIONS[from] || []).indexOf(to) >= 0;
  }
  function createCall(contactIds, opts) {
    opts = opts || {};
    return {
      id: 'call-' + Date.now().toString(36),
      participants: (contactIds || []).slice(),
      state: 'idle',
      video: opts.video !== false,
      muted: false, speaker: true, cameraOn: opts.video !== false,
      effect: opts.effect || 'none',
      background: opts.background || 'room',
      startedAt: null, connectedAt: null, endedAt: null,
      captions: [], reactions: []
    };
  }
  function transition(call, to, now) {
    if (!canTransition(call.state, to)) {
      return { ok: false, error: '無法從 ' + call.state + ' 切換到 ' + to };
    }
    call.state = to;
    now = now || Date.now();
    if (to === 'ringing') call.startedAt = now;
    if (to === 'inCall') call.connectedAt = now;
    if (to === 'ended') call.endedAt = now;
    return { ok: true, call: call };
  }
  function callDuration(call, now) {
    if (!call.connectedAt) return 0;
    return Math.max(0, Math.floor(((call.endedAt || now || Date.now()) - call.connectedAt) / 1000));
  }
  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    function pad(n) { return String(n).padStart(2, '0'); }
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : pad(m) + ':' + pad(s);
  }
  var NETWORK_PROFILES = {
    excellent: { label: '極佳', bitrate: 4500, jitter: 4, loss: 0.1, resolution: '1080p' },
    good: { label: '良好', bitrate: 2400, jitter: 12, loss: 0.6, resolution: '720p' },
    fair: { label: '普通', bitrate: 900, jitter: 35, loss: 2.4, resolution: '480p' },
    poor: { label: '不佳', bitrate: 320, jitter: 90, loss: 7.5, resolution: '240p' }
  };
  function qualityAt(profileName, elapsedSec, seed) {
    var base = NETWORK_PROFILES[profileName] || NETWORK_PROFILES.good;
    var r = rng('quality:' + profileName + ':' + Math.floor(elapsedSec / 4) + ':' + (seed || ''));
    var wave = 0.82 + r() * 0.36;
    var bitrate = Math.round(base.bitrate * wave);
    var jitter = Math.round(base.jitter * (0.6 + r() * 0.9));
    var loss = Math.round(base.loss * (0.4 + r() * 1.4) * 10) / 10;
    var score = clamp(100 - jitter * 0.45 - loss * 6 - (base.bitrate - bitrate) / base.bitrate * 22, 5, 100);
    return { profile: profileName, label: base.label, bitrateKbps: bitrate,
      jitterMs: jitter, packetLossPct: loss, resolution: base.resolution,
      score: Math.round(score),
      bars: score >= 85 ? 4 : score >= 65 ? 3 : score >= 45 ? 2 : 1 };
  }
  function searchContacts(query, filter) {
    var q = String(query || '').trim().toLowerCase();
    return CONTACTS.filter(function (c) {
      if (filter === 'favorites' && !c.favorite) return false;
      if (filter === 'online' && !c.online) return false;
      if (filter && filter !== 'favorites' && filter !== 'online' && c.relation !== filter) return false;
      return !q || c.name.toLowerCase().indexOf(q) >= 0 || c.city.indexOf(q) >= 0 ||
        c.relation.indexOf(q) >= 0;
    }).sort(function (a, b) {
      return (b.online - a.online) || (b.favorite - a.favorite) ||
        a.lastCallDays - b.lastCallDays;
    });
  }
  function dialogueFor(contact, seed, count, topic) {
    var pool = topic ? DIALOGUE.filter(function (d) { return d.topic === topic; }) : DIALOGUE;
    var r = rng('dialogue:' + (contact ? contact.id : 'x') + ':' + (seed || ''));
    var out = [], used = {}, guard = 0;
    while (out.length < Math.min(count || 24, pool.length) && guard++ < 500) {
      var i = Math.floor(r() * pool.length);
      if (!used[i]) { used[i] = 1; out.push(pool[i]); }
    }
    return out;
  }
  function avatarParams(contact) {
    var r = rng('avatar:' + contact.id);
    var skins = ['#ffe0bd', '#f1c27d', '#e0ac69', '#c68642', '#8d5524'];
    var hairs = ['#2b2118', '#4a3220', '#7a4a21', '#b07a3f', '#d9d9d9', '#3a3a4a'];
    return {
      skin: skins[contact.skin % skins.length],
      hairColor: hairs[Math.floor(r() * hairs.length)],
      hairStyle: contact.hair % 6,
      accessory: contact.accessory,
      shirtHue: contact.hue,
      eyeColor: ['#3b2a1a', '#2a4a6b', '#3a5f3a', '#5b3a6b'][Math.floor(r() * 4)],
      blush: r() < 0.6,
      freckles: r() < 0.3
    };
  }
  function historyStats(history) {
    var list = history || [];
    var totalSec = list.reduce(function (a, h) { return a + (h.durationSec || 0); }, 0);
    var byContact = {};
    list.forEach(function (h) {
      (h.participants || []).forEach(function (id) {
        byContact[id] = (byContact[id] || 0) + 1;
      });
    });
    var top = Object.keys(byContact).sort(function (a, b) { return byContact[b] - byContact[a]; })[0];
    return {
      calls: list.length,
      totalMinutes: Math.round(totalSec / 60),
      averageMinutes: list.length ? Math.round(totalSec / list.length / 60 * 10) / 10 : 0,
      longestMinutes: list.length
        ? Math.round(Math.max.apply(null, list.map(function (h) { return h.durationSec || 0; })) / 60) : 0,
      videoCalls: list.filter(function (h) { return h.video; }).length,
      topContact: top ? byId[top] : null,
      topContactCalls: top ? byContact[top] : 0
    };
  }
  function validateSchedule(item, now) {
    if (!item || !item.contactId || !byId[item.contactId]) {
      return { ok: false, error: '請選擇聯絡人' };
    }
    if (!item.at || item.at <= (now || Date.now())) {
      return { ok: false, error: '時間必須在未來' };
    }
    return { ok: true };
  }
  function localTimeIn(tz, date) {
    try {
      return new Intl.DateTimeFormat('zh-TW', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz
      }).format(date || new Date());
    } catch (e) {
      var d = date || new Date();
      return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }
  }
  var FaceTime = {
    CONTACTS: CONTACTS, DIALOGUE: DIALOGUE, EFFECTS: EFFECTS, BACKGROUNDS: BACKGROUNDS,
    REACTIONS: REACTIONS, RINGTONES: RINGTONES, TOPICS: TOPICS, byId: byId,
    CALL_STATES: CALL_STATES, canTransition: canTransition, createCall: createCall,
    transition: transition, callDuration: callDuration, formatDuration: formatDuration,
    NETWORK_PROFILES: NETWORK_PROFILES, qualityAt: qualityAt,
    searchContacts: searchContacts, dialogueFor: dialogueFor, avatarParams: avatarParams,
    historyStats: historyStats, validateSchedule: validateSchedule, localTimeIn: localTimeIn
  };
  WBP.FaceTime = FaceTime;
  /* ================= UI ================= */
  function openFaceTime(el, ctx) {
    var S = WBP.AppsCShared;
    var store = S.storage(ctx, 'facetime');
    var state = {
      tab: store.get('tab', 'contacts'),
      filter: 'all', query: '',
      selectedId: store.get('selectedId', CONTACTS[0].id),
      history: store.get('history', []),
      scheduled: store.get('scheduled', []),
      favorites: store.get('favorites', null),
      effect: store.get('effect', 'none'),
      background: store.get('background', 'room'),
      network: store.get('network', 'good'),
      ringtone: store.get('ringtone', RINGTONES[0].name),
      captionsOn: store.get('captionsOn', true),
      call: null, callTimer: null, dialogueTimer: null,
      dialogue: [], dialogueIdx: 0, particles: [], reactionsFloat: [],
      stream: null, selfVideo: null, useCamera: false, groupIds: []
    };
    if (!state.favorites) {
      state.favorites = CONTACTS.filter(function (c) { return c.favorite; })
        .map(function (c) { return c.id; });
    }
    var layout = S.layout('ac-facetime');
    el.appendChild(layout.root);
    var side = layout.side, main = layout.main;
    var raf = null, destroyed = false, timers = [];
    function persist() {
      store.set('tab', state.tab); store.set('selectedId', state.selectedId);
      store.set('history', state.history.slice(0, 60));
      store.set('scheduled', state.scheduled);
      store.set('favorites', state.favorites);
      store.set('effect', state.effect); store.set('background', state.background);
      store.set('network', state.network); store.set('ringtone', state.ringtone);
      store.set('captionsOn', state.captionsOn);
    }
    function isFav(id) { return state.favorites.indexOf(id) >= 0; }
    function selected() { return byId[state.selectedId] || CONTACTS[0]; }
    function renderSide() {
      S.clear(side);
      side.appendChild(S.header('FaceTime', '模擬視訊通話'));
      var nav = S.h('div', 'ac-nav');
      [['contacts', '👥 聯絡人'], ['recent', '🕘 通話紀錄'], ['scheduled', '📅 預約通話'],
       ['settings', '⚙️ 設定']
      ].forEach(function (item) {
        nav.appendChild(S.btn(item[1], function () {
          if (state.call && state.call.state === 'inCall') {
            S.toast(layout.root, '通話中，請先結束通話');
            return;
          }
          state.tab = item[0]; persist(); renderSide(); renderMain();
        }, 'ac-nav-item' + (state.tab === item[0] ? ' ac-nav-active' : '')));
      });
      side.appendChild(nav);
      if (state.tab === 'contacts') {
        var search = S.searchInput('搜尋聯絡人', function (q) {
          state.query = q; renderContactList();
        });
        side.appendChild(search);
        var filters = S.h('div', 'ac-chip-row');
        [['all', '全部'], ['online', '在線上'], ['favorites', '收藏'],
         ['家人', '家人'], ['好友', '好友'], ['同事', '同事']].forEach(function (pair) {
          filters.appendChild(S.chip(pair[1], function () {
            state.filter = pair[0]; renderSide();
          }, state.filter === pair[0]));
        });
        side.appendChild(filters);
        var list = S.h('div', 'ac-contact-list');
        list.id = 'ac-contact-list';
        side.appendChild(list);
        renderContactList();
      } else {
        var stats = historyStats(state.history);
        var card = S.card();
        card.appendChild(S.sectionTitle('通話統計'));
        card.appendChild(S.kv('總通話', stats.calls + ' 次'));
        card.appendChild(S.kv('總時長', stats.totalMinutes + ' 分鐘'));
        card.appendChild(S.kv('平均時長', stats.averageMinutes + ' 分鐘'));
        card.appendChild(S.kv('最長通話', stats.longestMinutes + ' 分鐘'));
        card.appendChild(S.kv('視訊通話', stats.videoCalls + ' 次'));
        if (stats.topContact) {
          card.appendChild(S.kv('最常聯絡', stats.topContact.name + '（' + stats.topContactCalls + ' 次）'));
        }
        side.appendChild(card);
        side.appendChild(S.h('div', 'ac-disclaimer',
          '所有通話皆為模擬：對方為動畫頭像與預寫對白，不會真的連線。相機僅用於本機自我預覽。'));
      }
    }
    function renderContactList() {
      var list = side.querySelector('#ac-contact-list');
      if (!list) return;
      S.clear(list);
      var filter = state.filter === 'all' ? null : state.filter;
      var contacts = searchContacts(state.query, filter).filter(function (c) {
        return state.filter !== 'favorites' || isFav(c.id);
      }).slice(0, 60);
      list.appendChild(S.h('div', 'ac-muted', contacts.length + ' 位聯絡人'));
      if (!contacts.length) { list.appendChild(S.empty('👥', '找不到聯絡人')); return; }
      contacts.forEach(function (c) {
        var item = S.h('button', 'ac-contact-row' + (c.id === state.selectedId ? ' ac-contact-active' : ''));
        item.type = 'button';
        var av = S.avatarEl(S.initials(c.name), c.hue, 42);
        var dot = S.h('span', 'ac-online-dot' + (c.online ? ' ac-online' : ''));
        var avWrap = S.h('span', 'ac-avatar-wrap');
        S.add(avWrap, av, dot);
        var body = S.h('span', 'ac-list-body');
        S.add(body, S.h('span', 'ac-list-title', (isFav(c.id) ? '★ ' : '') + c.name),
          S.h('span', 'ac-list-sub', c.relation + ' · ' + c.city + ' · ' +
            localTimeIn(c.tz) + (c.online ? ' · 在線上' : ' · 離線')));
        S.add(item, avWrap, body, S.h('span', 'ac-list-meta', '📹'));
        item.addEventListener('click', function () {
          state.selectedId = c.id; persist(); renderSide(); renderMain();
        });
        list.appendChild(item);
      });
    }
    function renderMain() {
      S.clear(main);
      if (state.call && (state.call.state === 'ringing' ||
          state.call.state === 'connecting' || state.call.state === 'inCall')) {
        renderCall();
        return;
      }
      if (state.tab === 'contacts') renderContactDetail();
      else if (state.tab === 'recent') renderRecent();
      else if (state.tab === 'scheduled') renderScheduled();
      else if (state.tab === 'settings') renderSettings();
    }
    function renderContactDetail() {
      var c = selected();
      main.appendChild(S.header(c.name, c.relation + ' · ' + c.city,
        [S.btn(isFav(c.id) ? '★ 已收藏' : '☆ 收藏', function () {
           var i = state.favorites.indexOf(c.id);
           if (i >= 0) state.favorites.splice(i, 1);
           else state.favorites.unshift(c.id);
           persist(); renderSide(); renderMain();
         }, 'ac-btn-ghost')]));
      var hero = S.card('ac-contact-hero');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-avatar-canvas';
      hero.appendChild(canvas);
      var info = S.h('div', 'ac-contact-info');
      S.add(info,
        S.h('div', 'ac-contact-name', c.name),
        S.badge(c.online ? '🟢 在線上' : '⚪ 離線', c.online ? 'ac-badge-ok' : ''),
        S.kv('關係', c.relation), S.kv('城市', c.city),
        S.kv('當地時間', localTimeIn(c.tz)),
        S.kv('語言', c.lang), S.kv('心情（示意）', c.mood),
        S.kv('上次通話', c.lastCallDays === 0 ? '今天' : c.lastCallDays + ' 天前'));
      var actions = S.h('div', 'ac-btn-row');
      S.add(actions,
        S.btn('📹 視訊通話', function () { startCall([c.id], true); }, 'ac-btn-primary ac-btn-big'),
        S.btn('📞 語音通話', function () { startCall([c.id], false); }, 'ac-btn-big'),
        S.btn('👥 群組通話', function () { showGroupPicker(c); }, 'ac-btn-ghost'),
        S.btn('📅 預約', function () { showSchedule(c); }, 'ac-btn-ghost'));
      info.appendChild(actions);
      hero.appendChild(info);
      main.appendChild(hero);
      drawAvatarScene(canvas, c, performance.now(), false);
      state._heroCanvas = canvas;
      state._heroContact = c;
      var starters = S.card();
      starters.appendChild(S.sectionTitle('聊天話題靈感'));
      var topicRow = S.h('div', 'ac-chip-row');
      TOPICS.slice(0, 9).forEach(function (topic) {
        topicRow.appendChild(S.chip(topic, function () {
          S.clear(starters);
          starters.appendChild(S.sectionTitle('聊天話題：' + topic));
          dialogueFor(c, topic + Date.now(), 6, topic).forEach(function (d) {
            starters.appendChild(S.h('div', 'ac-starter-line', '💬 ' + d.text));
          });
        }));
      });
      starters.appendChild(topicRow);
      dialogueFor(c, 'starters', 5).forEach(function (d) {
        starters.appendChild(S.h('div', 'ac-starter-line', '💬 ' + d.text));
      });
      main.appendChild(starters);
      var recentWith = state.history.filter(function (h) {
        return h.participants.indexOf(c.id) >= 0;
      }).slice(0, 5);
      if (recentWith.length) {
        var histCard = S.card();
        histCard.appendChild(S.sectionTitle('與 ' + c.name + ' 的通話紀錄'));
        recentWith.forEach(function (h) {
          histCard.appendChild(S.kv(
            (h.video ? '📹 視訊' : '📞 語音') + ' · ' + formatDuration(h.durationSec),
            S.fmtDateTime(h.ts)));
        });
        main.appendChild(histCard);
      }
    }
    function showGroupPicker(primary) {
      var chosen = {};
      chosen[primary.id] = true;
      S.modal(layout.root, '群組通話', function (body, close) {
        body.appendChild(S.h('p', 'ac-modal-text', '選擇要加入通話的聯絡人（最多 6 人，模擬）。'));
        var list = S.h('div', 'ac-group-list');
        searchContacts('', 'online').slice(0, 24).forEach(function (c) {
          var row = S.toggle(c.name + '（' + c.city + '）', !!chosen[c.id], function (v) {
            if (v) chosen[c.id] = true; else delete chosen[c.id];
          });
          list.appendChild(row);
        });
        body.appendChild(list);
        var row = S.h('div', 'ac-btn-row');
        S.add(row, S.btn('取消', close, 'ac-btn-ghost'),
          S.btn('開始群組通話', function () {
            var ids = Object.keys(chosen).slice(0, 6);
            if (!ids.length) { S.toast(layout.root, '請至少選一位'); return; }
            close(); startCall(ids, true);
          }, 'ac-btn-primary'));
        body.appendChild(row);
      });
    }
    function showSchedule(contact) {
      S.modal(layout.root, '預約通話：' + contact.name, function (body, close) {
        var dateInput = S.input('', '');
        dateInput.type = 'datetime-local';
        var d = new Date(Date.now() + 3600000);
        dateInput.value = d.toISOString().slice(0, 16);
        var noteInput = S.input('備註（選填）', '');
        body.appendChild(S.field('通話時間', dateInput));
        body.appendChild(S.field('備註', noteInput));
        var row = S.h('div', 'ac-btn-row');
        S.add(row, S.btn('取消', close, 'ac-btn-ghost'),
          S.btn('建立預約', function () {
            var item = { id: S.uid('sched'), contactId: contact.id,
              at: new Date(dateInput.value).getTime(), note: noteInput.value.trim() };
            var check = validateSchedule(item);
            if (!check.ok) { S.toast(layout.root, '⚠️ ' + check.error); return; }
            state.scheduled.unshift(item);
            state.scheduled.sort(function (a, b) { return a.at - b.at; });
            persist(); close();
            S.ctxNotify(ctx, '📅 已預約通話', contact.name + ' · ' + S.fmtDateTime(item.at));
            S.toast(layout.root, '📅 預約已建立');
            if (state.tab === 'scheduled') renderMain();
          }, 'ac-btn-primary'));
        body.appendChild(row);
      });
    }
    function renderRecent() {
      main.appendChild(S.header('通話紀錄', state.history.length + ' 通',
        [S.btn('清除紀錄', function () {
           state.history = []; persist(); renderSide(); renderMain();
         }, 'ac-btn-ghost')]));
      if (!state.history.length) {
        main.appendChild(S.empty('📞', '尚無通話紀錄', '到聯絡人頁面開始第一通模擬通話'));
        return;
      }
      state.history.forEach(function (h) {
        var names = h.participants.map(function (id) {
          return byId[id] ? byId[id].name : id;
        }).join('、');
        var first = byId[h.participants[0]];
        var item = S.listItem({
          avatar: first ? S.initials(first.name) : '?',
          hue: first ? first.hue : 210,
          title: (h.video ? '📹 ' : '📞 ') + names,
          sub: S.fmtDateTime(h.ts) + ' · 時長 ' + formatDuration(h.durationSec) +
            (h.participants.length > 1 ? ' · 群組通話' : ''),
          meta: '回撥',
          onClick: function () { startCall(h.participants.slice(), h.video); }
        });
        main.appendChild(item);
      });
    }
    function renderScheduled() {
      main.appendChild(S.header('預約通話', state.scheduled.length + ' 個預約'));
      var upcoming = state.scheduled.filter(function (s) { return s.at > Date.now(); });
      var past = state.scheduled.filter(function (s) { return s.at <= Date.now(); });
      if (!state.scheduled.length) {
        main.appendChild(S.empty('📅', '尚無預約', '在聯絡人頁面點「預約」建立'));
      }
      function drawList(list, title) {
        if (!list.length) return;
        main.appendChild(S.sectionTitle(title));
        list.forEach(function (item) {
          var c = byId[item.contactId];
          if (!c) return;
          var card = S.card('ac-schedule-card');
          S.add(card,
            S.h('div', 'ac-schedule-title', '📹 ' + c.name),
            S.h('div', 'ac-muted', S.fmtDateTime(item.at) + ' · ' + S.relTime(item.at) +
              (item.note ? ' · ' + item.note : '')));
          var row = S.h('div', 'ac-btn-row');
          S.add(row,
            S.btn('立即通話', function () { startCall([c.id], true); }, 'ac-btn-primary'),
            S.btn('刪除', function () {
              state.scheduled = state.scheduled.filter(function (s) { return s.id !== item.id; });
              persist(); renderMain();
            }, 'ac-btn-ghost'));
          card.appendChild(row);
          main.appendChild(card);
        });
      }
      drawList(upcoming, '即將到來');
      drawList(past, '已過期');
    }
    function renderSettings() {
      main.appendChild(S.header('FaceTime 設定', '模擬通話偏好'));
      var card = S.card();
      card.appendChild(S.field('預設特效', S.select(
        EFFECTS.map(function (e) { return { value: e.id, label: e.icon + ' ' + e.name }; }),
        state.effect, function (v) { state.effect = v; persist(); })));
      card.appendChild(S.field('預設背景', S.select(
        BACKGROUNDS.map(function (b) { return { value: b.id, label: b.name }; }),
        state.background, function (v) { state.background = v; persist(); })));
      card.appendChild(S.field('模擬網路品質', S.select(
        Object.keys(NETWORK_PROFILES).map(function (k) {
          return { value: k, label: NETWORK_PROFILES[k].label + '（' +
            NETWORK_PROFILES[k].resolution + '）' };
        }), state.network, function (v) { state.network = v; persist(); })));
      var ringRow = S.h('div', 'ac-inline-form');
      var ringSel = S.select(RINGTONES.map(function (r) { return r.name; }),
        state.ringtone, function (v) { state.ringtone = v; persist(); });
      S.add(ringRow, ringSel, S.btn('▶ 試聽', function () { playRingtone(); }));
      card.appendChild(S.field('鈴聲', ringRow));
      card.appendChild(S.toggle('通話字幕', state.captionsOn, function (v) {
        state.captionsOn = v; persist();
      }));
      card.appendChild(S.h('div', 'ac-disclaimer',
        '相機自我預覽僅在本機顯示，不會傳送或儲存影像。'));
      main.appendChild(card);
    }
    function playRingtone() {
      var ring = RINGTONES.filter(function (r) { return r.name === state.ringtone; })[0] || RINGTONES[0];
      S.melody(ring.notes, 0.22, { type: 'sine', volume: 0.16 });
      S.melody(ring.notes, 0.22, { type: 'triangle', volume: 0.08, delay: ring.notes.length * 0.22 + 0.3 });
    }
    function startCall(ids, video) {
      state.call = createCall(ids, { video: video, effect: state.effect, background: state.background });
      state.groupIds = ids.slice();
      transition(state.call, 'ringing');
      state.dialogue = dialogueFor(byId[ids[0]], 'call' + Date.now(), 40);
      state.dialogueIdx = 0;
      state.particles = [];
      state.reactionsFloat = [];
      renderMain();
      playRingtone();
      var ringTimer = setTimeout(function () {
        if (!state.call || state.call.state !== 'ringing') return;
        transition(state.call, 'connecting');
        renderMain();
        var connectTimer = setTimeout(function () {
          if (!state.call || state.call.state !== 'connecting') return;
          transition(state.call, 'inCall');
          renderMain();
          startDialogue();
          var names = ids.map(function (id) { return byId[id].name; }).join('、');
          S.ctxNotify(ctx, '📹 通話已接通（模擬）', names);
        }, 1100);
        timers.push(connectTimer);
      }, 2200);
      timers.push(ringTimer);
    }
    function startDialogue() {
      clearInterval(state.dialogueTimer);
      state.dialogueTimer = setInterval(function () {
        if (!state.call || state.call.state !== 'inCall') return;
        if (state.dialogueIdx < state.dialogue.length) {
          var line = state.dialogue[state.dialogueIdx++];
          state.call.captions.push(line);
          if (state._captionEl && state.captionsOn) {
            var speaker = byId[state.call.participants[
              state.dialogueIdx % state.call.participants.length]];
            state._captionEl.textContent = (speaker ? speaker.name + '：' : '') + line.text;
          }
          spawnParticles(3);
        }
      }, 3400);
      timers.push(state.dialogueTimer);
    }
    function endCall() {
      if (!state.call) return;
      var call = state.call;
      if (call.state === 'inCall' || call.state === 'connecting' || call.state === 'ringing') {
        transition(call, 'ended');
      }
      var duration = callDuration(call);
      if (call.connectedAt) {
        state.history.unshift({
          id: call.id, participants: call.participants.slice(),
          video: call.video, durationSec: duration, ts: call.connectedAt,
          effect: call.effect, background: call.background
        });
        state.history = state.history.slice(0, 60);
      }
      clearInterval(state.dialogueTimer);
      stopCamera();
      state.call = null;
      persist();
      S.toast(layout.root, duration > 0
        ? '通話結束 · 時長 ' + formatDuration(duration) : '通話已取消');
      renderSide(); renderMain();
    }
    function renderCall() {
      var call = state.call;
      var participants = call.participants.map(function (id) { return byId[id]; }).filter(Boolean);
      var primary = participants[0];
      var names = participants.map(function (p) { return p.name; }).join('、');
      var statusText = call.state === 'ringing' ? '呼叫中…'
        : call.state === 'connecting' ? '連線中…'
        : formatDuration(callDuration(call));
      main.appendChild(S.header(names, (call.video ? '📹 視訊通話' : '📞 語音通話') + '（模擬）',
        [S.badge(statusText, call.state === 'inCall' ? 'ac-badge-ok' : 'ac-badge-warn')]));
      var stage = S.h('div', 'ac-call-stage');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-call-canvas';
      stage.appendChild(canvas);
      var quality = S.h('div', 'ac-call-quality', '');
      stage.appendChild(quality);
      var caption = S.h('div', 'ac-call-caption',
        call.state === 'inCall' ? '💬 對話字幕將顯示在這裡' : '等待對方接聽…');
      if (state.captionsOn) stage.appendChild(caption);
      state._captionEl = caption;
      var selfWrap = S.h('div', 'ac-self-view');
      var selfCanvas = document.createElement('canvas');
      selfCanvas.className = 'ac-self-canvas';
      selfWrap.appendChild(selfCanvas);
      selfWrap.appendChild(S.h('span', 'ac-self-label',
        state.useCamera ? '我（相機）' : '我（頭像）'));
      stage.appendChild(selfWrap);
      state._selfCanvas = selfCanvas;
      main.appendChild(stage);
      state._callCanvas = canvas;
      state._callParticipants = participants;
      state._qualityEl = quality;
      drawCallScene(performance.now());
      var controls = S.h('div', 'ac-call-controls');
      function ctrlBtn(icon, label, fn, cls) {
        var b = S.h('button', 'ac-call-btn ' + (cls || ''));
        b.type = 'button';
        S.add(b, S.h('span', 'ac-call-btn-icon', icon), S.h('span', 'ac-call-btn-label', label));
        b.addEventListener('click', fn);
        return b;
      }
      S.add(controls,
        ctrlBtn(call.muted ? '🔇' : '🎤', call.muted ? '已靜音' : '靜音', function () {
          call.muted = !call.muted; renderMain();
          S.toast(layout.root, call.muted ? '🔇 已靜音' : '🎤 已取消靜音');
        }, call.muted ? 'ac-call-btn-off' : ''),
        ctrlBtn(call.cameraOn ? '📹' : '🚫', call.cameraOn ? '鏡頭' : '鏡頭關', function () {
          call.cameraOn = !call.cameraOn;
          if (!call.cameraOn) stopCamera();
          renderMain();
        }, call.cameraOn ? '' : 'ac-call-btn-off'),
        ctrlBtn('📷', state.useCamera ? '關相機' : '自我預覽', function () {
          if (state.useCamera) { stopCamera(); renderMain(); }
          else startCamera();
        }),
        ctrlBtn(call.speaker ? '🔊' : '🔈', '擴音', function () {
          call.speaker = !call.speaker; renderMain();
        }, call.speaker ? '' : 'ac-call-btn-off'),
        ctrlBtn('✨', '特效', showEffects),
        ctrlBtn('🖼️', '背景', showBackgrounds),
        ctrlBtn('😀', '反應', showReactions),
        ctrlBtn(state.captionsOn ? '💬' : '🚫', '字幕', function () {
          state.captionsOn = !state.captionsOn; persist(); renderMain();
        }, state.captionsOn ? '' : 'ac-call-btn-off'),
        ctrlBtn('➕', '加人', function () { showGroupPicker(primary); }),
        ctrlBtn('📸', '截圖', function () {
          if (state._callCanvas && S.download) {
            try {
              state._callCanvas.toBlob(function (blob) {
                if (blob) S.download('facetime-' + Date.now() + '.png', blob);
              });
              S.toast(layout.root, '📸 已儲存通話截圖');
            } catch (e) { S.toast(layout.root, '截圖失敗'); }
          }
        }),
        ctrlBtn('📞', '結束', endCall, 'ac-call-btn-end'));
      main.appendChild(controls);
      if (participants.length > 1) {
        var strip = S.h('div', 'ac-participant-strip');
        participants.forEach(function (p) {
          var cell = S.h('div', 'ac-participant-cell');
          S.add(cell, S.avatarEl(S.initials(p.name), p.hue, 44),
            S.h('span', '', p.name),
            S.h('span', 'ac-muted', p.city + ' ' + localTimeIn(p.tz)));
          strip.appendChild(cell);
        });
        main.appendChild(strip);
      }
      var info = S.card();
      var q = qualityAt(state.network, callDuration(call), call.id);
      info.appendChild(S.kv('連線品質（模擬）',
        '●'.repeat(q.bars) + '○'.repeat(4 - q.bars) + ' ' + q.label + ' · ' +
        q.resolution + ' · ' + q.bitrateKbps + ' kbps'));
      info.appendChild(S.kv('延遲抖動 / 封包遺失', q.jitterMs + ' ms / ' + q.packetLossPct + '%'));
      info.appendChild(S.kv('特效 / 背景',
        (EFFECTS.filter(function (e) { return e.id === call.effect; })[0] || {}).name + ' / ' +
        (BACKGROUNDS.filter(function (b) { return b.id === call.background; })[0] || {}).name));
      main.appendChild(info);
    }
    function showEffects() {
      S.modal(layout.root, '通話特效', function (body, close) {
        var grid = S.h('div', 'ac-effect-grid');
        EFFECTS.forEach(function (e) {
          var b = S.h('button', 'ac-effect-cell' +
            (state.call && state.call.effect === e.id ? ' ac-effect-active' : ''));
          b.type = 'button';
          S.add(b, S.h('span', 'ac-effect-icon', e.icon), S.h('span', '', e.name));
          b.addEventListener('click', function () {
            if (state.call) state.call.effect = e.id;
            state.effect = e.id; persist();
            spawnParticles(24);
            close(); renderMain();
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
      });
    }
    function showBackgrounds() {
      S.modal(layout.root, '虛擬背景', function (body, close) {
        var grid = S.h('div', 'ac-effect-grid');
        BACKGROUNDS.forEach(function (bg) {
          var b = S.h('button', 'ac-effect-cell' +
            (state.call && state.call.background === bg.id ? ' ac-effect-active' : ''));
          b.type = 'button';
          b.style.background = 'linear-gradient(140deg,hsl(' + bg.hue + ',60%,45%),hsl(' +
            ((bg.hue + 50) % 360) + ',60%,28%))';
          S.add(b, S.h('span', 'ac-bg-name', bg.name));
          b.addEventListener('click', function () {
            if (state.call) state.call.background = bg.id;
            state.background = bg.id; persist();
            close(); renderMain();
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
      });
    }
    function showReactions() {
      S.modal(layout.root, '傳送反應', function (body, close) {
        var grid = S.h('div', 'ac-effect-grid');
        REACTIONS.forEach(function (r) {
          var b = S.h('button', 'ac-effect-cell');
          b.type = 'button';
          S.add(b, S.h('span', 'ac-effect-icon', r.icon), S.h('span', '', r.name));
          b.addEventListener('click', function () {
            sendReaction(r);
            close();
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
      });
    }
    function sendReaction(reaction) {
      state.reactionsFloat.push({
        icon: reaction.icon, x: 0.25 + Math.random() * 0.5,
        y: 1.05, vy: 0.0035 + Math.random() * 0.002, size: 34 + Math.random() * 26,
        wobble: Math.random() * Math.PI * 2
      });
      S.tone(880, 0.12, { type: 'sine', volume: 0.08 });
      S.tone(1320, 0.16, { type: 'sine', volume: 0.07, delay: 0.09 });
      if (state.call) state.call.reactions.push(reaction.id);
    }
    function spawnParticles(n) {
      if (!state.call) return;
      var effect = EFFECTS.filter(function (e) { return e.id === state.call.effect; })[0];
      if (!effect || !effect.particle) return;
      for (var i = 0; i < n; i++) {
        state.particles.push({
          icon: effect.icon, x: Math.random(), y: 1.05,
          vy: 0.0016 + Math.random() * 0.0028,
          vx: (Math.random() - 0.5) * 0.0007,
          size: 16 + Math.random() * 24, rot: Math.random() * Math.PI * 2
        });
      }
      if (state.particles.length > 140) state.particles = state.particles.slice(-140);
    }
    function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        S.toast(layout.root, '此裝置不支援相機，使用頭像自我預覽');
        return;
      }
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(function (stream) {
          state.stream = stream;
          state.useCamera = true;
          var video = document.createElement('video');
          video.srcObject = stream;
          video.muted = true;
          video.playsInline = true;
          video.play();
          state.selfVideo = video;
          S.toast(layout.root, '📷 相機自我預覽已開啟（僅本機）');
          renderMain();
        })
        .catch(function () {
          S.toast(layout.root, '相機權限被拒絕，使用頭像自我預覽');
        });
    }
    function stopCamera() {
      if (state.stream) {
        state.stream.getTracks().forEach(function (t) { t.stop(); });
        state.stream = null;
      }
      state.selfVideo = null;
      state.useCamera = false;
    }
    function drawBackground(ctx2, w, h, bgId, time) {
      var bg = BACKGROUNDS.filter(function (b) { return b.id === bgId; })[0] || BACKGROUNDS[0];
      var grad = ctx2.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'hsl(' + bg.hue + ',55%,' + (bgId === 'city' || bgId === 'space' ? 16 : 62) + '%)');
      grad.addColorStop(1, 'hsl(' + ((bg.hue + 45) % 360) + ',55%,' +
        (bgId === 'city' || bgId === 'space' ? 30 : 42) + '%)');
      ctx2.fillStyle = grad;
      ctx2.fillRect(0, 0, w, h);
      ctx2.save();
      if (bgId === 'beach' || bgId === 'sunset') {
        ctx2.fillStyle = 'rgba(255,220,130,0.95)';
        ctx2.beginPath(); ctx2.arc(w * 0.82, h * 0.22, 34, 0, Math.PI * 2); ctx2.fill();
        ctx2.fillStyle = 'rgba(60,160,220,0.55)';
        ctx2.fillRect(0, h * 0.62, w, h * 0.38);
        ctx2.strokeStyle = 'rgba(255,255,255,0.65)';
        for (var i = 0; i < 5; i++) {
          ctx2.beginPath();
          var wy = h * (0.66 + i * 0.07);
          for (var x = 0; x <= w; x += 14) {
            var yy = wy + Math.sin(x / 46 + time / 620 + i) * 3.5;
            if (x === 0) ctx2.moveTo(x, yy); else ctx2.lineTo(x, yy);
          }
          ctx2.stroke();
        }
      } else if (bgId === 'mountain' || bgId === 'forest' || bgId === 'garden') {
        ctx2.fillStyle = 'rgba(255,255,255,0.85)';
        [[0.18, 0.16, 52], [0.72, 0.12, 64], [0.45, 0.22, 40]].forEach(function (cloud) {
          var drift = (time / 90 + cloud[0] * w) % (w + 160) - 80;
          ctx2.beginPath();
          ctx2.ellipse(drift, h * cloud[1], cloud[2], cloud[2] * 0.36, 0, 0, Math.PI * 2);
          ctx2.fill();
        });
        ctx2.fillStyle = 'hsla(' + bg.hue + ',45%,30%,0.75)';
        ctx2.beginPath();
        ctx2.moveTo(0, h);
        ctx2.lineTo(w * 0.28, h * 0.42);
        ctx2.lineTo(w * 0.52, h * 0.72);
        ctx2.lineTo(w * 0.76, h * 0.38);
        ctx2.lineTo(w, h * 0.78);
        ctx2.lineTo(w, h);
        ctx2.closePath(); ctx2.fill();
      } else if (bgId === 'city' || bgId === 'nightmarket') {
        for (var b = 0; b < 14; b++) {
          var bw = w / 13;
          var bh = h * (0.28 + ((b * 37) % 40) / 100);
          ctx2.fillStyle = 'rgba(18,22,38,0.92)';
          ctx2.fillRect(b * bw - 4, h - bh, bw - 6, bh);
          ctx2.fillStyle = 'rgba(255,214,120,0.95)';
          for (var wy2 = 0; wy2 < 6; wy2++) for (var wx = 0; wx < 3; wx++) {
            if ((b * 13 + wy2 * 7 + wx * 3) % 3 !== 0) {
              ctx2.fillRect(b * bw + 5 + wx * 13, h - bh + 12 + wy2 * 22, 7, 10);
            }
          }
        }
        ctx2.fillStyle = 'rgba(245,240,220,0.95)';
        ctx2.beginPath(); ctx2.arc(w * 0.86, h * 0.16, 24, 0, Math.PI * 2); ctx2.fill();
      } else if (bgId === 'space') {
        for (var s = 0; s < 110; s++) {
          var sx = (s * 173) % w, sy = (s * 97) % h;
          var tw = 0.45 + 0.55 * Math.abs(Math.sin(time / 700 + s));
          ctx2.fillStyle = 'rgba(255,255,255,' + tw.toFixed(2) + ')';
          ctx2.beginPath(); ctx2.arc(sx, sy, s % 7 === 0 ? 2.2 : 1.2, 0, Math.PI * 2); ctx2.fill();
        }
        ctx2.fillStyle = 'hsl(210,70%,48%)';
        ctx2.beginPath(); ctx2.arc(w * 0.84, h * 0.78, 58, 0, Math.PI * 2); ctx2.fill();
        ctx2.strokeStyle = 'rgba(180,220,255,0.65)';
        ctx2.lineWidth = 7;
        ctx2.beginPath();
        ctx2.ellipse(w * 0.84, h * 0.78, 92, 24, -0.35, 0, Math.PI * 2);
        ctx2.stroke();
      } else {
        ctx2.fillStyle = 'rgba(255,255,255,0.16)';
        ctx2.fillRect(w * 0.08, h * 0.12, w * 0.24, h * 0.42);
        ctx2.fillRect(w * 0.7, h * 0.1, w * 0.2, h * 0.34);
        ctx2.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx2.lineWidth = 4;
        ctx2.strokeRect(w * 0.08, h * 0.12, w * 0.24, h * 0.42);
        ctx2.strokeRect(w * 0.7, h * 0.1, w * 0.2, h * 0.34);
        ctx2.fillStyle = 'rgba(0,0,0,0.16)';
        ctx2.fillRect(0, h * 0.8, w, h * 0.2);
      }
      ctx2.restore();
    }
    function drawAvatar(ctx2, contact, cx, cy, scale, time, talking) {
      var p = avatarParams(contact);
      var bob = Math.sin(time / 640 + contact.hue) * 4 * scale;
      var tilt = Math.sin(time / 1500 + contact.hue * 2) * 0.035;
      ctx2.save();
      ctx2.translate(cx, cy + bob);
      ctx2.rotate(tilt);
      ctx2.scale(scale, scale);
      ctx2.fillStyle = 'hsl(' + p.shirtHue + ',58%,46%)';
      ctx2.beginPath();
      ctx2.ellipse(0, 150, 104, 82, 0, Math.PI, Math.PI * 2);
      ctx2.fill();
      ctx2.fillRect(-104, 148, 208, 90);
      ctx2.fillStyle = 'hsl(' + p.shirtHue + ',58%,36%)';
      ctx2.beginPath();
      ctx2.moveTo(-34, 92); ctx2.lineTo(0, 132); ctx2.lineTo(34, 92);
      ctx2.lineTo(22, 84); ctx2.lineTo(0, 112); ctx2.lineTo(-22, 84);
      ctx2.closePath(); ctx2.fill();
      ctx2.fillStyle = p.skin;
      ctx2.fillRect(-22, 58, 44, 48);
      ctx2.beginPath(); ctx2.ellipse(-82, 6, 15, 22, 0, 0, Math.PI * 2); ctx2.fill();
      ctx2.beginPath(); ctx2.ellipse(82, 6, 15, 22, 0, 0, Math.PI * 2); ctx2.fill();
      ctx2.beginPath(); ctx2.ellipse(0, 0, 80, 92, 0, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = p.hairColor;
      if (p.hairStyle === 0) {
        ctx2.beginPath(); ctx2.ellipse(0, -62, 84, 48, 0, Math.PI, Math.PI * 2); ctx2.fill();
        ctx2.fillRect(-84, -66, 168, 26);
      } else if (p.hairStyle === 1) {
        ctx2.beginPath(); ctx2.ellipse(0, -48, 88, 66, 0, Math.PI, Math.PI * 2); ctx2.fill();
        ctx2.fillRect(-90, -52, 24, 130);
        ctx2.fillRect(66, -52, 24, 130);
      } else if (p.hairStyle === 2) {
        for (var i = -3; i <= 3; i++) {
          ctx2.beginPath();
          ctx2.arc(i * 23, -78 + Math.abs(i) * 7, 25, 0, Math.PI * 2);
          ctx2.fill();
        }
      } else if (p.hairStyle === 3) {
        ctx2.beginPath(); ctx2.ellipse(0, -70, 82, 36, 0, Math.PI, Math.PI * 2); ctx2.fill();
        ctx2.beginPath(); ctx2.arc(0, -104, 27, 0, Math.PI * 2); ctx2.fill();
      } else if (p.hairStyle === 4) {
        ctx2.beginPath(); ctx2.ellipse(-8, -64, 86, 44, -0.18, Math.PI, Math.PI * 2); ctx2.fill();
      } else {
        ctx2.beginPath(); ctx2.ellipse(0, -76, 80, 30, 0, Math.PI, Math.PI * 2); ctx2.fill();
      }
      var blinkCycle = (time + contact.hue * 37) % 3600;
      var blink = blinkCycle < 130 ? Math.sin(blinkCycle / 130 * Math.PI) : 0;
      var eyeH = 11 * (1 - blink * 0.92);
      [-31, 31].forEach(function (ex) {
        ctx2.fillStyle = '#fff';
        ctx2.beginPath(); ctx2.ellipse(ex, -8, 14, Math.max(1.4, eyeH), 0, 0, Math.PI * 2); ctx2.fill();
        if (blink < 0.7) {
          ctx2.fillStyle = p.eyeColor;
          ctx2.beginPath(); ctx2.arc(ex + Math.sin(time / 1100) * 2.4, -8, 6.4, 0, Math.PI * 2); ctx2.fill();
          ctx2.fillStyle = '#161616';
          ctx2.beginPath(); ctx2.arc(ex + Math.sin(time / 1100) * 2.4, -8, 3.1, 0, Math.PI * 2); ctx2.fill();
          ctx2.fillStyle = '#fff';
          ctx2.beginPath(); ctx2.arc(ex + 2.4, -11, 1.8, 0, Math.PI * 2); ctx2.fill();
        }
        ctx2.strokeStyle = p.hairColor;
        ctx2.lineWidth = 4.6;
        ctx2.lineCap = 'round';
        ctx2.beginPath();
        ctx2.moveTo(ex - 15, -30 - Math.sin(time / 900) * 1.6);
        ctx2.quadraticCurveTo(ex, -37, ex + 15, -30);
        ctx2.stroke();
      });
      ctx2.strokeStyle = 'rgba(150,95,60,0.65)';
      ctx2.lineWidth = 3;
      ctx2.beginPath();
      ctx2.moveTo(2, 2); ctx2.quadraticCurveTo(8, 20, 0, 27);
      ctx2.stroke();
      var mouthOpen = talking ? 7 + Math.abs(Math.sin(time / 118)) * 13 : 3;
      ctx2.fillStyle = '#8c3b46';
      ctx2.beginPath();
      ctx2.ellipse(0, 52, 25, mouthOpen, 0, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = '#fff';
      ctx2.fillRect(-19, 52 - mouthOpen, 38, Math.min(7, mouthOpen));
      ctx2.strokeStyle = '#b85c68';
      ctx2.lineWidth = 3.4;
      ctx2.beginPath();
      ctx2.arc(0, 46, 27, 0.25, Math.PI - 0.25);
      ctx2.stroke();
      if (p.blush) {
        ctx2.fillStyle = 'rgba(255,130,150,0.38)';
        ctx2.beginPath(); ctx2.ellipse(-52, 30, 17, 10, 0, 0, Math.PI * 2); ctx2.fill();
        ctx2.beginPath(); ctx2.ellipse(52, 30, 17, 10, 0, 0, Math.PI * 2); ctx2.fill();
      }
      if (p.freckles) {
        ctx2.fillStyle = 'rgba(150,95,55,0.55)';
        [[-42, 22], [-34, 27], [36, 24], [45, 20], [-8, 30], [10, 31]].forEach(function (pt) {
          ctx2.beginPath(); ctx2.arc(pt[0], pt[1], 1.7, 0, Math.PI * 2); ctx2.fill();
        });
      }
      if (p.accessory === 'glasses') {
        ctx2.strokeStyle = '#26303e';
        ctx2.lineWidth = 4;
        [-31, 31].forEach(function (ex) {
          ctx2.beginPath(); ctx2.arc(ex, -8, 21, 0, Math.PI * 2); ctx2.stroke();
        });
        ctx2.beginPath(); ctx2.moveTo(-10, -10); ctx2.lineTo(10, -10); ctx2.stroke();
        ctx2.beginPath(); ctx2.moveTo(-52, -10); ctx2.lineTo(-80, -16); ctx2.stroke();
        ctx2.beginPath(); ctx2.moveTo(52, -10); ctx2.lineTo(80, -16); ctx2.stroke();
      } else if (p.accessory === 'hat') {
        ctx2.fillStyle = 'hsl(' + ((p.shirtHue + 140) % 360) + ',62%,46%)';
        ctx2.beginPath(); ctx2.ellipse(0, -78, 102, 20, 0, 0, Math.PI * 2); ctx2.fill();
        ctx2.beginPath(); ctx2.ellipse(0, -92, 58, 40, 0, Math.PI, Math.PI * 2); ctx2.fill();
      } else if (p.accessory === 'earrings') {
        ctx2.fillStyle = '#ffd60a';
        [-82, 82].forEach(function (ex) {
          ctx2.beginPath(); ctx2.arc(ex, 30, 6, 0, Math.PI * 2); ctx2.fill();
        });
      } else if (p.accessory === 'headphones') {
        ctx2.strokeStyle = '#26303e';
        ctx2.lineWidth = 10;
        ctx2.beginPath(); ctx2.arc(0, -4, 92, Math.PI * 1.08, Math.PI * 1.92); ctx2.stroke();
        ctx2.fillStyle = '#26303e';
        S.roundRect(ctx2, -104, -24, 30, 58, 13); ctx2.fill();
        S.roundRect(ctx2, 74, -24, 30, 58, 13); ctx2.fill();
        ctx2.strokeStyle = '#26303e';
        ctx2.lineWidth = 5;
        ctx2.beginPath(); ctx2.moveTo(88, 30); ctx2.quadraticCurveTo(76, 66, 42, 68); ctx2.stroke();
      } else if (p.accessory === 'bow') {
        ctx2.fillStyle = '#ff6482';
        ctx2.beginPath(); ctx2.ellipse(52, -88, 24, 15, -0.5, 0, Math.PI * 2); ctx2.fill();
        ctx2.beginPath(); ctx2.ellipse(86, -76, 24, 15, 0.5, 0, Math.PI * 2); ctx2.fill();
        ctx2.beginPath(); ctx2.arc(68, -82, 10, 0, Math.PI * 2); ctx2.fill();
      }
      ctx2.restore();
    }
    function drawAvatarScene(canvas, contact, time, talking) {
      var w = Math.max(340, Math.min(560, (main.clientWidth || 760) * 0.52));
      var h = Math.round(w * 0.78);
      var ctx2 = S.fitCanvas(canvas, w, h);
      drawBackground(ctx2, w, h, state.background, time);
      drawAvatar(ctx2, contact, w / 2, h * 0.48, Math.min(1.25, h / 360), time, talking);
      ctx2.fillStyle = 'rgba(0,0,0,0.38)';
      S.roundRect(ctx2, 14, h - 44, 150, 30, 15); ctx2.fill();
      ctx2.fillStyle = '#fff';
      ctx2.font = '600 14px system-ui, sans-serif';
      ctx2.textAlign = 'left';
      ctx2.fillText((contact.online ? '🟢 ' : '⚪ ') + contact.name, 26, h - 24);
    }
    function drawCallScene(time) {
      var canvas = state._callCanvas;
      if (!canvas || !state.call) return;
      var participants = state._callParticipants || [];
      var w = Math.max(560, main.clientWidth - 48 || 820);
      var h = Math.round(w * 0.56);
      var ctx2 = S.fitCanvas(canvas, w, h);
      drawBackground(ctx2, w, h, state.call.background, time);
      var talking = state.call.state === 'inCall';
      if (!state.call.video || !state.call.cameraOn) {
        ctx2.fillStyle = 'rgba(10,14,22,0.72)';
        ctx2.fillRect(0, 0, w, h);
      }
      if (participants.length === 1) {
        drawAvatar(ctx2, participants[0], w / 2, h * 0.47,
          Math.min(1.55, h / 330), time, talking);
      } else {
        var cols = participants.length <= 2 ? 2 : 3;
        var rows = Math.ceil(participants.length / cols);
        participants.forEach(function (p, i) {
          var cellW = w / cols, cellH = h / rows;
          var cx = cellW * (i % cols) + cellW / 2;
          var cy = cellH * Math.floor(i / cols) + cellH * 0.46;
          ctx2.save();
          ctx2.beginPath();
          ctx2.rect(cellW * (i % cols) + 5, cellH * Math.floor(i / cols) + 5, cellW - 10, cellH - 10);
          ctx2.clip();
          drawBackground(ctx2, w, h, state.call.background, time + i * 900);
          drawAvatar(ctx2, p, cx, cy, Math.min(0.92, cellH / 330), time + i * 700,
            talking && Math.floor(time / 3400) % participants.length === i);
          ctx2.restore();
          ctx2.fillStyle = 'rgba(0,0,0,0.42)';
          S.roundRect(ctx2, cellW * (i % cols) + 14, cellH * (Math.floor(i / cols) + 1) - 40, 130, 27, 13);
          ctx2.fill();
          ctx2.fillStyle = '#fff';
          ctx2.font = '600 13px system-ui, sans-serif';
          ctx2.textAlign = 'left';
          ctx2.fillText(p.name, cellW * (i % cols) + 25, cellH * (Math.floor(i / cols) + 1) - 22);
        });
      }
      var effect = state.call.effect;
      if (effect === 'vintage') {
        ctx2.fillStyle = 'rgba(190,140,70,0.20)';
        ctx2.fillRect(0, 0, w, h);
        for (var i = 0; i < 40; i++) {
          ctx2.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.16).toFixed(2) + ')';
          ctx2.fillRect(Math.random() * w, Math.random() * h, 2, 2);
        }
      } else if (effect === 'noir') {
        ctx2.fillStyle = 'rgba(20,20,24,0.34)';
        ctx2.fillRect(0, 0, w, h);
      } else if (effect === 'warm') {
        ctx2.fillStyle = 'rgba(255,170,60,0.16)';
        ctx2.fillRect(0, 0, w, h);
      } else if (effect === 'cool') {
        ctx2.fillStyle = 'rgba(70,150,255,0.16)';
        ctx2.fillRect(0, 0, w, h);
      } else if (effect === 'rainbow') {
        var grad = ctx2.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, 'rgba(255,80,80,0.13)');
        grad.addColorStop(0.33, 'rgba(255,220,80,0.13)');
        grad.addColorStop(0.66, 'rgba(80,220,140,0.13)');
        grad.addColorStop(1, 'rgba(90,140,255,0.15)');
        ctx2.fillStyle = grad;
        ctx2.fillRect(0, 0, w, h);
      } else if (effect === 'party') {
        for (var p = 0; p < 7; p++) {
          ctx2.fillStyle = 'hsla(' + ((time / 18 + p * 52) % 360) + ',90%,60%,0.16)';
          ctx2.beginPath();
          ctx2.arc(w * (0.12 + p * 0.13), h * 0.16, 62, 0, Math.PI * 2);
          ctx2.fill();
        }
      } else if (effect === 'cat' || effect === 'dog' || effect === 'crown' ||
                 effect === 'sunglasses' || effect === 'hat') {
        var icon = { cat: '🐱', dog: '🐶', crown: '👑', sunglasses: '🕶️', hat: '🎩' }[effect];
        ctx2.font = Math.round(h * 0.24) + 'px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(icon, w / 2, h * 0.2 + Math.sin(time / 500) * 5);
      }
      if (Math.random() < 0.3) spawnParticles(1);
      state.particles = state.particles.filter(function (pt) { return pt.y > -0.08; });
      state.particles.forEach(function (pt) {
        pt.y -= pt.vy; pt.x += pt.vx + Math.sin(time / 700 + pt.rot) * 0.0006;
        ctx2.save();
        ctx2.translate(pt.x * w, pt.y * h);
        ctx2.rotate(Math.sin(time / 800 + pt.rot) * 0.35);
        ctx2.font = pt.size + 'px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(pt.icon, 0, 0);
        ctx2.restore();
      });
      state.reactionsFloat = state.reactionsFloat.filter(function (r) { return r.y > -0.1; });
      state.reactionsFloat.forEach(function (r) {
        r.y -= r.vy;
        var rx = (r.x + Math.sin(time / 420 + r.wobble) * 0.018) * w;
        ctx2.font = r.size + 'px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(r.icon, rx, r.y * h);
      });
      if (state.call.state === 'ringing' || state.call.state === 'connecting') {
        ctx2.fillStyle = 'rgba(8,12,20,0.42)';
        ctx2.fillRect(0, 0, w, h);
        ctx2.fillStyle = '#fff';
        ctx2.font = '700 26px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        var dots = '.'.repeat(1 + Math.floor(time / 450) % 3);
        ctx2.fillText((state.call.state === 'ringing' ? '呼叫中' : '連線中') + dots, w / 2, h * 0.86);
      }
      if (state._qualityEl) {
        var q = qualityAt(state.network, callDuration(state.call), state.call.id);
        state._qualityEl.textContent = '●'.repeat(q.bars) + '○'.repeat(4 - q.bars) +
          ' ' + q.resolution + ' · ' + q.bitrateKbps + ' kbps（模擬）';
      }
      drawSelfView(time);
    }
    function drawSelfView(time) {
      var canvas = state._selfCanvas;
      if (!canvas) return;
      var w = 168, h = 126;
      var ctx2 = S.fitCanvas(canvas, w, h);
      if (state.useCamera && state.selfVideo && state.selfVideo.readyState >= 2) {
        ctx2.save();
        ctx2.translate(w, 0);
        ctx2.scale(-1, 1);
        ctx2.drawImage(state.selfVideo, 0, 0, w, h);
        ctx2.restore();
      } else if (state.call && !state.call.cameraOn) {
        ctx2.fillStyle = '#1c2230';
        ctx2.fillRect(0, 0, w, h);
        ctx2.fillStyle = '#aeb9cc';
        ctx2.font = '600 14px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText('🚫 鏡頭已關閉', w / 2, h / 2);
      } else {
        drawBackground(ctx2, w, h, state.background, time);
        var me = { id: 'me', name: '我', hue: 210, skin: 1, hair: 0, accessory: 'none' };
        drawAvatar(ctx2, me, w / 2, h * 0.52, 0.42, time, false);
      }
    }
    function animationLoop(time) {
      if (destroyed) return;
      if (state.call && state._callCanvas && document.body.contains(state._callCanvas)) {
        drawCallScene(time || performance.now());
      } else if (state._heroCanvas && document.body.contains(state._heroCanvas) &&
                 state.tab === 'contacts') {
        drawAvatarScene(state._heroCanvas, state._heroContact, time || performance.now(), false);
      }
      raf = requestAnimationFrame(animationLoop);
    }
    var durationTimer = setInterval(function () {
      if (state.call && state.call.state === 'inCall') {
        var badge = main.querySelector('.ac-badge-ok');
        if (badge) badge.textContent = formatDuration(callDuration(state.call));
      }
    }, 1000);
    timers.push(durationTimer);
    renderSide();
    renderMain();
    animationLoop(performance.now());
    return { destroy: function () {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      timers.forEach(function (t) { clearInterval(t); clearTimeout(t); });
      clearInterval(state.dialogueTimer);
      stopCamera();
      persist();
    } };
  }
  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'facetime', name: 'FaceTime', icon: '📹', category: 'Communication',
      open: function (el, ctx) { return openFaceTime(el, ctx); }
    });
  }
})();

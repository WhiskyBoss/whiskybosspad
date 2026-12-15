/* WhiskyBossPad Stocks — simulated market. 模擬資料，非投資建議。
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
    var a = (typeof seed === 'string' ? hash(seed) : seed >>> 0) || 987654321;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function gauss(r) {
    var u = 0, v = 0;
    while (!u) u = r();
    while (!v) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function round2(v) { return Math.round(v * 100) / 100; }
    var TICKERS = [
    {"symbol": "FORG", "name": "ForgeChip", "zh": "織女細胞", "sector": "半導體", "sectorEn": "Semiconductors", "price": 788.11, "vol": 0.0268, "sharesM": 5458, "dividendYield": 1.2, "beta": 1.21, "pe": 50.9, "eps": 15.48, "founded": 1978, "employees": 97289, "desc": "織女細胞為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "AQUI", "name": "AquilaSun", "zh": "船底山峰", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 534.64, "vol": 0.0451, "sharesM": 5555, "dividendYield": 1.2, "beta": 1.79, "pe": 73.4, "eps": 7.28, "founded": 2009, "employees": 141819, "desc": "船底山峰為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "TAIB", "name": "TaiBridge", "zh": "量子門戶", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1289.26, "vol": 0.0494, "sharesM": 5636, "dividendYield": 3.1, "beta": 0.84, "pe": 62.7, "eps": 20.56, "founded": 2018, "employees": 122910, "desc": "量子門戶為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "LUNA", "name": "LunarCircuit", "zh": "虎躍矩陣", "sector": "生技醫療", "sectorEn": "Biotech", "price": 1363.1, "vol": 0.0538, "sharesM": 8065, "dividendYield": 0, "beta": 1.49, "pe": 76.5, "eps": 17.82, "founded": 1998, "employees": 61051, "desc": "虎躍矩陣為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "MACR", "name": "MacroBay", "zh": "頂點島嶼", "sector": "綠能", "sectorEn": "Clean Energy", "price": 1281.25, "vol": 0.0343, "sharesM": 4321, "dividendYield": 3.1, "beta": 0.39, "pe": 57.0, "eps": 22.48, "founded": 2008, "employees": 114501, "desc": "頂點島嶼為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "HYDR", "name": "HydraSystems", "zh": "天貓系統", "sector": "金融科技", "sectorEn": "Fintech", "price": 683.09, "vol": 0.0297, "sharesM": 5409, "dividendYield": 1.8, "beta": 0.82, "pe": 46.0, "eps": 14.85, "founded": 1992, "employees": 146575, "desc": "天貓系統為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "ORBI", "name": "OrbitSense", "zh": "龍騰視覺", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 542.26, "vol": 0.0331, "sharesM": 3154, "dividendYield": 0.8, "beta": 1.68, "pe": 34.6, "eps": 15.67, "founded": 2019, "employees": 23382, "desc": "龍騰視覺為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "MENS", "name": "MensaAudio", "zh": "飛馳光子", "sector": "電商零售", "sectorEn": "E-commerce", "price": 164.04, "vol": 0.013, "sharesM": 308, "dividendYield": 4.2, "beta": 2.17, "pe": 25.0, "eps": 6.56, "founded": 2002, "employees": 61857, "desc": "飛馳光子為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "THER", "name": "ThermoFin", "zh": "超能獸角", "sector": "航太國防", "sectorEn": "Aerospace", "price": 693.0, "vol": 0.0385, "sharesM": 8573, "dividendYield": 0, "beta": 0.43, "pe": 85.5, "eps": 8.11, "founded": 2004, "employees": 48663, "desc": "超能獸角為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "SILV", "name": "SilverIsle", "zh": "數據石材", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 406.66, "vol": 0.0132, "sharesM": 3775, "dividendYield": 3.1, "beta": 1.63, "pe": 63.2, "eps": 6.43, "founded": 1979, "employees": 10242, "desc": "數據石材為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "FORM", "name": "FormoKernel", "zh": "巔峰像素", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 963.8, "vol": 0.0109, "sharesM": 7005, "dividendYield": 4.2, "beta": 1.93, "pe": 32.0, "eps": 30.12, "founded": 1997, "employees": 95669, "desc": "巔峰像素為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "SUMM", "name": "SummitPort", "zh": "太陽中心", "sector": "機器人", "sectorEn": "Robotics", "price": 145.38, "vol": 0.0116, "sharesM": 691, "dividendYield": 0, "beta": 0.45, "pe": 73.3, "eps": 1.98, "founded": 1997, "employees": 34612, "desc": "太陽中心為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "ASTR", "name": "AstraGarnet", "zh": "太空石英", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1146.62, "vol": 0.0361, "sharesM": 4880, "dividendYield": 3.1, "beta": 1.56, "pe": 82.5, "eps": 13.9, "founded": 1981, "employees": 51190, "desc": "太空石英為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "FLUX", "name": "FluxGene", "zh": "漂流農場", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 301.87, "vol": 0.0207, "sharesM": 8853, "dividendYield": 1.2, "beta": 0.68, "pe": 36.5, "eps": 8.27, "founded": 2020, "employees": 82059, "desc": "漂流農場為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "GOLD", "name": "GoldenLink", "zh": "雲端橋樑", "sector": "農業科技", "sectorEn": "AgriTech", "price": 288.57, "vol": 0.0383, "sharesM": 6849, "dividendYield": 3.1, "beta": 0.79, "pe": 71.0, "eps": 4.06, "founded": 2006, "employees": 949, "desc": "雲端橋樑為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "PHOE", "name": "PhoenixBridge", "zh": "珊瑚門戶", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 407.75, "vol": 0.0408, "sharesM": 9082, "dividendYield": 2.4, "beta": 0.92, "pe": 65.6, "eps": 6.22, "founded": 1981, "employees": 89449, "desc": "珊瑚門戶為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "QUES", "name": "QuestFoods", "zh": "獵戶食品", "sector": "半導體", "sectorEn": "Semiconductors", "price": 250.81, "vol": 0.0541, "sharesM": 2413, "dividendYield": 0, "beta": 0.44, "pe": 6.4, "eps": 39.19, "founded": 2024, "employees": 24173, "desc": "獵戶食品為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "ECOL", "name": "EcoLeaf", "zh": "光學翅膀", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 851.15, "vol": 0.0465, "sharesM": 7927, "dividendYield": 1.8, "beta": 0.7, "pe": 58.1, "eps": 14.65, "founded": 2023, "employees": 108253, "desc": "光學翅膀為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "KAVA", "name": "KavaNest", "zh": "寶島鍛造", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1312.34, "vol": 0.0297, "sharesM": 3697, "dividendYield": 0, "beta": 0.35, "pe": 30.0, "eps": 43.74, "founded": 1989, "employees": 83087, "desc": "寶島鍛造為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "LYNX", "name": "LynxLink", "zh": "山案橋樑", "sector": "生技醫療", "sectorEn": "Biotech", "price": 119.31, "vol": 0.0248, "sharesM": 8639, "dividendYield": 0, "beta": 1.31, "pe": 10.6, "eps": 11.26, "founded": 1981, "employees": 95445, "desc": "山案橋樑為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "QUAN", "name": "QuantumBio", "zh": "星雲生物", "sector": "綠能", "sectorEn": "Clean Energy", "price": 1429.96, "vol": 0.0315, "sharesM": 8234, "dividendYield": 2.4, "beta": 1.56, "pe": 71.4, "eps": 20.03, "founded": 2016, "employees": 84146, "desc": "星雲生物為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "VELV", "name": "VelvetPearl", "zh": "金色紅寶", "sector": "金融科技", "sectorEn": "Fintech", "price": 1093.4, "vol": 0.0322, "sharesM": 4200, "dividendYield": 1.2, "beta": 0.67, "pe": 47.8, "eps": 22.87, "founded": 1995, "employees": 75136, "desc": "金色紅寶為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "DORA", "name": "DoradoQuartz", "zh": "網罟燧石", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 202.13, "vol": 0.0328, "sharesM": 3606, "dividendYield": 1.8, "beta": 2.17, "pe": 55.3, "eps": 3.66, "founded": 1986, "employees": 68777, "desc": "網罟燧石為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "PULS", "name": "PulsePort", "zh": "綻放中心", "sector": "電商零售", "sectorEn": "E-commerce", "price": 617.94, "vol": 0.0228, "sharesM": 602, "dividendYield": 4.2, "beta": 1.94, "pe": 67.0, "eps": 9.22, "founded": 1984, "employees": 84716, "desc": "綻放中心為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "MICR", "name": "MicroGames", "zh": "首選遊戲", "sector": "航太國防", "sectorEn": "Aerospace", "price": 486.69, "vol": 0.0341, "sharesM": 5466, "dividendYield": 0.8, "beta": 1.69, "pe": 11.2, "eps": 43.45, "founded": 1979, "employees": 5755, "desc": "首選遊戲為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "FLU1", "name": "FluxVector", "zh": "漂流核心", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 936.81, "vol": 0.0426, "sharesM": 5644, "dividendYield": 4.2, "beta": 2.05, "pe": 39.4, "eps": 23.78, "founded": 2003, "employees": 35662, "desc": "漂流核心為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "PACI", "name": "PacificRiver", "zh": "極光湖泊", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1381.34, "vol": 0.0542, "sharesM": 1083, "dividendYield": 4.2, "beta": 1.5, "pe": 60.5, "eps": 22.83, "founded": 1995, "employees": 49979, "desc": "極光湖泊為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "FOR1", "name": "FormoHub", "zh": "巔峰巢穴", "sector": "機器人", "sectorEn": "Robotics", "price": 642.22, "vol": 0.036, "sharesM": 1791, "dividendYield": 2.4, "beta": 0.89, "pe": 9.6, "eps": 66.9, "founded": 1985, "employees": 143837, "desc": "巔峰巢穴為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "DRAG", "name": "DragonFin", "zh": "竹林獸角", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1269.6, "vol": 0.0198, "sharesM": 2829, "dividendYield": 3.1, "beta": 1.91, "pe": 19.0, "eps": 66.82, "founded": 2020, "employees": 139233, "desc": "竹林獸角為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "CORV", "name": "CorvusBio", "zh": "劍魚生物", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1106.68, "vol": 0.0532, "sharesM": 4162, "dividendYield": 1.2, "beta": 2.26, "pe": 67.8, "eps": 16.32, "founded": 2014, "employees": 141951, "desc": "劍魚生物為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "FOR2", "name": "ForgeLake", "zh": "織女海灣", "sector": "農業科技", "sectorEn": "AgriTech", "price": 207.5, "vol": 0.0461, "sharesM": 4571, "dividendYield": 0.4, "beta": 2.15, "pe": 19.7, "eps": 10.53, "founded": 1990, "employees": 36374, "desc": "織女海灣為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "NORM", "name": "NormaSky", "zh": "躍升星辰", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 1320.91, "vol": 0.036, "sharesM": 1630, "dividendYield": 0.8, "beta": 0.61, "pe": 37.4, "eps": 35.32, "founded": 1978, "employees": 109417, "desc": "躍升星辰為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ORB1", "name": "OrbitPeak", "zh": "龍騰河流", "sector": "半導體", "sectorEn": "Semiconductors", "price": 49.61, "vol": 0.0499, "sharesM": 9554, "dividendYield": 1.8, "beta": 2.19, "pe": 86.4, "eps": 0.57, "founded": 1999, "employees": 8219, "desc": "龍騰河流為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "AST1", "name": "AstraGene", "zh": "太空農場", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 1436.76, "vol": 0.0348, "sharesM": 8543, "dividendYield": 4.2, "beta": 1.54, "pe": 38.7, "eps": 37.13, "founded": 1989, "employees": 52567, "desc": "太空農場為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "VELA", "name": "VelaWood", "zh": "矩尺葉片", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1022.04, "vol": 0.027, "sharesM": 2427, "dividendYield": 4.2, "beta": 0.48, "pe": 23.5, "eps": 43.49, "founded": 1983, "employees": 142094, "desc": "矩尺葉片為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "LUN1", "name": "LunarHealth", "zh": "虎躍健康", "sector": "生技醫療", "sectorEn": "Biotech", "price": 27.21, "vol": 0.0243, "sharesM": 2402, "dividendYield": 0.4, "beta": 1.71, "pe": 80.9, "eps": 0.34, "founded": 2019, "employees": 63359, "desc": "虎躍健康為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "HYPE", "name": "HyperSlate", "zh": "核心大理", "sector": "綠能", "sectorEn": "Clean Energy", "price": 448.33, "vol": 0.0436, "sharesM": 2919, "dividendYield": 0, "beta": 1.21, "pe": 49.4, "eps": 9.08, "founded": 1990, "employees": 23035, "desc": "核心大理為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "ORB2", "name": "OrbitFin", "zh": "龍騰獸角", "sector": "金融科技", "sectorEn": "Fintech", "price": 866.43, "vol": 0.0257, "sharesM": 2604, "dividendYield": 1.8, "beta": 1.92, "pe": 85.2, "eps": 10.17, "founded": 1983, "employees": 103494, "desc": "龍騰獸角為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "PUL1", "name": "PulsePearl", "zh": "綻放紅寶", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 513.62, "vol": 0.038, "sharesM": 4961, "dividendYield": 2.4, "beta": 0.74, "pe": 23.7, "eps": 21.67, "founded": 1983, "employees": 31247, "desc": "綻放紅寶為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "CLOU", "name": "CloudHub", "zh": "生態巢穴", "sector": "電商零售", "sectorEn": "E-commerce", "price": 1172.49, "vol": 0.0189, "sharesM": 4377, "dividendYield": 0.8, "beta": 0.79, "pe": 69.2, "eps": 16.94, "founded": 2016, "employees": 27076, "desc": "生態巢穴為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "BIOW", "name": "BioWare", "zh": "熱力連結", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1031.71, "vol": 0.0197, "sharesM": 2395, "dividendYield": 3.1, "beta": 0.52, "pe": 70.0, "eps": 14.74, "founded": 2016, "employees": 54483, "desc": "熱力連結為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "KAV1", "name": "KavaSystems", "zh": "寶島系統", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 969.42, "vol": 0.0477, "sharesM": 8144, "dividendYield": 0, "beta": 1.36, "pe": 75.9, "eps": 12.77, "founded": 1986, "employees": 147490, "desc": "寶島系統為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "DOR1", "name": "DoradoStar", "zh": "網罟月亮", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1142.1, "vol": 0.025, "sharesM": 2066, "dividendYield": 0, "beta": 0.37, "pe": 32.3, "eps": 35.36, "founded": 2001, "employees": 66506, "desc": "網罟月亮為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "ATLA", "name": "AtlasAudio", "zh": "天鵝光子", "sector": "機器人", "sectorEn": "Robotics", "price": 1243.82, "vol": 0.0106, "sharesM": 4477, "dividendYield": 1.8, "beta": 1.78, "pe": 79.4, "eps": 15.67, "founded": 1990, "employees": 81068, "desc": "天鵝光子為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "BIOF", "name": "BioFlint", "zh": "熱力板岩", "sector": "資安", "sectorEn": "Cybersecurity", "price": 606.76, "vol": 0.0521, "sharesM": 6181, "dividendYield": 1.8, "beta": 2.29, "pe": 7.3, "eps": 83.12, "founded": 2023, "employees": 46191, "desc": "熱力板岩為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "ONYX", "name": "OnyxByte", "zh": "緋紅晶片", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1234.92, "vol": 0.0251, "sharesM": 6652, "dividendYield": 0, "beta": 1.68, "pe": 36.7, "eps": 33.65, "founded": 1999, "employees": 43149, "desc": "緋紅晶片為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "VEL1", "name": "VelvetTopaz", "zh": "金色石榴", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1086.48, "vol": 0.0341, "sharesM": 6692, "dividendYield": 1.8, "beta": 1.99, "pe": 13.5, "eps": 80.48, "founded": 2014, "employees": 26936, "desc": "金色石榴為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "BAMB", "name": "BambooHub", "zh": "瑪瑙巢穴", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 570.88, "vol": 0.025, "sharesM": 2984, "dividendYield": 0, "beta": 2.11, "pe": 10.7, "eps": 53.35, "founded": 2008, "employees": 39812, "desc": "瑪瑙巢穴為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "PUL2", "name": "PulseNest", "zh": "綻放鍛造", "sector": "半導體", "sectorEn": "Semiconductors", "price": 321.34, "vol": 0.0319, "sharesM": 9606, "dividendYield": 4.2, "beta": 0.62, "pe": 22.6, "eps": 14.22, "founded": 1992, "employees": 103492, "desc": "綻放鍛造為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "HARB", "name": "HarborTek", "zh": "軌道科技", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 1024.2, "vol": 0.0228, "sharesM": 483, "dividendYield": 1.8, "beta": 1.75, "pe": 20.3, "eps": 50.45, "founded": 2004, "employees": 99388, "desc": "軌道科技為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "ORIO", "name": "OrionQuartz", "zh": "天鷹燧石", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 279.13, "vol": 0.0202, "sharesM": 5899, "dividendYield": 0.8, "beta": 1.84, "pe": 22.2, "eps": 12.57, "founded": 2015, "employees": 24350, "desc": "天鷹燧石為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "COR1", "name": "CorvusShell", "zh": "劍魚珍珠", "sector": "生技醫療", "sectorEn": "Biotech", "price": 1077.85, "vol": 0.0347, "sharesM": 2874, "dividendYield": 1.2, "beta": 1.63, "pe": 36.5, "eps": 29.53, "founded": 1988, "employees": 21825, "desc": "劍魚珍珠為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "CRYS", "name": "CrystalGene", "zh": "蘭花農場", "sector": "綠能", "sectorEn": "Clean Energy", "price": 1145.8, "vol": 0.0283, "sharesM": 1234, "dividendYield": 3.1, "beta": 2.18, "pe": 66.6, "eps": 17.2, "founded": 2005, "employees": 68552, "desc": "蘭花農場為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "LYN1", "name": "LynxCircuit", "zh": "山案矩陣", "sector": "金融科技", "sectorEn": "Fintech", "price": 1380.82, "vol": 0.0548, "sharesM": 5810, "dividendYield": 0, "beta": 1.77, "pe": 37.3, "eps": 37.02, "founded": 2010, "employees": 101209, "desc": "山案矩陣為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "AQU1", "name": "AquilaPixel", "zh": "船底位元", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 374.46, "vol": 0.0369, "sharesM": 4965, "dividendYield": 3.1, "beta": 2.31, "pe": 71.4, "eps": 5.24, "founded": 1998, "employees": 54780, "desc": "船底位元為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "VEGA", "name": "VegaGene", "zh": "長蛇農場", "sector": "電商零售", "sectorEn": "E-commerce", "price": 309.92, "vol": 0.0388, "sharesM": 49, "dividendYield": 0.4, "beta": 1.65, "pe": 82.2, "eps": 3.77, "founded": 1991, "employees": 46967, "desc": "長蛇農場為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "OPTI", "name": "OptiKernel", "zh": "極致像素", "sector": "航太國防", "sectorEn": "Aerospace", "price": 836.17, "vol": 0.0421, "sharesM": 9684, "dividendYield": 4.2, "beta": 1.78, "pe": 82.3, "eps": 10.16, "founded": 1982, "employees": 99933, "desc": "極致像素為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "SPAR", "name": "SparkWorks", "zh": "探索工坊", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1355.51, "vol": 0.0396, "sharesM": 6753, "dividendYield": 2.4, "beta": 2.08, "pe": 15.4, "eps": 88.02, "founded": 1992, "employees": 70020, "desc": "探索工坊為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "MIC1", "name": "MicroGene", "zh": "首選農場", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1015.13, "vol": 0.0205, "sharesM": 7443, "dividendYield": 3.1, "beta": 1.68, "pe": 57.4, "eps": 17.69, "founded": 2020, "employees": 42114, "desc": "首選農場為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "ORCH", "name": "OrchidCell", "zh": "雪松基因", "sector": "機器人", "sectorEn": "Robotics", "price": 1222.89, "vol": 0.0367, "sharesM": 9346, "dividendYield": 1.2, "beta": 1.25, "pe": 57.2, "eps": 21.38, "founded": 1998, "employees": 49123, "desc": "雪松基因為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "SUM1", "name": "SummitEnergy", "zh": "太陽能源", "sector": "資安", "sectorEn": "Cybersecurity", "price": 25.35, "vol": 0.0093, "sharesM": 7809, "dividendYield": 0.4, "beta": 1.36, "pe": 13.8, "eps": 1.84, "founded": 1992, "employees": 83801, "desc": "太陽能源為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "SCAR", "name": "ScarletLeaf", "zh": "鋼鐵翅膀", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 99.56, "vol": 0.0244, "sharesM": 317, "dividendYield": 1.8, "beta": 0.52, "pe": 20.1, "eps": 4.95, "founded": 2016, "employees": 115165, "desc": "鋼鐵翅膀為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "TIGE", "name": "TigerSun", "zh": "楓葉山峰", "sector": "農業科技", "sectorEn": "AgriTech", "price": 964.89, "vol": 0.0185, "sharesM": 1354, "dividendYield": 3.1, "beta": 1.55, "pe": 44.1, "eps": 21.88, "founded": 2004, "employees": 39284, "desc": "楓葉山峰為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "LYRA", "name": "LyraRobotics", "zh": "孔雀機器人", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 1229.15, "vol": 0.0094, "sharesM": 6234, "dividendYield": 1.2, "beta": 0.96, "pe": 13.5, "eps": 91.05, "founded": 1985, "employees": 130105, "desc": "孔雀機器人為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "PAVO", "name": "PavoMoon", "zh": "船帆太陽", "sector": "半導體", "sectorEn": "Semiconductors", "price": 183.89, "vol": 0.0248, "sharesM": 9070, "dividendYield": 1.8, "beta": 1.13, "pe": 40.6, "eps": 4.53, "founded": 1996, "employees": 57119, "desc": "船帆太陽為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "ORB3", "name": "OrbitKernel", "zh": "龍騰像素", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 312.35, "vol": 0.0121, "sharesM": 4220, "dividendYield": 2.4, "beta": 2.02, "pe": 50.5, "eps": 6.19, "founded": 2014, "employees": 34918, "desc": "龍騰像素為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "WHIS", "name": "WhiskyIsle", "zh": "太平洋石材", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1207.41, "vol": 0.0337, "sharesM": 4203, "dividendYield": 3.1, "beta": 2.12, "pe": 30.0, "eps": 40.25, "founded": 1990, "employees": 73850, "desc": "太平洋石材為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PUL3", "name": "PulseCircuit", "zh": "綻放矩陣", "sector": "生技醫療", "sectorEn": "Biotech", "price": 1151.54, "vol": 0.052, "sharesM": 4836, "dividendYield": 3.1, "beta": 1.17, "pe": 82.6, "eps": 13.94, "founded": 1995, "employees": 11678, "desc": "綻放矩陣為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "SOLA", "name": "SolarIndustries", "zh": "鳳凰工業", "sector": "綠能", "sectorEn": "Clean Energy", "price": 610.11, "vol": 0.0378, "sharesM": 2984, "dividendYield": 1.2, "beta": 1.9, "pe": 20.5, "eps": 29.76, "founded": 1984, "employees": 83114, "desc": "鳳凰工業為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "LYN2", "name": "LynxPhoton", "zh": "山案電路", "sector": "金融科技", "sectorEn": "Fintech", "price": 697.36, "vol": 0.0512, "sharesM": 9715, "dividendYield": 2.4, "beta": 1.48, "pe": 14.5, "eps": 48.09, "founded": 1979, "employees": 65554, "desc": "山案電路為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "PRIM", "name": "PrimeLink", "zh": "波動橋樑", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1191.6, "vol": 0.0178, "sharesM": 6473, "dividendYield": 0, "beta": 0.44, "pe": 58.0, "eps": 20.54, "founded": 2017, "employees": 60988, "desc": "波動橋樑為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "PIXE", "name": "PixelPearl", "zh": "水晶紅寶", "sector": "電商零售", "sectorEn": "E-commerce", "price": 470.76, "vol": 0.0486, "sharesM": 9112, "dividendYield": 1.2, "beta": 1.44, "pe": 22.0, "eps": 21.4, "founded": 2015, "employees": 36819, "desc": "水晶紅寶為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "FOR3", "name": "FormoAero", "zh": "巔峰航太", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1000.42, "vol": 0.0241, "sharesM": 1321, "dividendYield": 4.2, "beta": 1.68, "pe": 53.7, "eps": 18.63, "founded": 2002, "employees": 116070, "desc": "巔峰航太為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "AST2", "name": "AstraCloud", "zh": "太空雲端", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 108.14, "vol": 0.045, "sharesM": 7011, "dividendYield": 1.2, "beta": 1.36, "pe": 30.3, "eps": 3.57, "founded": 1997, "employees": 146918, "desc": "太空雲端為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "ONY1", "name": "OnyxSun", "zh": "緋紅山峰", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 979.92, "vol": 0.0274, "sharesM": 1331, "dividendYield": 3.1, "beta": 1.29, "pe": 27.2, "eps": 36.03, "founded": 1980, "employees": 57796, "desc": "緋紅山峰為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "SUM2", "name": "SummitCell", "zh": "太陽基因", "sector": "機器人", "sectorEn": "Robotics", "price": 57.59, "vol": 0.047, "sharesM": 8048, "dividendYield": 2.4, "beta": 1.67, "pe": 20.6, "eps": 2.8, "founded": 1984, "employees": 141858, "desc": "太陽基因為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "AQU2", "name": "AquilaEnergy", "zh": "船底能源", "sector": "資安", "sectorEn": "Cybersecurity", "price": 217.47, "vol": 0.0414, "sharesM": 3610, "dividendYield": 2.4, "beta": 0.57, "pe": 76.6, "eps": 2.84, "founded": 2016, "employees": 106827, "desc": "船底能源為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "PHO1", "name": "PhoenixWood", "zh": "珊瑚葉片", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 185.92, "vol": 0.0148, "sharesM": 4072, "dividendYield": 2.4, "beta": 0.96, "pe": 48.0, "eps": 3.87, "founded": 1983, "employees": 124060, "desc": "珊瑚葉片為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "ULTR", "name": "UltraEnergy", "zh": "通量能源", "sector": "農業科技", "sectorEn": "AgriTech", "price": 922.54, "vol": 0.0233, "sharesM": 7697, "dividendYield": 2.4, "beta": 1.0, "pe": 72.1, "eps": 12.8, "founded": 2012, "employees": 119212, "desc": "通量能源為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "VEG1", "name": "VegaGranite", "zh": "長蛇智造", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 76.93, "vol": 0.0119, "sharesM": 6183, "dividendYield": 1.8, "beta": 2.32, "pe": 14.1, "eps": 5.46, "founded": 2022, "employees": 18574, "desc": "長蛇智造為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "LYN3", "name": "LynxHub", "zh": "山案巢穴", "sector": "半導體", "sectorEn": "Semiconductors", "price": 638.33, "vol": 0.0443, "sharesM": 3381, "dividendYield": 0.8, "beta": 1.98, "pe": 51.1, "eps": 12.49, "founded": 2021, "employees": 108305, "desc": "山案巢穴為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "HYD1", "name": "HydroNest", "zh": "巨觀鍛造", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 792.91, "vol": 0.0464, "sharesM": 1479, "dividendYield": 1.8, "beta": 0.71, "pe": 24.4, "eps": 32.5, "founded": 2024, "employees": 144776, "desc": "巨觀鍛造為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "TAIH", "name": "TaiHorn", "zh": "量子鱗片", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 558.96, "vol": 0.0538, "sharesM": 1567, "dividendYield": 0.8, "beta": 1.65, "pe": 22.4, "eps": 24.95, "founded": 2014, "employees": 73612, "desc": "量子鱗片為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "KAV2", "name": "KavaLabs", "zh": "寶島實驗室", "sector": "生技醫療", "sectorEn": "Biotech", "price": 407.54, "vol": 0.017, "sharesM": 2042, "dividendYield": 3.1, "beta": 1.26, "pe": 42.8, "eps": 9.52, "founded": 2002, "employees": 136517, "desc": "寶島實驗室為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "COBA", "name": "CobaltRiver", "zh": "高峰湖泊", "sector": "綠能", "sectorEn": "Clean Energy", "price": 1299.24, "vol": 0.0249, "sharesM": 851, "dividendYield": 3.1, "beta": 2.33, "pe": 15.5, "eps": 83.82, "founded": 1980, "employees": 30401, "desc": "高峰湖泊為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "NEBU", "name": "NebulaWing", "zh": "港灣魚鰭", "sector": "金融科技", "sectorEn": "Fintech", "price": 753.32, "vol": 0.0366, "sharesM": 2964, "dividendYield": 0.8, "beta": 2.2, "pe": 37.8, "eps": 19.93, "founded": 2018, "employees": 122945, "desc": "港灣魚鰭為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "CYGN", "name": "CygnusGene", "zh": "烏鴉農場", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1055.28, "vol": 0.0462, "sharesM": 2445, "dividendYield": 1.8, "beta": 0.36, "pe": 10.4, "eps": 101.47, "founded": 2004, "employees": 6082, "desc": "烏鴉農場為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "NEB1", "name": "NebulaStar", "zh": "港灣月亮", "sector": "電商零售", "sectorEn": "E-commerce", "price": 504.3, "vol": 0.0413, "sharesM": 9015, "dividendYield": 0.4, "beta": 1.16, "pe": 48.2, "eps": 10.46, "founded": 2018, "employees": 143569, "desc": "港灣月亮為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "COB1", "name": "CobaltMarble", "zh": "高峰花崗", "sector": "航太國防", "sectorEn": "Aerospace", "price": 133.18, "vol": 0.0297, "sharesM": 4013, "dividendYield": 3.1, "beta": 1.42, "pe": 79.3, "eps": 1.68, "founded": 2010, "employees": 143843, "desc": "高峰花崗為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "ORC1", "name": "OrchidHorn", "zh": "雪松鱗片", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1364.88, "vol": 0.0322, "sharesM": 8247, "dividendYield": 0, "beta": 1.31, "pe": 9.5, "eps": 143.67, "founded": 1990, "employees": 129430, "desc": "雪松鱗片為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "CORA", "name": "CoralFarm", "zh": "絲絨海洋", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1071.65, "vol": 0.0187, "sharesM": 1309, "dividendYield": 4.2, "beta": 0.84, "pe": 62.8, "eps": 17.06, "founded": 2009, "employees": 139429, "desc": "絲絨海洋為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PIX1", "name": "PixelCloud", "zh": "水晶雲端", "sector": "機器人", "sectorEn": "Robotics", "price": 735.13, "vol": 0.0406, "sharesM": 9434, "dividendYield": 0, "beta": 1.53, "pe": 7.5, "eps": 98.02, "founded": 2018, "employees": 143390, "desc": "水晶雲端為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "SCA1", "name": "ScarletDynamics", "zh": "鋼鐵動力", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1300.0, "vol": 0.0376, "sharesM": 9410, "dividendYield": 3.1, "beta": 1.75, "pe": 29.3, "eps": 44.37, "founded": 1999, "employees": 42330, "desc": "鋼鐵動力為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "FLU2", "name": "FluxNetworks", "zh": "漂流網路", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1358.42, "vol": 0.0528, "sharesM": 8461, "dividendYield": 3.1, "beta": 1.3, "pe": 42.0, "eps": 32.34, "founded": 2002, "employees": 8372, "desc": "漂流網路為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "HAR1", "name": "HarborPhoton", "zh": "軌道電路", "sector": "農業科技", "sectorEn": "AgriTech", "price": 77.27, "vol": 0.0529, "sharesM": 3672, "dividendYield": 4.2, "beta": 1.26, "pe": 15.9, "eps": 4.86, "founded": 2016, "employees": 29809, "desc": "軌道電路為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "AQU3", "name": "AquilaWood", "zh": "船底葉片", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 248.67, "vol": 0.0476, "sharesM": 8614, "dividendYield": 2.4, "beta": 1.73, "pe": 24.4, "eps": 10.19, "founded": 2024, "employees": 48507, "desc": "船底葉片為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "OPT1", "name": "OptiScale", "zh": "極致貝殼", "sector": "半導體", "sectorEn": "Semiconductors", "price": 1080.09, "vol": 0.0237, "sharesM": 5872, "dividendYield": 1.2, "beta": 1.34, "pe": 70.0, "eps": 15.43, "founded": 2022, "employees": 90274, "desc": "極致貝殼為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "NEB2", "name": "NebulaRiver", "zh": "港灣湖泊", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 32.96, "vol": 0.0122, "sharesM": 3001, "dividendYield": 0, "beta": 1.39, "pe": 47.3, "eps": 0.7, "founded": 1981, "employees": 127614, "desc": "港灣湖泊為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "OPT2", "name": "OptiBio", "zh": "極致生物", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1115.09, "vol": 0.0119, "sharesM": 2062, "dividendYield": 0, "beta": 2.07, "pe": 67.0, "eps": 16.64, "founded": 1981, "employees": 95292, "desc": "極致生物為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "SCA2", "name": "ScarletSystems", "zh": "鋼鐵系統", "sector": "生技醫療", "sectorEn": "Biotech", "price": 420.63, "vol": 0.0226, "sharesM": 3065, "dividendYield": 0, "beta": 1.69, "pe": 56.3, "eps": 7.47, "founded": 2018, "employees": 88159, "desc": "鋼鐵系統為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "NOR1", "name": "NormaSystems", "zh": "躍升系統", "sector": "綠能", "sectorEn": "Clean Energy", "price": 967.84, "vol": 0.0416, "sharesM": 8244, "dividendYield": 4.2, "beta": 0.44, "pe": 50.2, "eps": 19.28, "founded": 2019, "employees": 93977, "desc": "躍升系統為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "NEB3", "name": "NebulaByte", "zh": "港灣晶片", "sector": "金融科技", "sectorEn": "Fintech", "price": 337.09, "vol": 0.0203, "sharesM": 2092, "dividendYield": 0, "beta": 1.71, "pe": 80.5, "eps": 4.19, "founded": 2004, "employees": 131115, "desc": "港灣晶片為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "CRY1", "name": "CrystalSky", "zh": "蘭花星辰", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1079.15, "vol": 0.0329, "sharesM": 7698, "dividendYield": 0, "beta": 0.71, "pe": 57.6, "eps": 18.74, "founded": 1992, "employees": 40637, "desc": "蘭花星辰為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "WAVE", "name": "WaveGate", "zh": "鍛造港口", "sector": "電商零售", "sectorEn": "E-commerce", "price": 770.33, "vol": 0.0241, "sharesM": 124, "dividendYield": 0.4, "beta": 0.69, "pe": 18.4, "eps": 41.87, "founded": 1986, "employees": 117038, "desc": "鍛造港口為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "VEL2", "name": "VelvetPixel", "zh": "金色位元", "sector": "航太國防", "sectorEn": "Aerospace", "price": 538.34, "vol": 0.0509, "sharesM": 1765, "dividendYield": 2.4, "beta": 1.97, "pe": 64.4, "eps": 8.36, "founded": 2001, "employees": 34099, "desc": "金色位元為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "DRA1", "name": "DragonVision", "zh": "竹林音訊", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1210.38, "vol": 0.0527, "sharesM": 4516, "dividendYield": 2.4, "beta": 0.39, "pe": 42.2, "eps": 28.68, "founded": 1983, "employees": 68394, "desc": "竹林音訊為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "SIL1", "name": "SilverScale", "zh": "數據貝殼", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 384.49, "vol": 0.0402, "sharesM": 4736, "dividendYield": 0.4, "beta": 1.54, "pe": 75.1, "eps": 5.12, "founded": 2012, "employees": 20736, "desc": "數據貝殼為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PRI1", "name": "PrimePixel", "zh": "波動位元", "sector": "機器人", "sectorEn": "Robotics", "price": 861.79, "vol": 0.0123, "sharesM": 4583, "dividendYield": 0, "beta": 1.44, "pe": 74.6, "eps": 11.55, "founded": 2010, "employees": 111330, "desc": "波動位元為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "SUM3", "name": "SummitNest", "zh": "太陽鍛造", "sector": "資安", "sectorEn": "Cybersecurity", "price": 17.45, "vol": 0.0377, "sharesM": 2044, "dividendYield": 0, "beta": 1.04, "pe": 54.7, "eps": 0.32, "founded": 1986, "employees": 130698, "desc": "太陽鍛造為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "MAC1", "name": "MacroSystems", "zh": "頂點系統", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1433.84, "vol": 0.0188, "sharesM": 461, "dividendYield": 0.4, "beta": 2.02, "pe": 26.5, "eps": 54.11, "founded": 2023, "employees": 22932, "desc": "頂點系統為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "AMBE", "name": "AmberFoods", "zh": "銀色食品", "sector": "農業科技", "sectorEn": "AgriTech", "price": 126.95, "vol": 0.0475, "sharesM": 8664, "dividendYield": 1.8, "beta": 1.56, "pe": 26.8, "eps": 4.74, "founded": 1996, "employees": 35400, "desc": "銀色食品為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "MEN1", "name": "MensaQuartz", "zh": "飛馳燧石", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 729.23, "vol": 0.0503, "sharesM": 2025, "dividendYield": 0, "beta": 1.39, "pe": 52.9, "eps": 13.79, "founded": 2010, "employees": 146182, "desc": "飛馳燧石為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "LUN2", "name": "LunarNetworks", "zh": "虎躍網路", "sector": "半導體", "sectorEn": "Semiconductors", "price": 449.51, "vol": 0.0456, "sharesM": 8179, "dividendYield": 0.8, "beta": 1.56, "pe": 25.3, "eps": 17.77, "founded": 1992, "employees": 88663, "desc": "虎躍網路為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "QUE1", "name": "QuestAudio", "zh": "獵戶光子", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 365.55, "vol": 0.0457, "sharesM": 4021, "dividendYield": 1.2, "beta": 0.81, "pe": 26.9, "eps": 13.59, "founded": 1988, "employees": 51539, "desc": "獵戶光子為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "ORC2", "name": "OrchidRiver", "zh": "雪松湖泊", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1217.25, "vol": 0.0267, "sharesM": 3440, "dividendYield": 0.4, "beta": 2.14, "pe": 33.8, "eps": 36.01, "founded": 2015, "employees": 110917, "desc": "雪松湖泊為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PAV1", "name": "PavoLink", "zh": "船帆橋樑", "sector": "生技醫療", "sectorEn": "Biotech", "price": 304.43, "vol": 0.0178, "sharesM": 1193, "dividendYield": 1.8, "beta": 1.13, "pe": 53.6, "eps": 5.68, "founded": 2012, "employees": 99779, "desc": "船帆橋樑為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "HYD2", "name": "HydraEnergy", "zh": "天貓能源", "sector": "綠能", "sectorEn": "Clean Energy", "price": 426.38, "vol": 0.0433, "sharesM": 971, "dividendYield": 1.2, "beta": 2.04, "pe": 69.3, "eps": 6.15, "founded": 1999, "employees": 92915, "desc": "天貓能源為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "NEUR", "name": "NeuroWood", "zh": "水力葉片", "sector": "金融科技", "sectorEn": "Fintech", "price": 114.95, "vol": 0.0476, "sharesM": 2879, "dividendYield": 0, "beta": 1.09, "pe": 53.3, "eps": 2.16, "founded": 1993, "employees": 140760, "desc": "水力葉片為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "NEU1", "name": "NeuroOpal", "zh": "水力黃玉", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1058.15, "vol": 0.0289, "sharesM": 986, "dividendYield": 0.8, "beta": 1.17, "pe": 75.2, "eps": 14.07, "founded": 1990, "employees": 107403, "desc": "水力黃玉為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "APEX", "name": "ApexHealth", "zh": "脈衝健康", "sector": "電商零售", "sectorEn": "E-commerce", "price": 92.67, "vol": 0.0228, "sharesM": 2930, "dividendYield": 0, "beta": 0.71, "pe": 46.3, "eps": 2.0, "founded": 1985, "employees": 33790, "desc": "脈衝健康為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "LYR1", "name": "LyraTek", "zh": "孔雀科技", "sector": "航太國防", "sectorEn": "Aerospace", "price": 670.42, "vol": 0.0453, "sharesM": 6992, "dividendYield": 0.8, "beta": 1.45, "pe": 79.7, "eps": 8.41, "founded": 1992, "employees": 143438, "desc": "孔雀科技為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "VEL3", "name": "VelvetFlint", "zh": "金色板岩", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1243.73, "vol": 0.0237, "sharesM": 6865, "dividendYield": 0.8, "beta": 0.71, "pe": 51.3, "eps": 24.24, "founded": 1986, "employees": 11528, "desc": "金色板岩為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "PHO2", "name": "PhoenixRobotics", "zh": "珊瑚機器人", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 583.2, "vol": 0.0173, "sharesM": 2884, "dividendYield": 0.4, "beta": 0.84, "pe": 8.2, "eps": 71.12, "founded": 2016, "employees": 138474, "desc": "珊瑚機器人為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PHO3", "name": "PhoenixLabs", "zh": "珊瑚實驗室", "sector": "機器人", "sectorEn": "Robotics", "price": 90.17, "vol": 0.0261, "sharesM": 6098, "dividendYield": 2.4, "beta": 0.9, "pe": 38.0, "eps": 2.37, "founded": 1993, "employees": 5869, "desc": "珊瑚實驗室為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "CEDA", "name": "CedarQuartz", "zh": "靛藍燧石", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1211.2, "vol": 0.0344, "sharesM": 86, "dividendYield": 0, "beta": 0.5, "pe": 35.6, "eps": 34.02, "founded": 2008, "employees": 112704, "desc": "靛藍燧石為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "NEB4", "name": "NebulaQuartz", "zh": "港灣燧石", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 566.16, "vol": 0.0335, "sharesM": 8253, "dividendYield": 0.8, "beta": 0.57, "pe": 48.5, "eps": 11.67, "founded": 2012, "employees": 35804, "desc": "港灣燧石為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "DRA2", "name": "DragonHorn", "zh": "竹林鱗片", "sector": "農業科技", "sectorEn": "AgriTech", "price": 86.87, "vol": 0.0299, "sharesM": 2208, "dividendYield": 0.4, "beta": 1.68, "pe": 32.1, "eps": 2.71, "founded": 2016, "employees": 22167, "desc": "竹林鱗片為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "INDI", "name": "IndigoQuartz", "zh": "青銅燧石", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 914.16, "vol": 0.0326, "sharesM": 7866, "dividendYield": 4.2, "beta": 1.83, "pe": 50.8, "eps": 18.0, "founded": 2000, "employees": 76648, "desc": "青銅燧石為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "JADE", "name": "JadeAudio", "zh": "迴聲光子", "sector": "半導體", "sectorEn": "Semiconductors", "price": 895.42, "vol": 0.0218, "sharesM": 6700, "dividendYield": 0.4, "beta": 2.2, "pe": 55.0, "eps": 16.28, "founded": 1988, "employees": 3945, "desc": "迴聲光子為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "VERT", "name": "VertexVector", "zh": "鈷藍核心", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 1170.74, "vol": 0.0224, "sharesM": 1216, "dividendYield": 0.4, "beta": 1.87, "pe": 27.5, "eps": 42.57, "founded": 2000, "employees": 98165, "desc": "鈷藍核心為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "PAC1", "name": "PacificWood", "zh": "極光葉片", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 654.2, "vol": 0.0218, "sharesM": 6659, "dividendYield": 1.8, "beta": 1.68, "pe": 37.3, "eps": 17.54, "founded": 2000, "employees": 139850, "desc": "極光葉片為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "DRIF", "name": "DriftCloud", "zh": "地圖雲端", "sector": "生技醫療", "sectorEn": "Biotech", "price": 1327.74, "vol": 0.0152, "sharesM": 8852, "dividendYield": 0.8, "beta": 1.65, "pe": 46.7, "eps": 28.43, "founded": 1995, "employees": 66772, "desc": "地圖雲端為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "JAD1", "name": "JadeLeaf", "zh": "迴聲翅膀", "sector": "綠能", "sectorEn": "Clean Energy", "price": 392.24, "vol": 0.0233, "sharesM": 8317, "dividendYield": 1.8, "beta": 1.07, "pe": 82.9, "eps": 4.73, "founded": 2000, "employees": 120606, "desc": "迴聲翅膀為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "VEL4", "name": "VelaVision", "zh": "矩尺音訊", "sector": "金融科技", "sectorEn": "Fintech", "price": 972.74, "vol": 0.0385, "sharesM": 2675, "dividendYield": 0, "beta": 1.77, "pe": 65.7, "eps": 14.81, "founded": 2024, "employees": 142980, "desc": "矩尺音訊為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "VEL5", "name": "VelvetLake", "zh": "金色海灣", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 710.71, "vol": 0.0382, "sharesM": 9640, "dividendYield": 1.8, "beta": 0.91, "pe": 76.4, "eps": 9.3, "founded": 2002, "employees": 3434, "desc": "金色海灣為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "LOTU", "name": "LotusOcean", "zh": "像素天空", "sector": "電商零售", "sectorEn": "E-commerce", "price": 358.54, "vol": 0.0379, "sharesM": 9223, "dividendYield": 0, "beta": 1.53, "pe": 67.2, "eps": 5.34, "founded": 1991, "employees": 12970, "desc": "像素天空為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ORB4", "name": "OrbitDynamics", "zh": "龍騰動力", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1395.98, "vol": 0.0178, "sharesM": 7161, "dividendYield": 0, "beta": 0.57, "pe": 43.6, "eps": 32.02, "founded": 1990, "employees": 116232, "desc": "龍騰動力為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "LUN3", "name": "LunarSystems", "zh": "虎躍系統", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 126.28, "vol": 0.0103, "sharesM": 4035, "dividendYield": 0.8, "beta": 0.56, "pe": 11.6, "eps": 10.89, "founded": 2005, "employees": 56746, "desc": "虎躍系統為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "LYR2", "name": "LyraSky", "zh": "孔雀星辰", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 93.31, "vol": 0.0219, "sharesM": 6028, "dividendYield": 0.8, "beta": 0.95, "pe": 54.5, "eps": 1.71, "founded": 1979, "employees": 122368, "desc": "孔雀星辰為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "LOT1", "name": "LotusIndustries", "zh": "像素工業", "sector": "機器人", "sectorEn": "Robotics", "price": 1343.03, "vol": 0.0425, "sharesM": 7771, "dividendYield": 0.8, "beta": 1.3, "pe": 74.6, "eps": 18.0, "founded": 1990, "employees": 128736, "desc": "像素工業為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "COR2", "name": "CoralVision", "zh": "絲絨音訊", "sector": "資安", "sectorEn": "Cybersecurity", "price": 734.91, "vol": 0.0275, "sharesM": 2604, "dividendYield": 0.4, "beta": 0.36, "pe": 30.4, "eps": 24.17, "founded": 2003, "employees": 75219, "desc": "絲絨音訊為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "VEL6", "name": "VelaHorn", "zh": "矩尺鱗片", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 8.27, "vol": 0.0397, "sharesM": 5421, "dividendYield": 4.2, "beta": 1.69, "pe": 74.4, "eps": 0.11, "founded": 2001, "employees": 53277, "desc": "矩尺鱗片為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "BLOO", "name": "BloomCell", "zh": "天琴基因", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1125.21, "vol": 0.0389, "sharesM": 105, "dividendYield": 0, "beta": 1.37, "pe": 44.1, "eps": 25.51, "founded": 1991, "employees": 89526, "desc": "天琴基因為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "CRY2", "name": "CrystalVector", "zh": "蘭花核心", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 552.32, "vol": 0.0418, "sharesM": 5373, "dividendYield": 4.2, "beta": 1.14, "pe": 77.4, "eps": 7.14, "founded": 2011, "employees": 3372, "desc": "蘭花核心為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "DATA", "name": "DataMotors", "zh": "航空汽車", "sector": "半導體", "sectorEn": "Semiconductors", "price": 568.43, "vol": 0.0137, "sharesM": 3258, "dividendYield": 0.8, "beta": 1.7, "pe": 50.5, "eps": 11.26, "founded": 2011, "employees": 143371, "desc": "航空汽車為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PRI2", "name": "PrimeAero", "zh": "波動航太", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 417.36, "vol": 0.0278, "sharesM": 4439, "dividendYield": 4.2, "beta": 0.51, "pe": 18.2, "eps": 22.93, "founded": 2011, "employees": 60315, "desc": "波動航太為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "THE1", "name": "ThermoOpal", "zh": "超能黃玉", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1058.73, "vol": 0.0217, "sharesM": 3886, "dividendYield": 3.1, "beta": 0.73, "pe": 18.3, "eps": 57.85, "founded": 2005, "employees": 25493, "desc": "超能黃玉為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "MIC2", "name": "MicroCircuit", "zh": "首選矩陣", "sector": "生技醫療", "sectorEn": "Biotech", "price": 479.79, "vol": 0.0439, "sharesM": 2217, "dividendYield": 0.8, "beta": 1.72, "pe": 46.5, "eps": 10.32, "founded": 1981, "employees": 141311, "desc": "首選矩陣為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "LOT2", "name": "LotusHorn", "zh": "像素鱗片", "sector": "綠能", "sectorEn": "Clean Energy", "price": 640.19, "vol": 0.0469, "sharesM": 4885, "dividendYield": 3.1, "beta": 1.26, "pe": 85.9, "eps": 7.45, "founded": 2018, "employees": 31649, "desc": "像素鱗片為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "SIL2", "name": "SilverWare", "zh": "數據連結", "sector": "金融科技", "sectorEn": "Fintech", "price": 1112.42, "vol": 0.0498, "sharesM": 9193, "dividendYield": 0.8, "beta": 2.35, "pe": 57.7, "eps": 19.28, "founded": 1983, "employees": 20226, "desc": "數據連結為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "APE1", "name": "ApexGene", "zh": "脈衝農場", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 701.52, "vol": 0.0479, "sharesM": 9361, "dividendYield": 2.4, "beta": 1.5, "pe": 42.5, "eps": 16.51, "founded": 1989, "employees": 116692, "desc": "脈衝農場為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "BIOS", "name": "BioSun", "zh": "熱力山峰", "sector": "電商零售", "sectorEn": "E-commerce", "price": 167.92, "vol": 0.0467, "sharesM": 4748, "dividendYield": 0.4, "beta": 1.13, "pe": 10.0, "eps": 16.79, "founded": 1992, "employees": 34035, "desc": "熱力山峰為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "AST3", "name": "AstraSystems", "zh": "太空系統", "sector": "航太國防", "sectorEn": "Aerospace", "price": 178.56, "vol": 0.0306, "sharesM": 7912, "dividendYield": 1.8, "beta": 2.0, "pe": 15.5, "eps": 11.52, "founded": 2004, "employees": 8410, "desc": "太空系統為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PHO4", "name": "PhoenixWare", "zh": "珊瑚連結", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 31.24, "vol": 0.0236, "sharesM": 6842, "dividendYield": 3.1, "beta": 1.0, "pe": 78.2, "eps": 0.4, "founded": 2023, "employees": 76056, "desc": "珊瑚連結為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "HAR2", "name": "HarborOcean", "zh": "軌道天空", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 144.0, "vol": 0.045, "sharesM": 2176, "dividendYield": 0.4, "beta": 1.94, "pe": 58.4, "eps": 2.47, "founded": 2007, "employees": 109910, "desc": "軌道天空為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "MAPL", "name": "MapleForge", "zh": "琥珀心智", "sector": "機器人", "sectorEn": "Robotics", "price": 1321.53, "vol": 0.025, "sharesM": 2455, "dividendYield": 0, "beta": 1.39, "pe": 10.1, "eps": 130.84, "founded": 1985, "employees": 113648, "desc": "琥珀心智為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "JAD2", "name": "JadeSky", "zh": "迴聲星辰", "sector": "資安", "sectorEn": "Cybersecurity", "price": 344.29, "vol": 0.0426, "sharesM": 3185, "dividendYield": 4.2, "beta": 1.47, "pe": 80.7, "eps": 4.27, "founded": 2014, "employees": 7489, "desc": "迴聲星辰為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "LUN4", "name": "LunarRobotics", "zh": "虎躍機器人", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1157.27, "vol": 0.0348, "sharesM": 3162, "dividendYield": 0.8, "beta": 1.02, "pe": 48.9, "eps": 23.67, "founded": 1991, "employees": 74259, "desc": "虎躍機器人為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "TIG1", "name": "TigerPeak", "zh": "楓葉河流", "sector": "農業科技", "sectorEn": "AgriTech", "price": 973.04, "vol": 0.0424, "sharesM": 5255, "dividendYield": 0.4, "beta": 1.95, "pe": 17.2, "eps": 56.57, "founded": 2010, "employees": 11593, "desc": "楓葉河流為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "COR3", "name": "CoralMoon", "zh": "絲絨太陽", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 1081.63, "vol": 0.0444, "sharesM": 9083, "dividendYield": 2.4, "beta": 0.99, "pe": 81.1, "eps": 13.34, "founded": 1982, "employees": 57202, "desc": "絲絨太陽為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "GOL1", "name": "GoldenBay", "zh": "雲端島嶼", "sector": "半導體", "sectorEn": "Semiconductors", "price": 504.51, "vol": 0.0254, "sharesM": 7152, "dividendYield": 0, "beta": 0.85, "pe": 79.5, "eps": 6.35, "founded": 1980, "employees": 146396, "desc": "雲端島嶼為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "LUN5", "name": "LunarDynamics", "zh": "虎躍動力", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 456.23, "vol": 0.0406, "sharesM": 7241, "dividendYield": 3.1, "beta": 0.9, "pe": 68.2, "eps": 6.69, "founded": 2019, "employees": 40929, "desc": "虎躍動力為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "DRI1", "name": "DriftSystems", "zh": "地圖系統", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 472.29, "vol": 0.0383, "sharesM": 7311, "dividendYield": 0.4, "beta": 1.33, "pe": 38.2, "eps": 12.36, "founded": 1986, "employees": 45102, "desc": "地圖系統為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "CARI", "name": "CarinaLeaf", "zh": "繪架翅膀", "sector": "生技醫療", "sectorEn": "Biotech", "price": 800.45, "vol": 0.0468, "sharesM": 6921, "dividendYield": 0.8, "beta": 1.17, "pe": 38.1, "eps": 21.01, "founded": 1988, "employees": 110068, "desc": "繪架翅膀為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "LOT3", "name": "LotusPearl", "zh": "像素紅寶", "sector": "綠能", "sectorEn": "Clean Energy", "price": 128.08, "vol": 0.0492, "sharesM": 4370, "dividendYield": 0.4, "beta": 2.2, "pe": 16.2, "eps": 7.91, "founded": 1995, "employees": 6000, "desc": "像素紅寶為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "CYG1", "name": "CygnusLake", "zh": "烏鴉海灣", "sector": "金融科技", "sectorEn": "Fintech", "price": 732.53, "vol": 0.0537, "sharesM": 8363, "dividendYield": 4.2, "beta": 1.77, "pe": 75.1, "eps": 9.75, "founded": 2000, "employees": 10428, "desc": "烏鴉海灣為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "VEG2", "name": "VegaFoods", "zh": "長蛇食品", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 424.95, "vol": 0.0345, "sharesM": 5864, "dividendYield": 0.4, "beta": 2.16, "pe": 55.8, "eps": 7.62, "founded": 1996, "employees": 100494, "desc": "長蛇食品為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "MEN2", "name": "MensaCell", "zh": "飛馳基因", "sector": "電商零售", "sectorEn": "E-commerce", "price": 288.97, "vol": 0.0445, "sharesM": 5940, "dividendYield": 0.8, "beta": 1.55, "pe": 21.2, "eps": 13.63, "founded": 1994, "employees": 55222, "desc": "飛馳基因為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "COR4", "name": "CoralFin", "zh": "絲絨獸角", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1274.86, "vol": 0.0444, "sharesM": 3489, "dividendYield": 0.8, "beta": 0.62, "pe": 23.3, "eps": 54.72, "founded": 1987, "employees": 146519, "desc": "絲絨獸角為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "MAC2", "name": "MacroVision", "zh": "頂點音訊", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 664.31, "vol": 0.0386, "sharesM": 2157, "dividendYield": 0, "beta": 1.91, "pe": 74.6, "eps": 8.9, "founded": 2000, "employees": 30134, "desc": "頂點音訊為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "VEG3", "name": "VegaGames", "zh": "長蛇遊戲", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1054.66, "vol": 0.0172, "sharesM": 2862, "dividendYield": 1.8, "beta": 0.39, "pe": 84.9, "eps": 12.42, "founded": 1992, "employees": 111366, "desc": "長蛇遊戲為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "FOR4", "name": "ForgeLeaf", "zh": "織女翅膀", "sector": "機器人", "sectorEn": "Robotics", "price": 1442.07, "vol": 0.0475, "sharesM": 8296, "dividendYield": 3.1, "beta": 1.35, "pe": 78.3, "eps": 18.42, "founded": 2007, "employees": 9646, "desc": "織女翅膀為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "PIX2", "name": "PixelMind", "zh": "水晶感知", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1130.65, "vol": 0.0288, "sharesM": 6852, "dividendYield": 0, "beta": 0.84, "pe": 14.5, "eps": 77.98, "founded": 2003, "employees": 55316, "desc": "水晶感知為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "DRI2", "name": "DriftRiver", "zh": "地圖湖泊", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 578.16, "vol": 0.0422, "sharesM": 516, "dividendYield": 1.8, "beta": 2.02, "pe": 19.2, "eps": 30.11, "founded": 2015, "employees": 33431, "desc": "地圖湖泊為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "MEN3", "name": "MensaNetworks", "zh": "飛馳網路", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1310.23, "vol": 0.0305, "sharesM": 6300, "dividendYield": 4.2, "beta": 2.16, "pe": 77.7, "eps": 16.86, "founded": 2012, "employees": 33759, "desc": "飛馳網路為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "QUE2", "name": "QuestMotors", "zh": "獵戶汽車", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 520.01, "vol": 0.0182, "sharesM": 911, "dividendYield": 0, "beta": 1.72, "pe": 78.2, "eps": 6.65, "founded": 1987, "employees": 54301, "desc": "獵戶汽車為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ECHO", "name": "EchoPeak", "zh": "月光河流", "sector": "半導體", "sectorEn": "Semiconductors", "price": 830.67, "vol": 0.0287, "sharesM": 8616, "dividendYield": 1.8, "beta": 1.84, "pe": 7.1, "eps": 117.0, "founded": 1999, "employees": 141945, "desc": "月光河流為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PUL4", "name": "PulseHub", "zh": "綻放巢穴", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 528.73, "vol": 0.0405, "sharesM": 5720, "dividendYield": 0, "beta": 0.67, "pe": 75.7, "eps": 6.98, "founded": 2013, "employees": 64597, "desc": "綻放巢穴為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "ORI1", "name": "OrionCloud", "zh": "天鷹雲端", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 566.94, "vol": 0.0372, "sharesM": 2023, "dividendYield": 2.4, "beta": 0.95, "pe": 53.1, "eps": 10.68, "founded": 2011, "employees": 147073, "desc": "天鷹雲端為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "ORI2", "name": "OrionBio", "zh": "天鷹生物", "sector": "生技醫療", "sectorEn": "Biotech", "price": 885.87, "vol": 0.0485, "sharesM": 653, "dividendYield": 0, "beta": 1.01, "pe": 6.1, "eps": 145.22, "founded": 2009, "employees": 11642, "desc": "天鷹生物為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "PIX3", "name": "PixelMotors", "zh": "水晶汽車", "sector": "綠能", "sectorEn": "Clean Energy", "price": 536.07, "vol": 0.0548, "sharesM": 2156, "dividendYield": 0.4, "beta": 2.3, "pe": 62.7, "eps": 8.55, "founded": 1991, "employees": 60887, "desc": "水晶汽車為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "BRON", "name": "BronzeSlate", "zh": "神經大理", "sector": "金融科技", "sectorEn": "Fintech", "price": 921.65, "vol": 0.0544, "sharesM": 4622, "dividendYield": 0, "beta": 1.9, "pe": 38.0, "eps": 24.25, "founded": 2011, "employees": 139003, "desc": "神經大理為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "MEN4", "name": "MensaScale", "zh": "飛馳貝殼", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 406.71, "vol": 0.0442, "sharesM": 4412, "dividendYield": 1.2, "beta": 1.24, "pe": 38.3, "eps": 10.62, "founded": 2018, "employees": 81004, "desc": "飛馳貝殼為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "SPA1", "name": "SparkBridge", "zh": "探索門戶", "sector": "電商零售", "sectorEn": "E-commerce", "price": 161.98, "vol": 0.039, "sharesM": 6525, "dividendYield": 1.2, "beta": 1.3, "pe": 79.5, "eps": 2.04, "founded": 2012, "employees": 91362, "desc": "探索門戶為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ORI3", "name": "OrionStone", "zh": "天鷹木材", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1443.58, "vol": 0.0287, "sharesM": 4644, "dividendYield": 0, "beta": 2.2, "pe": 20.6, "eps": 70.08, "founded": 2021, "employees": 85181, "desc": "天鷹木材為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "CED1", "name": "CedarFoods", "zh": "靛藍食品", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 698.38, "vol": 0.0212, "sharesM": 2608, "dividendYield": 0, "beta": 0.84, "pe": 62.8, "eps": 11.12, "founded": 1984, "employees": 12411, "desc": "靛藍食品為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "HYP1", "name": "HyperVector", "zh": "核心核心", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 715.66, "vol": 0.0263, "sharesM": 4218, "dividendYield": 4.2, "beta": 0.8, "pe": 45.2, "eps": 15.83, "founded": 1995, "employees": 76088, "desc": "核心核心為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "ORC3", "name": "OrchidBio", "zh": "雪松生物", "sector": "機器人", "sectorEn": "Robotics", "price": 452.31, "vol": 0.0371, "sharesM": 3031, "dividendYield": 3.1, "beta": 2.06, "pe": 69.0, "eps": 6.56, "founded": 2019, "employees": 25661, "desc": "雪松生物為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "CORE", "name": "CoreVision", "zh": "火花音訊", "sector": "資安", "sectorEn": "Cybersecurity", "price": 819.22, "vol": 0.009, "sharesM": 6925, "dividendYield": 3.1, "beta": 1.12, "pe": 86.3, "eps": 9.49, "founded": 2011, "employees": 101798, "desc": "火花音訊為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "AQU4", "name": "AquilaVector", "zh": "船底核心", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1274.63, "vol": 0.0508, "sharesM": 4323, "dividendYield": 0, "beta": 2.13, "pe": 43.3, "eps": 29.44, "founded": 2004, "employees": 9475, "desc": "船底核心為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "NEB5", "name": "NebulaEnergy", "zh": "港灣能源", "sector": "農業科技", "sectorEn": "AgriTech", "price": 305.47, "vol": 0.0149, "sharesM": 2746, "dividendYield": 3.1, "beta": 0.94, "pe": 73.2, "eps": 4.17, "founded": 2019, "employees": 63653, "desc": "港灣能源為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "SIL3", "name": "SilverMoon", "zh": "數據太陽", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 170.88, "vol": 0.0276, "sharesM": 9535, "dividendYield": 3.1, "beta": 0.71, "pe": 14.4, "eps": 11.87, "founded": 2020, "employees": 133554, "desc": "數據太陽為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ATL1", "name": "AtlasFarm", "zh": "天鵝海洋", "sector": "半導體", "sectorEn": "Semiconductors", "price": 311.76, "vol": 0.0296, "sharesM": 9270, "dividendYield": 3.1, "beta": 0.57, "pe": 42.2, "eps": 7.39, "founded": 1979, "employees": 35304, "desc": "天鵝海洋為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "BLO1", "name": "BloomWorks", "zh": "天琴工坊", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 1129.58, "vol": 0.0177, "sharesM": 3655, "dividendYield": 0, "beta": 1.74, "pe": 36.4, "eps": 31.03, "founded": 2019, "employees": 45528, "desc": "天琴工坊為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "WHI1", "name": "WhiskyRiver", "zh": "太平洋湖泊", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 472.23, "vol": 0.0458, "sharesM": 4807, "dividendYield": 0, "beta": 0.45, "pe": 16.5, "eps": 28.62, "founded": 1999, "employees": 78617, "desc": "太平洋湖泊為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "AURO", "name": "AuroraMarble", "zh": "蓮花花崗", "sector": "生技醫療", "sectorEn": "Biotech", "price": 811.71, "vol": 0.0308, "sharesM": 6431, "dividendYield": 4.2, "beta": 0.7, "pe": 45.7, "eps": 17.76, "founded": 1995, "employees": 83637, "desc": "蓮花花崗為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "GOL2", "name": "GoldenCircuit", "zh": "雲端矩陣", "sector": "綠能", "sectorEn": "Clean Energy", "price": 589.99, "vol": 0.0514, "sharesM": 2332, "dividendYield": 0, "beta": 1.25, "pe": 23.0, "eps": 25.65, "founded": 1989, "employees": 37979, "desc": "雲端矩陣為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "BRO1", "name": "BronzePixel", "zh": "神經位元", "sector": "金融科技", "sectorEn": "Fintech", "price": 411.91, "vol": 0.0414, "sharesM": 1474, "dividendYield": 1.8, "beta": 2.02, "pe": 55.1, "eps": 7.48, "founded": 2009, "employees": 122846, "desc": "神經位元為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "NEU2", "name": "NeuroGene", "zh": "水力農場", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1300.58, "vol": 0.0342, "sharesM": 7828, "dividendYield": 4.2, "beta": 0.82, "pe": 40.4, "eps": 32.19, "founded": 1991, "employees": 102354, "desc": "水力農場為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "ATL2", "name": "AtlasGames", "zh": "天鵝遊戲", "sector": "電商零售", "sectorEn": "E-commerce", "price": 1326.14, "vol": 0.0223, "sharesM": 909, "dividendYield": 0, "beta": 1.8, "pe": 62.9, "eps": 21.08, "founded": 1995, "employees": 59026, "desc": "天鵝遊戲為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "NEU3", "name": "NeuroVector", "zh": "水力核心", "sector": "航太國防", "sectorEn": "Aerospace", "price": 622.99, "vol": 0.0136, "sharesM": 1822, "dividendYield": 0.8, "beta": 0.72, "pe": 58.3, "eps": 10.69, "founded": 1982, "employees": 129817, "desc": "水力核心為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "CYG2", "name": "CygnusGarnet", "zh": "烏鴉石英", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1435.22, "vol": 0.0208, "sharesM": 3038, "dividendYield": 3.1, "beta": 0.66, "pe": 85.4, "eps": 16.81, "founded": 2015, "employees": 77958, "desc": "烏鴉石英為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "COB2", "name": "CobaltWood", "zh": "高峰葉片", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1184.45, "vol": 0.0246, "sharesM": 3686, "dividendYield": 4.2, "beta": 1.7, "pe": 53.3, "eps": 22.22, "founded": 1993, "employees": 7051, "desc": "高峰葉片為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "WAV1", "name": "WaveHealth", "zh": "鍛造健康", "sector": "機器人", "sectorEn": "Robotics", "price": 163.79, "vol": 0.0221, "sharesM": 7128, "dividendYield": 0, "beta": 2.06, "pe": 43.8, "eps": 3.74, "founded": 1989, "employees": 126799, "desc": "鍛造健康為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "LUN6", "name": "LunarRiver", "zh": "虎躍湖泊", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1043.65, "vol": 0.0196, "sharesM": 5577, "dividendYield": 3.1, "beta": 1.97, "pe": 41.1, "eps": 25.39, "founded": 2021, "employees": 95910, "desc": "虎躍湖泊為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "ECH1", "name": "EchoByte", "zh": "月光晶片", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 560.58, "vol": 0.0427, "sharesM": 8077, "dividendYield": 3.1, "beta": 1.03, "pe": 66.3, "eps": 8.46, "founded": 2010, "employees": 32614, "desc": "月光晶片為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "FOR5", "name": "FormoSlate", "zh": "巔峰大理", "sector": "農業科技", "sectorEn": "AgriTech", "price": 468.07, "vol": 0.0496, "sharesM": 3528, "dividendYield": 0.8, "beta": 0.88, "pe": 76.3, "eps": 6.13, "founded": 2007, "employees": 74021, "desc": "巔峰大理為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "BRO2", "name": "BronzeIndustries", "zh": "神經工業", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 773.56, "vol": 0.0513, "sharesM": 5997, "dividendYield": 3.1, "beta": 0.93, "pe": 59.0, "eps": 13.11, "founded": 1996, "employees": 16545, "desc": "神經工業為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "WAV2", "name": "WaveAudio", "zh": "鍛造光子", "sector": "半導體", "sectorEn": "Semiconductors", "price": 1233.66, "vol": 0.0423, "sharesM": 5186, "dividendYield": 1.2, "beta": 1.93, "pe": 77.3, "eps": 15.96, "founded": 2019, "employees": 124540, "desc": "鍛造光子為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "NOVA", "name": "NovaAero", "zh": "新星航太", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 1137.13, "vol": 0.0447, "sharesM": 3030, "dividendYield": 0.4, "beta": 0.94, "pe": 81.1, "eps": 14.02, "founded": 1989, "employees": 39844, "desc": "新星航太為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "RETI", "name": "ReticulumTopaz", "zh": "暮光石榴", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1421.31, "vol": 0.0418, "sharesM": 6751, "dividendYield": 0.4, "beta": 1.02, "pe": 16.6, "eps": 85.62, "founded": 2015, "employees": 20321, "desc": "暮光石榴為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "COR5", "name": "CoreVector", "zh": "火花核心", "sector": "生技醫療", "sectorEn": "Biotech", "price": 1020.66, "vol": 0.0318, "sharesM": 5305, "dividendYield": 1.2, "beta": 1.33, "pe": 10.0, "eps": 102.07, "founded": 2005, "employees": 67979, "desc": "火花核心為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "DOR2", "name": "DoradoSoft", "zh": "網罟軟體", "sector": "綠能", "sectorEn": "Clean Energy", "price": 702.05, "vol": 0.0341, "sharesM": 5351, "dividendYield": 0, "beta": 1.69, "pe": 57.8, "eps": 12.15, "founded": 2003, "employees": 116732, "desc": "網罟軟體為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "BAM1", "name": "BambooNetworks", "zh": "瑪瑙網路", "sector": "金融科技", "sectorEn": "Fintech", "price": 629.0, "vol": 0.0117, "sharesM": 1667, "dividendYield": 0, "beta": 2.33, "pe": 26.0, "eps": 24.19, "founded": 2017, "employees": 78878, "desc": "瑪瑙網路為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "ECH2", "name": "EchoBay", "zh": "月光島嶼", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 1109.46, "vol": 0.0166, "sharesM": 1084, "dividendYield": 1.2, "beta": 1.65, "pe": 87.1, "eps": 12.74, "founded": 1995, "employees": 82598, "desc": "月光島嶼為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "VEL7", "name": "VelvetPhoton", "zh": "金色電路", "sector": "電商零售", "sectorEn": "E-commerce", "price": 904.02, "vol": 0.0367, "sharesM": 4322, "dividendYield": 1.2, "beta": 0.95, "pe": 46.7, "eps": 19.36, "founded": 2016, "employees": 26021, "desc": "金色電路為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ECOR", "name": "EcoRobotics", "zh": "光學機器人", "sector": "航太國防", "sectorEn": "Aerospace", "price": 448.88, "vol": 0.0361, "sharesM": 7352, "dividendYield": 1.2, "beta": 0.56, "pe": 86.3, "eps": 5.2, "founded": 1993, "employees": 97407, "desc": "光學機器人為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PICT", "name": "PictorHorn", "zh": "晨曦鱗片", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1150.91, "vol": 0.0291, "sharesM": 5219, "dividendYield": 1.8, "beta": 2.19, "pe": 58.0, "eps": 19.84, "founded": 1993, "employees": 25281, "desc": "晨曦鱗片為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "VEL8", "name": "VelaGate", "zh": "矩尺港口", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 55.64, "vol": 0.0115, "sharesM": 47, "dividendYield": 3.1, "beta": 0.83, "pe": 42.4, "eps": 1.31, "founded": 2012, "employees": 8133, "desc": "矩尺港口為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "NOV1", "name": "NovaHub", "zh": "新星巢穴", "sector": "機器人", "sectorEn": "Robotics", "price": 1327.82, "vol": 0.0282, "sharesM": 4555, "dividendYield": 2.4, "beta": 1.82, "pe": 38.6, "eps": 34.4, "founded": 2007, "employees": 113073, "desc": "新星巢穴為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "DRI3", "name": "DriftGarnet", "zh": "地圖石英", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1146.23, "vol": 0.0447, "sharesM": 2473, "dividendYield": 0, "beta": 0.61, "pe": 49.4, "eps": 23.2, "founded": 1995, "employees": 119740, "desc": "地圖石英為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "MAP1", "name": "MapleMind", "zh": "琥珀感知", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 444.8, "vol": 0.0203, "sharesM": 4687, "dividendYield": 3.1, "beta": 1.44, "pe": 18.4, "eps": 24.17, "founded": 2008, "employees": 92533, "desc": "琥珀感知為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "ORC4", "name": "OrchidIsle", "zh": "雪松石材", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1216.81, "vol": 0.0325, "sharesM": 1643, "dividendYield": 2.4, "beta": 2.05, "pe": 18.6, "eps": 65.42, "founded": 2007, "employees": 3500, "desc": "雪松石材為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "NEB6", "name": "NebulaPearl", "zh": "港灣紅寶", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 1099.93, "vol": 0.0146, "sharesM": 7423, "dividendYield": 0.8, "beta": 0.67, "pe": 53.6, "eps": 20.52, "founded": 2013, "employees": 24339, "desc": "港灣紅寶為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "BRO3", "name": "BronzeOcean", "zh": "神經天空", "sector": "半導體", "sectorEn": "Semiconductors", "price": 734.49, "vol": 0.0498, "sharesM": 1551, "dividendYield": 3.1, "beta": 1.38, "pe": 85.4, "eps": 8.6, "founded": 1998, "employees": 41104, "desc": "神經天空為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PIC1", "name": "PictorFin", "zh": "晨曦獸角", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 802.53, "vol": 0.0107, "sharesM": 4919, "dividendYield": 3.1, "beta": 1.96, "pe": 22.2, "eps": 36.15, "founded": 1978, "employees": 39775, "desc": "晨曦獸角為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "THE2", "name": "ThermoShell", "zh": "超能珍珠", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 398.15, "vol": 0.0221, "sharesM": 5115, "dividendYield": 1.8, "beta": 0.96, "pe": 70.2, "eps": 5.67, "founded": 1994, "employees": 29126, "desc": "超能珍珠為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "NOV2", "name": "NovaFlint", "zh": "新星板岩", "sector": "生技醫療", "sectorEn": "Biotech", "price": 486.75, "vol": 0.0451, "sharesM": 1146, "dividendYield": 0, "beta": 1.26, "pe": 78.3, "eps": 6.22, "founded": 1982, "employees": 7080, "desc": "新星板岩為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "ORI4", "name": "OrionMotors", "zh": "天鷹汽車", "sector": "綠能", "sectorEn": "Clean Energy", "price": 921.36, "vol": 0.0402, "sharesM": 5905, "dividendYield": 0.4, "beta": 0.98, "pe": 54.0, "eps": 17.06, "founded": 1980, "employees": 116821, "desc": "天鷹汽車為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "ORC5", "name": "OrchidTopaz", "zh": "雪松石榴", "sector": "金融科技", "sectorEn": "Fintech", "price": 616.57, "vol": 0.0196, "sharesM": 1681, "dividendYield": 0.8, "beta": 1.26, "pe": 54.4, "eps": 11.33, "founded": 1985, "employees": 57406, "desc": "雪松石榴為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "ECH3", "name": "EchoAudio", "zh": "月光光子", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 408.36, "vol": 0.0415, "sharesM": 3921, "dividendYield": 0, "beta": 0.45, "pe": 52.7, "eps": 7.75, "founded": 2010, "employees": 54326, "desc": "月光光子為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "THE3", "name": "ThermoIsle", "zh": "超能石材", "sector": "電商零售", "sectorEn": "E-commerce", "price": 1334.83, "vol": 0.0176, "sharesM": 5387, "dividendYield": 0, "beta": 1.72, "pe": 6.5, "eps": 205.36, "founded": 2020, "employees": 139677, "desc": "超能石材為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "CYG3", "name": "CygnusFarm", "zh": "烏鴉海洋", "sector": "航太國防", "sectorEn": "Aerospace", "price": 85.36, "vol": 0.016, "sharesM": 8174, "dividendYield": 3.1, "beta": 0.76, "pe": 9.7, "eps": 8.8, "founded": 2002, "employees": 100082, "desc": "烏鴉海洋為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "NEB7", "name": "NebulaPeak", "zh": "港灣河流", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1399.83, "vol": 0.0229, "sharesM": 5454, "dividendYield": 4.2, "beta": 1.51, "pe": 39.3, "eps": 35.62, "founded": 1992, "employees": 116826, "desc": "港灣河流為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "CAR1", "name": "CarinaVision", "zh": "繪架音訊", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1350.11, "vol": 0.0343, "sharesM": 1692, "dividendYield": 1.2, "beta": 1.37, "pe": 49.4, "eps": 27.33, "founded": 1981, "employees": 143197, "desc": "繪架音訊為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "ORC6", "name": "OrchidVector", "zh": "雪松核心", "sector": "機器人", "sectorEn": "Robotics", "price": 1181.01, "vol": 0.0156, "sharesM": 1067, "dividendYield": 3.1, "beta": 1.39, "pe": 38.2, "eps": 30.92, "founded": 2018, "employees": 82778, "desc": "雪松核心為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "SUM4", "name": "SummitStone", "zh": "太陽木材", "sector": "資安", "sectorEn": "Cybersecurity", "price": 534.63, "vol": 0.0155, "sharesM": 5426, "dividendYield": 3.1, "beta": 1.27, "pe": 34.8, "eps": 15.36, "founded": 2003, "employees": 92892, "desc": "太陽木材為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "NOV3", "name": "NovaAudio", "zh": "新星光子", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 554.95, "vol": 0.0123, "sharesM": 9540, "dividendYield": 0.4, "beta": 2.2, "pe": 52.3, "eps": 10.61, "founded": 1985, "employees": 26961, "desc": "新星光子為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "PAV2", "name": "PavoMarble", "zh": "船帆花崗", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1021.94, "vol": 0.0425, "sharesM": 2652, "dividendYield": 2.4, "beta": 1.31, "pe": 87.1, "eps": 11.73, "founded": 1979, "employees": 108034, "desc": "船帆花崗為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "OPT3", "name": "OptiPearl", "zh": "極致紅寶", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 492.97, "vol": 0.05, "sharesM": 2957, "dividendYield": 2.4, "beta": 1.32, "pe": 17.5, "eps": 28.17, "founded": 1982, "employees": 77538, "desc": "極致紅寶為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "AQU5", "name": "AquilaPhoton", "zh": "船底電路", "sector": "半導體", "sectorEn": "Semiconductors", "price": 1105.26, "vol": 0.0092, "sharesM": 4526, "dividendYield": 3.1, "beta": 1.73, "pe": 45.3, "eps": 24.4, "founded": 2018, "employees": 26568, "desc": "船底電路為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "MAP2", "name": "MapleFoods", "zh": "琥珀食品", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 171.33, "vol": 0.0127, "sharesM": 8083, "dividendYield": 1.8, "beta": 1.62, "pe": 44.5, "eps": 3.85, "founded": 2007, "employees": 120647, "desc": "琥珀食品為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "PUL5", "name": "PulseOcean", "zh": "綻放天空", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1269.67, "vol": 0.0336, "sharesM": 5317, "dividendYield": 0.8, "beta": 1.72, "pe": 67.2, "eps": 18.89, "founded": 1980, "employees": 50938, "desc": "綻放天空為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "DRI4", "name": "DriftPhoton", "zh": "地圖電路", "sector": "生技醫療", "sectorEn": "Biotech", "price": 430.42, "vol": 0.033, "sharesM": 7988, "dividendYield": 1.8, "beta": 1.75, "pe": 86.9, "eps": 4.95, "founded": 1990, "employees": 38436, "desc": "地圖電路為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
    {"symbol": "PAC2", "name": "PacificPixel", "zh": "極光位元", "sector": "綠能", "sectorEn": "Clean Energy", "price": 212.8, "vol": 0.0307, "sharesM": 8227, "dividendYield": 1.8, "beta": 1.33, "pe": 61.8, "eps": 3.44, "founded": 1997, "employees": 82534, "desc": "極光位元為虛構綠能公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "RET1", "name": "ReticulumTek", "zh": "暮光科技", "sector": "金融科技", "sectorEn": "Fintech", "price": 75.6, "vol": 0.0398, "sharesM": 5034, "dividendYield": 0, "beta": 1.98, "pe": 6.2, "eps": 12.19, "founded": 1980, "employees": 58436, "desc": "暮光科技為虛構金融科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "HYD3", "name": "HydraStone", "zh": "天貓木材", "sector": "雲端服務", "sectorEn": "Cloud Services", "price": 244.4, "vol": 0.0422, "sharesM": 1167, "dividendYield": 1.2, "beta": 2.24, "pe": 86.4, "eps": 2.83, "founded": 2003, "employees": 61260, "desc": "天貓木材為虛構雲端服務公司，專注於永續技術（模擬資料）。"},
    {"symbol": "MAC3", "name": "MacroAudio", "zh": "頂點光子", "sector": "電商零售", "sectorEn": "E-commerce", "price": 386.65, "vol": 0.0367, "sharesM": 976, "dividendYield": 4.2, "beta": 1.18, "pe": 75.7, "eps": 5.11, "founded": 2009, "employees": 135987, "desc": "頂點光子為虛構電商零售公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ORB5", "name": "OrbitRuby", "zh": "龍騰蛋白", "sector": "航太國防", "sectorEn": "Aerospace", "price": 1060.39, "vol": 0.018, "sharesM": 2163, "dividendYield": 4.2, "beta": 0.51, "pe": 75.1, "eps": 14.12, "founded": 1978, "employees": 26167, "desc": "龍騰蛋白為虛構航太國防公司，專注於產品研發（模擬資料）。"},
    {"symbol": "THE4", "name": "ThermoRuby", "zh": "超能蛋白", "sector": "食品飲料", "sectorEn": "Food & Beverage", "price": 1398.97, "vol": 0.0094, "sharesM": 537, "dividendYield": 1.8, "beta": 0.45, "pe": 71.6, "eps": 19.54, "founded": 1991, "employees": 116102, "desc": "超能蛋白為虛構食品飲料公司，專注於平台服務（模擬資料）。"},
    {"symbol": "DRA3", "name": "DragonAudio", "zh": "竹林光子", "sector": "遊戲娛樂", "sectorEn": "Gaming", "price": 1290.68, "vol": 0.0374, "sharesM": 7843, "dividendYield": 0, "beta": 2.15, "pe": 32.6, "eps": 39.59, "founded": 2002, "employees": 66910, "desc": "竹林光子為虛構遊戲娛樂公司，專注於製造供應（模擬資料）。"},
    {"symbol": "FOR6", "name": "FormoPhoton", "zh": "巔峰電路", "sector": "機器人", "sectorEn": "Robotics", "price": 697.87, "vol": 0.0088, "sharesM": 9258, "dividendYield": 0, "beta": 2.24, "pe": 10.9, "eps": 64.02, "founded": 2013, "employees": 140214, "desc": "巔峰電路為虛構機器人公司，專注於資料分析（模擬資料）。"},
    {"symbol": "WHI2", "name": "WhiskyLeaf", "zh": "太平洋翅膀", "sector": "資安", "sectorEn": "Cybersecurity", "price": 1005.7, "vol": 0.0437, "sharesM": 2008, "dividendYield": 0, "beta": 0.48, "pe": 7.3, "eps": 137.77, "founded": 2000, "employees": 15127, "desc": "太平洋翅膀為虛構資安公司，專注於消費者體驗（模擬資料）。"},
    {"symbol": "VEL9", "name": "VelvetSoft", "zh": "金色軟體", "sector": "海洋科技", "sectorEn": "Ocean Tech", "price": 1040.94, "vol": 0.0099, "sharesM": 4277, "dividendYield": 3.1, "beta": 1.19, "pe": 27.0, "eps": 38.55, "founded": 2016, "employees": 120063, "desc": "金色軟體為虛構海洋科技公司，專注於企業解決方案（模擬資料）。"},
    {"symbol": "CAR2", "name": "CarinaFoods", "zh": "繪架食品", "sector": "農業科技", "sectorEn": "AgriTech", "price": 1242.02, "vol": 0.017, "sharesM": 7157, "dividendYield": 1.8, "beta": 1.86, "pe": 16.6, "eps": 74.82, "founded": 1991, "employees": 37413, "desc": "繪架食品為虛構農業科技公司，專注於永續技術（模擬資料）。"},
    {"symbol": "BLO2", "name": "BloomGames", "zh": "天琴遊戲", "sector": "量子運算", "sectorEn": "Quantum Computing", "price": 757.35, "vol": 0.0474, "sharesM": 6635, "dividendYield": 0, "beta": 0.47, "pe": 78.0, "eps": 9.71, "founded": 1984, "employees": 79446, "desc": "天琴遊戲為虛構量子運算公司，專注於全球布局（模擬資料）。"},
    {"symbol": "ZENI", "name": "ZenithForge", "zh": "玉石心智", "sector": "半導體", "sectorEn": "Semiconductors", "price": 92.93, "vol": 0.0427, "sharesM": 822, "dividendYield": 3.1, "beta": 0.39, "pe": 27.8, "eps": 3.34, "founded": 2017, "employees": 63528, "desc": "玉石心智為虛構半導體公司，專注於產品研發（模擬資料）。"},
    {"symbol": "PUL6", "name": "PulseBridge", "zh": "綻放門戶", "sector": "人工智慧", "sectorEn": "Artificial Intelligence", "price": 39.45, "vol": 0.0224, "sharesM": 2600, "dividendYield": 1.8, "beta": 1.86, "pe": 69.7, "eps": 0.57, "founded": 2010, "employees": 46019, "desc": "綻放門戶為虛構人工智慧公司，專注於平台服務（模擬資料）。"},
    {"symbol": "AQU6", "name": "AquilaMind", "zh": "船底感知", "sector": "電動車", "sectorEn": "Electric Vehicles", "price": 1101.76, "vol": 0.0523, "sharesM": 8661, "dividendYield": 0, "beta": 2.31, "pe": 20.1, "eps": 54.81, "founded": 1990, "employees": 49606, "desc": "船底感知為虛構電動車公司，專注於製造供應（模擬資料）。"},
    {"symbol": "PHO5", "name": "PhoenixPort", "zh": "珊瑚中心", "sector": "生技醫療", "sectorEn": "Biotech", "price": 253.38, "vol": 0.0478, "sharesM": 5970, "dividendYield": 1.2, "beta": 1.62, "pe": 11.0, "eps": 23.03, "founded": 1989, "employees": 139316, "desc": "珊瑚中心為虛構生技醫療公司，專注於資料分析（模擬資料）。"},
  ];
  var NEWS = [
    {"id": 1, "symbol": "QUES", "zh": "獵戶食品發表新一代健康穿戴裝置，市場關注出貨進度", "en": "QuestFoods unveiled its next health wearable; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 346, "source": "模擬財經台"},
    {"id": 2, "symbol": "NEB7", "zh": "港灣河流新產品通過UL認證", "en": "NebulaPeak product passed ISO 9001 certification.", "sentiment": 1, "hoursAgo": 381, "source": "Pad Market Wire（模擬）"},
    {"id": 3, "symbol": "ATLA", "zh": "天鵝光子高層異動，新任營運長上任", "en": "AtlasAudio named a new COO.", "sentiment": -2, "hoursAgo": 77, "source": "模擬財經台"},
    {"id": 4, "symbol": "MACR", "zh": "頂點島嶼推出訂閱服務，瞄準消費者市場", "en": "MacroBay launched a subscription aimed at consumer customers.", "sentiment": 2, "hoursAgo": 194, "source": "Pad Market Wire（模擬）"},
    {"id": 5, "symbol": "LYNX", "zh": "法人關注山案橋樑現金流與需求復甦", "en": "Institutions focus on LynxLink cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 360, "source": "WhiskyBoss Research（模擬）"},
    {"id": 6, "symbol": "LYN2", "zh": "山案電路發表新一代加速晶片，市場關注出貨進度", "en": "LynxPhoton unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 639, "source": "Pad Market Wire（模擬）"},
    {"id": 7, "symbol": "VEL9", "zh": "金色軟體推出訂閱服務，瞄準消費者市場", "en": "VelvetSoft launched a subscription aimed at consumer customers.", "sentiment": -2, "hoursAgo": 342, "source": "模擬財經台"},
    {"id": 8, "symbol": "MENS", "zh": "法人關注飛馳光子現金流與新產品週期", "en": "Institutions focus on MensaAudio cash flow and a new product cycle.", "sentiment": -1, "hoursAgo": 680, "source": "Pad Market Wire（模擬）"},
    {"id": 9, "symbol": "VEL9", "zh": "法人關注金色軟體現金流與訂閱收入成長", "en": "Institutions focus on VelvetSoft cash flow and subscription growth.", "sentiment": -1, "hoursAgo": 695, "source": "虛構交易所快訊"},
    {"id": 10, "symbol": "WAV1", "zh": "鍛造健康機器手臂需求強勁，產能利用率攀升", "en": "Demand for WaveHealth robot arm lifted utilization.", "sentiment": 2, "hoursAgo": 431, "source": "模擬財經台"},
    {"id": 11, "symbol": "PHOE", "zh": "珊瑚門戶發表新一代資安套件，市場關注出貨進度", "en": "PhoenixBridge unveiled its next security suite; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 12, "source": "Pad Market Wire（模擬）"},
    {"id": 12, "symbol": "CORA", "zh": "絲絨海洋高層異動，新任產品長上任", "en": "CoralFarm named a new CPO.", "sentiment": 2, "hoursAgo": 135, "source": "模擬財經台"},
    {"id": 13, "symbol": "PUL4", "zh": "綻放巢穴在奧斯汀設立研發中心", "en": "PulseHub opened an R&D center in Austin.", "sentiment": -2, "hoursAgo": 702, "source": "WhiskyBoss Research（模擬）"},
    {"id": 14, "symbol": "WAV2", "zh": "鍛造光子發表新一代雲端平台，市場關注出貨進度", "en": "WaveAudio unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 2, "hoursAgo": 433, "source": "Pad Market Wire（模擬）"},
    {"id": 15, "symbol": "DRAG", "zh": "竹林獸角上季營收優於模擬預期，毛利率改善", "en": "DragonFin beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 515, "source": "虛構交易所快訊"},
    {"id": 16, "symbol": "ORC1", "zh": "分析師調升雪松鱗片目標價，理由是訂閱收入成長", "en": "Analysts raised OrchidHorn target on subscription growth.", "sentiment": 0, "hoursAgo": 81, "source": "WhiskyBoss Research（模擬）"},
    {"id": 17, "symbol": "FORM", "zh": "巔峰像素機器手臂需求強勁，產能利用率攀升", "en": "Demand for FormoKernel robot arm lifted utilization.", "sentiment": -1, "hoursAgo": 201, "source": "模擬財經台"},
    {"id": 18, "symbol": "FOR2", "zh": "織女海灣發表新一代光學鏡頭，市場關注出貨進度", "en": "ForgeLake unveiled its next optical lens; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 553, "source": "虛構交易所快訊"},
    {"id": 19, "symbol": "CRY1", "zh": "蘭花星辰發表新一代智慧感測器，市場關注出貨進度", "en": "CrystalSky unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 518, "source": "WhiskyBoss Research（模擬）"},
    {"id": 20, "symbol": "HAR2", "zh": "供應鏈消息：軌道天空智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for HarborOcean.", "sentiment": 1, "hoursAgo": 218, "source": "Pad Market Wire（模擬）"},
    {"id": 21, "symbol": "CED1", "zh": "靛藍食品發表新一代農業無人機，市場關注出貨進度", "en": "CedarFoods unveiled its next farm drone; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 200, "source": "Pad Market Wire（模擬）"},
    {"id": 22, "symbol": "NEU2", "zh": "水力農場在東京設立研發中心", "en": "NeuroGene opened an R&D center in Tokyo.", "sentiment": 0, "hoursAgo": 187, "source": "Pad Market Wire（模擬）"},
    {"id": 23, "symbol": "LOT1", "zh": "像素工業在新竹設立研發中心", "en": "LotusIndustries opened an R&D center in Hsinchu.", "sentiment": 1, "hoursAgo": 244, "source": "虛構交易所快訊"},
    {"id": 24, "symbol": "LUN3", "zh": "虎躍系統董事會通過庫藏股計畫（模擬）", "en": "LunarSystems board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 669, "source": "Pad Market Wire（模擬）"},
    {"id": 25, "symbol": "PIC1", "zh": "晨曦獸角發表新一代量子模組，市場關注出貨進度", "en": "PictorFin unveiled its next quantum module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 453, "source": "Pad Market Wire（模擬）"},
    {"id": 26, "symbol": "SPAR", "zh": "分析師調升探索工坊目標價，理由是市占率提升", "en": "Analysts raised SparkWorks target on share gains.", "sentiment": 0, "hoursAgo": 533, "source": "Pad Market Wire（模擬）"},
    {"id": 27, "symbol": "NOV1", "zh": "新星巢穴新產品通過CE認證", "en": "NovaHub product passed FCC certification.", "sentiment": 0, "hoursAgo": 374, "source": "虛構交易所快訊"},
    {"id": 28, "symbol": "LUN2", "zh": "虎躍網路發布永續報告，碳排強度下降", "en": "LunarNetworks sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 588, "source": "Pad Market Wire（模擬）"},
    {"id": 29, "symbol": "COR5", "zh": "供應鏈消息：火花核心加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CoreVector.", "sentiment": 1, "hoursAgo": 469, "source": "模擬財經台"},
    {"id": 30, "symbol": "BIOS", "zh": "熱力山峰健康穿戴裝置需求強勁，產能利用率攀升", "en": "Demand for BioSun health wearable lifted utilization.", "sentiment": 0, "hoursAgo": 177, "source": "Pad Market Wire（模擬）"},
    {"id": 31, "symbol": "ECH3", "zh": "月光光子宣布擴建東京廠區，預計明年量產", "en": "EchoAudio will expand its Tokyo facility for next-year production.", "sentiment": 0, "hoursAgo": 320, "source": "WhiskyBoss Research（模擬）"},
    {"id": 32, "symbol": "SUM3", "zh": "太陽鍛造高層異動，新任財務長上任", "en": "SummitNest named a new CFO.", "sentiment": 1, "hoursAgo": 568, "source": "Pad Market Wire（模擬）"},
    {"id": 33, "symbol": "NEU2", "zh": "水力農場新產品通過IATF 16949認證", "en": "NeuroGene product passed ISO 9001 certification.", "sentiment": 1, "hoursAgo": 373, "source": "模擬財經台"},
    {"id": 34, "symbol": "FOR6", "zh": "巔峰電路與NebulaEnergy簽署合作備忘錄", "en": "FormoPhoton signed an MOU with NebulaEnergy.", "sentiment": -1, "hoursAgo": 525, "source": "Pad Market Wire（模擬）"},
    {"id": 35, "symbol": "CARI", "zh": "繪架翅膀發布永續報告，碳排強度下降", "en": "CarinaLeaf sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 633, "source": "模擬財經台"},
    {"id": 36, "symbol": "PUL6", "zh": "供應鏈消息：綻放門戶農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PulseBridge.", "sentiment": 1, "hoursAgo": 202, "source": "Pad Market Wire（模擬）"},
    {"id": 37, "symbol": "DRI2", "zh": "地圖湖泊推出訂閱服務，瞄準中小企業市場", "en": "DriftRiver launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 452, "source": "Pad Market Wire（模擬）"},
    {"id": 38, "symbol": "SIL3", "zh": "數據太陽加速晶片需求強勁，產能利用率攀升", "en": "Demand for SilverMoon accelerator chip lifted utilization.", "sentiment": 2, "hoursAgo": 15, "source": "Pad Market Wire（模擬）"},
    {"id": 39, "symbol": "LYNX", "zh": "山案橋樑上季營收優於模擬預期，毛利率改善", "en": "LynxLink beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 400, "source": "Pad Market Wire（模擬）"},
    {"id": 40, "symbol": "NOVA", "zh": "新星航太上季營收優於模擬預期，毛利率改善", "en": "NovaAero beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 347, "source": "模擬財經台"},
    {"id": 41, "symbol": "PAV1", "zh": "船帆橋樑董事會通過庫藏股計畫（模擬）", "en": "PavoLink board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 674, "source": "Pad Market Wire（模擬）"},
    {"id": 42, "symbol": "MIC1", "zh": "首選農場董事會通過庫藏股計畫（模擬）", "en": "MicroGene board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 565, "source": "Pad Market Wire（模擬）"},
    {"id": 43, "symbol": "LOT1", "zh": "像素工業推出訂閱服務，瞄準消費者市場", "en": "LotusIndustries launched a subscription aimed at consumer customers.", "sentiment": -2, "hoursAgo": 100, "source": "WhiskyBoss Research（模擬）"},
    {"id": 44, "symbol": "AMBE", "zh": "銀色食品董事會通過庫藏股計畫（模擬）", "en": "AmberFoods board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 570, "source": "WhiskyBoss Research（模擬）"},
    {"id": 45, "symbol": "THE2", "zh": "超能珍珠發表新一代電動載具，市場關注出貨進度", "en": "ThermoShell unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 435, "source": "Pad Market Wire（模擬）"},
    {"id": 46, "symbol": "CRYS", "zh": "蘭花農場上季營收優於模擬預期，毛利率改善", "en": "CrystalGene beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 387, "source": "WhiskyBoss Research（模擬）"},
    {"id": 47, "symbol": "HYP1", "zh": "核心核心發布永續報告，碳排強度下降", "en": "HyperVector sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 556, "source": "WhiskyBoss Research（模擬）"},
    {"id": 48, "symbol": "VEL1", "zh": "金色石榴機器手臂需求強勁，產能利用率攀升", "en": "Demand for VelvetTopaz robot arm lifted utilization.", "sentiment": 1, "hoursAgo": 262, "source": "模擬財經台"},
    {"id": 49, "symbol": "PRIM", "zh": "法人關注波動橋樑現金流與成本控制", "en": "Institutions focus on PrimeLink cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 162, "source": "模擬財經台"},
    {"id": 50, "symbol": "BAMB", "zh": "瑪瑙巢穴推出訂閱服務，瞄準醫療市場", "en": "BambooHub launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 720, "source": "WhiskyBoss Research（模擬）"},
    {"id": 51, "symbol": "PRI1", "zh": "波動位元在台中設立研發中心", "en": "PrimePixel opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 587, "source": "虛構交易所快訊"},
    {"id": 52, "symbol": "SUM4", "zh": "太陽木材宣布擴建奧斯汀廠區，預計明年量產", "en": "SummitStone will expand its Austin facility for next-year production.", "sentiment": -2, "hoursAgo": 570, "source": "模擬財經台"},
    {"id": 53, "symbol": "AQU6", "zh": "船底感知上季營收優於模擬預期，毛利率改善", "en": "AquilaMind beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 78, "source": "虛構交易所快訊"},
    {"id": 54, "symbol": "VEL2", "zh": "供應鏈消息：金色位元量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VelvetPixel.", "sentiment": -1, "hoursAgo": 503, "source": "模擬財經台"},
    {"id": 55, "symbol": "LUN6", "zh": "虎躍湖泊雲端平台需求強勁，產能利用率攀升", "en": "Demand for LunarRiver cloud platform lifted utilization.", "sentiment": 1, "hoursAgo": 720, "source": "WhiskyBoss Research（模擬）"},
    {"id": 56, "symbol": "ECH3", "zh": "月光光子在台南設立研發中心", "en": "EchoAudio opened an R&D center in Tainan.", "sentiment": 1, "hoursAgo": 356, "source": "虛構交易所快訊"},
    {"id": 57, "symbol": "KAV2", "zh": "寶島實驗室量子模組需求強勁，產能利用率攀升", "en": "Demand for KavaLabs quantum module lifted utilization.", "sentiment": -1, "hoursAgo": 267, "source": "WhiskyBoss Research（模擬）"},
    {"id": 58, "symbol": "AQU2", "zh": "船底能源發布永續報告，碳排強度下降", "en": "AquilaEnergy sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 453, "source": "虛構交易所快訊"},
    {"id": 59, "symbol": "SPAR", "zh": "探索工坊發表新一代農業無人機，市場關注出貨進度", "en": "SparkWorks unveiled its next farm drone; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 353, "source": "WhiskyBoss Research（模擬）"},
    {"id": 60, "symbol": "LOTU", "zh": "像素天空上季營收優於模擬預期，毛利率改善", "en": "LotusOcean beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 665, "source": "虛構交易所快訊"},
    {"id": 61, "symbol": "NOV3", "zh": "新星光子高層異動，新任產品長上任", "en": "NovaAudio named a new CPO.", "sentiment": -2, "hoursAgo": 613, "source": "Pad Market Wire（模擬）"},
    {"id": 62, "symbol": "QUE2", "zh": "獵戶汽車在新加坡設立研發中心", "en": "QuestMotors opened an R&D center in Singapore.", "sentiment": 0, "hoursAgo": 266, "source": "WhiskyBoss Research（模擬）"},
    {"id": 63, "symbol": "PAV1", "zh": "市場傳言船帆橋樑評估併購GoldenCircuit（未證實）", "en": "Rumors say PavoLink is evaluating a deal with GoldenCircuit (unconfirmed).", "sentiment": -1, "hoursAgo": 143, "source": "WhiskyBoss Research（模擬）"},
    {"id": 64, "symbol": "BRO1", "zh": "神經位元與PrimePixel簽署合作備忘錄", "en": "BronzePixel signed an MOU with PrimePixel.", "sentiment": -1, "hoursAgo": 719, "source": "WhiskyBoss Research（模擬）"},
    {"id": 65, "symbol": "JADE", "zh": "迴聲光子高層異動，新任財務長上任", "en": "JadeAudio named a new CFO.", "sentiment": 2, "hoursAgo": 272, "source": "模擬財經台"},
    {"id": 66, "symbol": "BRO1", "zh": "神經位元宣布擴建奧斯汀廠區，預計明年量產", "en": "BronzePixel will expand its Austin facility for next-year production.", "sentiment": 2, "hoursAgo": 660, "source": "Pad Market Wire（模擬）"},
    {"id": 67, "symbol": "ECH1", "zh": "法人關注月光晶片現金流與新產品週期", "en": "Institutions focus on EchoByte cash flow and a new product cycle.", "sentiment": -1, "hoursAgo": 150, "source": "Pad Market Wire（模擬）"},
    {"id": 68, "symbol": "ORC1", "zh": "雪松鱗片推出訂閱服務，瞄準消費者市場", "en": "OrchidHorn launched a subscription aimed at consumer customers.", "sentiment": -2, "hoursAgo": 136, "source": "虛構交易所快訊"},
    {"id": 69, "symbol": "NEB3", "zh": "市場傳言港灣晶片評估併購LunarDynamics（未證實）", "en": "Rumors say NebulaByte is evaluating a deal with LunarDynamics (unconfirmed).", "sentiment": 2, "hoursAgo": 682, "source": "虛構交易所快訊"},
    {"id": 70, "symbol": "CORE", "zh": "法人關注火花音訊現金流與需求復甦", "en": "Institutions focus on CoreVision cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 607, "source": "模擬財經台"},
    {"id": 71, "symbol": "PHO2", "zh": "供應鏈消息：珊瑚機器人加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PhoenixRobotics.", "sentiment": 1, "hoursAgo": 555, "source": "模擬財經台"},
    {"id": 72, "symbol": "ASTR", "zh": "太空石英與VegaFoods簽署合作備忘錄", "en": "AstraGarnet signed an MOU with VegaFoods.", "sentiment": -1, "hoursAgo": 95, "source": "虛構交易所快訊"},
    {"id": 73, "symbol": "MEN2", "zh": "供應鏈消息：飛馳基因農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MensaCell.", "sentiment": -1, "hoursAgo": 146, "source": "WhiskyBoss Research（模擬）"},
    {"id": 74, "symbol": "ORI1", "zh": "天鷹雲端董事會通過庫藏股計畫（模擬）", "en": "OrionCloud board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 48, "source": "模擬財經台"},
    {"id": 75, "symbol": "VEL7", "zh": "金色電路與AuroraMarble簽署合作備忘錄", "en": "VelvetPhoton signed an MOU with AuroraMarble.", "sentiment": 1, "hoursAgo": 538, "source": "虛構交易所快訊"},
    {"id": 76, "symbol": "SPAR", "zh": "法人關注探索工坊現金流與市占率提升", "en": "Institutions focus on SparkWorks cash flow and share gains.", "sentiment": 1, "hoursAgo": 229, "source": "Pad Market Wire（模擬）"},
    {"id": 77, "symbol": "LYNX", "zh": "分析師調升山案橋樑目標價，理由是市占率提升", "en": "Analysts raised LynxLink target on share gains.", "sentiment": 0, "hoursAgo": 497, "source": "WhiskyBoss Research（模擬）"},
    {"id": 78, "symbol": "VERT", "zh": "鈷藍核心推出訂閱服務，瞄準消費者市場", "en": "VertexVector launched a subscription aimed at consumer customers.", "sentiment": 0, "hoursAgo": 60, "source": "模擬財經台"},
    {"id": 79, "symbol": "MAC1", "zh": "頂點系統推出訂閱服務，瞄準企業市場", "en": "MacroSystems launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 310, "source": "Pad Market Wire（模擬）"},
    {"id": 80, "symbol": "VEG2", "zh": "長蛇食品宣布擴建新加坡廠區，預計明年量產", "en": "VegaFoods will expand its Singapore facility for next-year production.", "sentiment": -1, "hoursAgo": 103, "source": "WhiskyBoss Research（模擬）"},
    {"id": 81, "symbol": "SCA2", "zh": "法人關注鋼鐵系統現金流與需求復甦", "en": "Institutions focus on ScarletSystems cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 15, "source": "模擬財經台"},
    {"id": 82, "symbol": "PIX2", "zh": "法人關注水晶感知現金流與訂閱收入成長", "en": "Institutions focus on PixelMind cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 30, "source": "虛構交易所快訊"},
    {"id": 83, "symbol": "KAV1", "zh": "寶島系統新產品通過CE認證", "en": "KavaSystems product passed CE certification.", "sentiment": 2, "hoursAgo": 360, "source": "模擬財經台"},
    {"id": 84, "symbol": "PHOE", "zh": "珊瑚門戶在高雄設立研發中心", "en": "PhoenixBridge opened an R&D center in Kaohsiung.", "sentiment": -1, "hoursAgo": 19, "source": "Pad Market Wire（模擬）"},
    {"id": 85, "symbol": "BRO2", "zh": "神經工業董事會通過庫藏股計畫（模擬）", "en": "BronzeIndustries board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 530, "source": "虛構交易所快訊"},
    {"id": 86, "symbol": "TAIH", "zh": "量子鱗片新產品通過CE認證", "en": "TaiHorn product passed IATF 16949 certification.", "sentiment": 0, "hoursAgo": 424, "source": "模擬財經台"},
    {"id": 87, "symbol": "HARB", "zh": "供應鏈消息：軌道科技雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for HarborTek.", "sentiment": -2, "hoursAgo": 155, "source": "模擬財經台"},
    {"id": 88, "symbol": "COR4", "zh": "絲絨獸角發表新一代智慧感測器，市場關注出貨進度", "en": "CoralFin unveiled its next smart sensor; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 690, "source": "虛構交易所快訊"},
    {"id": 89, "symbol": "VEL8", "zh": "供應鏈消息：矩尺港口機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VelaGate.", "sentiment": -1, "hoursAgo": 181, "source": "Pad Market Wire（模擬）"},
    {"id": 90, "symbol": "HARB", "zh": "軌道科技與MacroBay簽署合作備忘錄", "en": "HarborTek signed an MOU with MacroBay.", "sentiment": 0, "hoursAgo": 272, "source": "虛構交易所快訊"},
    {"id": 91, "symbol": "JADE", "zh": "迴聲光子發表新一代農業無人機，市場關注出貨進度", "en": "JadeAudio unveiled its next farm drone; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 189, "source": "模擬財經台"},
    {"id": 92, "symbol": "CORE", "zh": "火花音訊高層異動，新任技術長上任", "en": "CoreVision named a new CTO.", "sentiment": 0, "hoursAgo": 433, "source": "WhiskyBoss Research（模擬）"},
    {"id": 93, "symbol": "PAC1", "zh": "極光葉片新產品通過ISO 9001認證", "en": "PacificWood product passed FCC certification.", "sentiment": 0, "hoursAgo": 384, "source": "模擬財經台"},
    {"id": 95, "symbol": "CAR1", "zh": "繪架音訊新產品通過ISO 27001認證", "en": "CarinaVision product passed FCC certification.", "sentiment": 1, "hoursAgo": 488, "source": "WhiskyBoss Research（模擬）"},
    {"id": 96, "symbol": "NEU1", "zh": "法人關注水力黃玉現金流與成本控制", "en": "Institutions focus on NeuroOpal cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 464, "source": "Pad Market Wire（模擬）"},
    {"id": 97, "symbol": "ORB3", "zh": "龍騰像素與NebulaRiver簽署合作備忘錄", "en": "OrbitKernel signed an MOU with NebulaRiver.", "sentiment": 1, "hoursAgo": 237, "source": "Pad Market Wire（模擬）"},
    {"id": 98, "symbol": "ORC3", "zh": "法人關注雪松生物現金流與成本控制", "en": "Institutions focus on OrchidBio cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 420, "source": "模擬財經台"},
    {"id": 99, "symbol": "SIL1", "zh": "數據貝殼上季營收優於模擬預期，毛利率改善", "en": "SilverScale beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 254, "source": "模擬財經台"},
    {"id": 100, "symbol": "CRY2", "zh": "市場傳言蘭花核心評估併購NebulaPeak（未證實）", "en": "Rumors say CrystalVector is evaluating a deal with NebulaPeak (unconfirmed).", "sentiment": 1, "hoursAgo": 10, "source": "模擬財經台"},
    {"id": 101, "symbol": "NEU1", "zh": "水力黃玉與OrbitSense簽署合作備忘錄", "en": "NeuroOpal signed an MOU with OrbitSense.", "sentiment": -1, "hoursAgo": 10, "source": "WhiskyBoss Research（模擬）"},
    {"id": 102, "symbol": "BLOO", "zh": "天琴基因在桃園設立研發中心", "en": "BloomCell opened an R&D center in Taoyuan.", "sentiment": 1, "hoursAgo": 255, "source": "WhiskyBoss Research（模擬）"},
    {"id": 103, "symbol": "SUM3", "zh": "法人關注太陽鍛造現金流與需求復甦", "en": "Institutions focus on SummitNest cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 319, "source": "WhiskyBoss Research（模擬）"},
    {"id": 104, "symbol": "ORI1", "zh": "天鷹雲端與AquilaWood簽署合作備忘錄", "en": "OrionCloud signed an MOU with AquilaWood.", "sentiment": 0, "hoursAgo": 29, "source": "虛構交易所快訊"},
    {"id": 105, "symbol": "MAPL", "zh": "琥珀心智發表新一代遊戲引擎，市場關注出貨進度", "en": "MapleForge unveiled its next game engine; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 172, "source": "虛構交易所快訊"},
    {"id": 106, "symbol": "PRI1", "zh": "波動位元推出訂閱服務，瞄準中小企業市場", "en": "PrimePixel launched a subscription aimed at SMB customers.", "sentiment": 0, "hoursAgo": 24, "source": "WhiskyBoss Research（模擬）"},
    {"id": 107, "symbol": "SCA2", "zh": "鋼鐵系統機器手臂需求強勁，產能利用率攀升", "en": "Demand for ScarletSystems robot arm lifted utilization.", "sentiment": 0, "hoursAgo": 701, "source": "WhiskyBoss Research（模擬）"},
    {"id": 108, "symbol": "AQU4", "zh": "船底核心遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for AquilaVector game engine lifted utilization.", "sentiment": 1, "hoursAgo": 293, "source": "Pad Market Wire（模擬）"},
    {"id": 109, "symbol": "VEL5", "zh": "金色海灣推出訂閱服務，瞄準教育市場", "en": "VelvetLake launched a subscription aimed at education customers.", "sentiment": 0, "hoursAgo": 328, "source": "WhiskyBoss Research（模擬）"},
    {"id": 110, "symbol": "THER", "zh": "超能獸角新產品通過ISO 9001認證", "en": "ThermoFin product passed CE certification.", "sentiment": 2, "hoursAgo": 139, "source": "虛構交易所快訊"},
    {"id": 111, "symbol": "PACI", "zh": "極光湖泊推出訂閱服務，瞄準消費者市場", "en": "PacificRiver launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 248, "source": "Pad Market Wire（模擬）"},
    {"id": 112, "symbol": "NORM", "zh": "供應鏈消息：躍升星辰量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NormaSky.", "sentiment": 0, "hoursAgo": 602, "source": "Pad Market Wire（模擬）"},
    {"id": 113, "symbol": "DRA3", "zh": "竹林光子農業無人機需求強勁，產能利用率攀升", "en": "Demand for DragonAudio farm drone lifted utilization.", "sentiment": 1, "hoursAgo": 530, "source": "WhiskyBoss Research（模擬）"},
    {"id": 114, "symbol": "QUE1", "zh": "獵戶光子上季營收優於模擬預期，毛利率改善", "en": "QuestAudio beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 107, "source": "模擬財經台"},
    {"id": 115, "symbol": "ORI2", "zh": "天鷹生物在東京設立研發中心", "en": "OrionBio opened an R&D center in Tokyo.", "sentiment": 2, "hoursAgo": 713, "source": "虛構交易所快訊"},
    {"id": 116, "symbol": "LYN1", "zh": "分析師調升山案矩陣目標價，理由是新產品週期", "en": "Analysts raised LynxCircuit target on a new product cycle.", "sentiment": 0, "hoursAgo": 42, "source": "虛構交易所快訊"},
    {"id": 117, "symbol": "ECH3", "zh": "供應鏈消息：月光光子雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for EchoAudio.", "sentiment": -1, "hoursAgo": 257, "source": "模擬財經台"},
    {"id": 118, "symbol": "CYG1", "zh": "烏鴉海灣宣布擴建新竹廠區，預計明年量產", "en": "CygnusLake will expand its Hsinchu facility for next-year production.", "sentiment": 1, "hoursAgo": 373, "source": "模擬財經台"},
    {"id": 119, "symbol": "ORBI", "zh": "龍騰視覺與LyraTek簽署合作備忘錄", "en": "OrbitSense signed an MOU with LyraTek.", "sentiment": -2, "hoursAgo": 40, "source": "WhiskyBoss Research（模擬）"},
    {"id": 120, "symbol": "ORB2", "zh": "龍騰獸角董事會通過庫藏股計畫（模擬）", "en": "OrbitFin board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 9, "source": "Pad Market Wire（模擬）"},
    {"id": 121, "symbol": "ORC4", "zh": "雪松石材與EcoLeaf簽署合作備忘錄", "en": "OrchidIsle signed an MOU with EcoLeaf.", "sentiment": 1, "hoursAgo": 276, "source": "WhiskyBoss Research（模擬）"},
    {"id": 122, "symbol": "ORI4", "zh": "天鷹汽車上季營收優於模擬預期，毛利率改善", "en": "OrionMotors beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 535, "source": "Pad Market Wire（模擬）"},
    {"id": 123, "symbol": "PIX3", "zh": "分析師調升水晶汽車目標價，理由是市占率提升", "en": "Analysts raised PixelMotors target on share gains.", "sentiment": -1, "hoursAgo": 665, "source": "模擬財經台"},
    {"id": 124, "symbol": "MEN4", "zh": "飛馳貝殼資安套件需求強勁，產能利用率攀升", "en": "Demand for MensaScale security suite lifted utilization.", "sentiment": -1, "hoursAgo": 391, "source": "Pad Market Wire（模擬）"},
    {"id": 125, "symbol": "JAD2", "zh": "供應鏈消息：迴聲星辰健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for JadeSky.", "sentiment": 1, "hoursAgo": 397, "source": "虛構交易所快訊"},
    {"id": 126, "symbol": "VEG3", "zh": "長蛇遊戲上季營收優於模擬預期，毛利率改善", "en": "VegaGames beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 717, "source": "虛構交易所快訊"},
    {"id": 127, "symbol": "WAV2", "zh": "供應鏈消息：鍛造光子電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for WaveAudio.", "sentiment": -1, "hoursAgo": 300, "source": "虛構交易所快訊"},
    {"id": 128, "symbol": "VEL6", "zh": "供應鏈消息：矩尺鱗片量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VelaHorn.", "sentiment": 1, "hoursAgo": 554, "source": "WhiskyBoss Research（模擬）"},
    {"id": 129, "symbol": "FOR1", "zh": "巔峰巢穴上季營收優於模擬預期，毛利率改善", "en": "FormoHub beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 13, "source": "模擬財經台"},
    {"id": 130, "symbol": "DRI1", "zh": "地圖系統宣布擴建新加坡廠區，預計明年量產", "en": "DriftSystems will expand its Singapore facility for next-year production.", "sentiment": 0, "hoursAgo": 674, "source": "虛構交易所快訊"},
    {"id": 131, "symbol": "NEB4", "zh": "供應鏈消息：港灣燧石加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaQuartz.", "sentiment": -1, "hoursAgo": 585, "source": "WhiskyBoss Research（模擬）"},
    {"id": 132, "symbol": "VERT", "zh": "鈷藍核心發布永續報告，碳排強度下降", "en": "VertexVector sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 632, "source": "模擬財經台"},
    {"id": 134, "symbol": "VEL9", "zh": "市場傳言金色軟體評估併購PhoenixLabs（未證實）", "en": "Rumors say VelvetSoft is evaluating a deal with PhoenixLabs (unconfirmed).", "sentiment": 0, "hoursAgo": 213, "source": "WhiskyBoss Research（模擬）"},
    {"id": 135, "symbol": "FORM", "zh": "巔峰像素在新竹設立研發中心", "en": "FormoKernel opened an R&D center in Hsinchu.", "sentiment": -1, "hoursAgo": 202, "source": "WhiskyBoss Research（模擬）"},
    {"id": 136, "symbol": "LUN6", "zh": "虎躍湖泊上季營收優於模擬預期，毛利率改善", "en": "LunarRiver beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 373, "source": "模擬財經台"},
    {"id": 137, "symbol": "PRIM", "zh": "波動橋樑高層異動，新任營運長上任", "en": "PrimeLink named a new COO.", "sentiment": 1, "hoursAgo": 381, "source": "WhiskyBoss Research（模擬）"},
    {"id": 138, "symbol": "VEGA", "zh": "法人關注長蛇農場現金流與新產品週期", "en": "Institutions focus on VegaGene cash flow and a new product cycle.", "sentiment": -1, "hoursAgo": 4, "source": "虛構交易所快訊"},
    {"id": 139, "symbol": "ORC1", "zh": "雪松鱗片資安套件需求強勁，產能利用率攀升", "en": "Demand for OrchidHorn security suite lifted utilization.", "sentiment": 0, "hoursAgo": 164, "source": "模擬財經台"},
    {"id": 140, "symbol": "ORC1", "zh": "雪松鱗片與LunarRiver簽署合作備忘錄", "en": "OrchidHorn signed an MOU with LunarRiver.", "sentiment": 2, "hoursAgo": 309, "source": "WhiskyBoss Research（模擬）"},
    {"id": 141, "symbol": "ASTR", "zh": "太空石英與OrchidIsle簽署合作備忘錄", "en": "AstraGarnet signed an MOU with OrchidIsle.", "sentiment": 2, "hoursAgo": 574, "source": "模擬財經台"},
    {"id": 142, "symbol": "ECH2", "zh": "月光島嶼推出訂閱服務，瞄準中小企業市場", "en": "EchoBay launched a subscription aimed at SMB customers.", "sentiment": -1, "hoursAgo": 250, "source": "虛構交易所快訊"},
    {"id": 143, "symbol": "WAV1", "zh": "鍛造健康發表新一代電動載具，市場關注出貨進度", "en": "WaveHealth unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 168, "source": "WhiskyBoss Research（模擬）"},
    {"id": 144, "symbol": "MIC1", "zh": "首選農場在新加坡設立研發中心", "en": "MicroGene opened an R&D center in Singapore.", "sentiment": 0, "hoursAgo": 62, "source": "Pad Market Wire（模擬）"},
    {"id": 145, "symbol": "APE1", "zh": "脈衝農場光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for ApexGene optical lens lifted utilization.", "sentiment": -1, "hoursAgo": 278, "source": "虛構交易所快訊"},
    {"id": 146, "symbol": "FLU1", "zh": "漂流核心董事會通過庫藏股計畫（模擬）", "en": "FluxVector board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 558, "source": "模擬財經台"},
    {"id": 147, "symbol": "ORI3", "zh": "天鷹木材新產品通過UL認證", "en": "OrionStone product passed FCC certification.", "sentiment": -1, "hoursAgo": 40, "source": "WhiskyBoss Research（模擬）"},
    {"id": 148, "symbol": "MEN4", "zh": "法人關注飛馳貝殼現金流與訂閱收入成長", "en": "Institutions focus on MensaScale cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 58, "source": "Pad Market Wire（模擬）"},
    {"id": 149, "symbol": "ECH2", "zh": "供應鏈消息：月光島嶼雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for EchoBay.", "sentiment": -2, "hoursAgo": 472, "source": "WhiskyBoss Research（模擬）"},
    {"id": 150, "symbol": "VELV", "zh": "金色紅寶新產品通過FCC認證", "en": "VelvetPearl product passed ISO 27001 certification.", "sentiment": 1, "hoursAgo": 258, "source": "虛構交易所快訊"},
    {"id": 151, "symbol": "NOV2", "zh": "新星板岩新產品通過ISO 27001認證", "en": "NovaFlint product passed CE certification.", "sentiment": 1, "hoursAgo": 551, "source": "模擬財經台"},
    {"id": 152, "symbol": "MAP2", "zh": "琥珀食品與OrionQuartz簽署合作備忘錄", "en": "MapleFoods signed an MOU with OrionQuartz.", "sentiment": 0, "hoursAgo": 108, "source": "WhiskyBoss Research（模擬）"},
    {"id": 153, "symbol": "FOR6", "zh": "供應鏈消息：巔峰電路電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for FormoPhoton.", "sentiment": 1, "hoursAgo": 464, "source": "Pad Market Wire（模擬）"},
    {"id": 154, "symbol": "PUL1", "zh": "市場傳言綻放紅寶評估併購PhoenixWare（未證實）", "en": "Rumors say PulsePearl is evaluating a deal with PhoenixWare (unconfirmed).", "sentiment": 2, "hoursAgo": 222, "source": "虛構交易所快訊"},
    {"id": 155, "symbol": "CYG3", "zh": "烏鴉海洋光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for CygnusFarm optical lens lifted utilization.", "sentiment": 1, "hoursAgo": 662, "source": "模擬財經台"},
    {"id": 156, "symbol": "INDI", "zh": "青銅燧石高層異動，新任財務長上任", "en": "IndigoQuartz named a new CFO.", "sentiment": -1, "hoursAgo": 661, "source": "WhiskyBoss Research（模擬）"},
    {"id": 157, "symbol": "THE4", "zh": "超能蛋白董事會通過庫藏股計畫（模擬）", "en": "ThermoRuby board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 386, "source": "WhiskyBoss Research（模擬）"},
    {"id": 158, "symbol": "LYN3", "zh": "市場傳言山案巢穴評估併購LunarRiver（未證實）", "en": "Rumors say LynxHub is evaluating a deal with LunarRiver (unconfirmed).", "sentiment": 1, "hoursAgo": 715, "source": "虛構交易所快訊"},
    {"id": 159, "symbol": "THE4", "zh": "市場傳言超能蛋白評估併購HydroNest（未證實）", "en": "Rumors say ThermoRuby is evaluating a deal with HydroNest (unconfirmed).", "sentiment": -1, "hoursAgo": 576, "source": "Pad Market Wire（模擬）"},
    {"id": 160, "symbol": "MIC1", "zh": "法人關注首選農場現金流與訂閱收入成長", "en": "Institutions focus on MicroGene cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 339, "source": "虛構交易所快訊"},
    {"id": 161, "symbol": "QUES", "zh": "獵戶食品上季營收優於模擬預期，毛利率改善", "en": "QuestFoods beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 561, "source": "WhiskyBoss Research（模擬）"},
    {"id": 162, "symbol": "DOR1", "zh": "網罟月亮在新加坡設立研發中心", "en": "DoradoStar opened an R&D center in Singapore.", "sentiment": -1, "hoursAgo": 143, "source": "虛構交易所快訊"},
    {"id": 163, "symbol": "GOL2", "zh": "分析師調升雲端矩陣目標價，理由是海外擴張", "en": "Analysts raised GoldenCircuit target on overseas expansion.", "sentiment": 0, "hoursAgo": 181, "source": "Pad Market Wire（模擬）"},
    {"id": 164, "symbol": "LYRA", "zh": "分析師調升孔雀機器人目標價，理由是訂閱收入成長", "en": "Analysts raised LyraRobotics target on subscription growth.", "sentiment": -2, "hoursAgo": 610, "source": "Pad Market Wire（模擬）"},
    {"id": 165, "symbol": "WAV2", "zh": "鍛造光子董事會通過庫藏股計畫（模擬）", "en": "WaveAudio board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 384, "source": "Pad Market Wire（模擬）"},
    {"id": 166, "symbol": "WHI1", "zh": "市場傳言太平洋湖泊評估併購MacroAudio（未證實）", "en": "Rumors say WhiskyRiver is evaluating a deal with MacroAudio (unconfirmed).", "sentiment": 1, "hoursAgo": 131, "source": "虛構交易所快訊"},
    {"id": 167, "symbol": "DOR1", "zh": "市場傳言網罟月亮評估併購OrbitFin（未證實）", "en": "Rumors say DoradoStar is evaluating a deal with OrbitFin (unconfirmed).", "sentiment": 0, "hoursAgo": 313, "source": "WhiskyBoss Research（模擬）"},
    {"id": 168, "symbol": "BLO1", "zh": "天琴工坊董事會通過庫藏股計畫（模擬）", "en": "BloomWorks board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 615, "source": "WhiskyBoss Research（模擬）"},
    {"id": 169, "symbol": "HYPE", "zh": "分析師調升核心大理目標價，理由是市占率提升", "en": "Analysts raised HyperSlate target on share gains.", "sentiment": -2, "hoursAgo": 297, "source": "Pad Market Wire（模擬）"},
    {"id": 170, "symbol": "VERT", "zh": "分析師調升鈷藍核心目標價，理由是海外擴張", "en": "Analysts raised VertexVector target on overseas expansion.", "sentiment": -2, "hoursAgo": 496, "source": "虛構交易所快訊"},
    {"id": 171, "symbol": "CAR1", "zh": "分析師調升繪架音訊目標價，理由是海外擴張", "en": "Analysts raised CarinaVision target on overseas expansion.", "sentiment": 0, "hoursAgo": 401, "source": "虛構交易所快訊"},
    {"id": 172, "symbol": "ATL2", "zh": "天鵝遊戲發表新一代雲端平台，市場關注出貨進度", "en": "AtlasGames unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 53, "source": "Pad Market Wire（模擬）"},
    {"id": 173, "symbol": "FOR6", "zh": "巔峰電路推出訂閱服務，瞄準企業市場", "en": "FormoPhoton launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 126, "source": "模擬財經台"},
    {"id": 174, "symbol": "HAR1", "zh": "市場傳言軌道電路評估併購OptiScale（未證實）", "en": "Rumors say HarborPhoton is evaluating a deal with OptiScale (unconfirmed).", "sentiment": 2, "hoursAgo": 421, "source": "Pad Market Wire（模擬）"},
    {"id": 175, "symbol": "PRIM", "zh": "波動橋樑宣布擴建桃園廠區，預計明年量產", "en": "PrimeLink will expand its Taoyuan facility for next-year production.", "sentiment": -1, "hoursAgo": 521, "source": "虛構交易所快訊"},
    {"id": 176, "symbol": "NEB3", "zh": "港灣晶片新產品通過IATF 16949認證", "en": "NebulaByte product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 557, "source": "Pad Market Wire（模擬）"},
    {"id": 177, "symbol": "CORE", "zh": "火花音訊與SummitCell簽署合作備忘錄", "en": "CoreVision signed an MOU with SummitCell.", "sentiment": 1, "hoursAgo": 303, "source": "Pad Market Wire（模擬）"},
    {"id": 178, "symbol": "LYN1", "zh": "山案矩陣推出訂閱服務，瞄準醫療市場", "en": "LynxCircuit launched a subscription aimed at healthcare customers.", "sentiment": 1, "hoursAgo": 392, "source": "Pad Market Wire（模擬）"},
    {"id": 179, "symbol": "THE3", "zh": "超能石材在台中設立研發中心", "en": "ThermoIsle opened an R&D center in Taichung.", "sentiment": 2, "hoursAgo": 515, "source": "WhiskyBoss Research（模擬）"},
    {"id": 180, "symbol": "VEG3", "zh": "長蛇遊戲董事會通過庫藏股計畫（模擬）", "en": "VegaGames board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 371, "source": "模擬財經台"},
    {"id": 181, "symbol": "AST3", "zh": "太空系統發布永續報告，碳排強度下降", "en": "AstraSystems sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 579, "source": "Pad Market Wire（模擬）"},
    {"id": 182, "symbol": "HYD1", "zh": "巨觀鍛造高層異動，新任營運長上任", "en": "HydroNest named a new COO.", "sentiment": -2, "hoursAgo": 395, "source": "Pad Market Wire（模擬）"},
    {"id": 183, "symbol": "NEU2", "zh": "水力農場上季營收優於模擬預期，毛利率改善", "en": "NeuroGene beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 302, "source": "模擬財經台"},
    {"id": 184, "symbol": "LOTU", "zh": "像素天空發表新一代電動載具，市場關注出貨進度", "en": "LotusOcean unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 191, "source": "Pad Market Wire（模擬）"},
    {"id": 185, "symbol": "TAIB", "zh": "量子門戶發表新一代量子模組，市場關注出貨進度", "en": "TaiBridge unveiled its next quantum module; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 647, "source": "Pad Market Wire（模擬）"},
    {"id": 186, "symbol": "HYDR", "zh": "法人關注天貓系統現金流與新產品週期", "en": "Institutions focus on HydraSystems cash flow and a new product cycle.", "sentiment": -2, "hoursAgo": 592, "source": "WhiskyBoss Research（模擬）"},
    {"id": 187, "symbol": "MEN4", "zh": "飛馳貝殼上季營收優於模擬預期，毛利率改善", "en": "MensaScale beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 325, "source": "模擬財經台"},
    {"id": 188, "symbol": "PIXE", "zh": "法人關注水晶紅寶現金流與需求復甦", "en": "Institutions focus on PixelPearl cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 544, "source": "WhiskyBoss Research（模擬）"},
    {"id": 189, "symbol": "BAM1", "zh": "供應鏈消息：瑪瑙網路農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for BambooNetworks.", "sentiment": 0, "hoursAgo": 317, "source": "WhiskyBoss Research（模擬）"},
    {"id": 190, "symbol": "PAV1", "zh": "船帆橋樑宣布擴建台南廠區，預計明年量產", "en": "PavoLink will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 308, "source": "WhiskyBoss Research（模擬）"},
    {"id": 191, "symbol": "MAC2", "zh": "市場傳言頂點音訊評估併購LyraRobotics（未證實）", "en": "Rumors say MacroVision is evaluating a deal with LyraRobotics (unconfirmed).", "sentiment": 1, "hoursAgo": 463, "source": "模擬財經台"},
    {"id": 192, "symbol": "AQU4", "zh": "船底核心在東京設立研發中心", "en": "AquilaVector opened an R&D center in Tokyo.", "sentiment": 1, "hoursAgo": 194, "source": "Pad Market Wire（模擬）"},
    {"id": 193, "symbol": "CRY1", "zh": "法人關注蘭花星辰現金流與需求復甦", "en": "Institutions focus on CrystalSky cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 683, "source": "Pad Market Wire（模擬）"},
    {"id": 194, "symbol": "BAM1", "zh": "瑪瑙網路推出訂閱服務，瞄準企業市場", "en": "BambooNetworks launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 665, "source": "WhiskyBoss Research（模擬）"},
    {"id": 195, "symbol": "MEN1", "zh": "飛馳燧石高層異動，新任營運長上任", "en": "MensaQuartz named a new COO.", "sentiment": 0, "hoursAgo": 7, "source": "虛構交易所快訊"},
    {"id": 197, "symbol": "CARI", "zh": "繪架翅膀新產品通過CE認證", "en": "CarinaLeaf product passed UL certification.", "sentiment": -2, "hoursAgo": 299, "source": "虛構交易所快訊"},
    {"id": 198, "symbol": "OPT3", "zh": "極致紅寶農業無人機需求強勁，產能利用率攀升", "en": "Demand for OptiPearl farm drone lifted utilization.", "sentiment": -2, "hoursAgo": 114, "source": "WhiskyBoss Research（模擬）"},
    {"id": 199, "symbol": "ORCH", "zh": "雪松基因發表新一代健康穿戴裝置，市場關注出貨進度", "en": "OrchidCell unveiled its next health wearable; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 72, "source": "模擬財經台"},
    {"id": 200, "symbol": "BAMB", "zh": "市場傳言瑪瑙巢穴評估併購OrbitPeak（未證實）", "en": "Rumors say BambooHub is evaluating a deal with OrbitPeak (unconfirmed).", "sentiment": 1, "hoursAgo": 597, "source": "WhiskyBoss Research（模擬）"},
    {"id": 201, "symbol": "MEN3", "zh": "飛馳網路上季營收優於模擬預期，毛利率改善", "en": "MensaNetworks beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 614, "source": "WhiskyBoss Research（模擬）"},
    {"id": 202, "symbol": "PHOE", "zh": "珊瑚門戶遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for PhoenixBridge game engine lifted utilization.", "sentiment": -2, "hoursAgo": 153, "source": "模擬財經台"},
    {"id": 203, "symbol": "DRA3", "zh": "竹林光子在東京設立研發中心", "en": "DragonAudio opened an R&D center in Tokyo.", "sentiment": -2, "hoursAgo": 79, "source": "虛構交易所快訊"},
    {"id": 204, "symbol": "ORC1", "zh": "雪松鱗片高層異動，新任營運長上任", "en": "OrchidHorn named a new COO.", "sentiment": 0, "hoursAgo": 266, "source": "模擬財經台"},
    {"id": 205, "symbol": "CAR2", "zh": "繪架食品電動載具需求強勁，產能利用率攀升", "en": "Demand for CarinaFoods electric vehicle lifted utilization.", "sentiment": -1, "hoursAgo": 619, "source": "虛構交易所快訊"},
    {"id": 206, "symbol": "AQU1", "zh": "船底位元上季營收優於模擬預期，毛利率改善", "en": "AquilaPixel beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 266, "source": "Pad Market Wire（模擬）"},
    {"id": 207, "symbol": "THE1", "zh": "法人關注超能黃玉現金流與訂閱收入成長", "en": "Institutions focus on ThermoOpal cash flow and subscription growth.", "sentiment": 2, "hoursAgo": 222, "source": "Pad Market Wire（模擬）"},
    {"id": 208, "symbol": "THER", "zh": "市場傳言超能獸角評估併購FormoAero（未證實）", "en": "Rumors say ThermoFin is evaluating a deal with FormoAero (unconfirmed).", "sentiment": -2, "hoursAgo": 534, "source": "虛構交易所快訊"},
    {"id": 209, "symbol": "MENS", "zh": "飛馳光子推出訂閱服務，瞄準消費者市場", "en": "MensaAudio launched a subscription aimed at consumer customers.", "sentiment": 0, "hoursAgo": 584, "source": "模擬財經台"},
    {"id": 210, "symbol": "COBA", "zh": "供應鏈消息：高峰湖泊雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CobaltRiver.", "sentiment": 2, "hoursAgo": 86, "source": "虛構交易所快訊"},
    {"id": 211, "symbol": "LOTU", "zh": "像素天空在新竹設立研發中心", "en": "LotusOcean opened an R&D center in Hsinchu.", "sentiment": -2, "hoursAgo": 458, "source": "Pad Market Wire（模擬）"},
    {"id": 212, "symbol": "HYP1", "zh": "分析師調升核心核心目標價，理由是海外擴張", "en": "Analysts raised HyperVector target on overseas expansion.", "sentiment": 0, "hoursAgo": 186, "source": "WhiskyBoss Research（模擬）"},
    {"id": 213, "symbol": "BLOO", "zh": "天琴基因推出訂閱服務，瞄準中小企業市場", "en": "BloomCell launched a subscription aimed at SMB customers.", "sentiment": -2, "hoursAgo": 316, "source": "Pad Market Wire（模擬）"},
    {"id": 214, "symbol": "VEG2", "zh": "長蛇食品發布永續報告，碳排強度下降", "en": "VegaFoods sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 472, "source": "WhiskyBoss Research（模擬）"},
    {"id": 215, "symbol": "FOR4", "zh": "法人關注織女翅膀現金流與訂閱收入成長", "en": "Institutions focus on ForgeLeaf cash flow and subscription growth.", "sentiment": -1, "hoursAgo": 183, "source": "Pad Market Wire（模擬）"},
    {"id": 216, "symbol": "VEL3", "zh": "金色板岩上季營收優於模擬預期，毛利率改善", "en": "VelvetFlint beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 201, "source": "WhiskyBoss Research（模擬）"},
    {"id": 217, "symbol": "SPAR", "zh": "探索工坊發表新一代量子模組，市場關注出貨進度", "en": "SparkWorks unveiled its next quantum module; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 450, "source": "模擬財經台"},
    {"id": 218, "symbol": "AST1", "zh": "太空農場新產品通過CE認證", "en": "AstraGene product passed UL certification.", "sentiment": 1, "hoursAgo": 394, "source": "Pad Market Wire（模擬）"},
    {"id": 219, "symbol": "NEU3", "zh": "市場傳言水力核心評估併購PictorHorn（未證實）", "en": "Rumors say NeuroVector is evaluating a deal with PictorHorn (unconfirmed).", "sentiment": 1, "hoursAgo": 681, "source": "WhiskyBoss Research（模擬）"},
    {"id": 220, "symbol": "PHO2", "zh": "珊瑚機器人發表新一代雲端平台，市場關注出貨進度", "en": "PhoenixRobotics unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 2, "hoursAgo": 237, "source": "WhiskyBoss Research（模擬）"},
    {"id": 221, "symbol": "PAV1", "zh": "法人關注船帆橋樑現金流與需求復甦", "en": "Institutions focus on PavoLink cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 650, "source": "WhiskyBoss Research（模擬）"},
    {"id": 222, "symbol": "AURO", "zh": "蓮花花崗推出訂閱服務，瞄準醫療市場", "en": "AuroraMarble launched a subscription aimed at healthcare customers.", "sentiment": 2, "hoursAgo": 636, "source": "虛構交易所快訊"},
    {"id": 223, "symbol": "ORB5", "zh": "龍騰蛋白與SparkWorks簽署合作備忘錄", "en": "OrbitRuby signed an MOU with SparkWorks.", "sentiment": 1, "hoursAgo": 68, "source": "虛構交易所快訊"},
    {"id": 224, "symbol": "ORC3", "zh": "雪松生物發表新一代電池模組，市場關注出貨進度", "en": "OrchidBio unveiled its next battery module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 543, "source": "模擬財經台"},
    {"id": 225, "symbol": "PHOE", "zh": "供應鏈消息：珊瑚門戶資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PhoenixBridge.", "sentiment": 0, "hoursAgo": 421, "source": "Pad Market Wire（模擬）"},
    {"id": 226, "symbol": "AQU3", "zh": "船底葉片董事會通過庫藏股計畫（模擬）", "en": "AquilaWood board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 317, "source": "模擬財經台"},
    {"id": 227, "symbol": "SCA2", "zh": "鋼鐵系統資安套件需求強勁，產能利用率攀升", "en": "Demand for ScarletSystems security suite lifted utilization.", "sentiment": 0, "hoursAgo": 481, "source": "虛構交易所快訊"},
    {"id": 228, "symbol": "ORI4", "zh": "天鷹汽車推出訂閱服務，瞄準消費者市場", "en": "OrionMotors launched a subscription aimed at consumer customers.", "sentiment": 2, "hoursAgo": 112, "source": "Pad Market Wire（模擬）"},
    {"id": 229, "symbol": "WAV2", "zh": "鍛造光子遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for WaveAudio game engine lifted utilization.", "sentiment": 0, "hoursAgo": 475, "source": "Pad Market Wire（模擬）"},
    {"id": 230, "symbol": "LUN4", "zh": "虎躍機器人與LunarDynamics簽署合作備忘錄", "en": "LunarRobotics signed an MOU with LunarDynamics.", "sentiment": 1, "hoursAgo": 251, "source": "模擬財經台"},
    {"id": 231, "symbol": "ATLA", "zh": "天鵝光子發表新一代電池模組，市場關注出貨進度", "en": "AtlasAudio unveiled its next battery module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 39, "source": "虛構交易所快訊"},
    {"id": 232, "symbol": "HYD1", "zh": "市場傳言巨觀鍛造評估併購VegaFoods（未證實）", "en": "Rumors say HydroNest is evaluating a deal with VegaFoods (unconfirmed).", "sentiment": 0, "hoursAgo": 103, "source": "虛構交易所快訊"},
    {"id": 233, "symbol": "TIGE", "zh": "楓葉山峰董事會通過庫藏股計畫（模擬）", "en": "TigerSun board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 513, "source": "模擬財經台"},
    {"id": 234, "symbol": "ORB1", "zh": "市場傳言龍騰河流評估併購PixelPearl（未證實）", "en": "Rumors say OrbitPeak is evaluating a deal with PixelPearl (unconfirmed).", "sentiment": -2, "hoursAgo": 418, "source": "WhiskyBoss Research（模擬）"},
    {"id": 235, "symbol": "CORA", "zh": "絲絨海洋宣布擴建新竹廠區，預計明年量產", "en": "CoralFarm will expand its Hsinchu facility for next-year production.", "sentiment": 0, "hoursAgo": 311, "source": "虛構交易所快訊"},
    {"id": 236, "symbol": "MAPL", "zh": "琥珀心智上季營收優於模擬預期，毛利率改善", "en": "MapleForge beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 235, "source": "WhiskyBoss Research（模擬）"},
    {"id": 237, "symbol": "CYGN", "zh": "烏鴉農場推出訂閱服務，瞄準中小企業市場", "en": "CygnusGene launched a subscription aimed at SMB customers.", "sentiment": -1, "hoursAgo": 554, "source": "WhiskyBoss Research（模擬）"},
    {"id": 238, "symbol": "SUM4", "zh": "太陽木材上季營收優於模擬預期，毛利率改善", "en": "SummitStone beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 345, "source": "模擬財經台"},
    {"id": 239, "symbol": "HYDR", "zh": "市場傳言天貓系統評估併購EchoPeak（未證實）", "en": "Rumors say HydraSystems is evaluating a deal with EchoPeak (unconfirmed).", "sentiment": -2, "hoursAgo": 558, "source": "模擬財經台"},
    {"id": 240, "symbol": "WHI2", "zh": "太平洋翅膀機器手臂需求強勁，產能利用率攀升", "en": "Demand for WhiskyLeaf robot arm lifted utilization.", "sentiment": 1, "hoursAgo": 116, "source": "Pad Market Wire（模擬）"},
    {"id": 241, "symbol": "HYD1", "zh": "巨觀鍛造新產品通過CE認證", "en": "HydroNest product passed ISO 9001 certification.", "sentiment": 0, "hoursAgo": 417, "source": "Pad Market Wire（模擬）"},
    {"id": 242, "symbol": "CAR1", "zh": "繪架音訊發布永續報告，碳排強度下降", "en": "CarinaVision sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 55, "source": "Pad Market Wire（模擬）"},
    {"id": 243, "symbol": "SIL2", "zh": "供應鏈消息：數據連結農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for SilverWare.", "sentiment": -2, "hoursAgo": 626, "source": "模擬財經台"},
    {"id": 244, "symbol": "SUM4", "zh": "太陽木材在台南設立研發中心", "en": "SummitStone opened an R&D center in Tainan.", "sentiment": -2, "hoursAgo": 141, "source": "WhiskyBoss Research（模擬）"},
    {"id": 245, "symbol": "FORG", "zh": "織女細胞在奧斯汀設立研發中心", "en": "ForgeChip opened an R&D center in Austin.", "sentiment": 0, "hoursAgo": 168, "source": "模擬財經台"},
    {"id": 246, "symbol": "FLU2", "zh": "漂流網路董事會通過庫藏股計畫（模擬）", "en": "FluxNetworks board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 709, "source": "WhiskyBoss Research（模擬）"},
    {"id": 247, "symbol": "HYD2", "zh": "天貓能源發布永續報告，碳排強度下降", "en": "HydraEnergy sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 647, "source": "虛構交易所快訊"},
    {"id": 248, "symbol": "NOR1", "zh": "躍升系統高層異動，新任技術長上任", "en": "NormaSystems named a new CTO.", "sentiment": 0, "hoursAgo": 713, "source": "模擬財經台"},
    {"id": 249, "symbol": "NORM", "zh": "法人關注躍升星辰現金流與新產品週期", "en": "Institutions focus on NormaSky cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 136, "source": "模擬財經台"},
    {"id": 250, "symbol": "COR4", "zh": "法人關注絲絨獸角現金流與市占率提升", "en": "Institutions focus on CoralFin cash flow and share gains.", "sentiment": 0, "hoursAgo": 278, "source": "WhiskyBoss Research（模擬）"},
    {"id": 251, "symbol": "WAV1", "zh": "分析師調升鍛造健康目標價，理由是市占率提升", "en": "Analysts raised WaveHealth target on share gains.", "sentiment": 2, "hoursAgo": 158, "source": "模擬財經台"},
    {"id": 252, "symbol": "CYG1", "zh": "供應鏈消息：烏鴉海灣農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CygnusLake.", "sentiment": -1, "hoursAgo": 546, "source": "模擬財經台"},
    {"id": 253, "symbol": "NOR1", "zh": "躍升系統董事會通過庫藏股計畫（模擬）", "en": "NormaSystems board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 657, "source": "模擬財經台"},
    {"id": 254, "symbol": "VELA", "zh": "供應鏈消息：矩尺葉片電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VelaWood.", "sentiment": -2, "hoursAgo": 93, "source": "模擬財經台"},
    {"id": 255, "symbol": "AST1", "zh": "太空農場宣布擴建奧斯汀廠區，預計明年量產", "en": "AstraGene will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 433, "source": "Pad Market Wire（模擬）"},
    {"id": 256, "symbol": "AURO", "zh": "蓮花花崗發布永續報告，碳排強度下降", "en": "AuroraMarble sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 149, "source": "模擬財經台"},
    {"id": 257, "symbol": "LYR2", "zh": "供應鏈消息：孔雀星辰量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LyraSky.", "sentiment": -2, "hoursAgo": 606, "source": "Pad Market Wire（模擬）"},
    {"id": 258, "symbol": "MAP1", "zh": "琥珀感知高層異動，新任技術長上任", "en": "MapleMind named a new CTO.", "sentiment": -1, "hoursAgo": 90, "source": "模擬財經台"},
    {"id": 259, "symbol": "ORI4", "zh": "天鷹汽車高層異動，新任財務長上任", "en": "OrionMotors named a new CFO.", "sentiment": 1, "hoursAgo": 16, "source": "WhiskyBoss Research（模擬）"},
    {"id": 260, "symbol": "SIL1", "zh": "分析師調升數據貝殼目標價，理由是訂閱收入成長", "en": "Analysts raised SilverScale target on subscription growth.", "sentiment": -1, "hoursAgo": 129, "source": "Pad Market Wire（模擬）"},
    {"id": 261, "symbol": "SCA1", "zh": "鋼鐵動力高層異動，新任財務長上任", "en": "ScarletDynamics named a new CFO.", "sentiment": -1, "hoursAgo": 383, "source": "Pad Market Wire（模擬）"},
    {"id": 262, "symbol": "LYR2", "zh": "孔雀星辰在新竹設立研發中心", "en": "LyraSky opened an R&D center in Hsinchu.", "sentiment": -1, "hoursAgo": 657, "source": "Pad Market Wire（模擬）"},
    {"id": 263, "symbol": "LOT1", "zh": "法人關注像素工業現金流與海外擴張", "en": "Institutions focus on LotusIndustries cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 159, "source": "虛構交易所快訊"},
    {"id": 264, "symbol": "LYR1", "zh": "孔雀科技董事會通過庫藏股計畫（模擬）", "en": "LyraTek board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 75, "source": "Pad Market Wire（模擬）"},
    {"id": 265, "symbol": "FOR2", "zh": "市場傳言織女海灣評估併購AquilaSun（未證實）", "en": "Rumors say ForgeLake is evaluating a deal with AquilaSun (unconfirmed).", "sentiment": -1, "hoursAgo": 127, "source": "虛構交易所快訊"},
    {"id": 266, "symbol": "INDI", "zh": "青銅燧石在新竹設立研發中心", "en": "IndigoQuartz opened an R&D center in Hsinchu.", "sentiment": -1, "hoursAgo": 609, "source": "Pad Market Wire（模擬）"},
    {"id": 267, "symbol": "PHO5", "zh": "珊瑚中心宣布擴建台南廠區，預計明年量產", "en": "PhoenixPort will expand its Tainan facility for next-year production.", "sentiment": -1, "hoursAgo": 559, "source": "WhiskyBoss Research（模擬）"},
    {"id": 268, "symbol": "THE1", "zh": "超能黃玉上季營收優於模擬預期，毛利率改善", "en": "ThermoOpal beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 371, "source": "WhiskyBoss Research（模擬）"},
    {"id": 269, "symbol": "AURO", "zh": "市場傳言蓮花花崗評估併購PixelPearl（未證實）", "en": "Rumors say AuroraMarble is evaluating a deal with PixelPearl (unconfirmed).", "sentiment": 0, "hoursAgo": 711, "source": "Pad Market Wire（模擬）"},
    {"id": 270, "symbol": "CYG2", "zh": "烏鴉石英發布永續報告，碳排強度下降", "en": "CygnusGarnet sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 211, "source": "Pad Market Wire（模擬）"},
    {"id": 271, "symbol": "FORM", "zh": "法人關注巔峰像素現金流與成本控制", "en": "Institutions focus on FormoKernel cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 127, "source": "WhiskyBoss Research（模擬）"},
    {"id": 272, "symbol": "BAMB", "zh": "瑪瑙巢穴推出訂閱服務，瞄準中小企業市場", "en": "BambooHub launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 186, "source": "模擬財經台"},
    {"id": 273, "symbol": "COR1", "zh": "劍魚珍珠發布永續報告，碳排強度下降", "en": "CorvusShell sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 19, "source": "Pad Market Wire（模擬）"},
    {"id": 274, "symbol": "LYN3", "zh": "山案巢穴新產品通過IATF 16949認證", "en": "LynxHub product passed FCC certification.", "sentiment": -1, "hoursAgo": 68, "source": "Pad Market Wire（模擬）"},
    {"id": 275, "symbol": "ORCH", "zh": "雪松基因董事會通過庫藏股計畫（模擬）", "en": "OrchidCell board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 142, "source": "WhiskyBoss Research（模擬）"},
    {"id": 276, "symbol": "THE1", "zh": "超能黃玉高層異動，新任財務長上任", "en": "ThermoOpal named a new CFO.", "sentiment": 0, "hoursAgo": 221, "source": "虛構交易所快訊"},
    {"id": 277, "symbol": "ATL1", "zh": "天鵝海洋新產品通過ISO 9001認證", "en": "AtlasFarm product passed CE certification.", "sentiment": 0, "hoursAgo": 193, "source": "WhiskyBoss Research（模擬）"},
    {"id": 278, "symbol": "MEN1", "zh": "市場傳言飛馳燧石評估併購HydraSystems（未證實）", "en": "Rumors say MensaQuartz is evaluating a deal with HydraSystems (unconfirmed).", "sentiment": 2, "hoursAgo": 290, "source": "虛構交易所快訊"},
    {"id": 279, "symbol": "PIX3", "zh": "水晶汽車在桃園設立研發中心", "en": "PixelMotors opened an R&D center in Taoyuan.", "sentiment": 2, "hoursAgo": 402, "source": "虛構交易所快訊"},
    {"id": 280, "symbol": "FOR1", "zh": "巔峰巢穴董事會通過庫藏股計畫（模擬）", "en": "FormoHub board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 681, "source": "模擬財經台"},
    {"id": 281, "symbol": "VERT", "zh": "法人關注鈷藍核心現金流與新產品週期", "en": "Institutions focus on VertexVector cash flow and a new product cycle.", "sentiment": 2, "hoursAgo": 547, "source": "模擬財經台"},
    {"id": 282, "symbol": "LYN1", "zh": "法人關注山案矩陣現金流與需求復甦", "en": "Institutions focus on LynxCircuit cash flow and recovering demand.", "sentiment": -2, "hoursAgo": 25, "source": "模擬財經台"},
    {"id": 283, "symbol": "PUL4", "zh": "綻放巢穴宣布擴建新加坡廠區，預計明年量產", "en": "PulseHub will expand its Singapore facility for next-year production.", "sentiment": -1, "hoursAgo": 260, "source": "模擬財經台"},
    {"id": 284, "symbol": "LYN3", "zh": "分析師調升山案巢穴目標價，理由是訂閱收入成長", "en": "Analysts raised LynxHub target on subscription growth.", "sentiment": -2, "hoursAgo": 347, "source": "WhiskyBoss Research（模擬）"},
    {"id": 286, "symbol": "DRI2", "zh": "地圖湖泊新產品通過FCC認證", "en": "DriftRiver product passed ISO 9001 certification.", "sentiment": 1, "hoursAgo": 659, "source": "WhiskyBoss Research（模擬）"},
    {"id": 287, "symbol": "ORC4", "zh": "雪松石材量子模組需求強勁，產能利用率攀升", "en": "Demand for OrchidIsle quantum module lifted utilization.", "sentiment": -1, "hoursAgo": 549, "source": "虛構交易所快訊"},
    {"id": 288, "symbol": "ORI3", "zh": "天鷹木材上季營收優於模擬預期，毛利率改善", "en": "OrionStone beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 447, "source": "Pad Market Wire（模擬）"},
    {"id": 289, "symbol": "THE4", "zh": "超能蛋白發布永續報告，碳排強度下降", "en": "ThermoRuby sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 644, "source": "虛構交易所快訊"},
    {"id": 290, "symbol": "ECH1", "zh": "月光晶片上季營收優於模擬預期，毛利率改善", "en": "EchoByte beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 491, "source": "虛構交易所快訊"},
    {"id": 291, "symbol": "AST1", "zh": "太空農場董事會通過庫藏股計畫（模擬）", "en": "AstraGene board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 105, "source": "虛構交易所快訊"},
    {"id": 292, "symbol": "PHO3", "zh": "珊瑚實驗室發表新一代機器手臂，市場關注出貨進度", "en": "PhoenixLabs unveiled its next robot arm; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 691, "source": "Pad Market Wire（模擬）"},
    {"id": 293, "symbol": "PIC1", "zh": "晨曦獸角上季營收優於模擬預期，毛利率改善", "en": "PictorFin beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 226, "source": "Pad Market Wire（模擬）"},
    {"id": 294, "symbol": "HYD3", "zh": "天貓木材智慧感測器需求強勁，產能利用率攀升", "en": "Demand for HydraStone smart sensor lifted utilization.", "sentiment": -1, "hoursAgo": 94, "source": "模擬財經台"},
    {"id": 295, "symbol": "PHO1", "zh": "法人關注珊瑚葉片現金流與成本控制", "en": "Institutions focus on PhoenixWood cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 613, "source": "Pad Market Wire（模擬）"},
    {"id": 296, "symbol": "LOT3", "zh": "市場傳言像素紅寶評估併購TaiHorn（未證實）", "en": "Rumors say LotusPearl is evaluating a deal with TaiHorn (unconfirmed).", "sentiment": -1, "hoursAgo": 588, "source": "虛構交易所快訊"},
    {"id": 297, "symbol": "ECH1", "zh": "月光晶片與PixelPearl簽署合作備忘錄", "en": "EchoByte signed an MOU with PixelPearl.", "sentiment": -2, "hoursAgo": 296, "source": "模擬財經台"},
    {"id": 298, "symbol": "LUN3", "zh": "虎躍系統發表新一代健康穿戴裝置，市場關注出貨進度", "en": "LunarSystems unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 320, "source": "虛構交易所快訊"},
    {"id": 299, "symbol": "NEB1", "zh": "港灣月亮與AtlasFarm簽署合作備忘錄", "en": "NebulaStar signed an MOU with AtlasFarm.", "sentiment": -1, "hoursAgo": 600, "source": "模擬財經台"},
    {"id": 300, "symbol": "ORI4", "zh": "天鷹汽車新產品通過ISO 9001認證", "en": "OrionMotors product passed ISO 9001 certification.", "sentiment": 2, "hoursAgo": 48, "source": "模擬財經台"},
    {"id": 301, "symbol": "ORC5", "zh": "雪松石榴發表新一代資安套件，市場關注出貨進度", "en": "OrchidTopaz unveiled its next security suite; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 197, "source": "模擬財經台"},
    {"id": 302, "symbol": "ULTR", "zh": "法人關注通量能源現金流與成本控制", "en": "Institutions focus on UltraEnergy cash flow and cost discipline.", "sentiment": -2, "hoursAgo": 224, "source": "虛構交易所快訊"},
    {"id": 303, "symbol": "BIOW", "zh": "熱力連結與PhoenixRobotics簽署合作備忘錄", "en": "BioWare signed an MOU with PhoenixRobotics.", "sentiment": -2, "hoursAgo": 621, "source": "Pad Market Wire（模擬）"},
    {"id": 304, "symbol": "CAR2", "zh": "繪架食品在奧斯汀設立研發中心", "en": "CarinaFoods opened an R&D center in Austin.", "sentiment": -2, "hoursAgo": 8, "source": "Pad Market Wire（模擬）"},
    {"id": 305, "symbol": "HYD3", "zh": "市場傳言天貓木材評估併購EchoAudio（未證實）", "en": "Rumors say HydraStone is evaluating a deal with EchoAudio (unconfirmed).", "sentiment": -1, "hoursAgo": 429, "source": "Pad Market Wire（模擬）"},
    {"id": 306, "symbol": "FOR2", "zh": "織女海灣董事會通過庫藏股計畫（模擬）", "en": "ForgeLake board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 567, "source": "Pad Market Wire（模擬）"},
    {"id": 307, "symbol": "WAV2", "zh": "鍛造光子與NormaSky簽署合作備忘錄", "en": "WaveAudio signed an MOU with NormaSky.", "sentiment": -1, "hoursAgo": 310, "source": "Pad Market Wire（模擬）"},
    {"id": 308, "symbol": "THE1", "zh": "超能黃玉電動載具需求強勁，產能利用率攀升", "en": "Demand for ThermoOpal electric vehicle lifted utilization.", "sentiment": -1, "hoursAgo": 628, "source": "虛構交易所快訊"},
    {"id": 309, "symbol": "VEG2", "zh": "長蛇食品上季營收優於模擬預期，毛利率改善", "en": "VegaFoods beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 450, "source": "模擬財經台"},
    {"id": 310, "symbol": "LYRA", "zh": "孔雀機器人與LunarHealth簽署合作備忘錄", "en": "LyraRobotics signed an MOU with LunarHealth.", "sentiment": 1, "hoursAgo": 21, "source": "Pad Market Wire（模擬）"},
    {"id": 311, "symbol": "MAP1", "zh": "琥珀感知發表新一代電池模組，市場關注出貨進度", "en": "MapleMind unveiled its next battery module; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 523, "source": "Pad Market Wire（模擬）"},
    {"id": 312, "symbol": "GOL1", "zh": "雲端島嶼推出訂閱服務，瞄準企業市場", "en": "GoldenBay launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 32, "source": "虛構交易所快訊"},
    {"id": 313, "symbol": "SIL3", "zh": "市場傳言數據太陽評估併購AquilaVector（未證實）", "en": "Rumors say SilverMoon is evaluating a deal with AquilaVector (unconfirmed).", "sentiment": -1, "hoursAgo": 294, "source": "Pad Market Wire（模擬）"},
    {"id": 314, "symbol": "AMBE", "zh": "供應鏈消息：銀色食品電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AmberFoods.", "sentiment": -1, "hoursAgo": 642, "source": "虛構交易所快訊"},
    {"id": 315, "symbol": "SIL1", "zh": "數據貝殼高層異動，新任營運長上任", "en": "SilverScale named a new COO.", "sentiment": 2, "hoursAgo": 78, "source": "模擬財經台"},
    {"id": 316, "symbol": "CAR1", "zh": "繪架音訊發表新一代電動載具，市場關注出貨進度", "en": "CarinaVision unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 132, "source": "模擬財經台"},
    {"id": 317, "symbol": "LYR1", "zh": "孔雀科技在東京設立研發中心", "en": "LyraTek opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 75, "source": "Pad Market Wire（模擬）"},
    {"id": 318, "symbol": "ORC3", "zh": "雪松生物高層異動，新任營運長上任", "en": "OrchidBio named a new COO.", "sentiment": 0, "hoursAgo": 64, "source": "Pad Market Wire（模擬）"},
    {"id": 319, "symbol": "MEN4", "zh": "飛馳貝殼與CarinaFoods簽署合作備忘錄", "en": "MensaScale signed an MOU with CarinaFoods.", "sentiment": 0, "hoursAgo": 154, "source": "Pad Market Wire（模擬）"},
    {"id": 320, "symbol": "PHO5", "zh": "供應鏈消息：珊瑚中心電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PhoenixPort.", "sentiment": -1, "hoursAgo": 167, "source": "Pad Market Wire（模擬）"},
    {"id": 321, "symbol": "VEL9", "zh": "金色軟體發表新一代電動載具，市場關注出貨進度", "en": "VelvetSoft unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 249, "source": "Pad Market Wire（模擬）"},
    {"id": 322, "symbol": "PAVO", "zh": "船帆太陽宣布擴建新加坡廠區，預計明年量產", "en": "PavoMoon will expand its Singapore facility for next-year production.", "sentiment": -1, "hoursAgo": 703, "source": "Pad Market Wire（模擬）"},
    {"id": 323, "symbol": "SPA1", "zh": "探索門戶高層異動，新任技術長上任", "en": "SparkBridge named a new CTO.", "sentiment": -1, "hoursAgo": 178, "source": "模擬財經台"},
    {"id": 324, "symbol": "PRI1", "zh": "波動位元高層異動，新任財務長上任", "en": "PrimePixel named a new CFO.", "sentiment": 0, "hoursAgo": 12, "source": "模擬財經台"},
    {"id": 325, "symbol": "SUM1", "zh": "市場傳言太陽能源評估併購JadeSky（未證實）", "en": "Rumors say SummitEnergy is evaluating a deal with JadeSky (unconfirmed).", "sentiment": 1, "hoursAgo": 106, "source": "Pad Market Wire（模擬）"},
    {"id": 326, "symbol": "WAVE", "zh": "市場傳言鍛造港口評估併購FormoHub（未證實）", "en": "Rumors say WaveGate is evaluating a deal with FormoHub (unconfirmed).", "sentiment": -1, "hoursAgo": 155, "source": "虛構交易所快訊"},
    {"id": 327, "symbol": "AQUI", "zh": "船底山峰發布永續報告，碳排強度下降", "en": "AquilaSun sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 498, "source": "模擬財經台"},
    {"id": 328, "symbol": "ECOL", "zh": "光學翅膀宣布擴建台中廠區，預計明年量產", "en": "EcoLeaf will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 266, "source": "虛構交易所快訊"},
    {"id": 329, "symbol": "MAP1", "zh": "琥珀感知電池模組需求強勁，產能利用率攀升", "en": "Demand for MapleMind battery module lifted utilization.", "sentiment": 1, "hoursAgo": 12, "source": "Pad Market Wire（模擬）"},
    {"id": 330, "symbol": "LYN2", "zh": "山案電路在奧斯汀設立研發中心", "en": "LynxPhoton opened an R&D center in Austin.", "sentiment": 0, "hoursAgo": 704, "source": "模擬財經台"},
    {"id": 331, "symbol": "SIL3", "zh": "法人關注數據太陽現金流與訂閱收入成長", "en": "Institutions focus on SilverMoon cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 114, "source": "虛構交易所快訊"},
    {"id": 332, "symbol": "COR4", "zh": "絲絨獸角董事會通過庫藏股計畫（模擬）", "en": "CoralFin board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 156, "source": "虛構交易所快訊"},
    {"id": 333, "symbol": "MAP2", "zh": "琥珀食品農業無人機需求強勁，產能利用率攀升", "en": "Demand for MapleFoods farm drone lifted utilization.", "sentiment": -2, "hoursAgo": 263, "source": "虛構交易所快訊"},
    {"id": 334, "symbol": "QUES", "zh": "獵戶食品與WhiskyLeaf簽署合作備忘錄", "en": "QuestFoods signed an MOU with WhiskyLeaf.", "sentiment": 1, "hoursAgo": 385, "source": "模擬財經台"},
    {"id": 335, "symbol": "BLO1", "zh": "分析師調升天琴工坊目標價，理由是成本控制", "en": "Analysts raised BloomWorks target on cost discipline.", "sentiment": 0, "hoursAgo": 605, "source": "Pad Market Wire（模擬）"},
    {"id": 336, "symbol": "COBA", "zh": "高峰湖泊董事會通過庫藏股計畫（模擬）", "en": "CobaltRiver board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 256, "source": "模擬財經台"},
    {"id": 337, "symbol": "MEN4", "zh": "飛馳貝殼新產品通過IATF 16949認證", "en": "MensaScale product passed ISO 9001 certification.", "sentiment": 2, "hoursAgo": 221, "source": "Pad Market Wire（模擬）"},
    {"id": 338, "symbol": "THE4", "zh": "超能蛋白上季營收優於模擬預期，毛利率改善", "en": "ThermoRuby beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 140, "source": "Pad Market Wire（模擬）"},
    {"id": 339, "symbol": "VERT", "zh": "鈷藍核心宣布擴建東京廠區，預計明年量產", "en": "VertexVector will expand its Tokyo facility for next-year production.", "sentiment": 0, "hoursAgo": 109, "source": "Pad Market Wire（模擬）"},
    {"id": 340, "symbol": "CEDA", "zh": "法人關注靛藍燧石現金流與海外擴張", "en": "Institutions focus on CedarQuartz cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 54, "source": "Pad Market Wire（模擬）"},
    {"id": 341, "symbol": "KAV1", "zh": "寶島系統在桃園設立研發中心", "en": "KavaSystems opened an R&D center in Taoyuan.", "sentiment": -1, "hoursAgo": 485, "source": "Pad Market Wire（模擬）"},
    {"id": 342, "symbol": "MEN2", "zh": "飛馳基因發布永續報告，碳排強度下降", "en": "MensaCell sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 201, "source": "虛構交易所快訊"},
    {"id": 343, "symbol": "OPT3", "zh": "極致紅寶上季營收優於模擬預期，毛利率改善", "en": "OptiPearl beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 246, "source": "模擬財經台"},
    {"id": 344, "symbol": "DRA2", "zh": "竹林鱗片推出訂閱服務，瞄準消費者市場", "en": "DragonHorn launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 695, "source": "虛構交易所快訊"},
    {"id": 345, "symbol": "AST1", "zh": "太空農場宣布擴建高雄廠區，預計明年量產", "en": "AstraGene will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 61, "source": "模擬財經台"},
    {"id": 346, "symbol": "COR5", "zh": "分析師調升火花核心目標價，理由是成本控制", "en": "Analysts raised CoreVector target on cost discipline.", "sentiment": 1, "hoursAgo": 43, "source": "WhiskyBoss Research（模擬）"},
    {"id": 347, "symbol": "ZENI", "zh": "市場傳言玉石心智評估併購AstraGene（未證實）", "en": "Rumors say ZenithForge is evaluating a deal with AstraGene (unconfirmed).", "sentiment": 1, "hoursAgo": 211, "source": "虛構交易所快訊"},
    {"id": 348, "symbol": "ORI4", "zh": "天鷹汽車宣布擴建桃園廠區，預計明年量產", "en": "OrionMotors will expand its Taoyuan facility for next-year production.", "sentiment": 0, "hoursAgo": 479, "source": "模擬財經台"},
    {"id": 349, "symbol": "THE4", "zh": "超能蛋白宣布擴建奧斯汀廠區，預計明年量產", "en": "ThermoRuby will expand its Austin facility for next-year production.", "sentiment": 1, "hoursAgo": 681, "source": "WhiskyBoss Research（模擬）"},
    {"id": 350, "symbol": "HYP1", "zh": "核心核心發表新一代電動載具，市場關注出貨進度", "en": "HyperVector unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 404, "source": "模擬財經台"},
    {"id": 351, "symbol": "SIL1", "zh": "數據貝殼高層異動，新任產品長上任", "en": "SilverScale named a new CPO.", "sentiment": 2, "hoursAgo": 128, "source": "Pad Market Wire（模擬）"},
    {"id": 352, "symbol": "LUN4", "zh": "虎躍機器人推出訂閱服務，瞄準消費者市場", "en": "LunarRobotics launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 300, "source": "虛構交易所快訊"},
    {"id": 353, "symbol": "WHIS", "zh": "太平洋石材發布永續報告，碳排強度下降", "en": "WhiskyIsle sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 579, "source": "WhiskyBoss Research（模擬）"},
    {"id": 354, "symbol": "NEB3", "zh": "港灣晶片董事會通過庫藏股計畫（模擬）", "en": "NebulaByte board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 74, "source": "虛構交易所快訊"},
    {"id": 355, "symbol": "VEG2", "zh": "長蛇食品發表新一代電池模組，市場關注出貨進度", "en": "VegaFoods unveiled its next battery module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 470, "source": "WhiskyBoss Research（模擬）"},
    {"id": 356, "symbol": "NOV2", "zh": "供應鏈消息：新星板岩智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NovaFlint.", "sentiment": 0, "hoursAgo": 682, "source": "Pad Market Wire（模擬）"},
    {"id": 357, "symbol": "ATLA", "zh": "天鵝光子宣布擴建東京廠區，預計明年量產", "en": "AtlasAudio will expand its Tokyo facility for next-year production.", "sentiment": -1, "hoursAgo": 174, "source": "虛構交易所快訊"},
    {"id": 358, "symbol": "AURO", "zh": "蓮花花崗新產品通過ISO 9001認證", "en": "AuroraMarble product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 645, "source": "WhiskyBoss Research（模擬）"},
    {"id": 359, "symbol": "MEN2", "zh": "飛馳基因發表新一代遊戲引擎，市場關注出貨進度", "en": "MensaCell unveiled its next game engine; investors watch shipment pace.", "sentiment": 2, "hoursAgo": 620, "source": "虛構交易所快訊"},
    {"id": 361, "symbol": "DRI3", "zh": "地圖石英與PhoenixRobotics簽署合作備忘錄", "en": "DriftGarnet signed an MOU with PhoenixRobotics.", "sentiment": 0, "hoursAgo": 10, "source": "Pad Market Wire（模擬）"},
    {"id": 362, "symbol": "AST3", "zh": "太空系統推出訂閱服務，瞄準消費者市場", "en": "AstraSystems launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 152, "source": "虛構交易所快訊"},
    {"id": 363, "symbol": "ECH1", "zh": "法人關注月光晶片現金流與需求復甦", "en": "Institutions focus on EchoByte cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 317, "source": "虛構交易所快訊"},
    {"id": 365, "symbol": "PUL5", "zh": "綻放天空推出訂閱服務，瞄準企業市場", "en": "PulseOcean launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 691, "source": "虛構交易所快訊"},
    {"id": 366, "symbol": "PUL4", "zh": "綻放巢穴董事會通過庫藏股計畫（模擬）", "en": "PulseHub board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 413, "source": "虛構交易所快訊"},
    {"id": 367, "symbol": "BIOF", "zh": "熱力板岩推出訂閱服務，瞄準消費者市場", "en": "BioFlint launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 393, "source": "WhiskyBoss Research（模擬）"},
    {"id": 368, "symbol": "ONY1", "zh": "緋紅山峰上季營收優於模擬預期，毛利率改善", "en": "OnyxSun beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 350, "source": "模擬財經台"},
    {"id": 369, "symbol": "BLO2", "zh": "天琴遊戲新產品通過CE認證", "en": "BloomGames product passed IATF 16949 certification.", "sentiment": 0, "hoursAgo": 271, "source": "WhiskyBoss Research（模擬）"},
    {"id": 370, "symbol": "AQU1", "zh": "船底位元與VegaGranite簽署合作備忘錄", "en": "AquilaPixel signed an MOU with VegaGranite.", "sentiment": -1, "hoursAgo": 586, "source": "模擬財經台"},
    {"id": 371, "symbol": "VELV", "zh": "分析師調升金色紅寶目標價，理由是訂閱收入成長", "en": "Analysts raised VelvetPearl target on subscription growth.", "sentiment": 1, "hoursAgo": 584, "source": "模擬財經台"},
    {"id": 372, "symbol": "PAV1", "zh": "船帆橋樑新產品通過ISO 9001認證", "en": "PavoLink product passed CE certification.", "sentiment": 0, "hoursAgo": 661, "source": "Pad Market Wire（模擬）"},
    {"id": 373, "symbol": "THE2", "zh": "超能珍珠發布永續報告，碳排強度下降", "en": "ThermoShell sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 228, "source": "WhiskyBoss Research（模擬）"},
    {"id": 374, "symbol": "DRI4", "zh": "地圖電路高層異動，新任產品長上任", "en": "DriftPhoton named a new CPO.", "sentiment": 1, "hoursAgo": 201, "source": "Pad Market Wire（模擬）"},
    {"id": 375, "symbol": "DRIF", "zh": "地圖雲端與VegaGames簽署合作備忘錄", "en": "DriftCloud signed an MOU with VegaGames.", "sentiment": 1, "hoursAgo": 552, "source": "WhiskyBoss Research（模擬）"},
    {"id": 377, "symbol": "COB2", "zh": "高峰葉片宣布擴建東京廠區，預計明年量產", "en": "CobaltWood will expand its Tokyo facility for next-year production.", "sentiment": -1, "hoursAgo": 356, "source": "模擬財經台"},
    {"id": 378, "symbol": "PAVO", "zh": "船帆太陽上季營收優於模擬預期，毛利率改善", "en": "PavoMoon beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 354, "source": "WhiskyBoss Research（模擬）"},
    {"id": 379, "symbol": "VEL1", "zh": "金色石榴發布永續報告，碳排強度下降", "en": "VelvetTopaz sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 242, "source": "WhiskyBoss Research（模擬）"},
    {"id": 380, "symbol": "PUL1", "zh": "綻放紅寶宣布擴建奧斯汀廠區，預計明年量產", "en": "PulsePearl will expand its Austin facility for next-year production.", "sentiment": 2, "hoursAgo": 485, "source": "WhiskyBoss Research（模擬）"},
    {"id": 381, "symbol": "QUE2", "zh": "獵戶汽車與FormoPhoton簽署合作備忘錄", "en": "QuestMotors signed an MOU with FormoPhoton.", "sentiment": 1, "hoursAgo": 248, "source": "模擬財經台"},
    {"id": 382, "symbol": "AST1", "zh": "太空農場發表新一代資安套件，市場關注出貨進度", "en": "AstraGene unveiled its next security suite; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 449, "source": "虛構交易所快訊"},
    {"id": 383, "symbol": "PAVO", "zh": "船帆太陽高層異動，新任產品長上任", "en": "PavoMoon named a new CPO.", "sentiment": -2, "hoursAgo": 546, "source": "Pad Market Wire（模擬）"},
    {"id": 384, "symbol": "ATLA", "zh": "天鵝光子新產品通過FCC認證", "en": "AtlasAudio product passed ISO 27001 certification.", "sentiment": -1, "hoursAgo": 140, "source": "虛構交易所快訊"},
    {"id": 385, "symbol": "LYR2", "zh": "孔雀星辰與FluxNetworks簽署合作備忘錄", "en": "LyraSky signed an MOU with FluxNetworks.", "sentiment": 0, "hoursAgo": 410, "source": "Pad Market Wire（模擬）"},
    {"id": 386, "symbol": "OPT3", "zh": "極致紅寶新產品通過ISO 9001認證", "en": "OptiPearl product passed ISO 9001 certification.", "sentiment": 2, "hoursAgo": 226, "source": "模擬財經台"},
    {"id": 387, "symbol": "VELV", "zh": "金色紅寶資安套件需求強勁，產能利用率攀升", "en": "Demand for VelvetPearl security suite lifted utilization.", "sentiment": 0, "hoursAgo": 542, "source": "WhiskyBoss Research（模擬）"},
    {"id": 388, "symbol": "CYG1", "zh": "烏鴉海灣發布永續報告，碳排強度下降", "en": "CygnusLake sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 640, "source": "Pad Market Wire（模擬）"},
    {"id": 389, "symbol": "AQU3", "zh": "船底葉片發布永續報告，碳排強度下降", "en": "AquilaWood sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 57, "source": "模擬財經台"},
    {"id": 390, "symbol": "BIOW", "zh": "熱力連結在東京設立研發中心", "en": "BioWare opened an R&D center in Tokyo.", "sentiment": 2, "hoursAgo": 314, "source": "虛構交易所快訊"},
    {"id": 391, "symbol": "MENS", "zh": "飛馳光子董事會通過庫藏股計畫（模擬）", "en": "MensaAudio board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 615, "source": "WhiskyBoss Research（模擬）"},
    {"id": 392, "symbol": "THER", "zh": "市場傳言超能獸角評估併購NeuroGene（未證實）", "en": "Rumors say ThermoFin is evaluating a deal with NeuroGene (unconfirmed).", "sentiment": -1, "hoursAgo": 81, "source": "模擬財經台"},
    {"id": 393, "symbol": "PAV1", "zh": "船帆橋樑新產品通過CE認證", "en": "PavoLink product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 274, "source": "模擬財經台"},
    {"id": 394, "symbol": "SUM1", "zh": "太陽能源在新竹設立研發中心", "en": "SummitEnergy opened an R&D center in Hsinchu.", "sentiment": -2, "hoursAgo": 680, "source": "模擬財經台"},
    {"id": 395, "symbol": "ORI4", "zh": "天鷹汽車高層異動，新任技術長上任", "en": "OrionMotors named a new CTO.", "sentiment": 1, "hoursAgo": 703, "source": "Pad Market Wire（模擬）"},
    {"id": 396, "symbol": "VEL5", "zh": "法人關注金色海灣現金流與訂閱收入成長", "en": "Institutions focus on VelvetLake cash flow and subscription growth.", "sentiment": -2, "hoursAgo": 302, "source": "WhiskyBoss Research（模擬）"},
    {"id": 397, "symbol": "PAC2", "zh": "極光位元發表新一代健康穿戴裝置，市場關注出貨進度", "en": "PacificPixel unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 388, "source": "Pad Market Wire（模擬）"},
    {"id": 398, "symbol": "SUM1", "zh": "分析師調升太陽能源目標價，理由是需求復甦", "en": "Analysts raised SummitEnergy target on recovering demand.", "sentiment": -2, "hoursAgo": 93, "source": "模擬財經台"},
    {"id": 399, "symbol": "LOTU", "zh": "像素天空新產品通過ISO 9001認證", "en": "LotusOcean product passed ISO 27001 certification.", "sentiment": 0, "hoursAgo": 102, "source": "模擬財經台"},
    {"id": 400, "symbol": "AQU5", "zh": "船底電路發表新一代智慧感測器，市場關注出貨進度", "en": "AquilaPhoton unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 694, "source": "虛構交易所快訊"},
    {"id": 401, "symbol": "HYDR", "zh": "天貓系統推出訂閱服務，瞄準醫療市場", "en": "HydraSystems launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 616, "source": "模擬財經台"},
    {"id": 402, "symbol": "AQU6", "zh": "船底感知與OnyxByte簽署合作備忘錄", "en": "AquilaMind signed an MOU with OnyxByte.", "sentiment": -1, "hoursAgo": 210, "source": "虛構交易所快訊"},
    {"id": 403, "symbol": "NEU2", "zh": "水力農場宣布擴建高雄廠區，預計明年量產", "en": "NeuroGene will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 587, "source": "虛構交易所快訊"},
    {"id": 404, "symbol": "PAVO", "zh": "船帆太陽在高雄設立研發中心", "en": "PavoMoon opened an R&D center in Kaohsiung.", "sentiment": -1, "hoursAgo": 276, "source": "Pad Market Wire（模擬）"},
    {"id": 405, "symbol": "NOVA", "zh": "供應鏈消息：新星航太電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NovaAero.", "sentiment": -1, "hoursAgo": 263, "source": "Pad Market Wire（模擬）"},
    {"id": 406, "symbol": "CRY2", "zh": "蘭花核心在高雄設立研發中心", "en": "CrystalVector opened an R&D center in Kaohsiung.", "sentiment": 2, "hoursAgo": 448, "source": "Pad Market Wire（模擬）"},
    {"id": 407, "symbol": "PHO3", "zh": "珊瑚實驗室發布永續報告，碳排強度下降", "en": "PhoenixLabs sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 287, "source": "模擬財經台"},
    {"id": 408, "symbol": "SUM2", "zh": "太陽基因上季營收優於模擬預期，毛利率改善", "en": "SummitCell beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 309, "source": "Pad Market Wire（模擬）"},
    {"id": 409, "symbol": "MEN4", "zh": "法人關注飛馳貝殼現金流與市占率提升", "en": "Institutions focus on MensaScale cash flow and share gains.", "sentiment": -2, "hoursAgo": 477, "source": "Pad Market Wire（模擬）"},
    {"id": 410, "symbol": "HYP1", "zh": "核心核心推出訂閱服務，瞄準企業市場", "en": "HyperVector launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 7, "source": "模擬財經台"},
    {"id": 411, "symbol": "ORC3", "zh": "雪松生物發布永續報告，碳排強度下降", "en": "OrchidBio sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 482, "source": "Pad Market Wire（模擬）"},
    {"id": 413, "symbol": "ORC5", "zh": "供應鏈消息：雪松石榴電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OrchidTopaz.", "sentiment": -2, "hoursAgo": 594, "source": "模擬財經台"},
    {"id": 414, "symbol": "NEB1", "zh": "港灣月亮在台南設立研發中心", "en": "NebulaStar opened an R&D center in Tainan.", "sentiment": 2, "hoursAgo": 550, "source": "模擬財經台"},
    {"id": 415, "symbol": "SOLA", "zh": "鳳凰工業發表新一代機器手臂，市場關注出貨進度", "en": "SolarIndustries unveiled its next robot arm; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 252, "source": "虛構交易所快訊"},
    {"id": 416, "symbol": "ECH2", "zh": "分析師調升月光島嶼目標價，理由是訂閱收入成長", "en": "Analysts raised EchoBay target on subscription growth.", "sentiment": 1, "hoursAgo": 199, "source": "虛構交易所快訊"},
    {"id": 417, "symbol": "PULS", "zh": "綻放中心董事會通過庫藏股計畫（模擬）", "en": "PulsePort board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 60, "source": "WhiskyBoss Research（模擬）"},
    {"id": 418, "symbol": "AURO", "zh": "蓮花花崗新產品通過CE認證", "en": "AuroraMarble product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 92, "source": "虛構交易所快訊"},
    {"id": 419, "symbol": "CRY1", "zh": "蘭花星辰高層異動，新任產品長上任", "en": "CrystalSky named a new CPO.", "sentiment": -1, "hoursAgo": 520, "source": "虛構交易所快訊"},
    {"id": 420, "symbol": "VEL1", "zh": "金色石榴推出訂閱服務，瞄準教育市場", "en": "VelvetTopaz launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 670, "source": "WhiskyBoss Research（模擬）"},
    {"id": 421, "symbol": "TIG1", "zh": "楓葉河流加速晶片需求強勁，產能利用率攀升", "en": "Demand for TigerPeak accelerator chip lifted utilization.", "sentiment": 0, "hoursAgo": 87, "source": "WhiskyBoss Research（模擬）"},
    {"id": 422, "symbol": "HYD3", "zh": "分析師調升天貓木材目標價，理由是市占率提升", "en": "Analysts raised HydraStone target on share gains.", "sentiment": -1, "hoursAgo": 266, "source": "Pad Market Wire（模擬）"},
    {"id": 423, "symbol": "HYPE", "zh": "核心大理上季營收優於模擬預期，毛利率改善", "en": "HyperSlate beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 331, "source": "虛構交易所快訊"},
    {"id": 424, "symbol": "AURO", "zh": "供應鏈消息：蓮花花崗遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AuroraMarble.", "sentiment": 2, "hoursAgo": 630, "source": "模擬財經台"},
    {"id": 425, "symbol": "MAP2", "zh": "琥珀食品董事會通過庫藏股計畫（模擬）", "en": "MapleFoods board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 458, "source": "Pad Market Wire（模擬）"},
    {"id": 426, "symbol": "LYRA", "zh": "孔雀機器人上季營收優於模擬預期，毛利率改善", "en": "LyraRobotics beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 162, "source": "Pad Market Wire（模擬）"},
    {"id": 427, "symbol": "ECOL", "zh": "光學翅膀發表新一代電動載具，市場關注出貨進度", "en": "EcoLeaf unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 667, "source": "Pad Market Wire（模擬）"},
    {"id": 428, "symbol": "NEB6", "zh": "港灣紅寶上季營收優於模擬預期，毛利率改善", "en": "NebulaPearl beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 681, "source": "模擬財經台"},
    {"id": 429, "symbol": "SIL2", "zh": "數據連結發表新一代光學鏡頭，市場關注出貨進度", "en": "SilverWare unveiled its next optical lens; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 182, "source": "WhiskyBoss Research（模擬）"},
    {"id": 430, "symbol": "PRI2", "zh": "波動航太與OrionQuartz簽署合作備忘錄", "en": "PrimeAero signed an MOU with OrionQuartz.", "sentiment": 2, "hoursAgo": 375, "source": "虛構交易所快訊"},
    {"id": 431, "symbol": "SUMM", "zh": "太陽中心與DriftRiver簽署合作備忘錄", "en": "SummitPort signed an MOU with DriftRiver.", "sentiment": 1, "hoursAgo": 87, "source": "虛構交易所快訊"},
    {"id": 432, "symbol": "ECH3", "zh": "月光光子發表新一代機器手臂，市場關注出貨進度", "en": "EchoAudio unveiled its next robot arm; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 633, "source": "虛構交易所快訊"},
    {"id": 433, "symbol": "VEL6", "zh": "市場傳言矩尺鱗片評估併購VelvetPixel（未證實）", "en": "Rumors say VelaHorn is evaluating a deal with VelvetPixel (unconfirmed).", "sentiment": -2, "hoursAgo": 46, "source": "虛構交易所快訊"},
    {"id": 434, "symbol": "VEG3", "zh": "市場傳言長蛇遊戲評估併購TigerSun（未證實）", "en": "Rumors say VegaGames is evaluating a deal with TigerSun (unconfirmed).", "sentiment": 2, "hoursAgo": 287, "source": "WhiskyBoss Research（模擬）"},
    {"id": 435, "symbol": "WHI1", "zh": "市場傳言太平洋湖泊評估併購AquilaMind（未證實）", "en": "Rumors say WhiskyRiver is evaluating a deal with AquilaMind (unconfirmed).", "sentiment": 0, "hoursAgo": 28, "source": "虛構交易所快訊"},
    {"id": 436, "symbol": "CRY1", "zh": "分析師調升蘭花星辰目標價，理由是成本控制", "en": "Analysts raised CrystalSky target on cost discipline.", "sentiment": -1, "hoursAgo": 101, "source": "虛構交易所快訊"},
    {"id": 437, "symbol": "SOLA", "zh": "鳳凰工業與ScarletDynamics簽署合作備忘錄", "en": "SolarIndustries signed an MOU with ScarletDynamics.", "sentiment": 0, "hoursAgo": 569, "source": "WhiskyBoss Research（模擬）"},
    {"id": 438, "symbol": "VEGA", "zh": "長蛇農場高層異動，新任產品長上任", "en": "VegaGene named a new CPO.", "sentiment": -1, "hoursAgo": 630, "source": "Pad Market Wire（模擬）"},
    {"id": 439, "symbol": "ORB1", "zh": "龍騰河流推出訂閱服務，瞄準企業市場", "en": "OrbitPeak launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 32, "source": "模擬財經台"},
    {"id": 440, "symbol": "WAVE", "zh": "鍛造港口發布永續報告，碳排強度下降", "en": "WaveGate sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 197, "source": "模擬財經台"},
    {"id": 441, "symbol": "TIGE", "zh": "市場傳言楓葉山峰評估併購LunarRiver（未證實）", "en": "Rumors say TigerSun is evaluating a deal with LunarRiver (unconfirmed).", "sentiment": 1, "hoursAgo": 716, "source": "模擬財經台"},
    {"id": 442, "symbol": "ATL2", "zh": "市場傳言天鵝遊戲評估併購PulsePearl（未證實）", "en": "Rumors say AtlasGames is evaluating a deal with PulsePearl (unconfirmed).", "sentiment": 1, "hoursAgo": 525, "source": "Pad Market Wire（模擬）"},
    {"id": 443, "symbol": "DRA3", "zh": "竹林光子新產品通過UL認證", "en": "DragonAudio product passed ISO 9001 certification.", "sentiment": -2, "hoursAgo": 668, "source": "WhiskyBoss Research（模擬）"},
    {"id": 444, "symbol": "ORC4", "zh": "雪松石材宣布擴建新加坡廠區，預計明年量產", "en": "OrchidIsle will expand its Singapore facility for next-year production.", "sentiment": 1, "hoursAgo": 94, "source": "虛構交易所快訊"},
    {"id": 445, "symbol": "ORB3", "zh": "龍騰像素上季營收優於模擬預期，毛利率改善", "en": "OrbitKernel beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 174, "source": "模擬財經台"},
    {"id": 446, "symbol": "ORB3", "zh": "分析師調升龍騰像素目標價，理由是成本控制", "en": "Analysts raised OrbitKernel target on cost discipline.", "sentiment": 0, "hoursAgo": 98, "source": "虛構交易所快訊"},
    {"id": 447, "symbol": "SUM4", "zh": "市場傳言太陽木材評估併購BloomGames（未證實）", "en": "Rumors say SummitStone is evaluating a deal with BloomGames (unconfirmed).", "sentiment": -1, "hoursAgo": 664, "source": "WhiskyBoss Research（模擬）"},
    {"id": 448, "symbol": "LOT2", "zh": "像素鱗片推出訂閱服務，瞄準教育市場", "en": "LotusHorn launched a subscription aimed at education customers.", "sentiment": -1, "hoursAgo": 115, "source": "WhiskyBoss Research（模擬）"},
    {"id": 449, "symbol": "VEGA", "zh": "長蛇農場電池模組需求強勁，產能利用率攀升", "en": "Demand for VegaGene battery module lifted utilization.", "sentiment": 1, "hoursAgo": 275, "source": "WhiskyBoss Research（模擬）"},
    {"id": 450, "symbol": "MAP1", "zh": "琥珀感知上季營收優於模擬預期，毛利率改善", "en": "MapleMind beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 573, "source": "虛構交易所快訊"},
    {"id": 451, "symbol": "PAV2", "zh": "船帆花崗新產品通過FCC認證", "en": "PavoMarble product passed FCC certification.", "sentiment": -1, "hoursAgo": 244, "source": "虛構交易所快訊"},
    {"id": 452, "symbol": "NEBU", "zh": "分析師調升港灣魚鰭目標價，理由是需求復甦", "en": "Analysts raised NebulaWing target on recovering demand.", "sentiment": -1, "hoursAgo": 239, "source": "Pad Market Wire（模擬）"},
    {"id": 453, "symbol": "MICR", "zh": "首選遊戲董事會通過庫藏股計畫（模擬）", "en": "MicroGames board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 511, "source": "Pad Market Wire（模擬）"},
    {"id": 454, "symbol": "OPT1", "zh": "供應鏈消息：極致貝殼智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OptiScale.", "sentiment": -1, "hoursAgo": 536, "source": "Pad Market Wire（模擬）"},
    {"id": 455, "symbol": "COB2", "zh": "分析師調升高峰葉片目標價，理由是新產品週期", "en": "Analysts raised CobaltWood target on a new product cycle.", "sentiment": 0, "hoursAgo": 212, "source": "WhiskyBoss Research（模擬）"},
    {"id": 456, "symbol": "PUL2", "zh": "供應鏈消息：綻放鍛造雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PulseNest.", "sentiment": 0, "hoursAgo": 473, "source": "WhiskyBoss Research（模擬）"},
    {"id": 457, "symbol": "VELA", "zh": "矩尺葉片在桃園設立研發中心", "en": "VelaWood opened an R&D center in Taoyuan.", "sentiment": -1, "hoursAgo": 558, "source": "模擬財經台"},
    {"id": 458, "symbol": "NOV2", "zh": "新星板岩高層異動，新任財務長上任", "en": "NovaFlint named a new CFO.", "sentiment": 1, "hoursAgo": 504, "source": "虛構交易所快訊"},
    {"id": 459, "symbol": "CRY2", "zh": "供應鏈消息：蘭花核心電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CrystalVector.", "sentiment": 1, "hoursAgo": 347, "source": "WhiskyBoss Research（模擬）"},
    {"id": 460, "symbol": "HYD1", "zh": "分析師調升巨觀鍛造目標價，理由是需求復甦", "en": "Analysts raised HydroNest target on recovering demand.", "sentiment": -1, "hoursAgo": 634, "source": "虛構交易所快訊"},
    {"id": 461, "symbol": "WHIS", "zh": "太平洋石材推出訂閱服務，瞄準醫療市場", "en": "WhiskyIsle launched a subscription aimed at healthcare customers.", "sentiment": 0, "hoursAgo": 510, "source": "Pad Market Wire（模擬）"},
    {"id": 462, "symbol": "APE1", "zh": "脈衝農場新產品通過ISO 9001認證", "en": "ApexGene product passed ISO 27001 certification.", "sentiment": 2, "hoursAgo": 594, "source": "虛構交易所快訊"},
    {"id": 463, "symbol": "SCA2", "zh": "鋼鐵系統上季營收優於模擬預期，毛利率改善", "en": "ScarletSystems beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 159, "source": "WhiskyBoss Research（模擬）"},
    {"id": 465, "symbol": "NOV2", "zh": "新星板岩發表新一代加速晶片，市場關注出貨進度", "en": "NovaFlint unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 418, "source": "虛構交易所快訊"},
    {"id": 466, "symbol": "ORB5", "zh": "供應鏈消息：龍騰蛋白智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OrbitRuby.", "sentiment": 1, "hoursAgo": 150, "source": "WhiskyBoss Research（模擬）"},
    {"id": 467, "symbol": "QUE2", "zh": "獵戶汽車高層異動，新任技術長上任", "en": "QuestMotors named a new CTO.", "sentiment": 0, "hoursAgo": 7, "source": "Pad Market Wire（模擬）"},
    {"id": 468, "symbol": "ECHO", "zh": "月光河流宣布擴建台南廠區，預計明年量產", "en": "EchoPeak will expand its Tainan facility for next-year production.", "sentiment": -1, "hoursAgo": 585, "source": "WhiskyBoss Research（模擬）"},
    {"id": 469, "symbol": "DRA1", "zh": "分析師調升竹林音訊目標價，理由是成本控制", "en": "Analysts raised DragonVision target on cost discipline.", "sentiment": 2, "hoursAgo": 337, "source": "WhiskyBoss Research（模擬）"},
    {"id": 470, "symbol": "SCA2", "zh": "鋼鐵系統推出訂閱服務，瞄準中小企業市場", "en": "ScarletSystems launched a subscription aimed at SMB customers.", "sentiment": 0, "hoursAgo": 558, "source": "虛構交易所快訊"},
    {"id": 471, "symbol": "HAR2", "zh": "軌道天空高層異動，新任財務長上任", "en": "HarborOcean named a new CFO.", "sentiment": 0, "hoursAgo": 197, "source": "模擬財經台"},
    {"id": 472, "symbol": "SIL3", "zh": "供應鏈消息：數據太陽光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for SilverMoon.", "sentiment": 2, "hoursAgo": 558, "source": "虛構交易所快訊"},
    {"id": 473, "symbol": "FOR3", "zh": "巔峰航太遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for FormoAero game engine lifted utilization.", "sentiment": -1, "hoursAgo": 358, "source": "Pad Market Wire（模擬）"},
    {"id": 474, "symbol": "FOR6", "zh": "巔峰電路上季營收優於模擬預期，毛利率改善", "en": "FormoPhoton beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 609, "source": "Pad Market Wire（模擬）"},
    {"id": 475, "symbol": "SILV", "zh": "數據石材上季營收優於模擬預期，毛利率改善", "en": "SilverIsle beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 109, "source": "虛構交易所快訊"},
    {"id": 476, "symbol": "ORIO", "zh": "市場傳言天鷹燧石評估併購QuestAudio（未證實）", "en": "Rumors say OrionQuartz is evaluating a deal with QuestAudio (unconfirmed).", "sentiment": 0, "hoursAgo": 187, "source": "Pad Market Wire（模擬）"},
    {"id": 477, "symbol": "DATA", "zh": "航空汽車推出訂閱服務，瞄準教育市場", "en": "DataMotors launched a subscription aimed at education customers.", "sentiment": -1, "hoursAgo": 244, "source": "Pad Market Wire（模擬）"},
    {"id": 478, "symbol": "PAC1", "zh": "極光葉片在東京設立研發中心", "en": "PacificWood opened an R&D center in Tokyo.", "sentiment": 1, "hoursAgo": 132, "source": "虛構交易所快訊"},
    {"id": 479, "symbol": "COB1", "zh": "高峰花崗雲端平台需求強勁，產能利用率攀升", "en": "Demand for CobaltMarble cloud platform lifted utilization.", "sentiment": 0, "hoursAgo": 475, "source": "模擬財經台"},
    {"id": 480, "symbol": "LUN1", "zh": "法人關注虎躍健康現金流與市占率提升", "en": "Institutions focus on LunarHealth cash flow and share gains.", "sentiment": 0, "hoursAgo": 49, "source": "虛構交易所快訊"},
    {"id": 481, "symbol": "VEG3", "zh": "長蛇遊戲在東京設立研發中心", "en": "VegaGames opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 370, "source": "WhiskyBoss Research（模擬）"},
    {"id": 482, "symbol": "ATLA", "zh": "天鵝光子在東京設立研發中心", "en": "AtlasAudio opened an R&D center in Tokyo.", "sentiment": -2, "hoursAgo": 98, "source": "WhiskyBoss Research（模擬）"},
    {"id": 483, "symbol": "FLU1", "zh": "漂流核心推出訂閱服務，瞄準教育市場", "en": "FluxVector launched a subscription aimed at education customers.", "sentiment": -2, "hoursAgo": 651, "source": "WhiskyBoss Research（模擬）"},
    {"id": 484, "symbol": "FOR3", "zh": "巔峰航太加速晶片需求強勁，產能利用率攀升", "en": "Demand for FormoAero accelerator chip lifted utilization.", "sentiment": -2, "hoursAgo": 223, "source": "WhiskyBoss Research（模擬）"},
    {"id": 485, "symbol": "WAVE", "zh": "鍛造港口宣布擴建新加坡廠區，預計明年量產", "en": "WaveGate will expand its Singapore facility for next-year production.", "sentiment": 2, "hoursAgo": 551, "source": "模擬財經台"},
    {"id": 486, "symbol": "FLUX", "zh": "法人關注漂流農場現金流與訂閱收入成長", "en": "Institutions focus on FluxGene cash flow and subscription growth.", "sentiment": -2, "hoursAgo": 591, "source": "WhiskyBoss Research（模擬）"},
    {"id": 487, "symbol": "ORB5", "zh": "分析師調升龍騰蛋白目標價，理由是成本控制", "en": "Analysts raised OrbitRuby target on cost discipline.", "sentiment": -2, "hoursAgo": 369, "source": "虛構交易所快訊"},
    {"id": 488, "symbol": "PHOE", "zh": "市場傳言珊瑚門戶評估併購OrchidRiver（未證實）", "en": "Rumors say PhoenixBridge is evaluating a deal with OrchidRiver (unconfirmed).", "sentiment": -1, "hoursAgo": 466, "source": "虛構交易所快訊"},
    {"id": 489, "symbol": "CRY1", "zh": "蘭花星辰董事會通過庫藏股計畫（模擬）", "en": "CrystalSky board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 109, "source": "WhiskyBoss Research（模擬）"},
    {"id": 490, "symbol": "THER", "zh": "超能獸角新產品通過IATF 16949認證", "en": "ThermoFin product passed ISO 27001 certification.", "sentiment": 2, "hoursAgo": 476, "source": "WhiskyBoss Research（模擬）"},
    {"id": 491, "symbol": "FORM", "zh": "巔峰像素智慧感測器需求強勁，產能利用率攀升", "en": "Demand for FormoKernel smart sensor lifted utilization.", "sentiment": 2, "hoursAgo": 57, "source": "虛構交易所快訊"},
    {"id": 492, "symbol": "NEB4", "zh": "港灣燧石發表新一代光學鏡頭，市場關注出貨進度", "en": "NebulaQuartz unveiled its next optical lens; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 109, "source": "WhiskyBoss Research（模擬）"},
    {"id": 493, "symbol": "NOR1", "zh": "躍升系統與CloudHub簽署合作備忘錄", "en": "NormaSystems signed an MOU with CloudHub.", "sentiment": 1, "hoursAgo": 197, "source": "Pad Market Wire（模擬）"},
    {"id": 494, "symbol": "OPT1", "zh": "市場傳言極致貝殼評估併購DataMotors（未證實）", "en": "Rumors say OptiScale is evaluating a deal with DataMotors (unconfirmed).", "sentiment": 1, "hoursAgo": 528, "source": "虛構交易所快訊"},
    {"id": 495, "symbol": "WAV2", "zh": "鍛造光子新產品通過FCC認證", "en": "WaveAudio product passed ISO 27001 certification.", "sentiment": 0, "hoursAgo": 661, "source": "WhiskyBoss Research（模擬）"},
    {"id": 496, "symbol": "NEB3", "zh": "港灣晶片與GoldenBay簽署合作備忘錄", "en": "NebulaByte signed an MOU with GoldenBay.", "sentiment": 2, "hoursAgo": 343, "source": "Pad Market Wire（模擬）"},
    {"id": 497, "symbol": "COR5", "zh": "火花核心宣布擴建東京廠區，預計明年量產", "en": "CoreVector will expand its Tokyo facility for next-year production.", "sentiment": -2, "hoursAgo": 31, "source": "WhiskyBoss Research（模擬）"},
    {"id": 498, "symbol": "CAR2", "zh": "繪架食品發布永續報告，碳排強度下降", "en": "CarinaFoods sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 412, "source": "模擬財經台"},
    {"id": 499, "symbol": "PUL3", "zh": "綻放矩陣與FormoSlate簽署合作備忘錄", "en": "PulseCircuit signed an MOU with FormoSlate.", "sentiment": 2, "hoursAgo": 439, "source": "WhiskyBoss Research（模擬）"},
    {"id": 500, "symbol": "AURO", "zh": "供應鏈消息：蓮花花崗電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AuroraMarble.", "sentiment": 0, "hoursAgo": 48, "source": "模擬財經台"},
    {"id": 501, "symbol": "PAV1", "zh": "船帆橋樑發布永續報告，碳排強度下降", "en": "PavoLink sustainability report shows lower carbon intensity.", "sentiment": -2, "hoursAgo": 308, "source": "WhiskyBoss Research（模擬）"},
    {"id": 502, "symbol": "DRI2", "zh": "供應鏈消息：地圖湖泊光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for DriftRiver.", "sentiment": 2, "hoursAgo": 116, "source": "模擬財經台"},
    {"id": 503, "symbol": "PAV2", "zh": "船帆花崗高層異動，新任財務長上任", "en": "PavoMarble named a new CFO.", "sentiment": 0, "hoursAgo": 59, "source": "Pad Market Wire（模擬）"},
    {"id": 504, "symbol": "NOV1", "zh": "分析師調升新星巢穴目標價，理由是成本控制", "en": "Analysts raised NovaHub target on cost discipline.", "sentiment": 1, "hoursAgo": 530, "source": "虛構交易所快訊"},
    {"id": 505, "symbol": "KAV2", "zh": "寶島實驗室推出訂閱服務，瞄準企業市場", "en": "KavaLabs launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 187, "source": "Pad Market Wire（模擬）"},
    {"id": 506, "symbol": "ORB1", "zh": "龍騰河流發布永續報告，碳排強度下降", "en": "OrbitPeak sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 310, "source": "虛構交易所快訊"},
    {"id": 507, "symbol": "DRA1", "zh": "竹林音訊新產品通過ISO 9001認證", "en": "DragonVision product passed ISO 27001 certification.", "sentiment": 1, "hoursAgo": 471, "source": "Pad Market Wire（模擬）"},
    {"id": 508, "symbol": "COR5", "zh": "火花核心發布永續報告，碳排強度下降", "en": "CoreVector sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 311, "source": "Pad Market Wire（模擬）"},
    {"id": 509, "symbol": "PIX3", "zh": "法人關注水晶汽車現金流與市占率提升", "en": "Institutions focus on PixelMotors cash flow and share gains.", "sentiment": 1, "hoursAgo": 205, "source": "Pad Market Wire（模擬）"},
    {"id": 510, "symbol": "ASTR", "zh": "太空石英新產品通過CE認證", "en": "AstraGarnet product passed IATF 16949 certification.", "sentiment": 0, "hoursAgo": 441, "source": "Pad Market Wire（模擬）"},
    {"id": 511, "symbol": "AMBE", "zh": "法人關注銀色食品現金流與市占率提升", "en": "Institutions focus on AmberFoods cash flow and share gains.", "sentiment": -1, "hoursAgo": 643, "source": "Pad Market Wire（模擬）"},
    {"id": 512, "symbol": "ORB4", "zh": "龍騰動力宣布擴建台中廠區，預計明年量產", "en": "OrbitDynamics will expand its Taichung facility for next-year production.", "sentiment": 2, "hoursAgo": 619, "source": "模擬財經台"},
    {"id": 513, "symbol": "RET1", "zh": "分析師調升暮光科技目標價，理由是成本控制", "en": "Analysts raised ReticulumTek target on cost discipline.", "sentiment": -1, "hoursAgo": 407, "source": "虛構交易所快訊"},
    {"id": 514, "symbol": "LUN3", "zh": "虎躍系統與PixelCloud簽署合作備忘錄", "en": "LunarSystems signed an MOU with PixelCloud.", "sentiment": -1, "hoursAgo": 205, "source": "WhiskyBoss Research（模擬）"},
    {"id": 515, "symbol": "SCA2", "zh": "鋼鐵系統在台南設立研發中心", "en": "ScarletSystems opened an R&D center in Tainan.", "sentiment": -2, "hoursAgo": 16, "source": "WhiskyBoss Research（模擬）"},
    {"id": 516, "symbol": "BIOW", "zh": "熱力連結上季營收優於模擬預期，毛利率改善", "en": "BioWare beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 234, "source": "虛構交易所快訊"},
    {"id": 517, "symbol": "COR5", "zh": "火花核心與ForgeLeaf簽署合作備忘錄", "en": "CoreVector signed an MOU with ForgeLeaf.", "sentiment": 1, "hoursAgo": 124, "source": "WhiskyBoss Research（模擬）"},
    {"id": 518, "symbol": "KAV2", "zh": "寶島實驗室宣布擴建新加坡廠區，預計明年量產", "en": "KavaLabs will expand its Singapore facility for next-year production.", "sentiment": 0, "hoursAgo": 621, "source": "Pad Market Wire（模擬）"},
    {"id": 519, "symbol": "PUL3", "zh": "市場傳言綻放矩陣評估併購KavaSystems（未證實）", "en": "Rumors say PulseCircuit is evaluating a deal with KavaSystems (unconfirmed).", "sentiment": -1, "hoursAgo": 210, "source": "WhiskyBoss Research（模擬）"},
    {"id": 520, "symbol": "BLOO", "zh": "天琴基因與LyraSky簽署合作備忘錄", "en": "BloomCell signed an MOU with LyraSky.", "sentiment": 2, "hoursAgo": 435, "source": "Pad Market Wire（模擬）"},
    {"id": 521, "symbol": "CYGN", "zh": "法人關注烏鴉農場現金流與成本控制", "en": "Institutions focus on CygnusGene cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 493, "source": "虛構交易所快訊"},
    {"id": 522, "symbol": "SUMM", "zh": "法人關注太陽中心現金流與成本控制", "en": "Institutions focus on SummitPort cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 24, "source": "模擬財經台"},
    {"id": 523, "symbol": "PHO1", "zh": "珊瑚葉片新產品通過ISO 27001認證", "en": "PhoenixWood product passed FCC certification.", "sentiment": -2, "hoursAgo": 34, "source": "虛構交易所快訊"},
    {"id": 524, "symbol": "HYD2", "zh": "天貓能源光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for HydraEnergy optical lens lifted utilization.", "sentiment": 2, "hoursAgo": 333, "source": "虛構交易所快訊"},
    {"id": 525, "symbol": "ORB5", "zh": "龍騰蛋白上季營收優於模擬預期，毛利率改善", "en": "OrbitRuby beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 461, "source": "WhiskyBoss Research（模擬）"},
    {"id": 526, "symbol": "CYG3", "zh": "烏鴉海洋在東京設立研發中心", "en": "CygnusFarm opened an R&D center in Tokyo.", "sentiment": 2, "hoursAgo": 483, "source": "WhiskyBoss Research（模擬）"},
    {"id": 527, "symbol": "KAV2", "zh": "寶島實驗室與CoralFin簽署合作備忘錄", "en": "KavaLabs signed an MOU with CoralFin.", "sentiment": -2, "hoursAgo": 152, "source": "Pad Market Wire（模擬）"},
    {"id": 528, "symbol": "BIOF", "zh": "熱力板岩新產品通過ISO 27001認證", "en": "BioFlint product passed FCC certification.", "sentiment": 1, "hoursAgo": 380, "source": "模擬財經台"},
    {"id": 529, "symbol": "FOR2", "zh": "織女海灣上季營收優於模擬預期，毛利率改善", "en": "ForgeLake beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 259, "source": "WhiskyBoss Research（模擬）"},
    {"id": 530, "symbol": "DRAG", "zh": "竹林獸角發布永續報告，碳排強度下降", "en": "DragonFin sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 707, "source": "模擬財經台"},
    {"id": 531, "symbol": "MAC2", "zh": "頂點音訊上季營收優於模擬預期，毛利率改善", "en": "MacroVision beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 179, "source": "Pad Market Wire（模擬）"},
    {"id": 532, "symbol": "PUL4", "zh": "綻放巢穴與CygnusGene簽署合作備忘錄", "en": "PulseHub signed an MOU with CygnusGene.", "sentiment": 0, "hoursAgo": 684, "source": "Pad Market Wire（模擬）"},
    {"id": 533, "symbol": "DRA2", "zh": "竹林鱗片發表新一代雲端平台，市場關注出貨進度", "en": "DragonHorn unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 172, "source": "模擬財經台"},
    {"id": 534, "symbol": "DATA", "zh": "航空汽車與OrbitKernel簽署合作備忘錄", "en": "DataMotors signed an MOU with OrbitKernel.", "sentiment": -2, "hoursAgo": 389, "source": "模擬財經台"},
    {"id": 535, "symbol": "VEL2", "zh": "金色位元在台中設立研發中心", "en": "VelvetPixel opened an R&D center in Taichung.", "sentiment": 0, "hoursAgo": 592, "source": "虛構交易所快訊"},
    {"id": 536, "symbol": "SCA2", "zh": "鋼鐵系統在台中設立研發中心", "en": "ScarletSystems opened an R&D center in Taichung.", "sentiment": 2, "hoursAgo": 138, "source": "虛構交易所快訊"},
    {"id": 537, "symbol": "AQU3", "zh": "船底葉片發表新一代健康穿戴裝置，市場關注出貨進度", "en": "AquilaWood unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 641, "source": "模擬財經台"},
    {"id": 539, "symbol": "ECH2", "zh": "分析師調升月光島嶼目標價，理由是成本控制", "en": "Analysts raised EchoBay target on cost discipline.", "sentiment": 0, "hoursAgo": 440, "source": "虛構交易所快訊"},
    {"id": 540, "symbol": "TIGE", "zh": "市場傳言楓葉山峰評估併購SummitCell（未證實）", "en": "Rumors say TigerSun is evaluating a deal with SummitCell (unconfirmed).", "sentiment": -1, "hoursAgo": 680, "source": "Pad Market Wire（模擬）"},
    {"id": 541, "symbol": "NOVA", "zh": "新星航太新產品通過CE認證", "en": "NovaAero product passed FCC certification.", "sentiment": -2, "hoursAgo": 528, "source": "虛構交易所快訊"},
    {"id": 542, "symbol": "ORC6", "zh": "雪松核心董事會通過庫藏股計畫（模擬）", "en": "OrchidVector board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 112, "source": "Pad Market Wire（模擬）"},
    {"id": 543, "symbol": "FOR4", "zh": "織女翅膀宣布擴建奧斯汀廠區，預計明年量產", "en": "ForgeLeaf will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 345, "source": "虛構交易所快訊"},
    {"id": 544, "symbol": "PUL1", "zh": "綻放紅寶光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for PulsePearl optical lens lifted utilization.", "sentiment": -1, "hoursAgo": 685, "source": "模擬財經台"},
    {"id": 546, "symbol": "THE1", "zh": "超能黃玉推出訂閱服務，瞄準企業市場", "en": "ThermoOpal launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 259, "source": "虛構交易所快訊"},
    {"id": 547, "symbol": "FOR6", "zh": "市場傳言巔峰電路評估併購PulseNest（未證實）", "en": "Rumors say FormoPhoton is evaluating a deal with PulseNest (unconfirmed).", "sentiment": -1, "hoursAgo": 590, "source": "模擬財經台"},
    {"id": 548, "symbol": "ZENI", "zh": "法人關注玉石心智現金流與海外擴張", "en": "Institutions focus on ZenithForge cash flow and overseas expansion.", "sentiment": -1, "hoursAgo": 111, "source": "虛構交易所快訊"},
    {"id": 549, "symbol": "CRYS", "zh": "法人關注蘭花農場現金流與新產品週期", "en": "Institutions focus on CrystalGene cash flow and a new product cycle.", "sentiment": -1, "hoursAgo": 142, "source": "WhiskyBoss Research（模擬）"},
    {"id": 550, "symbol": "COBA", "zh": "高峰湖泊上季營收優於模擬預期，毛利率改善", "en": "CobaltRiver beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 427, "source": "虛構交易所快訊"},
    {"id": 551, "symbol": "WAV1", "zh": "法人關注鍛造健康現金流與需求復甦", "en": "Institutions focus on WaveHealth cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 624, "source": "虛構交易所快訊"},
    {"id": 552, "symbol": "COB2", "zh": "高峰葉片發表新一代機器手臂，市場關注出貨進度", "en": "CobaltWood unveiled its next robot arm; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 535, "source": "模擬財經台"},
    {"id": 553, "symbol": "CED1", "zh": "法人關注靛藍食品現金流與新產品週期", "en": "Institutions focus on CedarFoods cash flow and a new product cycle.", "sentiment": -2, "hoursAgo": 322, "source": "虛構交易所快訊"},
    {"id": 554, "symbol": "COR3", "zh": "絲絨太陽上季營收優於模擬預期，毛利率改善", "en": "CoralMoon beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 296, "source": "Pad Market Wire（模擬）"},
    {"id": 555, "symbol": "PAV2", "zh": "分析師調升船帆花崗目標價，理由是新產品週期", "en": "Analysts raised PavoMarble target on a new product cycle.", "sentiment": 2, "hoursAgo": 487, "source": "模擬財經台"},
    {"id": 556, "symbol": "NEU1", "zh": "水力黃玉發表新一代健康穿戴裝置，市場關注出貨進度", "en": "NeuroOpal unveiled its next health wearable; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 356, "source": "虛構交易所快訊"},
    {"id": 557, "symbol": "BRO1", "zh": "神經位元在台中設立研發中心", "en": "BronzePixel opened an R&D center in Taichung.", "sentiment": -2, "hoursAgo": 528, "source": "Pad Market Wire（模擬）"},
    {"id": 558, "symbol": "PUL1", "zh": "綻放紅寶發表新一代電池模組，市場關注出貨進度", "en": "PulsePearl unveiled its next battery module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 629, "source": "虛構交易所快訊"},
    {"id": 559, "symbol": "MACR", "zh": "供應鏈消息：頂點島嶼量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MacroBay.", "sentiment": -1, "hoursAgo": 239, "source": "WhiskyBoss Research（模擬）"},
    {"id": 560, "symbol": "OPT1", "zh": "極致貝殼在新竹設立研發中心", "en": "OptiScale opened an R&D center in Hsinchu.", "sentiment": 2, "hoursAgo": 50, "source": "虛構交易所快訊"},
    {"id": 561, "symbol": "THE2", "zh": "超能珍珠董事會通過庫藏股計畫（模擬）", "en": "ThermoShell board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 540, "source": "WhiskyBoss Research（模擬）"},
    {"id": 562, "symbol": "PUL5", "zh": "綻放天空推出訂閱服務，瞄準消費者市場", "en": "PulseOcean launched a subscription aimed at consumer customers.", "sentiment": 2, "hoursAgo": 318, "source": "Pad Market Wire（模擬）"},
    {"id": 563, "symbol": "PIXE", "zh": "水晶紅寶在東京設立研發中心", "en": "PixelPearl opened an R&D center in Tokyo.", "sentiment": 2, "hoursAgo": 622, "source": "虛構交易所快訊"},
    {"id": 564, "symbol": "COB2", "zh": "分析師調升高峰葉片目標價，理由是需求復甦", "en": "Analysts raised CobaltWood target on recovering demand.", "sentiment": -2, "hoursAgo": 595, "source": "Pad Market Wire（模擬）"},
    {"id": 565, "symbol": "CED1", "zh": "靛藍食品發表新一代智慧感測器，市場關注出貨進度", "en": "CedarFoods unveiled its next smart sensor; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 481, "source": "Pad Market Wire（模擬）"},
    {"id": 566, "symbol": "ECHO", "zh": "月光河流宣布擴建奧斯汀廠區，預計明年量產", "en": "EchoPeak will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 460, "source": "模擬財經台"},
    {"id": 567, "symbol": "HYD2", "zh": "天貓能源董事會通過庫藏股計畫（模擬）", "en": "HydraEnergy board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 16, "source": "虛構交易所快訊"},
    {"id": 568, "symbol": "OPT1", "zh": "供應鏈消息：極致貝殼機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OptiScale.", "sentiment": -1, "hoursAgo": 655, "source": "模擬財經台"},
    {"id": 569, "symbol": "VEL9", "zh": "金色軟體推出訂閱服務，瞄準企業市場", "en": "VelvetSoft launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 117, "source": "模擬財經台"},
    {"id": 570, "symbol": "NEB4", "zh": "港灣燧石新產品通過ISO 9001認證", "en": "NebulaQuartz product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 349, "source": "Pad Market Wire（模擬）"},
    {"id": 571, "symbol": "SIL2", "zh": "數據連結與SummitEnergy簽署合作備忘錄", "en": "SilverWare signed an MOU with SummitEnergy.", "sentiment": 0, "hoursAgo": 269, "source": "WhiskyBoss Research（模擬）"},
    {"id": 572, "symbol": "VEL5", "zh": "金色海灣宣布擴建東京廠區，預計明年量產", "en": "VelvetLake will expand its Tokyo facility for next-year production.", "sentiment": -1, "hoursAgo": 638, "source": "Pad Market Wire（模擬）"},
    {"id": 573, "symbol": "AQU5", "zh": "船底電路推出訂閱服務，瞄準醫療市場", "en": "AquilaPhoton launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 188, "source": "虛構交易所快訊"},
    {"id": 574, "symbol": "OPTI", "zh": "極致像素遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for OptiKernel game engine lifted utilization.", "sentiment": -2, "hoursAgo": 87, "source": "Pad Market Wire（模擬）"},
    {"id": 575, "symbol": "BRO2", "zh": "神經工業推出訂閱服務，瞄準中小企業市場", "en": "BronzeIndustries launched a subscription aimed at SMB customers.", "sentiment": 2, "hoursAgo": 695, "source": "WhiskyBoss Research（模擬）"},
    {"id": 576, "symbol": "FOR4", "zh": "織女翅膀宣布擴建新竹廠區，預計明年量產", "en": "ForgeLeaf will expand its Hsinchu facility for next-year production.", "sentiment": -2, "hoursAgo": 382, "source": "虛構交易所快訊"},
    {"id": 577, "symbol": "NOR1", "zh": "分析師調升躍升系統目標價，理由是海外擴張", "en": "Analysts raised NormaSystems target on overseas expansion.", "sentiment": 0, "hoursAgo": 619, "source": "Pad Market Wire（模擬）"},
    {"id": 578, "symbol": "SUMM", "zh": "太陽中心新產品通過ISO 27001認證", "en": "SummitPort product passed ISO 9001 certification.", "sentiment": 2, "hoursAgo": 253, "source": "WhiskyBoss Research（模擬）"},
    {"id": 579, "symbol": "PAV2", "zh": "供應鏈消息：船帆花崗農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PavoMarble.", "sentiment": 0, "hoursAgo": 483, "source": "WhiskyBoss Research（模擬）"},
    {"id": 580, "symbol": "NOR1", "zh": "躍升系統宣布擴建台中廠區，預計明年量產", "en": "NormaSystems will expand its Taichung facility for next-year production.", "sentiment": -1, "hoursAgo": 676, "source": "WhiskyBoss Research（模擬）"},
    {"id": 581, "symbol": "HYP1", "zh": "核心核心在東京設立研發中心", "en": "HyperVector opened an R&D center in Tokyo.", "sentiment": 0, "hoursAgo": 497, "source": "WhiskyBoss Research（模擬）"},
    {"id": 582, "symbol": "PHOE", "zh": "市場傳言珊瑚門戶評估併購VelaVision（未證實）", "en": "Rumors say PhoenixBridge is evaluating a deal with VelaVision (unconfirmed).", "sentiment": 0, "hoursAgo": 500, "source": "虛構交易所快訊"},
    {"id": 583, "symbol": "PHO4", "zh": "珊瑚連結推出訂閱服務，瞄準企業市場", "en": "PhoenixWare launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 620, "source": "Pad Market Wire（模擬）"},
    {"id": 584, "symbol": "ONYX", "zh": "緋紅晶片高層異動，新任營運長上任", "en": "OnyxByte named a new COO.", "sentiment": -1, "hoursAgo": 604, "source": "模擬財經台"},
    {"id": 585, "symbol": "FLU2", "zh": "漂流網路發布永續報告，碳排強度下降", "en": "FluxNetworks sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 96, "source": "Pad Market Wire（模擬）"},
    {"id": 586, "symbol": "CRY2", "zh": "蘭花核心宣布擴建新加坡廠區，預計明年量產", "en": "CrystalVector will expand its Singapore facility for next-year production.", "sentiment": 1, "hoursAgo": 90, "source": "虛構交易所快訊"},
    {"id": 587, "symbol": "NEB6", "zh": "市場傳言港灣紅寶評估併購AquilaVector（未證實）", "en": "Rumors say NebulaPearl is evaluating a deal with AquilaVector (unconfirmed).", "sentiment": 0, "hoursAgo": 230, "source": "虛構交易所快訊"},
    {"id": 588, "symbol": "AQU1", "zh": "船底位元發表新一代遊戲引擎，市場關注出貨進度", "en": "AquilaPixel unveiled its next game engine; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 635, "source": "虛構交易所快訊"},
    {"id": 589, "symbol": "DATA", "zh": "法人關注航空汽車現金流與需求復甦", "en": "Institutions focus on DataMotors cash flow and recovering demand.", "sentiment": -2, "hoursAgo": 499, "source": "WhiskyBoss Research（模擬）"},
    {"id": 590, "symbol": "GOL1", "zh": "雲端島嶼發表新一代遊戲引擎，市場關注出貨進度", "en": "GoldenBay unveiled its next game engine; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 74, "source": "WhiskyBoss Research（模擬）"},
    {"id": 591, "symbol": "PAC2", "zh": "供應鏈消息：極光位元機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PacificPixel.", "sentiment": -1, "hoursAgo": 250, "source": "模擬財經台"},
    {"id": 592, "symbol": "SIL3", "zh": "市場傳言數據太陽評估併購MensaAudio（未證實）", "en": "Rumors say SilverMoon is evaluating a deal with MensaAudio (unconfirmed).", "sentiment": -2, "hoursAgo": 650, "source": "Pad Market Wire（模擬）"},
    {"id": 593, "symbol": "TIGE", "zh": "法人關注楓葉山峰現金流與市占率提升", "en": "Institutions focus on TigerSun cash flow and share gains.", "sentiment": -1, "hoursAgo": 50, "source": "WhiskyBoss Research（模擬）"},
    {"id": 594, "symbol": "HYP1", "zh": "核心核心新產品通過IATF 16949認證", "en": "HyperVector product passed CE certification.", "sentiment": 1, "hoursAgo": 275, "source": "模擬財經台"},
    {"id": 595, "symbol": "DRAG", "zh": "竹林獸角發表新一代機器手臂，市場關注出貨進度", "en": "DragonFin unveiled its next robot arm; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 550, "source": "模擬財經台"},
    {"id": 598, "symbol": "VEG2", "zh": "長蛇食品新產品通過UL認證", "en": "VegaFoods product passed ISO 9001 certification.", "sentiment": 0, "hoursAgo": 250, "source": "虛構交易所快訊"},
    {"id": 599, "symbol": "NEB3", "zh": "港灣晶片推出訂閱服務，瞄準企業市場", "en": "NebulaByte launched a subscription aimed at enterprise customers.", "sentiment": -2, "hoursAgo": 538, "source": "Pad Market Wire（模擬）"},
    {"id": 600, "symbol": "KAV1", "zh": "寶島系統電動載具需求強勁，產能利用率攀升", "en": "Demand for KavaSystems electric vehicle lifted utilization.", "sentiment": 1, "hoursAgo": 269, "source": "Pad Market Wire（模擬）"},
    {"id": 601, "symbol": "CEDA", "zh": "靛藍燧石發表新一代資安套件，市場關注出貨進度", "en": "CedarQuartz unveiled its next security suite; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 391, "source": "Pad Market Wire（模擬）"},
    {"id": 602, "symbol": "JADE", "zh": "迴聲光子光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for JadeAudio optical lens lifted utilization.", "sentiment": -2, "hoursAgo": 58, "source": "虛構交易所快訊"},
    {"id": 603, "symbol": "PIX3", "zh": "水晶汽車發布永續報告，碳排強度下降", "en": "PixelMotors sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 245, "source": "Pad Market Wire（模擬）"},
    {"id": 604, "symbol": "PICT", "zh": "分析師調升晨曦鱗片目標價，理由是訂閱收入成長", "en": "Analysts raised PictorHorn target on subscription growth.", "sentiment": -2, "hoursAgo": 329, "source": "虛構交易所快訊"},
    {"id": 605, "symbol": "ECH2", "zh": "月光島嶼上季營收優於模擬預期，毛利率改善", "en": "EchoBay beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 146, "source": "Pad Market Wire（模擬）"},
    {"id": 606, "symbol": "HYP1", "zh": "核心核心董事會通過庫藏股計畫（模擬）", "en": "HyperVector board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 103, "source": "模擬財經台"},
    {"id": 607, "symbol": "CYG2", "zh": "法人關注烏鴉石英現金流與市占率提升", "en": "Institutions focus on CygnusGarnet cash flow and share gains.", "sentiment": 2, "hoursAgo": 75, "source": "模擬財經台"},
    {"id": 608, "symbol": "PACI", "zh": "極光湖泊發布永續報告，碳排強度下降", "en": "PacificRiver sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 659, "source": "Pad Market Wire（模擬）"},
    {"id": 609, "symbol": "APEX", "zh": "脈衝健康智慧感測器需求強勁，產能利用率攀升", "en": "Demand for ApexHealth smart sensor lifted utilization.", "sentiment": 1, "hoursAgo": 458, "source": "模擬財經台"},
    {"id": 610, "symbol": "LOT3", "zh": "市場傳言像素紅寶評估併購DriftRiver（未證實）", "en": "Rumors say LotusPearl is evaluating a deal with DriftRiver (unconfirmed).", "sentiment": 2, "hoursAgo": 678, "source": "模擬財經台"},
    {"id": 611, "symbol": "CAR2", "zh": "市場傳言繪架食品評估併購SparkWorks（未證實）", "en": "Rumors say CarinaFoods is evaluating a deal with SparkWorks (unconfirmed).", "sentiment": 0, "hoursAgo": 197, "source": "虛構交易所快訊"},
    {"id": 612, "symbol": "RET1", "zh": "暮光科技與PictorFin簽署合作備忘錄", "en": "ReticulumTek signed an MOU with PictorFin.", "sentiment": 0, "hoursAgo": 577, "source": "WhiskyBoss Research（模擬）"},
    {"id": 614, "symbol": "SUM1", "zh": "法人關注太陽能源現金流與海外擴張", "en": "Institutions focus on SummitEnergy cash flow and overseas expansion.", "sentiment": -1, "hoursAgo": 542, "source": "模擬財經台"},
    {"id": 615, "symbol": "PUL5", "zh": "綻放天空宣布擴建新加坡廠區，預計明年量產", "en": "PulseOcean will expand its Singapore facility for next-year production.", "sentiment": -2, "hoursAgo": 376, "source": "模擬財經台"},
    {"id": 616, "symbol": "SCA2", "zh": "鋼鐵系統推出訂閱服務，瞄準教育市場", "en": "ScarletSystems launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 72, "source": "模擬財經台"},
    {"id": 617, "symbol": "COB1", "zh": "供應鏈消息：高峰花崗量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CobaltMarble.", "sentiment": 0, "hoursAgo": 325, "source": "Pad Market Wire（模擬）"},
    {"id": 618, "symbol": "ATLA", "zh": "市場傳言天鵝光子評估併購SparkWorks（未證實）", "en": "Rumors say AtlasAudio is evaluating a deal with SparkWorks (unconfirmed).", "sentiment": 0, "hoursAgo": 636, "source": "模擬財經台"},
    {"id": 619, "symbol": "MEN3", "zh": "分析師調升飛馳網路目標價，理由是成本控制", "en": "Analysts raised MensaNetworks target on cost discipline.", "sentiment": -1, "hoursAgo": 587, "source": "虛構交易所快訊"},
    {"id": 620, "symbol": "BAM1", "zh": "瑪瑙網路量子模組需求強勁，產能利用率攀升", "en": "Demand for BambooNetworks quantum module lifted utilization.", "sentiment": 0, "hoursAgo": 645, "source": "模擬財經台"},
    {"id": 621, "symbol": "MEN4", "zh": "供應鏈消息：飛馳貝殼農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MensaScale.", "sentiment": 1, "hoursAgo": 274, "source": "模擬財經台"},
    {"id": 622, "symbol": "CORE", "zh": "火花音訊發布永續報告，碳排強度下降", "en": "CoreVision sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 714, "source": "Pad Market Wire（模擬）"},
    {"id": 623, "symbol": "NOVA", "zh": "新星航太高層異動，新任產品長上任", "en": "NovaAero named a new CPO.", "sentiment": 0, "hoursAgo": 170, "source": "模擬財經台"},
    {"id": 625, "symbol": "SILV", "zh": "數據石材推出訂閱服務，瞄準企業市場", "en": "SilverIsle launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 380, "source": "模擬財經台"},
    {"id": 626, "symbol": "CYG2", "zh": "法人關注烏鴉石英現金流與需求復甦", "en": "Institutions focus on CygnusGarnet cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 621, "source": "WhiskyBoss Research（模擬）"},
    {"id": 627, "symbol": "LUN2", "zh": "虎躍網路推出訂閱服務，瞄準中小企業市場", "en": "LunarNetworks launched a subscription aimed at SMB customers.", "sentiment": -2, "hoursAgo": 646, "source": "Pad Market Wire（模擬）"},
    {"id": 628, "symbol": "SUM4", "zh": "太陽木材在奧斯汀設立研發中心", "en": "SummitStone opened an R&D center in Austin.", "sentiment": 1, "hoursAgo": 720, "source": "Pad Market Wire（模擬）"},
    {"id": 629, "symbol": "CAR1", "zh": "繪架音訊上季營收優於模擬預期，毛利率改善", "en": "CarinaVision beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 720, "source": "WhiskyBoss Research（模擬）"},
    {"id": 630, "symbol": "ORB4", "zh": "龍騰動力量子模組需求強勁，產能利用率攀升", "en": "Demand for OrbitDynamics quantum module lifted utilization.", "sentiment": -2, "hoursAgo": 597, "source": "模擬財經台"},
    {"id": 631, "symbol": "WHI2", "zh": "太平洋翅膀發布永續報告，碳排強度下降", "en": "WhiskyLeaf sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 21, "source": "模擬財經台"},
    {"id": 632, "symbol": "PAC2", "zh": "極光位元在台中設立研發中心", "en": "PacificPixel opened an R&D center in Taichung.", "sentiment": 2, "hoursAgo": 184, "source": "模擬財經台"},
    {"id": 633, "symbol": "PICT", "zh": "晨曦鱗片發布永續報告，碳排強度下降", "en": "PictorHorn sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 395, "source": "虛構交易所快訊"},
    {"id": 634, "symbol": "MAPL", "zh": "琥珀心智在奧斯汀設立研發中心", "en": "MapleForge opened an R&D center in Austin.", "sentiment": -1, "hoursAgo": 483, "source": "WhiskyBoss Research（模擬）"},
    {"id": 635, "symbol": "MEN2", "zh": "飛馳基因宣布擴建奧斯汀廠區，預計明年量產", "en": "MensaCell will expand its Austin facility for next-year production.", "sentiment": 2, "hoursAgo": 550, "source": "Pad Market Wire（模擬）"},
    {"id": 636, "symbol": "MAC2", "zh": "頂點音訊農業無人機需求強勁，產能利用率攀升", "en": "Demand for MacroVision farm drone lifted utilization.", "sentiment": 0, "hoursAgo": 73, "source": "模擬財經台"},
    {"id": 637, "symbol": "SILV", "zh": "法人關注數據石材現金流與市占率提升", "en": "Institutions focus on SilverIsle cash flow and share gains.", "sentiment": -2, "hoursAgo": 137, "source": "WhiskyBoss Research（模擬）"},
    {"id": 638, "symbol": "THE4", "zh": "分析師調升超能蛋白目標價，理由是成本控制", "en": "Analysts raised ThermoRuby target on cost discipline.", "sentiment": -1, "hoursAgo": 101, "source": "Pad Market Wire（模擬）"},
    {"id": 639, "symbol": "LUN1", "zh": "供應鏈消息：虎躍健康健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LunarHealth.", "sentiment": 2, "hoursAgo": 165, "source": "Pad Market Wire（模擬）"},
    {"id": 640, "symbol": "NEB3", "zh": "港灣晶片高層異動，新任產品長上任", "en": "NebulaByte named a new CPO.", "sentiment": 0, "hoursAgo": 308, "source": "模擬財經台"},
    {"id": 641, "symbol": "ORB2", "zh": "市場傳言龍騰獸角評估併購OptiScale（未證實）", "en": "Rumors say OrbitFin is evaluating a deal with OptiScale (unconfirmed).", "sentiment": -2, "hoursAgo": 516, "source": "WhiskyBoss Research（模擬）"},
    {"id": 642, "symbol": "AQU2", "zh": "船底能源光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for AquilaEnergy optical lens lifted utilization.", "sentiment": 0, "hoursAgo": 642, "source": "Pad Market Wire（模擬）"},
    {"id": 643, "symbol": "QUE2", "zh": "法人關注獵戶汽車現金流與成本控制", "en": "Institutions focus on QuestMotors cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 678, "source": "Pad Market Wire（模擬）"},
    {"id": 644, "symbol": "AQU3", "zh": "船底葉片上季營收優於模擬預期，毛利率改善", "en": "AquilaWood beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 452, "source": "虛構交易所快訊"},
    {"id": 645, "symbol": "LOTU", "zh": "像素天空發表新一代農業無人機，市場關注出貨進度", "en": "LotusOcean unveiled its next farm drone; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 615, "source": "WhiskyBoss Research（模擬）"},
    {"id": 646, "symbol": "PIX3", "zh": "水晶汽車上季營收優於模擬預期，毛利率改善", "en": "PixelMotors beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 434, "source": "Pad Market Wire（模擬）"},
    {"id": 647, "symbol": "LYR2", "zh": "孔雀星辰與NovaHub簽署合作備忘錄", "en": "LyraSky signed an MOU with NovaHub.", "sentiment": 0, "hoursAgo": 446, "source": "虛構交易所快訊"},
    {"id": 648, "symbol": "VELV", "zh": "金色紅寶電池模組需求強勁，產能利用率攀升", "en": "Demand for VelvetPearl battery module lifted utilization.", "sentiment": 1, "hoursAgo": 259, "source": "Pad Market Wire（模擬）"},
    {"id": 649, "symbol": "ATL2", "zh": "天鵝遊戲宣布擴建桃園廠區，預計明年量產", "en": "AtlasGames will expand its Taoyuan facility for next-year production.", "sentiment": 1, "hoursAgo": 196, "source": "模擬財經台"},
    {"id": 650, "symbol": "BLO2", "zh": "法人關注天琴遊戲現金流與新產品週期", "en": "Institutions focus on BloomGames cash flow and a new product cycle.", "sentiment": 2, "hoursAgo": 5, "source": "虛構交易所快訊"},
    {"id": 651, "symbol": "VEL8", "zh": "矩尺港口新產品通過UL認證", "en": "VelaGate product passed CE certification.", "sentiment": 2, "hoursAgo": 284, "source": "模擬財經台"},
    {"id": 652, "symbol": "ORBI", "zh": "法人關注龍騰視覺現金流與需求復甦", "en": "Institutions focus on OrbitSense cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 337, "source": "WhiskyBoss Research（模擬）"},
    {"id": 653, "symbol": "ECHO", "zh": "供應鏈消息：月光河流光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for EchoPeak.", "sentiment": 0, "hoursAgo": 372, "source": "模擬財經台"},
    {"id": 654, "symbol": "FLUX", "zh": "漂流農場上季營收優於模擬預期，毛利率改善", "en": "FluxGene beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 561, "source": "WhiskyBoss Research（模擬）"},
    {"id": 655, "symbol": "NEB2", "zh": "法人關注港灣湖泊現金流與新產品週期", "en": "Institutions focus on NebulaRiver cash flow and a new product cycle.", "sentiment": 2, "hoursAgo": 315, "source": "模擬財經台"},
    {"id": 656, "symbol": "NEBU", "zh": "港灣魚鰭與GoldenLink簽署合作備忘錄", "en": "NebulaWing signed an MOU with GoldenLink.", "sentiment": 2, "hoursAgo": 368, "source": "WhiskyBoss Research（模擬）"},
    {"id": 657, "symbol": "COR1", "zh": "劍魚珍珠高層異動，新任技術長上任", "en": "CorvusShell named a new CTO.", "sentiment": 2, "hoursAgo": 347, "source": "Pad Market Wire（模擬）"},
    {"id": 658, "symbol": "OPTI", "zh": "極致像素資安套件需求強勁，產能利用率攀升", "en": "Demand for OptiKernel security suite lifted utilization.", "sentiment": 1, "hoursAgo": 79, "source": "WhiskyBoss Research（模擬）"},
    {"id": 659, "symbol": "VEL3", "zh": "法人關注金色板岩現金流與市占率提升", "en": "Institutions focus on VelvetFlint cash flow and share gains.", "sentiment": 0, "hoursAgo": 83, "source": "WhiskyBoss Research（模擬）"},
    {"id": 660, "symbol": "LUN1", "zh": "虎躍健康推出訂閱服務，瞄準醫療市場", "en": "LunarHealth launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 26, "source": "WhiskyBoss Research（模擬）"},
    {"id": 661, "symbol": "COB1", "zh": "高峰花崗發表新一代電動載具，市場關注出貨進度", "en": "CobaltMarble unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 420, "source": "Pad Market Wire（模擬）"},
    {"id": 662, "symbol": "DRA2", "zh": "竹林鱗片發表新一代資安套件，市場關注出貨進度", "en": "DragonHorn unveiled its next security suite; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 655, "source": "WhiskyBoss Research（模擬）"},
    {"id": 663, "symbol": "PULS", "zh": "供應鏈消息：綻放中心電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PulsePort.", "sentiment": -1, "hoursAgo": 173, "source": "WhiskyBoss Research（模擬）"},
    {"id": 664, "symbol": "ORC3", "zh": "雪松生物機器手臂需求強勁，產能利用率攀升", "en": "Demand for OrchidBio robot arm lifted utilization.", "sentiment": 0, "hoursAgo": 708, "source": "WhiskyBoss Research（模擬）"},
    {"id": 665, "symbol": "VERT", "zh": "鈷藍核心推出訂閱服務，瞄準企業市場", "en": "VertexVector launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 187, "source": "WhiskyBoss Research（模擬）"},
    {"id": 666, "symbol": "CAR2", "zh": "市場傳言繪架食品評估併購BambooNetworks（未證實）", "en": "Rumors say CarinaFoods is evaluating a deal with BambooNetworks (unconfirmed).", "sentiment": 0, "hoursAgo": 231, "source": "模擬財經台"},
    {"id": 667, "symbol": "RET1", "zh": "市場傳言暮光科技評估併購PacificRiver（未證實）", "en": "Rumors say ReticulumTek is evaluating a deal with PacificRiver (unconfirmed).", "sentiment": 0, "hoursAgo": 651, "source": "模擬財經台"},
    {"id": 668, "symbol": "WAV1", "zh": "鍛造健康上季營收優於模擬預期，毛利率改善", "en": "WaveHealth beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 78, "source": "Pad Market Wire（模擬）"},
    {"id": 669, "symbol": "SCA1", "zh": "市場傳言鋼鐵動力評估併購NeuroOpal（未證實）", "en": "Rumors say ScarletDynamics is evaluating a deal with NeuroOpal (unconfirmed).", "sentiment": -1, "hoursAgo": 610, "source": "虛構交易所快訊"},
    {"id": 670, "symbol": "VEL3", "zh": "法人關注金色板岩現金流與成本控制", "en": "Institutions focus on VelvetFlint cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 664, "source": "WhiskyBoss Research（模擬）"},
    {"id": 671, "symbol": "RETI", "zh": "暮光石榴發布永續報告，碳排強度下降", "en": "ReticulumTopaz sustainability report shows lower carbon intensity.", "sentiment": -2, "hoursAgo": 52, "source": "Pad Market Wire（模擬）"},
    {"id": 672, "symbol": "CLOU", "zh": "供應鏈消息：生態巢穴遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CloudHub.", "sentiment": -2, "hoursAgo": 262, "source": "模擬財經台"},
    {"id": 673, "symbol": "PHO4", "zh": "珊瑚連結新產品通過UL認證", "en": "PhoenixWare product passed UL certification.", "sentiment": 2, "hoursAgo": 309, "source": "模擬財經台"},
    {"id": 674, "symbol": "AURO", "zh": "蓮花花崗在台中設立研發中心", "en": "AuroraMarble opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 101, "source": "Pad Market Wire（模擬）"},
    {"id": 675, "symbol": "CARI", "zh": "供應鏈消息：繪架翅膀加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CarinaLeaf.", "sentiment": 0, "hoursAgo": 487, "source": "虛構交易所快訊"},
    {"id": 676, "symbol": "PRI1", "zh": "波動位元推出訂閱服務，瞄準企業市場", "en": "PrimePixel launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 449, "source": "Pad Market Wire（模擬）"},
    {"id": 677, "symbol": "LOT2", "zh": "像素鱗片上季營收優於模擬預期，毛利率改善", "en": "LotusHorn beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 224, "source": "Pad Market Wire（模擬）"},
    {"id": 678, "symbol": "MEN4", "zh": "供應鏈消息：飛馳貝殼機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MensaScale.", "sentiment": 2, "hoursAgo": 148, "source": "WhiskyBoss Research（模擬）"},
    {"id": 679, "symbol": "BIOF", "zh": "熱力板岩新產品通過FCC認證", "en": "BioFlint product passed CE certification.", "sentiment": 0, "hoursAgo": 503, "source": "WhiskyBoss Research（模擬）"},
    {"id": 680, "symbol": "COR5", "zh": "火花核心董事會通過庫藏股計畫（模擬）", "en": "CoreVector board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 214, "source": "虛構交易所快訊"},
    {"id": 681, "symbol": "BAM1", "zh": "瑪瑙網路新產品通過CE認證", "en": "BambooNetworks product passed UL certification.", "sentiment": -2, "hoursAgo": 199, "source": "虛構交易所快訊"},
    {"id": 682, "symbol": "DRI3", "zh": "地圖石英發表新一代加速晶片，市場關注出貨進度", "en": "DriftGarnet unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 698, "source": "Pad Market Wire（模擬）"},
    {"id": 683, "symbol": "AQU1", "zh": "船底位元在東京設立研發中心", "en": "AquilaPixel opened an R&D center in Tokyo.", "sentiment": 0, "hoursAgo": 308, "source": "Pad Market Wire（模擬）"},
    {"id": 684, "symbol": "ECHO", "zh": "月光河流推出訂閱服務，瞄準中小企業市場", "en": "EchoPeak launched a subscription aimed at SMB customers.", "sentiment": 0, "hoursAgo": 265, "source": "模擬財經台"},
    {"id": 686, "symbol": "AQUI", "zh": "船底山峰與LynxLink簽署合作備忘錄", "en": "AquilaSun signed an MOU with LynxLink.", "sentiment": -1, "hoursAgo": 650, "source": "WhiskyBoss Research（模擬）"},
    {"id": 687, "symbol": "DOR2", "zh": "網罟軟體宣布擴建高雄廠區，預計明年量產", "en": "DoradoSoft will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 538, "source": "WhiskyBoss Research（模擬）"},
    {"id": 688, "symbol": "PHO2", "zh": "法人關注珊瑚機器人現金流與新產品週期", "en": "Institutions focus on PhoenixRobotics cash flow and a new product cycle.", "sentiment": 0, "hoursAgo": 486, "source": "WhiskyBoss Research（模擬）"},
    {"id": 689, "symbol": "PIX3", "zh": "水晶汽車董事會通過庫藏股計畫（模擬）", "en": "PixelMotors board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 541, "source": "虛構交易所快訊"},
    {"id": 690, "symbol": "DRI2", "zh": "供應鏈消息：地圖湖泊智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for DriftRiver.", "sentiment": 0, "hoursAgo": 597, "source": "WhiskyBoss Research（模擬）"},
    {"id": 691, "symbol": "ORC1", "zh": "法人關注雪松鱗片現金流與需求復甦", "en": "Institutions focus on OrchidHorn cash flow and recovering demand.", "sentiment": 2, "hoursAgo": 610, "source": "Pad Market Wire（模擬）"},
    {"id": 692, "symbol": "LUN1", "zh": "虎躍健康上季營收優於模擬預期，毛利率改善", "en": "LunarHealth beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 312, "source": "模擬財經台"},
    {"id": 693, "symbol": "FLUX", "zh": "漂流農場推出訂閱服務，瞄準企業市場", "en": "FluxGene launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 48, "source": "Pad Market Wire（模擬）"},
    {"id": 694, "symbol": "PIXE", "zh": "水晶紅寶與AstraSystems簽署合作備忘錄", "en": "PixelPearl signed an MOU with AstraSystems.", "sentiment": 0, "hoursAgo": 386, "source": "WhiskyBoss Research（模擬）"},
    {"id": 695, "symbol": "DRA2", "zh": "竹林鱗片加速晶片需求強勁，產能利用率攀升", "en": "Demand for DragonHorn accelerator chip lifted utilization.", "sentiment": -2, "hoursAgo": 353, "source": "虛構交易所快訊"},
    {"id": 696, "symbol": "MAPL", "zh": "市場傳言琥珀心智評估併購AuroraMarble（未證實）", "en": "Rumors say MapleForge is evaluating a deal with AuroraMarble (unconfirmed).", "sentiment": -2, "hoursAgo": 380, "source": "Pad Market Wire（模擬）"},
    {"id": 697, "symbol": "NEB1", "zh": "港灣月亮在奧斯汀設立研發中心", "en": "NebulaStar opened an R&D center in Austin.", "sentiment": 2, "hoursAgo": 336, "source": "模擬財經台"},
    {"id": 698, "symbol": "VEG1", "zh": "長蛇智造在台中設立研發中心", "en": "VegaGranite opened an R&D center in Taichung.", "sentiment": 2, "hoursAgo": 469, "source": "模擬財經台"},
    {"id": 699, "symbol": "PIX1", "zh": "水晶雲端新產品通過ISO 27001認證", "en": "PixelCloud product passed ISO 9001 certification.", "sentiment": 2, "hoursAgo": 263, "source": "虛構交易所快訊"},
    {"id": 700, "symbol": "BAMB", "zh": "瑪瑙巢穴新產品通過CE認證", "en": "BambooHub product passed IATF 16949 certification.", "sentiment": 0, "hoursAgo": 356, "source": "Pad Market Wire（模擬）"},
    {"id": 701, "symbol": "ECOL", "zh": "光學翅膀宣布擴建桃園廠區，預計明年量產", "en": "EcoLeaf will expand its Taoyuan facility for next-year production.", "sentiment": 1, "hoursAgo": 66, "source": "WhiskyBoss Research（模擬）"},
    {"id": 702, "symbol": "HYP1", "zh": "核心核心雲端平台需求強勁，產能利用率攀升", "en": "Demand for HyperVector cloud platform lifted utilization.", "sentiment": 0, "hoursAgo": 7, "source": "WhiskyBoss Research（模擬）"},
    {"id": 703, "symbol": "SUM4", "zh": "市場傳言太陽木材評估併購BronzePixel（未證實）", "en": "Rumors say SummitStone is evaluating a deal with BronzePixel (unconfirmed).", "sentiment": -1, "hoursAgo": 598, "source": "模擬財經台"},
    {"id": 704, "symbol": "MACR", "zh": "頂點島嶼高層異動，新任產品長上任", "en": "MacroBay named a new CPO.", "sentiment": 1, "hoursAgo": 557, "source": "模擬財經台"},
    {"id": 705, "symbol": "PIX1", "zh": "水晶雲端推出訂閱服務，瞄準醫療市場", "en": "PixelCloud launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 477, "source": "Pad Market Wire（模擬）"},
    {"id": 706, "symbol": "DRIF", "zh": "地圖雲端智慧感測器需求強勁，產能利用率攀升", "en": "Demand for DriftCloud smart sensor lifted utilization.", "sentiment": 0, "hoursAgo": 420, "source": "虛構交易所快訊"},
    {"id": 707, "symbol": "PAC1", "zh": "分析師調升極光葉片目標價，理由是新產品週期", "en": "Analysts raised PacificWood target on a new product cycle.", "sentiment": -2, "hoursAgo": 252, "source": "WhiskyBoss Research（模擬）"},
    {"id": 708, "symbol": "MAPL", "zh": "市場傳言琥珀心智評估併購FormoSlate（未證實）", "en": "Rumors say MapleForge is evaluating a deal with FormoSlate (unconfirmed).", "sentiment": -2, "hoursAgo": 96, "source": "模擬財經台"},
    {"id": 709, "symbol": "LUNA", "zh": "市場傳言虎躍矩陣評估併購PixelCloud（未證實）", "en": "Rumors say LunarCircuit is evaluating a deal with PixelCloud (unconfirmed).", "sentiment": -2, "hoursAgo": 137, "source": "WhiskyBoss Research（模擬）"},
    {"id": 710, "symbol": "ORIO", "zh": "天鷹燧石高層異動，新任營運長上任", "en": "OrionQuartz named a new COO.", "sentiment": 1, "hoursAgo": 612, "source": "Pad Market Wire（模擬）"},
    {"id": 711, "symbol": "ATL1", "zh": "天鵝海洋董事會通過庫藏股計畫（模擬）", "en": "AtlasFarm board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 714, "source": "Pad Market Wire（模擬）"},
    {"id": 712, "symbol": "AQU1", "zh": "船底位元發表新一代量子模組，市場關注出貨進度", "en": "AquilaPixel unveiled its next quantum module; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 418, "source": "虛構交易所快訊"},
    {"id": 713, "symbol": "ORC6", "zh": "法人關注雪松核心現金流與訂閱收入成長", "en": "Institutions focus on OrchidVector cash flow and subscription growth.", "sentiment": 0, "hoursAgo": 665, "source": "WhiskyBoss Research（模擬）"},
    {"id": 714, "symbol": "PAC1", "zh": "極光葉片發布永續報告，碳排強度下降", "en": "PacificWood sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 194, "source": "WhiskyBoss Research（模擬）"},
    {"id": 715, "symbol": "ORC1", "zh": "市場傳言雪松鱗片評估併購CoralFarm（未證實）", "en": "Rumors say OrchidHorn is evaluating a deal with CoralFarm (unconfirmed).", "sentiment": -2, "hoursAgo": 136, "source": "模擬財經台"},
    {"id": 716, "symbol": "PHO4", "zh": "珊瑚連結發布永續報告，碳排強度下降", "en": "PhoenixWare sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 347, "source": "Pad Market Wire（模擬）"},
    {"id": 717, "symbol": "SIL1", "zh": "數據貝殼機器手臂需求強勁，產能利用率攀升", "en": "Demand for SilverScale robot arm lifted utilization.", "sentiment": 1, "hoursAgo": 261, "source": "Pad Market Wire（模擬）"},
    {"id": 718, "symbol": "SCA2", "zh": "鋼鐵系統與SilverIsle簽署合作備忘錄", "en": "ScarletSystems signed an MOU with SilverIsle.", "sentiment": -1, "hoursAgo": 52, "source": "模擬財經台"},
    {"id": 719, "symbol": "CRYS", "zh": "蘭花農場推出訂閱服務，瞄準消費者市場", "en": "CrystalGene launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 553, "source": "虛構交易所快訊"},
    {"id": 720, "symbol": "AST1", "zh": "太空農場推出訂閱服務，瞄準教育市場", "en": "AstraGene launched a subscription aimed at education customers.", "sentiment": -1, "hoursAgo": 341, "source": "模擬財經台"},
    {"id": 721, "symbol": "TIGE", "zh": "楓葉山峰在桃園設立研發中心", "en": "TigerSun opened an R&D center in Taoyuan.", "sentiment": 1, "hoursAgo": 33, "source": "虛構交易所快訊"},
    {"id": 722, "symbol": "THER", "zh": "超能獸角董事會通過庫藏股計畫（模擬）", "en": "ThermoFin board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 135, "source": "模擬財經台"},
    {"id": 723, "symbol": "FOR5", "zh": "巔峰大理發表新一代農業無人機，市場關注出貨進度", "en": "FormoSlate unveiled its next farm drone; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 163, "source": "WhiskyBoss Research（模擬）"},
    {"id": 724, "symbol": "CYG1", "zh": "法人關注烏鴉海灣現金流與需求復甦", "en": "Institutions focus on CygnusLake cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 87, "source": "虛構交易所快訊"},
    {"id": 725, "symbol": "CRY2", "zh": "蘭花核心高層異動，新任產品長上任", "en": "CrystalVector named a new CPO.", "sentiment": -1, "hoursAgo": 535, "source": "模擬財經台"},
    {"id": 726, "symbol": "GOL1", "zh": "市場傳言雲端島嶼評估併購LotusIndustries（未證實）", "en": "Rumors say GoldenBay is evaluating a deal with LotusIndustries (unconfirmed).", "sentiment": 0, "hoursAgo": 642, "source": "Pad Market Wire（模擬）"},
    {"id": 727, "symbol": "LYR2", "zh": "孔雀星辰宣布擴建高雄廠區，預計明年量產", "en": "LyraSky will expand its Kaohsiung facility for next-year production.", "sentiment": 0, "hoursAgo": 229, "source": "Pad Market Wire（模擬）"},
    {"id": 728, "symbol": "CORE", "zh": "火花音訊推出訂閱服務，瞄準企業市場", "en": "CoreVision launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 46, "source": "虛構交易所快訊"},
    {"id": 729, "symbol": "INDI", "zh": "市場傳言青銅燧石評估併購PictorFin（未證實）", "en": "Rumors say IndigoQuartz is evaluating a deal with PictorFin (unconfirmed).", "sentiment": 1, "hoursAgo": 563, "source": "虛構交易所快訊"},
    {"id": 730, "symbol": "ORB3", "zh": "龍騰像素發布永續報告，碳排強度下降", "en": "OrbitKernel sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 718, "source": "模擬財經台"},
    {"id": 731, "symbol": "MAPL", "zh": "市場傳言琥珀心智評估併購PhoenixWare（未證實）", "en": "Rumors say MapleForge is evaluating a deal with PhoenixWare (unconfirmed).", "sentiment": 1, "hoursAgo": 158, "source": "WhiskyBoss Research（模擬）"},
    {"id": 732, "symbol": "KAV2", "zh": "寶島實驗室宣布擴建台南廠區，預計明年量產", "en": "KavaLabs will expand its Tainan facility for next-year production.", "sentiment": 1, "hoursAgo": 619, "source": "虛構交易所快訊"},
    {"id": 733, "symbol": "COB2", "zh": "分析師調升高峰葉片目標價，理由是成本控制", "en": "Analysts raised CobaltWood target on cost discipline.", "sentiment": 1, "hoursAgo": 562, "source": "模擬財經台"},
    {"id": 734, "symbol": "SIL2", "zh": "分析師調升數據連結目標價，理由是市占率提升", "en": "Analysts raised SilverWare target on share gains.", "sentiment": 2, "hoursAgo": 189, "source": "虛構交易所快訊"},
    {"id": 735, "symbol": "THE3", "zh": "供應鏈消息：超能石材機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ThermoIsle.", "sentiment": 0, "hoursAgo": 373, "source": "WhiskyBoss Research（模擬）"},
    {"id": 736, "symbol": "HYPE", "zh": "核心大理在台中設立研發中心", "en": "HyperSlate opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 192, "source": "模擬財經台"},
    {"id": 737, "symbol": "DRIF", "zh": "地圖雲端高層異動，新任營運長上任", "en": "DriftCloud named a new COO.", "sentiment": -2, "hoursAgo": 545, "source": "虛構交易所快訊"},
    {"id": 738, "symbol": "COR2", "zh": "絲絨音訊與MicroGene簽署合作備忘錄", "en": "CoralVision signed an MOU with MicroGene.", "sentiment": -1, "hoursAgo": 1, "source": "WhiskyBoss Research（模擬）"},
    {"id": 739, "symbol": "TIG1", "zh": "供應鏈消息：楓葉河流農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for TigerPeak.", "sentiment": 1, "hoursAgo": 329, "source": "WhiskyBoss Research（模擬）"},
    {"id": 740, "symbol": "PAC2", "zh": "極光位元在新竹設立研發中心", "en": "PacificPixel opened an R&D center in Hsinchu.", "sentiment": 1, "hoursAgo": 182, "source": "模擬財經台"},
    {"id": 741, "symbol": "LYN1", "zh": "山案矩陣董事會通過庫藏股計畫（模擬）", "en": "LynxCircuit board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 35, "source": "模擬財經台"},
    {"id": 742, "symbol": "APE1", "zh": "脈衝農場發表新一代資安套件，市場關注出貨進度", "en": "ApexGene unveiled its next security suite; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 300, "source": "Pad Market Wire（模擬）"},
    {"id": 743, "symbol": "HYDR", "zh": "天貓系統與PixelMotors簽署合作備忘錄", "en": "HydraSystems signed an MOU with PixelMotors.", "sentiment": -1, "hoursAgo": 594, "source": "模擬財經台"},
    {"id": 744, "symbol": "CLOU", "zh": "生態巢穴與OrbitFin簽署合作備忘錄", "en": "CloudHub signed an MOU with OrbitFin.", "sentiment": 0, "hoursAgo": 599, "source": "Pad Market Wire（模擬）"},
    {"id": 745, "symbol": "LYNX", "zh": "供應鏈消息：山案橋樑資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LynxLink.", "sentiment": 1, "hoursAgo": 341, "source": "Pad Market Wire（模擬）"},
    {"id": 746, "symbol": "NEB5", "zh": "市場傳言港灣能源評估併購PulseBridge（未證實）", "en": "Rumors say NebulaEnergy is evaluating a deal with PulseBridge (unconfirmed).", "sentiment": -2, "hoursAgo": 139, "source": "模擬財經台"},
    {"id": 748, "symbol": "DOR2", "zh": "網罟軟體董事會通過庫藏股計畫（模擬）", "en": "DoradoSoft board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 184, "source": "模擬財經台"},
    {"id": 749, "symbol": "MICR", "zh": "市場傳言首選遊戲評估併購KavaSystems（未證實）", "en": "Rumors say MicroGames is evaluating a deal with KavaSystems (unconfirmed).", "sentiment": -1, "hoursAgo": 141, "source": "WhiskyBoss Research（模擬）"},
    {"id": 750, "symbol": "LUN3", "zh": "市場傳言虎躍系統評估併購CobaltWood（未證實）", "en": "Rumors say LunarSystems is evaluating a deal with CobaltWood (unconfirmed).", "sentiment": 1, "hoursAgo": 450, "source": "模擬財經台"},
    {"id": 752, "symbol": "AST3", "zh": "太空系統推出訂閱服務，瞄準企業市場", "en": "AstraSystems launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 33, "source": "模擬財經台"},
    {"id": 753, "symbol": "HYPE", "zh": "核心大理加速晶片需求強勁，產能利用率攀升", "en": "Demand for HyperSlate accelerator chip lifted utilization.", "sentiment": -1, "hoursAgo": 507, "source": "模擬財經台"},
    {"id": 755, "symbol": "LOT3", "zh": "像素紅寶發表新一代資安套件，市場關注出貨進度", "en": "LotusPearl unveiled its next security suite; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 491, "source": "虛構交易所快訊"},
    {"id": 756, "symbol": "PIC1", "zh": "晨曦獸角在台中設立研發中心", "en": "PictorFin opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 529, "source": "虛構交易所快訊"},
    {"id": 758, "symbol": "ORCH", "zh": "雪松基因在台中設立研發中心", "en": "OrchidCell opened an R&D center in Taichung.", "sentiment": -1, "hoursAgo": 531, "source": "虛構交易所快訊"},
    {"id": 759, "symbol": "COBA", "zh": "高峰湖泊高層異動，新任技術長上任", "en": "CobaltRiver named a new CTO.", "sentiment": 2, "hoursAgo": 148, "source": "WhiskyBoss Research（模擬）"},
    {"id": 760, "symbol": "PIC1", "zh": "分析師調升晨曦獸角目標價，理由是訂閱收入成長", "en": "Analysts raised PictorFin target on subscription growth.", "sentiment": 1, "hoursAgo": 515, "source": "虛構交易所快訊"},
    {"id": 761, "symbol": "WAV2", "zh": "法人關注鍛造光子現金流與海外擴張", "en": "Institutions focus on WaveAudio cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 358, "source": "虛構交易所快訊"},
    {"id": 762, "symbol": "THER", "zh": "超能獸角發布永續報告，碳排強度下降", "en": "ThermoFin sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 271, "source": "模擬財經台"},
    {"id": 763, "symbol": "ORC4", "zh": "雪松石材電動載具需求強勁，產能利用率攀升", "en": "Demand for OrchidIsle electric vehicle lifted utilization.", "sentiment": 2, "hoursAgo": 218, "source": "WhiskyBoss Research（模擬）"},
    {"id": 764, "symbol": "WHI1", "zh": "分析師調升太平洋湖泊目標價，理由是成本控制", "en": "Analysts raised WhiskyRiver target on cost discipline.", "sentiment": 0, "hoursAgo": 122, "source": "虛構交易所快訊"},
    {"id": 765, "symbol": "SCA2", "zh": "鋼鐵系統董事會通過庫藏股計畫（模擬）", "en": "ScarletSystems board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 340, "source": "WhiskyBoss Research（模擬）"},
    {"id": 766, "symbol": "ORB5", "zh": "龍騰蛋白高層異動，新任技術長上任", "en": "OrbitRuby named a new CTO.", "sentiment": 0, "hoursAgo": 425, "source": "WhiskyBoss Research（模擬）"},
    {"id": 767, "symbol": "ORC6", "zh": "分析師調升雪松核心目標價，理由是海外擴張", "en": "Analysts raised OrchidVector target on overseas expansion.", "sentiment": 0, "hoursAgo": 559, "source": "WhiskyBoss Research（模擬）"},
    {"id": 768, "symbol": "NEU2", "zh": "供應鏈消息：水力農場加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NeuroGene.", "sentiment": -2, "hoursAgo": 187, "source": "模擬財經台"},
    {"id": 769, "symbol": "COR4", "zh": "絲絨獸角發布永續報告，碳排強度下降", "en": "CoralFin sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 37, "source": "WhiskyBoss Research（模擬）"},
    {"id": 770, "symbol": "PAC1", "zh": "極光葉片上季營收優於模擬預期，毛利率改善", "en": "PacificWood beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 127, "source": "虛構交易所快訊"},
    {"id": 771, "symbol": "NEU3", "zh": "水力核心在東京設立研發中心", "en": "NeuroVector opened an R&D center in Tokyo.", "sentiment": -2, "hoursAgo": 349, "source": "虛構交易所快訊"},
    {"id": 772, "symbol": "AQU3", "zh": "市場傳言船底葉片評估併購OrchidCell（未證實）", "en": "Rumors say AquilaWood is evaluating a deal with OrchidCell (unconfirmed).", "sentiment": 0, "hoursAgo": 348, "source": "模擬財經台"},
    {"id": 773, "symbol": "MIC1", "zh": "市場傳言首選農場評估併購DataMotors（未證實）", "en": "Rumors say MicroGene is evaluating a deal with DataMotors (unconfirmed).", "sentiment": -1, "hoursAgo": 41, "source": "WhiskyBoss Research（模擬）"},
    {"id": 774, "symbol": "AQU6", "zh": "船底感知新產品通過ISO 9001認證", "en": "AquilaMind product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 112, "source": "虛構交易所快訊"},
    {"id": 775, "symbol": "FOR6", "zh": "巔峰電路推出訂閱服務，瞄準中小企業市場", "en": "FormoPhoton launched a subscription aimed at SMB customers.", "sentiment": 2, "hoursAgo": 347, "source": "Pad Market Wire（模擬）"},
    {"id": 776, "symbol": "CED1", "zh": "靛藍食品新產品通過UL認證", "en": "CedarFoods product passed ISO 9001 certification.", "sentiment": 0, "hoursAgo": 258, "source": "虛構交易所快訊"},
    {"id": 777, "symbol": "DRA3", "zh": "市場傳言竹林光子評估併購MensaQuartz（未證實）", "en": "Rumors say DragonAudio is evaluating a deal with MensaQuartz (unconfirmed).", "sentiment": 1, "hoursAgo": 87, "source": "Pad Market Wire（模擬）"},
    {"id": 778, "symbol": "COBA", "zh": "高峰湖泊新產品通過CE認證", "en": "CobaltRiver product passed ISO 27001 certification.", "sentiment": -1, "hoursAgo": 132, "source": "WhiskyBoss Research（模擬）"},
    {"id": 779, "symbol": "OPT3", "zh": "極致紅寶新產品通過FCC認證", "en": "OptiPearl product passed CE certification.", "sentiment": -1, "hoursAgo": 357, "source": "模擬財經台"},
    {"id": 780, "symbol": "SUM3", "zh": "市場傳言太陽鍛造評估併購MacroVision（未證實）", "en": "Rumors say SummitNest is evaluating a deal with MacroVision (unconfirmed).", "sentiment": 2, "hoursAgo": 378, "source": "模擬財經台"},
    {"id": 781, "symbol": "VEG1", "zh": "長蛇智造新產品通過ISO 27001認證", "en": "VegaGranite product passed ISO 27001 certification.", "sentiment": -1, "hoursAgo": 100, "source": "Pad Market Wire（模擬）"},
    {"id": 782, "symbol": "FOR6", "zh": "巔峰電路與PixelMind簽署合作備忘錄", "en": "FormoPhoton signed an MOU with PixelMind.", "sentiment": -2, "hoursAgo": 674, "source": "Pad Market Wire（模擬）"},
    {"id": 783, "symbol": "FOR5", "zh": "巔峰大理發布永續報告，碳排強度下降", "en": "FormoSlate sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 100, "source": "WhiskyBoss Research（模擬）"},
    {"id": 784, "symbol": "VEL2", "zh": "分析師調升金色位元目標價，理由是訂閱收入成長", "en": "Analysts raised VelvetPixel target on subscription growth.", "sentiment": 0, "hoursAgo": 66, "source": "模擬財經台"},
    {"id": 785, "symbol": "MIC1", "zh": "首選農場發表新一代雲端平台，市場關注出貨進度", "en": "MicroGene unveiled its next cloud platform; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 95, "source": "模擬財經台"},
    {"id": 786, "symbol": "VEL7", "zh": "法人關注金色電路現金流與需求復甦", "en": "Institutions focus on VelvetPhoton cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 521, "source": "虛構交易所快訊"},
    {"id": 787, "symbol": "FOR1", "zh": "巔峰巢穴與DoradoSoft簽署合作備忘錄", "en": "FormoHub signed an MOU with DoradoSoft.", "sentiment": -2, "hoursAgo": 330, "source": "Pad Market Wire（模擬）"},
    {"id": 788, "symbol": "JAD2", "zh": "迴聲星辰發布永續報告，碳排強度下降", "en": "JadeSky sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 466, "source": "Pad Market Wire（模擬）"},
    {"id": 789, "symbol": "VELV", "zh": "金色紅寶與CobaltWood簽署合作備忘錄", "en": "VelvetPearl signed an MOU with CobaltWood.", "sentiment": -1, "hoursAgo": 259, "source": "WhiskyBoss Research（模擬）"},
    {"id": 790, "symbol": "MEN1", "zh": "飛馳燧石發布永續報告，碳排強度下降", "en": "MensaQuartz sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 288, "source": "Pad Market Wire（模擬）"},
    {"id": 791, "symbol": "PUL3", "zh": "綻放矩陣宣布擴建東京廠區，預計明年量產", "en": "PulseCircuit will expand its Tokyo facility for next-year production.", "sentiment": -2, "hoursAgo": 122, "source": "虛構交易所快訊"},
    {"id": 792, "symbol": "NEU2", "zh": "法人關注水力農場現金流與成本控制", "en": "Institutions focus on NeuroGene cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 57, "source": "Pad Market Wire（模擬）"},
    {"id": 793, "symbol": "QUES", "zh": "獵戶食品新產品通過IATF 16949認證", "en": "QuestFoods product passed ISO 9001 certification.", "sentiment": 1, "hoursAgo": 18, "source": "WhiskyBoss Research（模擬）"},
    {"id": 794, "symbol": "SCA1", "zh": "鋼鐵動力機器手臂需求強勁，產能利用率攀升", "en": "Demand for ScarletDynamics robot arm lifted utilization.", "sentiment": 1, "hoursAgo": 700, "source": "虛構交易所快訊"},
    {"id": 795, "symbol": "PUL6", "zh": "綻放門戶董事會通過庫藏股計畫（模擬）", "en": "PulseBridge board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 505, "source": "模擬財經台"},
    {"id": 796, "symbol": "VEL9", "zh": "金色軟體在東京設立研發中心", "en": "VelvetSoft opened an R&D center in Tokyo.", "sentiment": -2, "hoursAgo": 72, "source": "模擬財經台"},
    {"id": 797, "symbol": "BIOS", "zh": "法人關注熱力山峰現金流與成本控制", "en": "Institutions focus on BioSun cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 530, "source": "虛構交易所快訊"},
    {"id": 798, "symbol": "AQU6", "zh": "船底感知發表新一代健康穿戴裝置，市場關注出貨進度", "en": "AquilaMind unveiled its next health wearable; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 510, "source": "模擬財經台"},
    {"id": 799, "symbol": "CAR1", "zh": "繪架音訊宣布擴建奧斯汀廠區，預計明年量產", "en": "CarinaVision will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 254, "source": "Pad Market Wire（模擬）"},
    {"id": 800, "symbol": "PUL2", "zh": "市場傳言綻放鍛造評估併購SummitStone（未證實）", "en": "Rumors say PulseNest is evaluating a deal with SummitStone (unconfirmed).", "sentiment": 0, "hoursAgo": 43, "source": "Pad Market Wire（模擬）"},
    {"id": 801, "symbol": "PIX1", "zh": "水晶雲端宣布擴建奧斯汀廠區，預計明年量產", "en": "PixelCloud will expand its Austin facility for next-year production.", "sentiment": 1, "hoursAgo": 24, "source": "WhiskyBoss Research（模擬）"},
    {"id": 802, "symbol": "CRY2", "zh": "供應鏈消息：蘭花核心農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CrystalVector.", "sentiment": 0, "hoursAgo": 585, "source": "模擬財經台"},
    {"id": 803, "symbol": "DOR2", "zh": "網罟軟體上季營收優於模擬預期，毛利率改善", "en": "DoradoSoft beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 435, "source": "Pad Market Wire（模擬）"},
    {"id": 804, "symbol": "ORC5", "zh": "雪松石榴與PacificWood簽署合作備忘錄", "en": "OrchidTopaz signed an MOU with PacificWood.", "sentiment": -1, "hoursAgo": 634, "source": "WhiskyBoss Research（模擬）"},
    {"id": 805, "symbol": "PUL2", "zh": "綻放鍛造新產品通過CE認證", "en": "PulseNest product passed CE certification.", "sentiment": 2, "hoursAgo": 154, "source": "Pad Market Wire（模擬）"},
    {"id": 806, "symbol": "OPT1", "zh": "極致貝殼董事會通過庫藏股計畫（模擬）", "en": "OptiScale board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 559, "source": "虛構交易所快訊"},
    {"id": 807, "symbol": "PAV2", "zh": "法人關注船帆花崗現金流與海外擴張", "en": "Institutions focus on PavoMarble cash flow and overseas expansion.", "sentiment": 0, "hoursAgo": 340, "source": "虛構交易所快訊"},
    {"id": 808, "symbol": "SIL2", "zh": "數據連結宣布擴建台中廠區，預計明年量產", "en": "SilverWare will expand its Taichung facility for next-year production.", "sentiment": -2, "hoursAgo": 144, "source": "Pad Market Wire（模擬）"},
    {"id": 809, "symbol": "ORI4", "zh": "天鷹汽車在桃園設立研發中心", "en": "OrionMotors opened an R&D center in Taoyuan.", "sentiment": 0, "hoursAgo": 296, "source": "模擬財經台"},
    {"id": 810, "symbol": "NEB7", "zh": "分析師調升港灣河流目標價，理由是市占率提升", "en": "Analysts raised NebulaPeak target on share gains.", "sentiment": 0, "hoursAgo": 661, "source": "虛構交易所快訊"},
    {"id": 811, "symbol": "VEL9", "zh": "金色軟體智慧感測器需求強勁，產能利用率攀升", "en": "Demand for VelvetSoft smart sensor lifted utilization.", "sentiment": -1, "hoursAgo": 513, "source": "Pad Market Wire（模擬）"},
    {"id": 812, "symbol": "SUM3", "zh": "太陽鍛造推出訂閱服務，瞄準中小企業市場", "en": "SummitNest launched a subscription aimed at SMB customers.", "sentiment": 2, "hoursAgo": 259, "source": "模擬財經台"},
    {"id": 813, "symbol": "CRY1", "zh": "法人關注蘭花星辰現金流與成本控制", "en": "Institutions focus on CrystalSky cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 152, "source": "虛構交易所快訊"},
    {"id": 815, "symbol": "MEN1", "zh": "飛馳燧石董事會通過庫藏股計畫（模擬）", "en": "MensaQuartz board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 714, "source": "虛構交易所快訊"},
    {"id": 816, "symbol": "LUN4", "zh": "虎躍機器人上季營收優於模擬預期，毛利率改善", "en": "LunarRobotics beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 477, "source": "WhiskyBoss Research（模擬）"},
    {"id": 817, "symbol": "VEG1", "zh": "長蛇智造高層異動，新任產品長上任", "en": "VegaGranite named a new CPO.", "sentiment": 2, "hoursAgo": 444, "source": "Pad Market Wire（模擬）"},
    {"id": 818, "symbol": "THER", "zh": "超能獸角宣布擴建東京廠區，預計明年量產", "en": "ThermoFin will expand its Tokyo facility for next-year production.", "sentiment": 1, "hoursAgo": 303, "source": "Pad Market Wire（模擬）"},
    {"id": 819, "symbol": "DRI1", "zh": "地圖系統推出訂閱服務，瞄準醫療市場", "en": "DriftSystems launched a subscription aimed at healthcare customers.", "sentiment": 0, "hoursAgo": 441, "source": "Pad Market Wire（模擬）"},
    {"id": 820, "symbol": "DRIF", "zh": "市場傳言地圖雲端評估併購AquilaSun（未證實）", "en": "Rumors say DriftCloud is evaluating a deal with AquilaSun (unconfirmed).", "sentiment": -1, "hoursAgo": 693, "source": "模擬財經台"},
    {"id": 821, "symbol": "WHIS", "zh": "太平洋石材宣布擴建台中廠區，預計明年量產", "en": "WhiskyIsle will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 37, "source": "虛構交易所快訊"},
    {"id": 822, "symbol": "ORB3", "zh": "龍騰像素發表新一代機器手臂，市場關注出貨進度", "en": "OrbitKernel unveiled its next robot arm; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 592, "source": "Pad Market Wire（模擬）"},
    {"id": 823, "symbol": "KAV1", "zh": "寶島系統與LyraRobotics簽署合作備忘錄", "en": "KavaSystems signed an MOU with LyraRobotics.", "sentiment": -1, "hoursAgo": 320, "source": "虛構交易所快訊"},
    {"id": 824, "symbol": "ORC5", "zh": "雪松石榴在高雄設立研發中心", "en": "OrchidTopaz opened an R&D center in Kaohsiung.", "sentiment": 1, "hoursAgo": 621, "source": "虛構交易所快訊"},
    {"id": 825, "symbol": "SCA2", "zh": "法人關注鋼鐵系統現金流與新產品週期", "en": "Institutions focus on ScarletSystems cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 118, "source": "模擬財經台"},
    {"id": 826, "symbol": "SPA1", "zh": "市場傳言探索門戶評估併購OptiBio（未證實）", "en": "Rumors say SparkBridge is evaluating a deal with OptiBio (unconfirmed).", "sentiment": -2, "hoursAgo": 700, "source": "虛構交易所快訊"},
    {"id": 828, "symbol": "OPT3", "zh": "市場傳言極致紅寶評估併購DragonFin（未證實）", "en": "Rumors say OptiPearl is evaluating a deal with DragonFin (unconfirmed).", "sentiment": -1, "hoursAgo": 548, "source": "虛構交易所快訊"},
    {"id": 829, "symbol": "VEL9", "zh": "金色軟體上季營收優於模擬預期，毛利率改善", "en": "VelvetSoft beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 651, "source": "Pad Market Wire（模擬）"},
    {"id": 830, "symbol": "LYNX", "zh": "分析師調升山案橋樑目標價，理由是訂閱收入成長", "en": "Analysts raised LynxLink target on subscription growth.", "sentiment": -1, "hoursAgo": 610, "source": "WhiskyBoss Research（模擬）"},
    {"id": 831, "symbol": "ORC2", "zh": "雪松湖泊高層異動，新任技術長上任", "en": "OrchidRiver named a new CTO.", "sentiment": 2, "hoursAgo": 437, "source": "WhiskyBoss Research（模擬）"},
    {"id": 832, "symbol": "FLU1", "zh": "分析師調升漂流核心目標價，理由是新產品週期", "en": "Analysts raised FluxVector target on a new product cycle.", "sentiment": 1, "hoursAgo": 170, "source": "WhiskyBoss Research（模擬）"},
    {"id": 833, "symbol": "ECH2", "zh": "市場傳言月光島嶼評估併購HydraEnergy（未證實）", "en": "Rumors say EchoBay is evaluating a deal with HydraEnergy (unconfirmed).", "sentiment": 2, "hoursAgo": 368, "source": "虛構交易所快訊"},
    {"id": 834, "symbol": "PHO4", "zh": "珊瑚連結董事會通過庫藏股計畫（模擬）", "en": "PhoenixWare board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 371, "source": "虛構交易所快訊"},
    {"id": 835, "symbol": "ECH3", "zh": "月光光子電動載具需求強勁，產能利用率攀升", "en": "Demand for EchoAudio electric vehicle lifted utilization.", "sentiment": -1, "hoursAgo": 114, "source": "Pad Market Wire（模擬）"},
    {"id": 836, "symbol": "OPT2", "zh": "法人關注極致生物現金流與成本控制", "en": "Institutions focus on OptiBio cash flow and cost discipline.", "sentiment": 0, "hoursAgo": 112, "source": "WhiskyBoss Research（模擬）"},
    {"id": 837, "symbol": "FLU1", "zh": "漂流核心資安套件需求強勁，產能利用率攀升", "en": "Demand for FluxVector security suite lifted utilization.", "sentiment": 1, "hoursAgo": 463, "source": "虛構交易所快訊"},
    {"id": 838, "symbol": "BAMB", "zh": "瑪瑙巢穴在東京設立研發中心", "en": "BambooHub opened an R&D center in Tokyo.", "sentiment": 1, "hoursAgo": 329, "source": "虛構交易所快訊"},
    {"id": 839, "symbol": "ORB2", "zh": "分析師調升龍騰獸角目標價，理由是海外擴張", "en": "Analysts raised OrbitFin target on overseas expansion.", "sentiment": 1, "hoursAgo": 155, "source": "模擬財經台"},
    {"id": 840, "symbol": "WHI1", "zh": "太平洋湖泊上季營收優於模擬預期，毛利率改善", "en": "WhiskyRiver beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 241, "source": "Pad Market Wire（模擬）"},
    {"id": 841, "symbol": "THER", "zh": "供應鏈消息：超能獸角智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ThermoFin.", "sentiment": 0, "hoursAgo": 357, "source": "WhiskyBoss Research（模擬）"},
    {"id": 842, "symbol": "PHO3", "zh": "分析師調升珊瑚實驗室目標價，理由是成本控制", "en": "Analysts raised PhoenixLabs target on cost discipline.", "sentiment": -2, "hoursAgo": 385, "source": "虛構交易所快訊"},
    {"id": 843, "symbol": "ORI3", "zh": "天鷹木材發布永續報告，碳排強度下降", "en": "OrionStone sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 238, "source": "WhiskyBoss Research（模擬）"},
    {"id": 844, "symbol": "ECH1", "zh": "月光晶片高層異動，新任財務長上任", "en": "EchoByte named a new CFO.", "sentiment": 1, "hoursAgo": 418, "source": "虛構交易所快訊"},
    {"id": 845, "symbol": "LYN1", "zh": "供應鏈消息：山案矩陣量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LynxCircuit.", "sentiment": 1, "hoursAgo": 596, "source": "虛構交易所快訊"},
    {"id": 846, "symbol": "NOVA", "zh": "供應鏈消息：新星航太遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NovaAero.", "sentiment": 0, "hoursAgo": 469, "source": "Pad Market Wire（模擬）"},
    {"id": 847, "symbol": "ONY1", "zh": "緋紅山峰推出訂閱服務，瞄準醫療市場", "en": "OnyxSun launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 611, "source": "模擬財經台"},
    {"id": 849, "symbol": "CARI", "zh": "市場傳言繪架翅膀評估併購ThermoOpal（未證實）", "en": "Rumors say CarinaLeaf is evaluating a deal with ThermoOpal (unconfirmed).", "sentiment": 1, "hoursAgo": 266, "source": "模擬財經台"},
    {"id": 850, "symbol": "MAP2", "zh": "琥珀食品高層異動，新任營運長上任", "en": "MapleFoods named a new COO.", "sentiment": 0, "hoursAgo": 660, "source": "模擬財經台"},
    {"id": 851, "symbol": "MIC2", "zh": "首選矩陣高層異動，新任技術長上任", "en": "MicroCircuit named a new CTO.", "sentiment": 0, "hoursAgo": 615, "source": "Pad Market Wire（模擬）"},
    {"id": 852, "symbol": "PUL3", "zh": "綻放矩陣推出訂閱服務，瞄準企業市場", "en": "PulseCircuit launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 37, "source": "模擬財經台"},
    {"id": 853, "symbol": "NOV3", "zh": "新星光子新產品通過CE認證", "en": "NovaAudio product passed ISO 9001 certification.", "sentiment": 1, "hoursAgo": 270, "source": "WhiskyBoss Research（模擬）"},
    {"id": 854, "symbol": "MAC3", "zh": "市場傳言頂點光子評估併購SparkBridge（未證實）", "en": "Rumors say MacroAudio is evaluating a deal with SparkBridge (unconfirmed).", "sentiment": -1, "hoursAgo": 125, "source": "Pad Market Wire（模擬）"},
    {"id": 855, "symbol": "VEL7", "zh": "金色電路推出訂閱服務，瞄準企業市場", "en": "VelvetPhoton launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 17, "source": "模擬財經台"},
    {"id": 856, "symbol": "GOL2", "zh": "雲端矩陣董事會通過庫藏股計畫（模擬）", "en": "GoldenCircuit board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 8, "source": "WhiskyBoss Research（模擬）"},
    {"id": 857, "symbol": "ORC2", "zh": "雪松湖泊在新加坡設立研發中心", "en": "OrchidRiver opened an R&D center in Singapore.", "sentiment": 1, "hoursAgo": 434, "source": "虛構交易所快訊"},
    {"id": 858, "symbol": "PULS", "zh": "綻放中心宣布擴建台中廠區，預計明年量產", "en": "PulsePort will expand its Taichung facility for next-year production.", "sentiment": -1, "hoursAgo": 630, "source": "WhiskyBoss Research（模擬）"},
    {"id": 859, "symbol": "MEN3", "zh": "飛馳網路董事會通過庫藏股計畫（模擬）", "en": "MensaNetworks board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 432, "source": "WhiskyBoss Research（模擬）"},
    {"id": 860, "symbol": "LOT1", "zh": "像素工業光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for LotusIndustries optical lens lifted utilization.", "sentiment": -2, "hoursAgo": 123, "source": "模擬財經台"},
    {"id": 861, "symbol": "APE1", "zh": "脈衝農場在新竹設立研發中心", "en": "ApexGene opened an R&D center in Hsinchu.", "sentiment": 1, "hoursAgo": 460, "source": "虛構交易所快訊"},
    {"id": 862, "symbol": "ORB3", "zh": "龍騰像素推出訂閱服務，瞄準中小企業市場", "en": "OrbitKernel launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 698, "source": "虛構交易所快訊"},
    {"id": 863, "symbol": "AQU4", "zh": "船底核心在新竹設立研發中心", "en": "AquilaVector opened an R&D center in Hsinchu.", "sentiment": 0, "hoursAgo": 663, "source": "模擬財經台"},
    {"id": 864, "symbol": "VEL7", "zh": "金色電路發表新一代健康穿戴裝置，市場關注出貨進度", "en": "VelvetPhoton unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 232, "source": "WhiskyBoss Research（模擬）"},
    {"id": 865, "symbol": "ORI1", "zh": "天鷹雲端與NebulaWing簽署合作備忘錄", "en": "OrionCloud signed an MOU with NebulaWing.", "sentiment": -1, "hoursAgo": 306, "source": "虛構交易所快訊"},
    {"id": 866, "symbol": "AST2", "zh": "法人關注太空雲端現金流與訂閱收入成長", "en": "Institutions focus on AstraCloud cash flow and subscription growth.", "sentiment": 0, "hoursAgo": 459, "source": "模擬財經台"},
    {"id": 867, "symbol": "DRI2", "zh": "地圖湖泊推出訂閱服務，瞄準企業市場", "en": "DriftRiver launched a subscription aimed at enterprise customers.", "sentiment": 0, "hoursAgo": 377, "source": "模擬財經台"},
    {"id": 868, "symbol": "TIGE", "zh": "楓葉山峰與OptiPearl簽署合作備忘錄", "en": "TigerSun signed an MOU with OptiPearl.", "sentiment": -2, "hoursAgo": 584, "source": "模擬財經台"},
    {"id": 869, "symbol": "MEN4", "zh": "法人關注飛馳貝殼現金流與需求復甦", "en": "Institutions focus on MensaScale cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 265, "source": "WhiskyBoss Research（模擬）"},
    {"id": 870, "symbol": "HARB", "zh": "軌道科技在台南設立研發中心", "en": "HarborTek opened an R&D center in Tainan.", "sentiment": -2, "hoursAgo": 252, "source": "模擬財經台"},
    {"id": 871, "symbol": "LOT1", "zh": "分析師調升像素工業目標價，理由是需求復甦", "en": "Analysts raised LotusIndustries target on recovering demand.", "sentiment": 0, "hoursAgo": 702, "source": "虛構交易所快訊"},
    {"id": 872, "symbol": "MICR", "zh": "首選遊戲推出訂閱服務，瞄準中小企業市場", "en": "MicroGames launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 248, "source": "模擬財經台"},
    {"id": 873, "symbol": "QUAN", "zh": "市場傳言星雲生物評估併購OrchidCell（未證實）", "en": "Rumors say QuantumBio is evaluating a deal with OrchidCell (unconfirmed).", "sentiment": -1, "hoursAgo": 194, "source": "WhiskyBoss Research（模擬）"},
    {"id": 874, "symbol": "KAV1", "zh": "寶島系統高層異動，新任財務長上任", "en": "KavaSystems named a new CFO.", "sentiment": 0, "hoursAgo": 161, "source": "WhiskyBoss Research（模擬）"},
    {"id": 875, "symbol": "MEN1", "zh": "飛馳燧石宣布擴建桃園廠區，預計明年量產", "en": "MensaQuartz will expand its Taoyuan facility for next-year production.", "sentiment": -1, "hoursAgo": 104, "source": "虛構交易所快訊"},
    {"id": 876, "symbol": "DRI2", "zh": "地圖湖泊推出訂閱服務，瞄準醫療市場", "en": "DriftRiver launched a subscription aimed at healthcare customers.", "sentiment": 1, "hoursAgo": 610, "source": "WhiskyBoss Research（模擬）"},
    {"id": 877, "symbol": "ONYX", "zh": "供應鏈消息：緋紅晶片健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OnyxByte.", "sentiment": 0, "hoursAgo": 603, "source": "模擬財經台"},
    {"id": 878, "symbol": "NOVA", "zh": "新星航太發表新一代雲端平台，市場關注出貨進度", "en": "NovaAero unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 264, "source": "Pad Market Wire（模擬）"},
    {"id": 879, "symbol": "VEL1", "zh": "金色石榴高層異動，新任產品長上任", "en": "VelvetTopaz named a new CPO.", "sentiment": 1, "hoursAgo": 467, "source": "WhiskyBoss Research（模擬）"},
    {"id": 880, "symbol": "LOT2", "zh": "像素鱗片推出訂閱服務，瞄準消費者市場", "en": "LotusHorn launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 529, "source": "WhiskyBoss Research（模擬）"},
    {"id": 881, "symbol": "DRI2", "zh": "地圖湖泊上季營收優於模擬預期，毛利率改善", "en": "DriftRiver beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 162, "source": "虛構交易所快訊"},
    {"id": 882, "symbol": "DRI4", "zh": "法人關注地圖電路現金流與新產品週期", "en": "Institutions focus on DriftPhoton cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 30, "source": "Pad Market Wire（模擬）"},
    {"id": 883, "symbol": "PUL1", "zh": "市場傳言綻放紅寶評估併購PrimePixel（未證實）", "en": "Rumors say PulsePearl is evaluating a deal with PrimePixel (unconfirmed).", "sentiment": 0, "hoursAgo": 447, "source": "模擬財經台"},
    {"id": 884, "symbol": "COR4", "zh": "絲絨獸角上季營收優於模擬預期，毛利率改善", "en": "CoralFin beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 219, "source": "Pad Market Wire（模擬）"},
    {"id": 885, "symbol": "PHO1", "zh": "市場傳言珊瑚葉片評估併購CoreVision（未證實）", "en": "Rumors say PhoenixWood is evaluating a deal with CoreVision (unconfirmed).", "sentiment": 1, "hoursAgo": 364, "source": "虛構交易所快訊"},
    {"id": 886, "symbol": "COR2", "zh": "絲絨音訊上季營收優於模擬預期，毛利率改善", "en": "CoralVision beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 394, "source": "虛構交易所快訊"},
    {"id": 887, "symbol": "NOV2", "zh": "新星板岩在高雄設立研發中心", "en": "NovaFlint opened an R&D center in Kaohsiung.", "sentiment": 1, "hoursAgo": 218, "source": "虛構交易所快訊"},
    {"id": 888, "symbol": "NEB4", "zh": "港灣燧石發表新一代雲端平台，市場關注出貨進度", "en": "NebulaQuartz unveiled its next cloud platform; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 709, "source": "模擬財經台"},
    {"id": 889, "symbol": "APE1", "zh": "市場傳言脈衝農場評估併購PictorHorn（未證實）", "en": "Rumors say ApexGene is evaluating a deal with PictorHorn (unconfirmed).", "sentiment": -1, "hoursAgo": 61, "source": "模擬財經台"},
    {"id": 890, "symbol": "WHIS", "zh": "法人關注太平洋石材現金流與新產品週期", "en": "Institutions focus on WhiskyIsle cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 446, "source": "WhiskyBoss Research（模擬）"},
    {"id": 891, "symbol": "LUNA", "zh": "虎躍矩陣宣布擴建東京廠區，預計明年量產", "en": "LunarCircuit will expand its Tokyo facility for next-year production.", "sentiment": 0, "hoursAgo": 472, "source": "虛構交易所快訊"},
    {"id": 892, "symbol": "DRI4", "zh": "地圖電路發布永續報告，碳排強度下降", "en": "DriftPhoton sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 511, "source": "WhiskyBoss Research（模擬）"},
    {"id": 893, "symbol": "SUM2", "zh": "太陽基因與ReticulumTek簽署合作備忘錄", "en": "SummitCell signed an MOU with ReticulumTek.", "sentiment": -2, "hoursAgo": 318, "source": "虛構交易所快訊"},
    {"id": 894, "symbol": "AQU2", "zh": "供應鏈消息：船底能源光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AquilaEnergy.", "sentiment": -1, "hoursAgo": 390, "source": "虛構交易所快訊"},
    {"id": 896, "symbol": "ORCH", "zh": "雪松基因上季營收優於模擬預期，毛利率改善", "en": "OrchidCell beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 493, "source": "Pad Market Wire（模擬）"},
    {"id": 897, "symbol": "VEL6", "zh": "矩尺鱗片發表新一代加速晶片，市場關注出貨進度", "en": "VelaHorn unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 125, "source": "Pad Market Wire（模擬）"},
    {"id": 898, "symbol": "AMBE", "zh": "銀色食品高層異動，新任財務長上任", "en": "AmberFoods named a new CFO.", "sentiment": 1, "hoursAgo": 497, "source": "模擬財經台"},
    {"id": 899, "symbol": "CORV", "zh": "法人關注劍魚生物現金流與海外擴張", "en": "Institutions focus on CorvusBio cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 250, "source": "虛構交易所快訊"},
    {"id": 900, "symbol": "COR3", "zh": "供應鏈消息：絲絨太陽健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CoralMoon.", "sentiment": -2, "hoursAgo": 108, "source": "虛構交易所快訊"},
    {"id": 901, "symbol": "THE1", "zh": "超能黃玉發表新一代健康穿戴裝置，市場關注出貨進度", "en": "ThermoOpal unveiled its next health wearable; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 359, "source": "Pad Market Wire（模擬）"},
    {"id": 902, "symbol": "BIOS", "zh": "熱力山峰宣布擴建新竹廠區，預計明年量產", "en": "BioSun will expand its Hsinchu facility for next-year production.", "sentiment": 2, "hoursAgo": 271, "source": "虛構交易所快訊"},
    {"id": 903, "symbol": "WHI2", "zh": "供應鏈消息：太平洋翅膀加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for WhiskyLeaf.", "sentiment": -1, "hoursAgo": 270, "source": "虛構交易所快訊"},
    {"id": 904, "symbol": "LUN5", "zh": "分析師調升虎躍動力目標價，理由是成本控制", "en": "Analysts raised LunarDynamics target on cost discipline.", "sentiment": -2, "hoursAgo": 500, "source": "WhiskyBoss Research（模擬）"},
    {"id": 905, "symbol": "DRI1", "zh": "地圖系統新產品通過FCC認證", "en": "DriftSystems product passed FCC certification.", "sentiment": -2, "hoursAgo": 608, "source": "模擬財經台"},
    {"id": 906, "symbol": "COR5", "zh": "法人關注火花核心現金流與新產品週期", "en": "Institutions focus on CoreVector cash flow and a new product cycle.", "sentiment": 2, "hoursAgo": 194, "source": "模擬財經台"},
    {"id": 907, "symbol": "CRY2", "zh": "供應鏈消息：蘭花核心光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CrystalVector.", "sentiment": 2, "hoursAgo": 343, "source": "WhiskyBoss Research（模擬）"},
    {"id": 908, "symbol": "PRIM", "zh": "供應鏈消息：波動橋樑農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PrimeLink.", "sentiment": 0, "hoursAgo": 526, "source": "Pad Market Wire（模擬）"},
    {"id": 909, "symbol": "JAD1", "zh": "迴聲翅膀董事會通過庫藏股計畫（模擬）", "en": "JadeLeaf board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 142, "source": "虛構交易所快訊"},
    {"id": 910, "symbol": "ORI1", "zh": "分析師調升天鷹雲端目標價，理由是成本控制", "en": "Analysts raised OrionCloud target on cost discipline.", "sentiment": -1, "hoursAgo": 431, "source": "Pad Market Wire（模擬）"},
    {"id": 911, "symbol": "PUL2", "zh": "綻放鍛造宣布擴建奧斯汀廠區，預計明年量產", "en": "PulseNest will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 613, "source": "虛構交易所快訊"},
    {"id": 912, "symbol": "BIOF", "zh": "分析師調升熱力板岩目標價，理由是新產品週期", "en": "Analysts raised BioFlint target on a new product cycle.", "sentiment": -2, "hoursAgo": 630, "source": "虛構交易所快訊"},
    {"id": 913, "symbol": "PRI2", "zh": "波動航太與VelaGate簽署合作備忘錄", "en": "PrimeAero signed an MOU with VelaGate.", "sentiment": 0, "hoursAgo": 294, "source": "Pad Market Wire（模擬）"},
    {"id": 915, "symbol": "THE2", "zh": "超能珍珠農業無人機需求強勁，產能利用率攀升", "en": "Demand for ThermoShell farm drone lifted utilization.", "sentiment": -2, "hoursAgo": 62, "source": "Pad Market Wire（模擬）"},
    {"id": 916, "symbol": "DRAG", "zh": "竹林獸角宣布擴建高雄廠區，預計明年量產", "en": "DragonFin will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 422, "source": "模擬財經台"},
    {"id": 917, "symbol": "BLOO", "zh": "天琴基因新產品通過FCC認證", "en": "BloomCell product passed ISO 27001 certification.", "sentiment": 0, "hoursAgo": 156, "source": "Pad Market Wire（模擬）"},
    {"id": 918, "symbol": "WAV2", "zh": "鍛造光子上季營收優於模擬預期，毛利率改善", "en": "WaveAudio beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 653, "source": "Pad Market Wire（模擬）"},
    {"id": 919, "symbol": "LUN5", "zh": "虎躍動力量子模組需求強勁，產能利用率攀升", "en": "Demand for LunarDynamics quantum module lifted utilization.", "sentiment": 1, "hoursAgo": 675, "source": "WhiskyBoss Research（模擬）"},
    {"id": 920, "symbol": "NEB7", "zh": "港灣河流高層異動，新任營運長上任", "en": "NebulaPeak named a new COO.", "sentiment": 1, "hoursAgo": 706, "source": "模擬財經台"},
    {"id": 921, "symbol": "COB2", "zh": "高峰葉片推出訂閱服務，瞄準教育市場", "en": "CobaltWood launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 318, "source": "模擬財經台"},
    {"id": 922, "symbol": "MEN4", "zh": "飛馳貝殼與PhoenixBridge簽署合作備忘錄", "en": "MensaScale signed an MOU with PhoenixBridge.", "sentiment": 0, "hoursAgo": 317, "source": "WhiskyBoss Research（模擬）"},
    {"id": 923, "symbol": "HYPE", "zh": "核心大理與LunarHealth簽署合作備忘錄", "en": "HyperSlate signed an MOU with LunarHealth.", "sentiment": 1, "hoursAgo": 104, "source": "模擬財經台"},
    {"id": 924, "symbol": "VEL5", "zh": "金色海灣發布永續報告，碳排強度下降", "en": "VelvetLake sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 303, "source": "Pad Market Wire（模擬）"},
    {"id": 925, "symbol": "ATL1", "zh": "天鵝海洋在台南設立研發中心", "en": "AtlasFarm opened an R&D center in Tainan.", "sentiment": 0, "hoursAgo": 520, "source": "模擬財經台"},
    {"id": 926, "symbol": "PUL1", "zh": "供應鏈消息：綻放紅寶雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PulsePearl.", "sentiment": 0, "hoursAgo": 427, "source": "WhiskyBoss Research（模擬）"},
    {"id": 927, "symbol": "BRO2", "zh": "神經工業在高雄設立研發中心", "en": "BronzeIndustries opened an R&D center in Kaohsiung.", "sentiment": -1, "hoursAgo": 554, "source": "模擬財經台"},
    {"id": 928, "symbol": "COR1", "zh": "市場傳言劍魚珍珠評估併購CrystalGene（未證實）", "en": "Rumors say CorvusShell is evaluating a deal with CrystalGene (unconfirmed).", "sentiment": 0, "hoursAgo": 272, "source": "模擬財經台"},
    {"id": 929, "symbol": "NOV1", "zh": "新星巢穴電動載具需求強勁，產能利用率攀升", "en": "Demand for NovaHub electric vehicle lifted utilization.", "sentiment": 0, "hoursAgo": 434, "source": "Pad Market Wire（模擬）"},
    {"id": 930, "symbol": "KAVA", "zh": "寶島鍛造在台中設立研發中心", "en": "KavaNest opened an R&D center in Taichung.", "sentiment": -2, "hoursAgo": 266, "source": "Pad Market Wire（模擬）"},
    {"id": 931, "symbol": "NOVA", "zh": "新星航太發布永續報告，碳排強度下降", "en": "NovaAero sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 606, "source": "WhiskyBoss Research（模擬）"},
    {"id": 932, "symbol": "QUE2", "zh": "獵戶汽車上季營收優於模擬預期，毛利率改善", "en": "QuestMotors beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 82, "source": "Pad Market Wire（模擬）"},
    {"id": 933, "symbol": "MACR", "zh": "供應鏈消息：頂點島嶼光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MacroBay.", "sentiment": -1, "hoursAgo": 579, "source": "Pad Market Wire（模擬）"},
    {"id": 934, "symbol": "DRIF", "zh": "地圖雲端在台南設立研發中心", "en": "DriftCloud opened an R&D center in Tainan.", "sentiment": -2, "hoursAgo": 83, "source": "WhiskyBoss Research（模擬）"},
    {"id": 935, "symbol": "RETI", "zh": "暮光石榴與CygnusGene簽署合作備忘錄", "en": "ReticulumTopaz signed an MOU with CygnusGene.", "sentiment": 0, "hoursAgo": 217, "source": "Pad Market Wire（模擬）"},
    {"id": 936, "symbol": "ORB5", "zh": "法人關注龍騰蛋白現金流與成本控制", "en": "Institutions focus on OrbitRuby cash flow and cost discipline.", "sentiment": 0, "hoursAgo": 114, "source": "模擬財經台"},
    {"id": 937, "symbol": "BIOF", "zh": "法人關注熱力板岩現金流與成本控制", "en": "Institutions focus on BioFlint cash flow and cost discipline.", "sentiment": -2, "hoursAgo": 643, "source": "Pad Market Wire（模擬）"},
    {"id": 938, "symbol": "MICR", "zh": "首選遊戲宣布擴建台南廠區，預計明年量產", "en": "MicroGames will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 107, "source": "模擬財經台"},
    {"id": 939, "symbol": "LYRA", "zh": "孔雀機器人與CygnusLake簽署合作備忘錄", "en": "LyraRobotics signed an MOU with CygnusLake.", "sentiment": 0, "hoursAgo": 426, "source": "模擬財經台"},
    {"id": 940, "symbol": "ZENI", "zh": "玉石心智宣布擴建新竹廠區，預計明年量產", "en": "ZenithForge will expand its Hsinchu facility for next-year production.", "sentiment": 1, "hoursAgo": 18, "source": "Pad Market Wire（模擬）"},
    {"id": 941, "symbol": "ASTR", "zh": "太空石英宣布擴建台中廠區，預計明年量產", "en": "AstraGarnet will expand its Taichung facility for next-year production.", "sentiment": -2, "hoursAgo": 419, "source": "模擬財經台"},
    {"id": 942, "symbol": "SIL1", "zh": "市場傳言數據貝殼評估併購CarinaLeaf（未證實）", "en": "Rumors say SilverScale is evaluating a deal with CarinaLeaf (unconfirmed).", "sentiment": 0, "hoursAgo": 297, "source": "Pad Market Wire（模擬）"},
    {"id": 943, "symbol": "LOT2", "zh": "像素鱗片與EcoLeaf簽署合作備忘錄", "en": "LotusHorn signed an MOU with EcoLeaf.", "sentiment": 0, "hoursAgo": 401, "source": "模擬財經台"},
    {"id": 944, "symbol": "DRA2", "zh": "分析師調升竹林鱗片目標價，理由是訂閱收入成長", "en": "Analysts raised DragonHorn target on subscription growth.", "sentiment": -1, "hoursAgo": 269, "source": "模擬財經台"},
    {"id": 945, "symbol": "AST2", "zh": "太空雲端推出訂閱服務，瞄準醫療市場", "en": "AstraCloud launched a subscription aimed at healthcare customers.", "sentiment": 0, "hoursAgo": 465, "source": "虛構交易所快訊"},
    {"id": 946, "symbol": "AQU3", "zh": "船底葉片發表新一代電動載具，市場關注出貨進度", "en": "AquilaWood unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 354, "source": "虛構交易所快訊"},
    {"id": 947, "symbol": "TAIB", "zh": "量子門戶上季營收優於模擬預期，毛利率改善", "en": "TaiBridge beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 296, "source": "虛構交易所快訊"},
    {"id": 948, "symbol": "PIXE", "zh": "水晶紅寶宣布擴建新竹廠區，預計明年量產", "en": "PixelPearl will expand its Hsinchu facility for next-year production.", "sentiment": 2, "hoursAgo": 675, "source": "虛構交易所快訊"},
    {"id": 949, "symbol": "HARB", "zh": "供應鏈消息：軌道科技資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for HarborTek.", "sentiment": -2, "hoursAgo": 628, "source": "虛構交易所快訊"},
    {"id": 951, "symbol": "KAVA", "zh": "寶島鍛造與PacificRiver簽署合作備忘錄", "en": "KavaNest signed an MOU with PacificRiver.", "sentiment": -1, "hoursAgo": 97, "source": "Pad Market Wire（模擬）"},
    {"id": 952, "symbol": "MAC3", "zh": "供應鏈消息：頂點光子智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MacroAudio.", "sentiment": -1, "hoursAgo": 476, "source": "Pad Market Wire（模擬）"},
    {"id": 953, "symbol": "NEU1", "zh": "水力黃玉上季營收優於模擬預期，毛利率改善", "en": "NeuroOpal beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 425, "source": "Pad Market Wire（模擬）"},
    {"id": 954, "symbol": "PUL4", "zh": "綻放巢穴高層異動，新任營運長上任", "en": "PulseHub named a new COO.", "sentiment": -1, "hoursAgo": 130, "source": "虛構交易所快訊"},
    {"id": 956, "symbol": "BRO1", "zh": "供應鏈消息：神經位元農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for BronzePixel.", "sentiment": -1, "hoursAgo": 283, "source": "模擬財經台"},
    {"id": 957, "symbol": "JADE", "zh": "市場傳言迴聲光子評估併購SilverWare（未證實）", "en": "Rumors say JadeAudio is evaluating a deal with SilverWare (unconfirmed).", "sentiment": 0, "hoursAgo": 503, "source": "虛構交易所快訊"},
    {"id": 958, "symbol": "AST1", "zh": "太空農場新產品通過ISO 9001認證", "en": "AstraGene product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 445, "source": "虛構交易所快訊"},
    {"id": 959, "symbol": "THE1", "zh": "超能黃玉發布永續報告，碳排強度下降", "en": "ThermoOpal sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 720, "source": "WhiskyBoss Research（模擬）"},
    {"id": 960, "symbol": "THE4", "zh": "供應鏈消息：超能蛋白電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ThermoRuby.", "sentiment": 0, "hoursAgo": 103, "source": "WhiskyBoss Research（模擬）"},
    {"id": 961, "symbol": "SUM1", "zh": "太陽能源董事會通過庫藏股計畫（模擬）", "en": "SummitEnergy board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 410, "source": "虛構交易所快訊"},
    {"id": 962, "symbol": "AST2", "zh": "太空雲端董事會通過庫藏股計畫（模擬）", "en": "AstraCloud board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 353, "source": "虛構交易所快訊"},
    {"id": 963, "symbol": "DRA3", "zh": "竹林光子推出訂閱服務，瞄準中小企業市場", "en": "DragonAudio launched a subscription aimed at SMB customers.", "sentiment": -1, "hoursAgo": 613, "source": "虛構交易所快訊"},
    {"id": 964, "symbol": "HYP1", "zh": "市場傳言核心核心評估併購MensaAudio（未證實）", "en": "Rumors say HyperVector is evaluating a deal with MensaAudio (unconfirmed).", "sentiment": -1, "hoursAgo": 7, "source": "WhiskyBoss Research（模擬）"},
    {"id": 966, "symbol": "DOR1", "zh": "網罟月亮上季營收優於模擬預期，毛利率改善", "en": "DoradoStar beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 647, "source": "WhiskyBoss Research（模擬）"},
    {"id": 967, "symbol": "PACI", "zh": "極光湖泊推出訂閱服務，瞄準中小企業市場", "en": "PacificRiver launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 195, "source": "WhiskyBoss Research（模擬）"},
    {"id": 968, "symbol": "VEL2", "zh": "分析師調升金色位元目標價，理由是需求復甦", "en": "Analysts raised VelvetPixel target on recovering demand.", "sentiment": 0, "hoursAgo": 674, "source": "模擬財經台"},
    {"id": 969, "symbol": "VEL1", "zh": "金色石榴在台南設立研發中心", "en": "VelvetTopaz opened an R&D center in Tainan.", "sentiment": 0, "hoursAgo": 475, "source": "Pad Market Wire（模擬）"},
    {"id": 972, "symbol": "BIOW", "zh": "熱力連結與OrchidHorn簽署合作備忘錄", "en": "BioWare signed an MOU with OrchidHorn.", "sentiment": 0, "hoursAgo": 691, "source": "虛構交易所快訊"},
    {"id": 973, "symbol": "VEG1", "zh": "長蛇智造宣布擴建高雄廠區，預計明年量產", "en": "VegaGranite will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 406, "source": "WhiskyBoss Research（模擬）"},
    {"id": 974, "symbol": "VEL8", "zh": "矩尺港口發表新一代量子模組，市場關注出貨進度", "en": "VelaGate unveiled its next quantum module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 335, "source": "WhiskyBoss Research（模擬）"},
    {"id": 976, "symbol": "SUM3", "zh": "太陽鍛造與LotusOcean簽署合作備忘錄", "en": "SummitNest signed an MOU with LotusOcean.", "sentiment": -1, "hoursAgo": 278, "source": "虛構交易所快訊"},
    {"id": 977, "symbol": "PUL3", "zh": "綻放矩陣量子模組需求強勁，產能利用率攀升", "en": "Demand for PulseCircuit quantum module lifted utilization.", "sentiment": 1, "hoursAgo": 229, "source": "虛構交易所快訊"},
    {"id": 978, "symbol": "ECOR", "zh": "光學機器人宣布擴建台南廠區，預計明年量產", "en": "EcoRobotics will expand its Tainan facility for next-year production.", "sentiment": 2, "hoursAgo": 477, "source": "虛構交易所快訊"},
    {"id": 979, "symbol": "SUM1", "zh": "太陽能源與NebulaByte簽署合作備忘錄", "en": "SummitEnergy signed an MOU with NebulaByte.", "sentiment": -2, "hoursAgo": 29, "source": "Pad Market Wire（模擬）"},
    {"id": 981, "symbol": "NORM", "zh": "躍升星辰董事會通過庫藏股計畫（模擬）", "en": "NormaSky board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 164, "source": "虛構交易所快訊"},
    {"id": 982, "symbol": "FORM", "zh": "巔峰像素發布永續報告，碳排強度下降", "en": "FormoKernel sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 203, "source": "WhiskyBoss Research（模擬）"},
    {"id": 983, "symbol": "LUN3", "zh": "法人關注虎躍系統現金流與成本控制", "en": "Institutions focus on LunarSystems cash flow and cost discipline.", "sentiment": 1, "hoursAgo": 603, "source": "虛構交易所快訊"},
    {"id": 985, "symbol": "FOR6", "zh": "巔峰電路宣布擴建奧斯汀廠區，預計明年量產", "en": "FormoPhoton will expand its Austin facility for next-year production.", "sentiment": -1, "hoursAgo": 99, "source": "虛構交易所快訊"},
    {"id": 986, "symbol": "ATLA", "zh": "天鵝光子在台中設立研發中心", "en": "AtlasAudio opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 530, "source": "虛構交易所快訊"},
    {"id": 987, "symbol": "JAD2", "zh": "法人關注迴聲星辰現金流與需求復甦", "en": "Institutions focus on JadeSky cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 108, "source": "虛構交易所快訊"},
    {"id": 988, "symbol": "VEL6", "zh": "矩尺鱗片董事會通過庫藏股計畫（模擬）", "en": "VelaHorn board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 38, "source": "虛構交易所快訊"},
    {"id": 989, "symbol": "PHO1", "zh": "珊瑚葉片高層異動，新任營運長上任", "en": "PhoenixWood named a new COO.", "sentiment": -2, "hoursAgo": 657, "source": "虛構交易所快訊"},
    {"id": 990, "symbol": "TIGE", "zh": "楓葉山峰宣布擴建台南廠區，預計明年量產", "en": "TigerSun will expand its Tainan facility for next-year production.", "sentiment": -1, "hoursAgo": 33, "source": "WhiskyBoss Research（模擬）"},
    {"id": 991, "symbol": "ORC1", "zh": "雪松鱗片新產品通過CE認證", "en": "OrchidHorn product passed CE certification.", "sentiment": 0, "hoursAgo": 716, "source": "WhiskyBoss Research（模擬）"},
    {"id": 992, "symbol": "SUM2", "zh": "太陽基因新產品通過UL認證", "en": "SummitCell product passed FCC certification.", "sentiment": 1, "hoursAgo": 716, "source": "WhiskyBoss Research（模擬）"},
    {"id": 993, "symbol": "AQU5", "zh": "船底電路與PulsePearl簽署合作備忘錄", "en": "AquilaPhoton signed an MOU with PulsePearl.", "sentiment": -1, "hoursAgo": 157, "source": "WhiskyBoss Research（模擬）"},
    {"id": 994, "symbol": "MEN1", "zh": "供應鏈消息：飛馳燧石電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MensaQuartz.", "sentiment": 2, "hoursAgo": 670, "source": "WhiskyBoss Research（模擬）"},
    {"id": 995, "symbol": "DRI1", "zh": "地圖系統發布永續報告，碳排強度下降", "en": "DriftSystems sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 140, "source": "Pad Market Wire（模擬）"},
    {"id": 996, "symbol": "SIL3", "zh": "數據太陽董事會通過庫藏股計畫（模擬）", "en": "SilverMoon board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 64, "source": "Pad Market Wire（模擬）"},
    {"id": 997, "symbol": "PUL1", "zh": "綻放紅寶與SummitNest簽署合作備忘錄", "en": "PulsePearl signed an MOU with SummitNest.", "sentiment": 1, "hoursAgo": 414, "source": "Pad Market Wire（模擬）"},
    {"id": 998, "symbol": "BAMB", "zh": "瑪瑙巢穴高層異動，新任產品長上任", "en": "BambooHub named a new CPO.", "sentiment": 0, "hoursAgo": 8, "source": "模擬財經台"},
    {"id": 999, "symbol": "TAIH", "zh": "量子鱗片新產品通過IATF 16949認證", "en": "TaiHorn product passed ISO 9001 certification.", "sentiment": 0, "hoursAgo": 356, "source": "虛構交易所快訊"},
    {"id": 1000, "symbol": "QUE2", "zh": "獵戶汽車推出訂閱服務，瞄準消費者市場", "en": "QuestMotors launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 157, "source": "Pad Market Wire（模擬）"},
    {"id": 1001, "symbol": "PACI", "zh": "極光湖泊宣布擴建新加坡廠區，預計明年量產", "en": "PacificRiver will expand its Singapore facility for next-year production.", "sentiment": 1, "hoursAgo": 212, "source": "Pad Market Wire（模擬）"},
    {"id": 1002, "symbol": "ECH1", "zh": "供應鏈消息：月光晶片農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for EchoByte.", "sentiment": 1, "hoursAgo": 585, "source": "Pad Market Wire（模擬）"},
    {"id": 1003, "symbol": "ECH2", "zh": "月光島嶼高層異動，新任財務長上任", "en": "EchoBay named a new CFO.", "sentiment": 1, "hoursAgo": 129, "source": "Pad Market Wire（模擬）"},
    {"id": 1004, "symbol": "KAV2", "zh": "寶島實驗室新產品通過IATF 16949認證", "en": "KavaLabs product passed ISO 9001 certification.", "sentiment": -2, "hoursAgo": 227, "source": "模擬財經台"},
    {"id": 1005, "symbol": "SCA1", "zh": "鋼鐵動力上季營收優於模擬預期，毛利率改善", "en": "ScarletDynamics beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 687, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1006, "symbol": "CEDA", "zh": "靛藍燧石高層異動，新任財務長上任", "en": "CedarQuartz named a new CFO.", "sentiment": -1, "hoursAgo": 473, "source": "模擬財經台"},
    {"id": 1008, "symbol": "MAC1", "zh": "頂點系統上季營收優於模擬預期，毛利率改善", "en": "MacroSystems beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 208, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1009, "symbol": "PUL3", "zh": "綻放矩陣高層異動，新任產品長上任", "en": "PulseCircuit named a new CPO.", "sentiment": -1, "hoursAgo": 322, "source": "虛構交易所快訊"},
    {"id": 1010, "symbol": "CAR1", "zh": "繪架音訊董事會通過庫藏股計畫（模擬）", "en": "CarinaVision board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 344, "source": "模擬財經台"},
    {"id": 1011, "symbol": "OPTI", "zh": "極致像素智慧感測器需求強勁，產能利用率攀升", "en": "Demand for OptiKernel smart sensor lifted utilization.", "sentiment": -2, "hoursAgo": 292, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1012, "symbol": "CED1", "zh": "靛藍食品與ForgeChip簽署合作備忘錄", "en": "CedarFoods signed an MOU with ForgeChip.", "sentiment": 0, "hoursAgo": 447, "source": "虛構交易所快訊"},
    {"id": 1013, "symbol": "PIC1", "zh": "晨曦獸角推出訂閱服務，瞄準消費者市場", "en": "PictorFin launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 637, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1015, "symbol": "DRA1", "zh": "竹林音訊高層異動，新任產品長上任", "en": "DragonVision named a new CPO.", "sentiment": -2, "hoursAgo": 470, "source": "模擬財經台"},
    {"id": 1016, "symbol": "LYR1", "zh": "孔雀科技與PulseOcean簽署合作備忘錄", "en": "LyraTek signed an MOU with PulseOcean.", "sentiment": 1, "hoursAgo": 543, "source": "模擬財經台"},
    {"id": 1017, "symbol": "SUM3", "zh": "太陽鍛造上季營收優於模擬預期，毛利率改善", "en": "SummitNest beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 590, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1018, "symbol": "NEBU", "zh": "港灣魚鰭上季營收優於模擬預期，毛利率改善", "en": "NebulaWing beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 636, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1019, "symbol": "CEDA", "zh": "靛藍燧石發表新一代遊戲引擎，市場關注出貨進度", "en": "CedarQuartz unveiled its next game engine; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 611, "source": "虛構交易所快訊"},
    {"id": 1020, "symbol": "BIOS", "zh": "市場傳言熱力山峰評估併購BronzeIndustries（未證實）", "en": "Rumors say BioSun is evaluating a deal with BronzeIndustries (unconfirmed).", "sentiment": -1, "hoursAgo": 62, "source": "虛構交易所快訊"},
    {"id": 1021, "symbol": "QUE1", "zh": "獵戶光子發表新一代電池模組，市場關注出貨進度", "en": "QuestAudio unveiled its next battery module; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 612, "source": "Pad Market Wire（模擬）"},
    {"id": 1022, "symbol": "NEB3", "zh": "港灣晶片發表新一代健康穿戴裝置，市場關注出貨進度", "en": "NebulaByte unveiled its next health wearable; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 370, "source": "虛構交易所快訊"},
    {"id": 1023, "symbol": "NOVA", "zh": "新星航太新產品通過IATF 16949認證", "en": "NovaAero product passed FCC certification.", "sentiment": 0, "hoursAgo": 373, "source": "模擬財經台"},
    {"id": 1024, "symbol": "FOR2", "zh": "織女海灣智慧感測器需求強勁，產能利用率攀升", "en": "Demand for ForgeLake smart sensor lifted utilization.", "sentiment": 0, "hoursAgo": 384, "source": "虛構交易所快訊"},
    {"id": 1025, "symbol": "VEL5", "zh": "金色海灣宣布擴建新加坡廠區，預計明年量產", "en": "VelvetLake will expand its Singapore facility for next-year production.", "sentiment": -1, "hoursAgo": 299, "source": "模擬財經台"},
    {"id": 1026, "symbol": "PRIM", "zh": "波動橋樑高層異動，新任財務長上任", "en": "PrimeLink named a new CFO.", "sentiment": -2, "hoursAgo": 292, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1027, "symbol": "LOT3", "zh": "像素紅寶宣布擴建新竹廠區，預計明年量產", "en": "LotusPearl will expand its Hsinchu facility for next-year production.", "sentiment": 1, "hoursAgo": 387, "source": "虛構交易所快訊"},
    {"id": 1028, "symbol": "ONYX", "zh": "緋紅晶片與CarinaVision簽署合作備忘錄", "en": "OnyxByte signed an MOU with CarinaVision.", "sentiment": -1, "hoursAgo": 557, "source": "Pad Market Wire（模擬）"},
    {"id": 1031, "symbol": "BLO2", "zh": "分析師調升天琴遊戲目標價，理由是需求復甦", "en": "Analysts raised BloomGames target on recovering demand.", "sentiment": -1, "hoursAgo": 114, "source": "虛構交易所快訊"},
    {"id": 1032, "symbol": "CLOU", "zh": "供應鏈消息：生態巢穴雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CloudHub.", "sentiment": 0, "hoursAgo": 605, "source": "模擬財經台"},
    {"id": 1033, "symbol": "ORB2", "zh": "龍騰獸角推出訂閱服務，瞄準中小企業市場", "en": "OrbitFin launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 508, "source": "Pad Market Wire（模擬）"},
    {"id": 1034, "symbol": "ORC2", "zh": "雪松湖泊高層異動，新任財務長上任", "en": "OrchidRiver named a new CFO.", "sentiment": -1, "hoursAgo": 243, "source": "虛構交易所快訊"},
    {"id": 1035, "symbol": "AQU1", "zh": "船底位元宣布擴建桃園廠區，預計明年量產", "en": "AquilaPixel will expand its Taoyuan facility for next-year production.", "sentiment": 0, "hoursAgo": 687, "source": "Pad Market Wire（模擬）"},
    {"id": 1036, "symbol": "MAP1", "zh": "琥珀感知雲端平台需求強勁，產能利用率攀升", "en": "Demand for MapleMind cloud platform lifted utilization.", "sentiment": -1, "hoursAgo": 167, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1037, "symbol": "LYN2", "zh": "分析師調升山案電路目標價，理由是海外擴張", "en": "Analysts raised LynxPhoton target on overseas expansion.", "sentiment": 1, "hoursAgo": 556, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1038, "symbol": "PIX1", "zh": "水晶雲端董事會通過庫藏股計畫（模擬）", "en": "PixelCloud board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 720, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1039, "symbol": "PAV1", "zh": "船帆橋樑農業無人機需求強勁，產能利用率攀升", "en": "Demand for PavoLink farm drone lifted utilization.", "sentiment": 1, "hoursAgo": 34, "source": "虛構交易所快訊"},
    {"id": 1040, "symbol": "KAV2", "zh": "寶島實驗室宣布擴建桃園廠區，預計明年量產", "en": "KavaLabs will expand its Taoyuan facility for next-year production.", "sentiment": 1, "hoursAgo": 215, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1041, "symbol": "NEU3", "zh": "水力核心在新加坡設立研發中心", "en": "NeuroVector opened an R&D center in Singapore.", "sentiment": -1, "hoursAgo": 192, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1042, "symbol": "VEL7", "zh": "金色電路與OrbitFin簽署合作備忘錄", "en": "VelvetPhoton signed an MOU with OrbitFin.", "sentiment": 1, "hoursAgo": 242, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1043, "symbol": "BRO3", "zh": "神經天空新產品通過ISO 9001認證", "en": "BronzeOcean product passed CE certification.", "sentiment": 2, "hoursAgo": 263, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1044, "symbol": "SUM2", "zh": "太陽基因新產品通過ISO 27001認證", "en": "SummitCell product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 100, "source": "模擬財經台"},
    {"id": 1045, "symbol": "SCAR", "zh": "分析師調升鋼鐵翅膀目標價，理由是需求復甦", "en": "Analysts raised ScarletLeaf target on recovering demand.", "sentiment": 1, "hoursAgo": 10, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1046, "symbol": "HYD2", "zh": "法人關注天貓能源現金流與新產品週期", "en": "Institutions focus on HydraEnergy cash flow and a new product cycle.", "sentiment": 0, "hoursAgo": 672, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1047, "symbol": "THE4", "zh": "供應鏈消息：超能蛋白智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ThermoRuby.", "sentiment": 0, "hoursAgo": 234, "source": "模擬財經台"},
    {"id": 1048, "symbol": "ATL2", "zh": "天鵝遊戲與SilverScale簽署合作備忘錄", "en": "AtlasGames signed an MOU with SilverScale.", "sentiment": 0, "hoursAgo": 633, "source": "Pad Market Wire（模擬）"},
    {"id": 1049, "symbol": "DRAG", "zh": "竹林獸角光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for DragonFin optical lens lifted utilization.", "sentiment": -1, "hoursAgo": 437, "source": "Pad Market Wire（模擬）"},
    {"id": 1050, "symbol": "VEL3", "zh": "金色板岩與NovaAero簽署合作備忘錄", "en": "VelvetFlint signed an MOU with NovaAero.", "sentiment": 0, "hoursAgo": 188, "source": "虛構交易所快訊"},
    {"id": 1051, "symbol": "MEN4", "zh": "飛馳貝殼董事會通過庫藏股計畫（模擬）", "en": "MensaScale board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 115, "source": "Pad Market Wire（模擬）"},
    {"id": 1052, "symbol": "COBA", "zh": "高峰湖泊在高雄設立研發中心", "en": "CobaltRiver opened an R&D center in Kaohsiung.", "sentiment": 1, "hoursAgo": 717, "source": "虛構交易所快訊"},
    {"id": 1053, "symbol": "VEG2", "zh": "長蛇食品董事會通過庫藏股計畫（模擬）", "en": "VegaFoods board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 607, "source": "模擬財經台"},
    {"id": 1054, "symbol": "ORC4", "zh": "雪松石材在新加坡設立研發中心", "en": "OrchidIsle opened an R&D center in Singapore.", "sentiment": -1, "hoursAgo": 291, "source": "模擬財經台"},
    {"id": 1055, "symbol": "BIOF", "zh": "法人關注熱力板岩現金流與海外擴張", "en": "Institutions focus on BioFlint cash flow and overseas expansion.", "sentiment": -1, "hoursAgo": 495, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1056, "symbol": "TAIB", "zh": "分析師調升量子門戶目標價，理由是新產品週期", "en": "Analysts raised TaiBridge target on a new product cycle.", "sentiment": 0, "hoursAgo": 43, "source": "虛構交易所快訊"},
    {"id": 1057, "symbol": "LYR2", "zh": "孔雀星辰宣布擴建台南廠區，預計明年量產", "en": "LyraSky will expand its Tainan facility for next-year production.", "sentiment": -1, "hoursAgo": 318, "source": "Pad Market Wire（模擬）"},
    {"id": 1058, "symbol": "COR2", "zh": "絲絨音訊推出訂閱服務，瞄準消費者市場", "en": "CoralVision launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 302, "source": "模擬財經台"},
    {"id": 1059, "symbol": "PHO4", "zh": "珊瑚連結上季營收優於模擬預期，毛利率改善", "en": "PhoenixWare beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 636, "source": "虛構交易所快訊"},
    {"id": 1060, "symbol": "HYD2", "zh": "天貓能源上季營收優於模擬預期，毛利率改善", "en": "HydraEnergy beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 38, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1061, "symbol": "KAV1", "zh": "寶島系統發布永續報告，碳排強度下降", "en": "KavaSystems sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 523, "source": "Pad Market Wire（模擬）"},
    {"id": 1062, "symbol": "BRO1", "zh": "神經位元農業無人機需求強勁，產能利用率攀升", "en": "Demand for BronzePixel farm drone lifted utilization.", "sentiment": 0, "hoursAgo": 584, "source": "虛構交易所快訊"},
    {"id": 1063, "symbol": "PIC1", "zh": "晨曦獸角宣布擴建桃園廠區，預計明年量產", "en": "PictorFin will expand its Taoyuan facility for next-year production.", "sentiment": 1, "hoursAgo": 60, "source": "Pad Market Wire（模擬）"},
    {"id": 1064, "symbol": "VEL5", "zh": "金色海灣推出訂閱服務，瞄準消費者市場", "en": "VelvetLake launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 629, "source": "模擬財經台"},
    {"id": 1065, "symbol": "CYGN", "zh": "分析師調升烏鴉農場目標價，理由是海外擴張", "en": "Analysts raised CygnusGene target on overseas expansion.", "sentiment": -2, "hoursAgo": 33, "source": "Pad Market Wire（模擬）"},
    {"id": 1066, "symbol": "QUAN", "zh": "星雲生物雲端平台需求強勁，產能利用率攀升", "en": "Demand for QuantumBio cloud platform lifted utilization.", "sentiment": 1, "hoursAgo": 344, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1067, "symbol": "ULTR", "zh": "分析師調升通量能源目標價，理由是海外擴張", "en": "Analysts raised UltraEnergy target on overseas expansion.", "sentiment": 2, "hoursAgo": 278, "source": "模擬財經台"},
    {"id": 1068, "symbol": "ECOR", "zh": "市場傳言光學機器人評估併購CrystalGene（未證實）", "en": "Rumors say EcoRobotics is evaluating a deal with CrystalGene (unconfirmed).", "sentiment": 0, "hoursAgo": 248, "source": "Pad Market Wire（模擬）"},
    {"id": 1069, "symbol": "AST1", "zh": "太空農場上季營收優於模擬預期，毛利率改善", "en": "AstraGene beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 43, "source": "Pad Market Wire（模擬）"},
    {"id": 1070, "symbol": "MIC1", "zh": "首選農場推出訂閱服務，瞄準醫療市場", "en": "MicroGene launched a subscription aimed at healthcare customers.", "sentiment": -1, "hoursAgo": 386, "source": "模擬財經台"},
    {"id": 1071, "symbol": "BLO1", "zh": "供應鏈消息：天琴工坊量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for BloomWorks.", "sentiment": -2, "hoursAgo": 468, "source": "Pad Market Wire（模擬）"},
    {"id": 1072, "symbol": "VEL5", "zh": "金色海灣電動載具需求強勁，產能利用率攀升", "en": "Demand for VelvetLake electric vehicle lifted utilization.", "sentiment": -2, "hoursAgo": 43, "source": "Pad Market Wire（模擬）"},
    {"id": 1073, "symbol": "PIC1", "zh": "晨曦獸角推出訂閱服務，瞄準企業市場", "en": "PictorFin launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 231, "source": "虛構交易所快訊"},
    {"id": 1074, "symbol": "HYD3", "zh": "供應鏈消息：天貓木材資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for HydraStone.", "sentiment": 1, "hoursAgo": 550, "source": "虛構交易所快訊"},
    {"id": 1075, "symbol": "BLO2", "zh": "天琴遊戲董事會通過庫藏股計畫（模擬）", "en": "BloomGames board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 476, "source": "Pad Market Wire（模擬）"},
    {"id": 1076, "symbol": "CYG2", "zh": "烏鴉石英電動載具需求強勁，產能利用率攀升", "en": "Demand for CygnusGarnet electric vehicle lifted utilization.", "sentiment": -1, "hoursAgo": 184, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1077, "symbol": "WHI1", "zh": "太平洋湖泊新產品通過ISO 9001認證", "en": "WhiskyRiver product passed UL certification.", "sentiment": 1, "hoursAgo": 654, "source": "模擬財經台"},
    {"id": 1078, "symbol": "MAP1", "zh": "琥珀感知董事會通過庫藏股計畫（模擬）", "en": "MapleMind board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 240, "source": "虛構交易所快訊"},
    {"id": 1079, "symbol": "CRY2", "zh": "蘭花核心在台中設立研發中心", "en": "CrystalVector opened an R&D center in Taichung.", "sentiment": 0, "hoursAgo": 620, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1080, "symbol": "CED1", "zh": "靛藍食品高層異動，新任產品長上任", "en": "CedarFoods named a new CPO.", "sentiment": -1, "hoursAgo": 711, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1081, "symbol": "SUMM", "zh": "太陽中心電動載具需求強勁，產能利用率攀升", "en": "Demand for SummitPort electric vehicle lifted utilization.", "sentiment": 0, "hoursAgo": 412, "source": "虛構交易所快訊"},
    {"id": 1082, "symbol": "NEB3", "zh": "市場傳言港灣晶片評估併購NebulaByte（未證實）", "en": "Rumors say NebulaByte is evaluating a deal with NebulaByte (unconfirmed).", "sentiment": -1, "hoursAgo": 133, "source": "虛構交易所快訊"},
    {"id": 1084, "symbol": "KAV1", "zh": "供應鏈消息：寶島系統遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for KavaSystems.", "sentiment": -1, "hoursAgo": 23, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1085, "symbol": "COR2", "zh": "絲絨音訊發表新一代電動載具，市場關注出貨進度", "en": "CoralVision unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 494, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1086, "symbol": "TIG1", "zh": "楓葉河流董事會通過庫藏股計畫（模擬）", "en": "TigerPeak board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 146, "source": "Pad Market Wire（模擬）"},
    {"id": 1088, "symbol": "ORC4", "zh": "雪松石材新產品通過ISO 27001認證", "en": "OrchidIsle product passed CE certification.", "sentiment": 1, "hoursAgo": 253, "source": "Pad Market Wire（模擬）"},
    {"id": 1089, "symbol": "ORBI", "zh": "龍騰視覺董事會通過庫藏股計畫（模擬）", "en": "OrbitSense board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 16, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1090, "symbol": "BRO3", "zh": "神經天空高層異動，新任營運長上任", "en": "BronzeOcean named a new COO.", "sentiment": 2, "hoursAgo": 699, "source": "虛構交易所快訊"},
    {"id": 1092, "symbol": "KAV2", "zh": "寶島實驗室發布永續報告，碳排強度下降", "en": "KavaLabs sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 527, "source": "虛構交易所快訊"},
    {"id": 1093, "symbol": "ONYX", "zh": "緋紅晶片高層異動，新任產品長上任", "en": "OnyxByte named a new CPO.", "sentiment": 2, "hoursAgo": 273, "source": "模擬財經台"},
    {"id": 1094, "symbol": "BAMB", "zh": "瑪瑙巢穴董事會通過庫藏股計畫（模擬）", "en": "BambooHub board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 248, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1095, "symbol": "PAVO", "zh": "船帆太陽發布永續報告，碳排強度下降", "en": "PavoMoon sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 175, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1096, "symbol": "TAIB", "zh": "量子門戶董事會通過庫藏股計畫（模擬）", "en": "TaiBridge board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 579, "source": "Pad Market Wire（模擬）"},
    {"id": 1097, "symbol": "VELV", "zh": "金色紅寶發表新一代電池模組，市場關注出貨進度", "en": "VelvetPearl unveiled its next battery module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 494, "source": "模擬財經台"},
    {"id": 1098, "symbol": "SILV", "zh": "數據石材高層異動，新任營運長上任", "en": "SilverIsle named a new COO.", "sentiment": -1, "hoursAgo": 201, "source": "Pad Market Wire（模擬）"},
    {"id": 1099, "symbol": "DOR2", "zh": "市場傳言網罟軟體評估併購ForgeLeaf（未證實）", "en": "Rumors say DoradoSoft is evaluating a deal with ForgeLeaf (unconfirmed).", "sentiment": 1, "hoursAgo": 388, "source": "Pad Market Wire（模擬）"},
    {"id": 1101, "symbol": "HYD3", "zh": "天貓木材宣布擴建奧斯汀廠區，預計明年量產", "en": "HydraStone will expand its Austin facility for next-year production.", "sentiment": 0, "hoursAgo": 655, "source": "模擬財經台"},
    {"id": 1102, "symbol": "CORA", "zh": "絲絨海洋上季營收優於模擬預期，毛利率改善", "en": "CoralFarm beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 665, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1103, "symbol": "ORC3", "zh": "雪松生物宣布擴建高雄廠區，預計明年量產", "en": "OrchidBio will expand its Kaohsiung facility for next-year production.", "sentiment": -1, "hoursAgo": 293, "source": "模擬財經台"},
    {"id": 1104, "symbol": "WHI2", "zh": "太平洋翅膀宣布擴建台南廠區，預計明年量產", "en": "WhiskyLeaf will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 651, "source": "Pad Market Wire（模擬）"},
    {"id": 1105, "symbol": "CRY1", "zh": "蘭花星辰與PavoMoon簽署合作備忘錄", "en": "CrystalSky signed an MOU with PavoMoon.", "sentiment": 1, "hoursAgo": 14, "source": "模擬財經台"},
    {"id": 1107, "symbol": "INDI", "zh": "青銅燧石新產品通過ISO 9001認證", "en": "IndigoQuartz product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 548, "source": "模擬財經台"},
    {"id": 1108, "symbol": "PHOE", "zh": "珊瑚門戶與OptiKernel簽署合作備忘錄", "en": "PhoenixBridge signed an MOU with OptiKernel.", "sentiment": 0, "hoursAgo": 107, "source": "Pad Market Wire（模擬）"},
    {"id": 1109, "symbol": "CRYS", "zh": "供應鏈消息：蘭花農場電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CrystalGene.", "sentiment": 1, "hoursAgo": 77, "source": "Pad Market Wire（模擬）"},
    {"id": 1110, "symbol": "RET1", "zh": "暮光科技推出訂閱服務，瞄準消費者市場", "en": "ReticulumTek launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 276, "source": "模擬財經台"},
    {"id": 1111, "symbol": "MAC1", "zh": "法人關注頂點系統現金流與需求復甦", "en": "Institutions focus on MacroSystems cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 156, "source": "虛構交易所快訊"},
    {"id": 1112, "symbol": "FORG", "zh": "織女細胞高層異動，新任產品長上任", "en": "ForgeChip named a new CPO.", "sentiment": 1, "hoursAgo": 122, "source": "虛構交易所快訊"},
    {"id": 1113, "symbol": "NEB1", "zh": "港灣月亮董事會通過庫藏股計畫（模擬）", "en": "NebulaStar board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 475, "source": "模擬財經台"},
    {"id": 1114, "symbol": "LUN2", "zh": "虎躍網路董事會通過庫藏股計畫（模擬）", "en": "LunarNetworks board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 311, "source": "Pad Market Wire（模擬）"},
    {"id": 1115, "symbol": "LYR1", "zh": "孔雀科技宣布擴建奧斯汀廠區，預計明年量產", "en": "LyraTek will expand its Austin facility for next-year production.", "sentiment": 2, "hoursAgo": 87, "source": "Pad Market Wire（模擬）"},
    {"id": 1116, "symbol": "WHI2", "zh": "太平洋翅膀發表新一代雲端平台，市場關注出貨進度", "en": "WhiskyLeaf unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 387, "source": "模擬財經台"},
    {"id": 1117, "symbol": "RET1", "zh": "暮光科技發表新一代加速晶片，市場關注出貨進度", "en": "ReticulumTek unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 304, "source": "虛構交易所快訊"},
    {"id": 1118, "symbol": "VEL8", "zh": "矩尺港口發布永續報告，碳排強度下降", "en": "VelaGate sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 127, "source": "虛構交易所快訊"},
    {"id": 1119, "symbol": "OPT2", "zh": "供應鏈消息：極致生物電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OptiBio.", "sentiment": -1, "hoursAgo": 186, "source": "虛構交易所快訊"},
    {"id": 1120, "symbol": "ATL2", "zh": "天鵝遊戲發表新一代健康穿戴裝置，市場關注出貨進度", "en": "AtlasGames unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 542, "source": "Pad Market Wire（模擬）"},
    {"id": 1121, "symbol": "VEG3", "zh": "法人關注長蛇遊戲現金流與需求復甦", "en": "Institutions focus on VegaGames cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 29, "source": "模擬財經台"},
    {"id": 1122, "symbol": "NEB4", "zh": "分析師調升港灣燧石目標價，理由是需求復甦", "en": "Analysts raised NebulaQuartz target on recovering demand.", "sentiment": 0, "hoursAgo": 157, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1123, "symbol": "LUN4", "zh": "虎躍機器人發布永續報告，碳排強度下降", "en": "LunarRobotics sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 537, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1124, "symbol": "PRI2", "zh": "波動航太上季營收優於模擬預期，毛利率改善", "en": "PrimeAero beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 48, "source": "Pad Market Wire（模擬）"},
    {"id": 1125, "symbol": "ORB5", "zh": "龍騰蛋白在奧斯汀設立研發中心", "en": "OrbitRuby opened an R&D center in Austin.", "sentiment": -2, "hoursAgo": 356, "source": "虛構交易所快訊"},
    {"id": 1126, "symbol": "ATL2", "zh": "市場傳言天鵝遊戲評估併購FormoSlate（未證實）", "en": "Rumors say AtlasGames is evaluating a deal with FormoSlate (unconfirmed).", "sentiment": -2, "hoursAgo": 143, "source": "虛構交易所快訊"},
    {"id": 1127, "symbol": "PIX1", "zh": "水晶雲端高層異動，新任技術長上任", "en": "PixelCloud named a new CTO.", "sentiment": -1, "hoursAgo": 491, "source": "模擬財經台"},
    {"id": 1129, "symbol": "ATLA", "zh": "供應鏈消息：天鵝光子遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AtlasAudio.", "sentiment": -1, "hoursAgo": 493, "source": "Pad Market Wire（模擬）"},
    {"id": 1131, "symbol": "HYD1", "zh": "市場傳言巨觀鍛造評估併購NebulaPearl（未證實）", "en": "Rumors say HydroNest is evaluating a deal with NebulaPearl (unconfirmed).", "sentiment": -1, "hoursAgo": 384, "source": "模擬財經台"},
    {"id": 1132, "symbol": "PRI2", "zh": "波動航太高層異動，新任營運長上任", "en": "PrimeAero named a new COO.", "sentiment": 1, "hoursAgo": 44, "source": "模擬財經台"},
    {"id": 1133, "symbol": "CRY1", "zh": "蘭花星辰上季營收優於模擬預期，毛利率改善", "en": "CrystalSky beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 599, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1135, "symbol": "COBA", "zh": "高峰湖泊光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for CobaltRiver optical lens lifted utilization.", "sentiment": -2, "hoursAgo": 574, "source": "Pad Market Wire（模擬）"},
    {"id": 1136, "symbol": "RET1", "zh": "市場傳言暮光科技評估併購LunarNetworks（未證實）", "en": "Rumors say ReticulumTek is evaluating a deal with LunarNetworks (unconfirmed).", "sentiment": 0, "hoursAgo": 502, "source": "模擬財經台"},
    {"id": 1137, "symbol": "LOT3", "zh": "像素紅寶發布永續報告，碳排強度下降", "en": "LotusPearl sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 105, "source": "模擬財經台"},
    {"id": 1138, "symbol": "LOTU", "zh": "像素天空發表新一代智慧感測器，市場關注出貨進度", "en": "LotusOcean unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 393, "source": "模擬財經台"},
    {"id": 1139, "symbol": "ORC3", "zh": "雪松生物宣布擴建桃園廠區，預計明年量產", "en": "OrchidBio will expand its Taoyuan facility for next-year production.", "sentiment": -2, "hoursAgo": 387, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1140, "symbol": "TAIB", "zh": "量子門戶新產品通過CE認證", "en": "TaiBridge product passed CE certification.", "sentiment": 2, "hoursAgo": 195, "source": "Pad Market Wire（模擬）"},
    {"id": 1141, "symbol": "VEL1", "zh": "金色石榴高層異動，新任營運長上任", "en": "VelvetTopaz named a new COO.", "sentiment": 1, "hoursAgo": 645, "source": "虛構交易所快訊"},
    {"id": 1142, "symbol": "HAR2", "zh": "軌道天空加速晶片需求強勁，產能利用率攀升", "en": "Demand for HarborOcean accelerator chip lifted utilization.", "sentiment": -1, "hoursAgo": 385, "source": "模擬財經台"},
    {"id": 1143, "symbol": "FORG", "zh": "法人關注織女細胞現金流與新產品週期", "en": "Institutions focus on ForgeChip cash flow and a new product cycle.", "sentiment": 0, "hoursAgo": 440, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1144, "symbol": "PHOE", "zh": "珊瑚門戶董事會通過庫藏股計畫（模擬）", "en": "PhoenixBridge board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 172, "source": "Pad Market Wire（模擬）"},
    {"id": 1145, "symbol": "CYG2", "zh": "烏鴉石英推出訂閱服務，瞄準消費者市場", "en": "CygnusGarnet launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 90, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1146, "symbol": "CAR2", "zh": "繪架食品推出訂閱服務，瞄準中小企業市場", "en": "CarinaFoods launched a subscription aimed at SMB customers.", "sentiment": 0, "hoursAgo": 486, "source": "虛構交易所快訊"},
    {"id": 1147, "symbol": "NEB2", "zh": "港灣湖泊智慧感測器需求強勁，產能利用率攀升", "en": "Demand for NebulaRiver smart sensor lifted utilization.", "sentiment": 1, "hoursAgo": 73, "source": "虛構交易所快訊"},
    {"id": 1148, "symbol": "LUN3", "zh": "供應鏈消息：虎躍系統量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LunarSystems.", "sentiment": -2, "hoursAgo": 717, "source": "虛構交易所快訊"},
    {"id": 1149, "symbol": "DOR1", "zh": "法人關注網罟月亮現金流與需求復甦", "en": "Institutions focus on DoradoStar cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 309, "source": "Pad Market Wire（模擬）"},
    {"id": 1150, "symbol": "COB1", "zh": "高峰花崗發表新一代健康穿戴裝置，市場關注出貨進度", "en": "CobaltMarble unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 643, "source": "Pad Market Wire（模擬）"},
    {"id": 1152, "symbol": "LYN2", "zh": "山案電路推出訂閱服務，瞄準中小企業市場", "en": "LynxPhoton launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 359, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1153, "symbol": "VELA", "zh": "分析師調升矩尺葉片目標價，理由是海外擴張", "en": "Analysts raised VelaWood target on overseas expansion.", "sentiment": 1, "hoursAgo": 101, "source": "Pad Market Wire（模擬）"},
    {"id": 1154, "symbol": "MAP1", "zh": "琥珀感知推出訂閱服務，瞄準中小企業市場", "en": "MapleMind launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 266, "source": "虛構交易所快訊"},
    {"id": 1155, "symbol": "COR3", "zh": "法人關注絲絨太陽現金流與成本控制", "en": "Institutions focus on CoralMoon cash flow and cost discipline.", "sentiment": 0, "hoursAgo": 142, "source": "虛構交易所快訊"},
    {"id": 1156, "symbol": "LUN2", "zh": "虎躍網路宣布擴建台中廠區，預計明年量產", "en": "LunarNetworks will expand its Taichung facility for next-year production.", "sentiment": 0, "hoursAgo": 704, "source": "虛構交易所快訊"},
    {"id": 1157, "symbol": "ORI2", "zh": "天鷹生物董事會通過庫藏股計畫（模擬）", "en": "OrionBio board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 579, "source": "虛構交易所快訊"},
    {"id": 1158, "symbol": "DRIF", "zh": "地圖雲端上季營收優於模擬預期，毛利率改善", "en": "DriftCloud beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 270, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1159, "symbol": "BIOS", "zh": "熱力山峰董事會通過庫藏股計畫（模擬）", "en": "BioSun board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 644, "source": "虛構交易所快訊"},
    {"id": 1160, "symbol": "NEBU", "zh": "港灣魚鰭雲端平台需求強勁，產能利用率攀升", "en": "Demand for NebulaWing cloud platform lifted utilization.", "sentiment": 1, "hoursAgo": 409, "source": "虛構交易所快訊"},
    {"id": 1162, "symbol": "PAV2", "zh": "船帆花崗在台中設立研發中心", "en": "PavoMarble opened an R&D center in Taichung.", "sentiment": -2, "hoursAgo": 459, "source": "模擬財經台"},
    {"id": 1163, "symbol": "THE4", "zh": "超能蛋白電池模組需求強勁，產能利用率攀升", "en": "Demand for ThermoRuby battery module lifted utilization.", "sentiment": -1, "hoursAgo": 621, "source": "Pad Market Wire（模擬）"},
    {"id": 1164, "symbol": "LOT1", "zh": "像素工業高層異動，新任產品長上任", "en": "LotusIndustries named a new CPO.", "sentiment": -1, "hoursAgo": 541, "source": "模擬財經台"},
    {"id": 1167, "symbol": "JAD2", "zh": "迴聲星辰量子模組需求強勁，產能利用率攀升", "en": "Demand for JadeSky quantum module lifted utilization.", "sentiment": -1, "hoursAgo": 35, "source": "Pad Market Wire（模擬）"},
    {"id": 1168, "symbol": "VELA", "zh": "矩尺葉片發布永續報告，碳排強度下降", "en": "VelaWood sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 516, "source": "Pad Market Wire（模擬）"},
    {"id": 1169, "symbol": "ECOR", "zh": "分析師調升光學機器人目標價，理由是海外擴張", "en": "Analysts raised EcoRobotics target on overseas expansion.", "sentiment": -2, "hoursAgo": 603, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1170, "symbol": "NOR1", "zh": "躍升系統宣布擴建新加坡廠區，預計明年量產", "en": "NormaSystems will expand its Singapore facility for next-year production.", "sentiment": -2, "hoursAgo": 531, "source": "虛構交易所快訊"},
    {"id": 1171, "symbol": "HARB", "zh": "軌道科技與BioSun簽署合作備忘錄", "en": "HarborTek signed an MOU with BioSun.", "sentiment": 1, "hoursAgo": 262, "source": "虛構交易所快訊"},
    {"id": 1172, "symbol": "LUN6", "zh": "虎躍湖泊新產品通過FCC認證", "en": "LunarRiver product passed ISO 27001 certification.", "sentiment": 1, "hoursAgo": 285, "source": "虛構交易所快訊"},
    {"id": 1173, "symbol": "LUN1", "zh": "虎躍健康量子模組需求強勁，產能利用率攀升", "en": "Demand for LunarHealth quantum module lifted utilization.", "sentiment": 1, "hoursAgo": 304, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1174, "symbol": "AST2", "zh": "太空雲端與FormoPhoton簽署合作備忘錄", "en": "AstraCloud signed an MOU with FormoPhoton.", "sentiment": -2, "hoursAgo": 88, "source": "虛構交易所快訊"},
    {"id": 1175, "symbol": "THE1", "zh": "超能黃玉發表新一代光學鏡頭，市場關注出貨進度", "en": "ThermoOpal unveiled its next optical lens; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 155, "source": "虛構交易所快訊"},
    {"id": 1176, "symbol": "ATLA", "zh": "天鵝光子農業無人機需求強勁，產能利用率攀升", "en": "Demand for AtlasAudio farm drone lifted utilization.", "sentiment": -1, "hoursAgo": 630, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1177, "symbol": "COBA", "zh": "高峰湖泊發布永續報告，碳排強度下降", "en": "CobaltRiver sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 217, "source": "模擬財經台"},
    {"id": 1178, "symbol": "PAVO", "zh": "船帆太陽新產品通過UL認證", "en": "PavoMoon product passed FCC certification.", "sentiment": 1, "hoursAgo": 718, "source": "Pad Market Wire（模擬）"},
    {"id": 1179, "symbol": "VEL1", "zh": "金色石榴在東京設立研發中心", "en": "VelvetTopaz opened an R&D center in Tokyo.", "sentiment": 1, "hoursAgo": 60, "source": "模擬財經台"},
    {"id": 1180, "symbol": "KAV1", "zh": "寶島系統量子模組需求強勁，產能利用率攀升", "en": "Demand for KavaSystems quantum module lifted utilization.", "sentiment": -1, "hoursAgo": 609, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1181, "symbol": "PUL4", "zh": "法人關注綻放巢穴現金流與新產品週期", "en": "Institutions focus on PulseHub cash flow and a new product cycle.", "sentiment": -1, "hoursAgo": 144, "source": "模擬財經台"},
    {"id": 1183, "symbol": "SOLA", "zh": "市場傳言鳳凰工業評估併購KavaLabs（未證實）", "en": "Rumors say SolarIndustries is evaluating a deal with KavaLabs (unconfirmed).", "sentiment": -1, "hoursAgo": 557, "source": "Pad Market Wire（模擬）"},
    {"id": 1184, "symbol": "ECOR", "zh": "光學機器人發表新一代機器手臂，市場關注出貨進度", "en": "EcoRobotics unveiled its next robot arm; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 545, "source": "虛構交易所快訊"},
    {"id": 1185, "symbol": "SUM1", "zh": "市場傳言太陽能源評估併購JadeLeaf（未證實）", "en": "Rumors say SummitEnergy is evaluating a deal with JadeLeaf (unconfirmed).", "sentiment": -1, "hoursAgo": 346, "source": "模擬財經台"},
    {"id": 1187, "symbol": "LYN2", "zh": "山案電路發表新一代機器手臂，市場關注出貨進度", "en": "LynxPhoton unveiled its next robot arm; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 12, "source": "模擬財經台"},
    {"id": 1189, "symbol": "THE3", "zh": "超能石材推出訂閱服務，瞄準醫療市場", "en": "ThermoIsle launched a subscription aimed at healthcare customers.", "sentiment": 0, "hoursAgo": 99, "source": "虛構交易所快訊"},
    {"id": 1191, "symbol": "MACR", "zh": "頂點島嶼發表新一代農業無人機，市場關注出貨進度", "en": "MacroBay unveiled its next farm drone; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 19, "source": "Pad Market Wire（模擬）"},
    {"id": 1192, "symbol": "PHOE", "zh": "珊瑚門戶上季營收優於模擬預期，毛利率改善", "en": "PhoenixBridge beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 263, "source": "虛構交易所快訊"},
    {"id": 1193, "symbol": "SUM1", "zh": "太陽能源高層異動，新任產品長上任", "en": "SummitEnergy named a new CPO.", "sentiment": 2, "hoursAgo": 160, "source": "虛構交易所快訊"},
    {"id": 1194, "symbol": "NEBU", "zh": "分析師調升港灣魚鰭目標價，理由是成本控制", "en": "Analysts raised NebulaWing target on cost discipline.", "sentiment": 0, "hoursAgo": 486, "source": "Pad Market Wire（模擬）"},
    {"id": 1195, "symbol": "BIOF", "zh": "熱力板岩智慧感測器需求強勁，產能利用率攀升", "en": "Demand for BioFlint smart sensor lifted utilization.", "sentiment": -2, "hoursAgo": 397, "source": "Pad Market Wire（模擬）"},
    {"id": 1196, "symbol": "OPTI", "zh": "分析師調升極致像素目標價，理由是市占率提升", "en": "Analysts raised OptiKernel target on share gains.", "sentiment": 2, "hoursAgo": 172, "source": "虛構交易所快訊"},
    {"id": 1197, "symbol": "QUES", "zh": "市場傳言獵戶食品評估併購DriftCloud（未證實）", "en": "Rumors say QuestFoods is evaluating a deal with DriftCloud (unconfirmed).", "sentiment": 1, "hoursAgo": 607, "source": "模擬財經台"},
    {"id": 1198, "symbol": "ORIO", "zh": "天鷹燧石宣布擴建高雄廠區，預計明年量產", "en": "OrionQuartz will expand its Kaohsiung facility for next-year production.", "sentiment": 0, "hoursAgo": 13, "source": "模擬財經台"},
    {"id": 1199, "symbol": "NOV3", "zh": "新星光子發布永續報告，碳排強度下降", "en": "NovaAudio sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 541, "source": "模擬財經台"},
    {"id": 1200, "symbol": "DRA3", "zh": "供應鏈消息：竹林光子電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for DragonAudio.", "sentiment": 0, "hoursAgo": 196, "source": "虛構交易所快訊"},
    {"id": 1201, "symbol": "SIL1", "zh": "數據貝殼電池模組需求強勁，產能利用率攀升", "en": "Demand for SilverScale battery module lifted utilization.", "sentiment": -1, "hoursAgo": 467, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1202, "symbol": "PRIM", "zh": "波動橋樑董事會通過庫藏股計畫（模擬）", "en": "PrimeLink board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 392, "source": "模擬財經台"},
    {"id": 1203, "symbol": "LOT3", "zh": "供應鏈消息：像素紅寶電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LotusPearl.", "sentiment": 2, "hoursAgo": 272, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1204, "symbol": "NEB4", "zh": "港灣燧石上季營收優於模擬預期，毛利率改善", "en": "NebulaQuartz beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 718, "source": "Pad Market Wire（模擬）"},
    {"id": 1205, "symbol": "MAC3", "zh": "頂點光子發布永續報告，碳排強度下降", "en": "MacroAudio sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 464, "source": "Pad Market Wire（模擬）"},
    {"id": 1206, "symbol": "INDI", "zh": "青銅燧石與OrionQuartz簽署合作備忘錄", "en": "IndigoQuartz signed an MOU with OrionQuartz.", "sentiment": -1, "hoursAgo": 27, "source": "Pad Market Wire（模擬）"},
    {"id": 1207, "symbol": "VEG3", "zh": "長蛇遊戲雲端平台需求強勁，產能利用率攀升", "en": "Demand for VegaGames cloud platform lifted utilization.", "sentiment": 1, "hoursAgo": 566, "source": "Pad Market Wire（模擬）"},
    {"id": 1209, "symbol": "ORB4", "zh": "龍騰動力與OrchidRiver簽署合作備忘錄", "en": "OrbitDynamics signed an MOU with OrchidRiver.", "sentiment": 2, "hoursAgo": 654, "source": "虛構交易所快訊"},
    {"id": 1210, "symbol": "NOR1", "zh": "分析師調升躍升系統目標價，理由是訂閱收入成長", "en": "Analysts raised NormaSystems target on subscription growth.", "sentiment": -1, "hoursAgo": 102, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1211, "symbol": "ORC3", "zh": "雪松生物宣布擴建台南廠區，預計明年量產", "en": "OrchidBio will expand its Tainan facility for next-year production.", "sentiment": -2, "hoursAgo": 263, "source": "虛構交易所快訊"},
    {"id": 1212, "symbol": "NEUR", "zh": "供應鏈消息：水力葉片遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NeuroWood.", "sentiment": 2, "hoursAgo": 301, "source": "模擬財經台"},
    {"id": 1213, "symbol": "MEN1", "zh": "飛馳燧石新產品通過ISO 27001認證", "en": "MensaQuartz product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 616, "source": "Pad Market Wire（模擬）"},
    {"id": 1214, "symbol": "MEN3", "zh": "法人關注飛馳網路現金流與需求復甦", "en": "Institutions focus on MensaNetworks cash flow and recovering demand.", "sentiment": -2, "hoursAgo": 67, "source": "模擬財經台"},
    {"id": 1215, "symbol": "AQU4", "zh": "法人關注船底核心現金流與成本控制", "en": "Institutions focus on AquilaVector cash flow and cost discipline.", "sentiment": 0, "hoursAgo": 83, "source": "模擬財經台"},
    {"id": 1216, "symbol": "NEB6", "zh": "港灣紅寶與NebulaByte簽署合作備忘錄", "en": "NebulaPearl signed an MOU with NebulaByte.", "sentiment": 2, "hoursAgo": 361, "source": "虛構交易所快訊"},
    {"id": 1217, "symbol": "QUES", "zh": "獵戶食品董事會通過庫藏股計畫（模擬）", "en": "QuestFoods board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 326, "source": "虛構交易所快訊"},
    {"id": 1218, "symbol": "DOR2", "zh": "網罟軟體與AmberFoods簽署合作備忘錄", "en": "DoradoSoft signed an MOU with AmberFoods.", "sentiment": -1, "hoursAgo": 153, "source": "模擬財經台"},
    {"id": 1219, "symbol": "WAV1", "zh": "鍛造健康宣布擴建台南廠區，預計明年量產", "en": "WaveHealth will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 622, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1220, "symbol": "SOLA", "zh": "鳳凰工業高層異動，新任技術長上任", "en": "SolarIndustries named a new CTO.", "sentiment": 2, "hoursAgo": 216, "source": "虛構交易所快訊"},
    {"id": 1221, "symbol": "PUL5", "zh": "綻放天空董事會通過庫藏股計畫（模擬）", "en": "PulseOcean board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 371, "source": "模擬財經台"},
    {"id": 1222, "symbol": "ORC5", "zh": "雪松石榴推出訂閱服務，瞄準醫療市場", "en": "OrchidTopaz launched a subscription aimed at healthcare customers.", "sentiment": 1, "hoursAgo": 449, "source": "虛構交易所快訊"},
    {"id": 1224, "symbol": "FLUX", "zh": "漂流農場推出訂閱服務，瞄準消費者市場", "en": "FluxGene launched a subscription aimed at consumer customers.", "sentiment": -1, "hoursAgo": 557, "source": "Pad Market Wire（模擬）"},
    {"id": 1225, "symbol": "ORCH", "zh": "雪松基因與LunarNetworks簽署合作備忘錄", "en": "OrchidCell signed an MOU with LunarNetworks.", "sentiment": -1, "hoursAgo": 238, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1226, "symbol": "MEN4", "zh": "市場傳言飛馳貝殼評估併購FormoHub（未證實）", "en": "Rumors say MensaScale is evaluating a deal with FormoHub (unconfirmed).", "sentiment": 0, "hoursAgo": 497, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1227, "symbol": "SIL2", "zh": "供應鏈消息：數據連結遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for SilverWare.", "sentiment": -2, "hoursAgo": 707, "source": "虛構交易所快訊"},
    {"id": 1228, "symbol": "PHO1", "zh": "珊瑚葉片宣布擴建台中廠區，預計明年量產", "en": "PhoenixWood will expand its Taichung facility for next-year production.", "sentiment": -2, "hoursAgo": 460, "source": "Pad Market Wire（模擬）"},
    {"id": 1229, "symbol": "ORB4", "zh": "市場傳言龍騰動力評估併購AquilaPixel（未證實）", "en": "Rumors say OrbitDynamics is evaluating a deal with AquilaPixel (unconfirmed).", "sentiment": 1, "hoursAgo": 703, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1230, "symbol": "PHOE", "zh": "法人關注珊瑚門戶現金流與訂閱收入成長", "en": "Institutions focus on PhoenixBridge cash flow and subscription growth.", "sentiment": -2, "hoursAgo": 462, "source": "Pad Market Wire（模擬）"},
    {"id": 1231, "symbol": "PIC1", "zh": "晨曦獸角發表新一代雲端平台，市場關注出貨進度", "en": "PictorFin unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 115, "source": "虛構交易所快訊"},
    {"id": 1232, "symbol": "ORC6", "zh": "市場傳言雪松核心評估併購DriftSystems（未證實）", "en": "Rumors say OrchidVector is evaluating a deal with DriftSystems (unconfirmed).", "sentiment": 0, "hoursAgo": 568, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1233, "symbol": "VEG2", "zh": "長蛇食品在新竹設立研發中心", "en": "VegaFoods opened an R&D center in Hsinchu.", "sentiment": -2, "hoursAgo": 349, "source": "虛構交易所快訊"},
    {"id": 1234, "symbol": "PHO2", "zh": "珊瑚機器人與ScarletLeaf簽署合作備忘錄", "en": "PhoenixRobotics signed an MOU with ScarletLeaf.", "sentiment": 0, "hoursAgo": 551, "source": "模擬財經台"},
    {"id": 1235, "symbol": "NEU2", "zh": "水力農場與BronzeOcean簽署合作備忘錄", "en": "NeuroGene signed an MOU with BronzeOcean.", "sentiment": 0, "hoursAgo": 318, "source": "虛構交易所快訊"},
    {"id": 1236, "symbol": "MEN4", "zh": "市場傳言飛馳貝殼評估併購HydraStone（未證實）", "en": "Rumors say MensaScale is evaluating a deal with HydraStone (unconfirmed).", "sentiment": -2, "hoursAgo": 308, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1238, "symbol": "AST2", "zh": "太空雲端推出訂閱服務，瞄準中小企業市場", "en": "AstraCloud launched a subscription aimed at SMB customers.", "sentiment": -2, "hoursAgo": 165, "source": "虛構交易所快訊"},
    {"id": 1239, "symbol": "NEU2", "zh": "水力農場在台中設立研發中心", "en": "NeuroGene opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 363, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1240, "symbol": "PAVO", "zh": "船帆太陽推出訂閱服務，瞄準消費者市場", "en": "PavoMoon launched a subscription aimed at consumer customers.", "sentiment": 2, "hoursAgo": 519, "source": "Pad Market Wire（模擬）"},
    {"id": 1241, "symbol": "CED1", "zh": "靛藍食品量子模組需求強勁，產能利用率攀升", "en": "Demand for CedarFoods quantum module lifted utilization.", "sentiment": -2, "hoursAgo": 468, "source": "模擬財經台"},
    {"id": 1242, "symbol": "LYR1", "zh": "孔雀科技宣布擴建新竹廠區，預計明年量產", "en": "LyraTek will expand its Hsinchu facility for next-year production.", "sentiment": 2, "hoursAgo": 514, "source": "虛構交易所快訊"},
    {"id": 1243, "symbol": "MEN1", "zh": "飛馳燧石與OnyxSun簽署合作備忘錄", "en": "MensaQuartz signed an MOU with OnyxSun.", "sentiment": 0, "hoursAgo": 625, "source": "Pad Market Wire（模擬）"},
    {"id": 1244, "symbol": "PAV2", "zh": "船帆花崗與MensaCell簽署合作備忘錄", "en": "PavoMarble signed an MOU with MensaCell.", "sentiment": 0, "hoursAgo": 207, "source": "Pad Market Wire（模擬）"},
    {"id": 1245, "symbol": "APE1", "zh": "脈衝農場董事會通過庫藏股計畫（模擬）", "en": "ApexGene board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 532, "source": "Pad Market Wire（模擬）"},
    {"id": 1246, "symbol": "ORB4", "zh": "龍騰動力與KavaSystems簽署合作備忘錄", "en": "OrbitDynamics signed an MOU with KavaSystems.", "sentiment": -2, "hoursAgo": 57, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1247, "symbol": "GOL1", "zh": "供應鏈消息：雲端島嶼農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for GoldenBay.", "sentiment": -1, "hoursAgo": 151, "source": "虛構交易所快訊"},
    {"id": 1248, "symbol": "NEB7", "zh": "港灣河流在東京設立研發中心", "en": "NebulaPeak opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 302, "source": "模擬財經台"},
    {"id": 1250, "symbol": "VEL2", "zh": "分析師調升金色位元目標價，理由是海外擴張", "en": "Analysts raised VelvetPixel target on overseas expansion.", "sentiment": 2, "hoursAgo": 647, "source": "虛構交易所快訊"},
    {"id": 1251, "symbol": "VELA", "zh": "矩尺葉片發表新一代智慧感測器，市場關注出貨進度", "en": "VelaWood unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 714, "source": "Pad Market Wire（模擬）"},
    {"id": 1252, "symbol": "FLU2", "zh": "法人關注漂流網路現金流與需求復甦", "en": "Institutions focus on FluxNetworks cash flow and recovering demand.", "sentiment": -2, "hoursAgo": 265, "source": "Pad Market Wire（模擬）"},
    {"id": 1253, "symbol": "CAR2", "zh": "法人關注繪架食品現金流與海外擴張", "en": "Institutions focus on CarinaFoods cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 599, "source": "模擬財經台"},
    {"id": 1254, "symbol": "MICR", "zh": "首選遊戲與WaveGate簽署合作備忘錄", "en": "MicroGames signed an MOU with WaveGate.", "sentiment": 0, "hoursAgo": 353, "source": "Pad Market Wire（模擬）"},
    {"id": 1255, "symbol": "VEG3", "zh": "長蛇遊戲發布永續報告，碳排強度下降", "en": "VegaGames sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 435, "source": "Pad Market Wire（模擬）"},
    {"id": 1256, "symbol": "RETI", "zh": "暮光石榴在台南設立研發中心", "en": "ReticulumTopaz opened an R&D center in Tainan.", "sentiment": 2, "hoursAgo": 579, "source": "Pad Market Wire（模擬）"},
    {"id": 1257, "symbol": "ORC1", "zh": "雪松鱗片與NovaAudio簽署合作備忘錄", "en": "OrchidHorn signed an MOU with NovaAudio.", "sentiment": -2, "hoursAgo": 197, "source": "虛構交易所快訊"},
    {"id": 1258, "symbol": "AQU6", "zh": "法人關注船底感知現金流與海外擴張", "en": "Institutions focus on AquilaMind cash flow and overseas expansion.", "sentiment": -2, "hoursAgo": 586, "source": "虛構交易所快訊"},
    {"id": 1259, "symbol": "LUN6", "zh": "供應鏈消息：虎躍湖泊量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LunarRiver.", "sentiment": -2, "hoursAgo": 634, "source": "Pad Market Wire（模擬）"},
    {"id": 1260, "symbol": "FORM", "zh": "巔峰像素上季營收優於模擬預期，毛利率改善", "en": "FormoKernel beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 659, "source": "Pad Market Wire（模擬）"},
    {"id": 1261, "symbol": "MAP1", "zh": "琥珀感知遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for MapleMind game engine lifted utilization.", "sentiment": 0, "hoursAgo": 237, "source": "虛構交易所快訊"},
    {"id": 1262, "symbol": "MAC2", "zh": "頂點音訊宣布擴建奧斯汀廠區，預計明年量產", "en": "MacroVision will expand its Austin facility for next-year production.", "sentiment": -1, "hoursAgo": 186, "source": "Pad Market Wire（模擬）"},
    {"id": 1263, "symbol": "FORM", "zh": "巔峰像素董事會通過庫藏股計畫（模擬）", "en": "FormoKernel board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 136, "source": "Pad Market Wire（模擬）"},
    {"id": 1264, "symbol": "NEB1", "zh": "港灣月亮新產品通過CE認證", "en": "NebulaStar product passed CE certification.", "sentiment": 2, "hoursAgo": 123, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1265, "symbol": "AST3", "zh": "太空系統董事會通過庫藏股計畫（模擬）", "en": "AstraSystems board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 631, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1266, "symbol": "FLUX", "zh": "漂流農場高層異動，新任營運長上任", "en": "FluxGene named a new COO.", "sentiment": -2, "hoursAgo": 611, "source": "Pad Market Wire（模擬）"},
    {"id": 1267, "symbol": "SIL3", "zh": "法人關注數據太陽現金流與海外擴張", "en": "Institutions focus on SilverMoon cash flow and overseas expansion.", "sentiment": -2, "hoursAgo": 488, "source": "虛構交易所快訊"},
    {"id": 1268, "symbol": "PAC1", "zh": "極光葉片電動載具需求強勁，產能利用率攀升", "en": "Demand for PacificWood electric vehicle lifted utilization.", "sentiment": 0, "hoursAgo": 385, "source": "模擬財經台"},
    {"id": 1269, "symbol": "PIXE", "zh": "供應鏈消息：水晶紅寶光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PixelPearl.", "sentiment": 2, "hoursAgo": 5, "source": "Pad Market Wire（模擬）"},
    {"id": 1270, "symbol": "SCAR", "zh": "法人關注鋼鐵翅膀現金流與海外擴張", "en": "Institutions focus on ScarletLeaf cash flow and overseas expansion.", "sentiment": 2, "hoursAgo": 439, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1271, "symbol": "DRI4", "zh": "地圖電路與EchoPeak簽署合作備忘錄", "en": "DriftPhoton signed an MOU with EchoPeak.", "sentiment": 0, "hoursAgo": 19, "source": "模擬財經台"},
    {"id": 1272, "symbol": "SIL2", "zh": "數據連結董事會通過庫藏股計畫（模擬）", "en": "SilverWare board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 44, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1274, "symbol": "HARB", "zh": "軌道科技與DriftRiver簽署合作備忘錄", "en": "HarborTek signed an MOU with DriftRiver.", "sentiment": -1, "hoursAgo": 89, "source": "Pad Market Wire（模擬）"},
    {"id": 1275, "symbol": "HARB", "zh": "軌道科技與OrchidBio簽署合作備忘錄", "en": "HarborTek signed an MOU with OrchidBio.", "sentiment": -1, "hoursAgo": 313, "source": "模擬財經台"},
    {"id": 1276, "symbol": "ECH1", "zh": "法人關注月光晶片現金流與海外擴張", "en": "Institutions focus on EchoByte cash flow and overseas expansion.", "sentiment": -2, "hoursAgo": 596, "source": "Pad Market Wire（模擬）"},
    {"id": 1277, "symbol": "ORIO", "zh": "天鷹燧石發表新一代智慧感測器，市場關注出貨進度", "en": "OrionQuartz unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 51, "source": "模擬財經台"},
    {"id": 1278, "symbol": "PRI1", "zh": "波動位元與VelvetPhoton簽署合作備忘錄", "en": "PrimePixel signed an MOU with VelvetPhoton.", "sentiment": 1, "hoursAgo": 306, "source": "Pad Market Wire（模擬）"},
    {"id": 1279, "symbol": "ECH1", "zh": "月光晶片在台南設立研發中心", "en": "EchoByte opened an R&D center in Tainan.", "sentiment": -2, "hoursAgo": 489, "source": "Pad Market Wire（模擬）"},
    {"id": 1280, "symbol": "ORC5", "zh": "雪松石榴新產品通過CE認證", "en": "OrchidTopaz product passed IATF 16949 certification.", "sentiment": 0, "hoursAgo": 605, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1282, "symbol": "LYN3", "zh": "市場傳言山案巢穴評估併購CobaltRiver（未證實）", "en": "Rumors say LynxHub is evaluating a deal with CobaltRiver (unconfirmed).", "sentiment": -1, "hoursAgo": 463, "source": "Pad Market Wire（模擬）"},
    {"id": 1283, "symbol": "PUL2", "zh": "綻放鍛造與ReticulumTek簽署合作備忘錄", "en": "PulseNest signed an MOU with ReticulumTek.", "sentiment": -1, "hoursAgo": 81, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1285, "symbol": "ASTR", "zh": "太空石英高層異動，新任營運長上任", "en": "AstraGarnet named a new COO.", "sentiment": 0, "hoursAgo": 273, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1286, "symbol": "QUE2", "zh": "獵戶汽車推出訂閱服務，瞄準企業市場", "en": "QuestMotors launched a subscription aimed at enterprise customers.", "sentiment": -2, "hoursAgo": 698, "source": "Pad Market Wire（模擬）"},
    {"id": 1287, "symbol": "FOR4", "zh": "市場傳言織女翅膀評估併購KavaSystems（未證實）", "en": "Rumors say ForgeLeaf is evaluating a deal with KavaSystems (unconfirmed).", "sentiment": 2, "hoursAgo": 596, "source": "模擬財經台"},
    {"id": 1288, "symbol": "MIC1", "zh": "首選農場發表新一代資安套件，市場關注出貨進度", "en": "MicroGene unveiled its next security suite; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 477, "source": "Pad Market Wire（模擬）"},
    {"id": 1289, "symbol": "NEB3", "zh": "港灣晶片上季營收優於模擬預期，毛利率改善", "en": "NebulaByte beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 14, "source": "虛構交易所快訊"},
    {"id": 1290, "symbol": "LYN2", "zh": "法人關注山案電路現金流與需求復甦", "en": "Institutions focus on LynxPhoton cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 56, "source": "Pad Market Wire（模擬）"},
    {"id": 1291, "symbol": "PAC2", "zh": "極光位元宣布擴建台南廠區，預計明年量產", "en": "PacificPixel will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 605, "source": "Pad Market Wire（模擬）"},
    {"id": 1292, "symbol": "PUL2", "zh": "綻放鍛造新產品通過ISO 27001認證", "en": "PulseNest product passed FCC certification.", "sentiment": -2, "hoursAgo": 180, "source": "模擬財經台"},
    {"id": 1293, "symbol": "CEDA", "zh": "靛藍燧石董事會通過庫藏股計畫（模擬）", "en": "CedarQuartz board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 301, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1294, "symbol": "WHI2", "zh": "太平洋翅膀上季營收優於模擬預期，毛利率改善", "en": "WhiskyLeaf beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 719, "source": "虛構交易所快訊"},
    {"id": 1295, "symbol": "AQUI", "zh": "法人關注船底山峰現金流與新產品週期", "en": "Institutions focus on AquilaSun cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 179, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1296, "symbol": "COR1", "zh": "劍魚珍珠與LynxPhoton簽署合作備忘錄", "en": "CorvusShell signed an MOU with LynxPhoton.", "sentiment": 0, "hoursAgo": 287, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1297, "symbol": "VEG3", "zh": "長蛇遊戲發表新一代遊戲引擎，市場關注出貨進度", "en": "VegaGames unveiled its next game engine; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 518, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1298, "symbol": "GOL1", "zh": "分析師調升雲端島嶼目標價，理由是需求復甦", "en": "Analysts raised GoldenBay target on recovering demand.", "sentiment": 0, "hoursAgo": 10, "source": "虛構交易所快訊"},
    {"id": 1299, "symbol": "ONY1", "zh": "分析師調升緋紅山峰目標價，理由是市占率提升", "en": "Analysts raised OnyxSun target on share gains.", "sentiment": 0, "hoursAgo": 477, "source": "Pad Market Wire（模擬）"},
    {"id": 1300, "symbol": "COR1", "zh": "劍魚珍珠高層異動，新任產品長上任", "en": "CorvusShell named a new CPO.", "sentiment": -2, "hoursAgo": 581, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1301, "symbol": "DRA3", "zh": "分析師調升竹林光子目標價，理由是海外擴張", "en": "Analysts raised DragonAudio target on overseas expansion.", "sentiment": 1, "hoursAgo": 493, "source": "虛構交易所快訊"},
    {"id": 1302, "symbol": "CARI", "zh": "供應鏈消息：繪架翅膀遊戲引擎訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CarinaLeaf.", "sentiment": -1, "hoursAgo": 229, "source": "虛構交易所快訊"},
    {"id": 1303, "symbol": "PAC2", "zh": "極光位元在新加坡設立研發中心", "en": "PacificPixel opened an R&D center in Singapore.", "sentiment": -1, "hoursAgo": 234, "source": "虛構交易所快訊"},
    {"id": 1304, "symbol": "PIX1", "zh": "水晶雲端雲端平台需求強勁，產能利用率攀升", "en": "Demand for PixelCloud cloud platform lifted utilization.", "sentiment": -1, "hoursAgo": 221, "source": "Pad Market Wire（模擬）"},
    {"id": 1306, "symbol": "MAPL", "zh": "琥珀心智與AtlasAudio簽署合作備忘錄", "en": "MapleForge signed an MOU with AtlasAudio.", "sentiment": -1, "hoursAgo": 712, "source": "虛構交易所快訊"},
    {"id": 1307, "symbol": "SUM4", "zh": "太陽木材推出訂閱服務，瞄準企業市場", "en": "SummitStone launched a subscription aimed at enterprise customers.", "sentiment": -2, "hoursAgo": 389, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1308, "symbol": "MAC2", "zh": "頂點音訊推出訂閱服務，瞄準企業市場", "en": "MacroVision launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 599, "source": "虛構交易所快訊"},
    {"id": 1309, "symbol": "DRI2", "zh": "地圖湖泊新產品通過ISO 27001認證", "en": "DriftRiver product passed IATF 16949 certification.", "sentiment": -1, "hoursAgo": 475, "source": "模擬財經台"},
    {"id": 1310, "symbol": "PRI1", "zh": "法人關注波動位元現金流與成本控制", "en": "Institutions focus on PrimePixel cash flow and cost discipline.", "sentiment": 0, "hoursAgo": 64, "source": "Pad Market Wire（模擬）"},
    {"id": 1311, "symbol": "HARB", "zh": "軌道科技量子模組需求強勁，產能利用率攀升", "en": "Demand for HarborTek quantum module lifted utilization.", "sentiment": -1, "hoursAgo": 317, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1313, "symbol": "OPT3", "zh": "分析師調升極致紅寶目標價，理由是訂閱收入成長", "en": "Analysts raised OptiPearl target on subscription growth.", "sentiment": 1, "hoursAgo": 51, "source": "Pad Market Wire（模擬）"},
    {"id": 1314, "symbol": "MIC1", "zh": "首選農場發布永續報告，碳排強度下降", "en": "MicroGene sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 663, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1315, "symbol": "PIX3", "zh": "法人關注水晶汽車現金流與海外擴張", "en": "Institutions focus on PixelMotors cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 329, "source": "Pad Market Wire（模擬）"},
    {"id": 1316, "symbol": "MAC1", "zh": "頂點系統與CoralFin簽署合作備忘錄", "en": "MacroSystems signed an MOU with CoralFin.", "sentiment": 1, "hoursAgo": 355, "source": "虛構交易所快訊"},
    {"id": 1317, "symbol": "LUN3", "zh": "虎躍系統與ScarletSystems簽署合作備忘錄", "en": "LunarSystems signed an MOU with ScarletSystems.", "sentiment": 1, "hoursAgo": 265, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1318, "symbol": "HAR2", "zh": "法人關注軌道天空現金流與市占率提升", "en": "Institutions focus on HarborOcean cash flow and share gains.", "sentiment": -1, "hoursAgo": 489, "source": "Pad Market Wire（模擬）"},
    {"id": 1319, "symbol": "FOR1", "zh": "供應鏈消息：巔峰巢穴加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for FormoHub.", "sentiment": -1, "hoursAgo": 2, "source": "虛構交易所快訊"},
    {"id": 1320, "symbol": "NOV3", "zh": "新星光子推出訂閱服務，瞄準消費者市場", "en": "NovaAudio launched a subscription aimed at consumer customers.", "sentiment": -2, "hoursAgo": 699, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1321, "symbol": "MENS", "zh": "飛馳光子發布永續報告，碳排強度下降", "en": "MensaAudio sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 310, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1322, "symbol": "NOV3", "zh": "新星光子董事會通過庫藏股計畫（模擬）", "en": "NovaAudio board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 307, "source": "虛構交易所快訊"},
    {"id": 1323, "symbol": "THE4", "zh": "市場傳言超能蛋白評估併購WhiskyIsle（未證實）", "en": "Rumors say ThermoRuby is evaluating a deal with WhiskyIsle (unconfirmed).", "sentiment": 2, "hoursAgo": 478, "source": "Pad Market Wire（模擬）"},
    {"id": 1324, "symbol": "SUM3", "zh": "太陽鍛造高層異動，新任技術長上任", "en": "SummitNest named a new CTO.", "sentiment": 0, "hoursAgo": 440, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1325, "symbol": "CORA", "zh": "絲絨海洋新產品通過ISO 9001認證", "en": "CoralFarm product passed ISO 27001 certification.", "sentiment": -1, "hoursAgo": 489, "source": "模擬財經台"},
    {"id": 1326, "symbol": "TIGE", "zh": "市場傳言楓葉山峰評估併購FormoHub（未證實）", "en": "Rumors say TigerSun is evaluating a deal with FormoHub (unconfirmed).", "sentiment": 1, "hoursAgo": 281, "source": "Pad Market Wire（模擬）"},
    {"id": 1327, "symbol": "FLU1", "zh": "漂流核心高層異動，新任營運長上任", "en": "FluxVector named a new COO.", "sentiment": 1, "hoursAgo": 140, "source": "虛構交易所快訊"},
    {"id": 1328, "symbol": "SCA1", "zh": "鋼鐵動力宣布擴建台南廠區，預計明年量產", "en": "ScarletDynamics will expand its Tainan facility for next-year production.", "sentiment": 0, "hoursAgo": 76, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1330, "symbol": "HYDR", "zh": "天貓系統智慧感測器需求強勁，產能利用率攀升", "en": "Demand for HydraSystems smart sensor lifted utilization.", "sentiment": 1, "hoursAgo": 396, "source": "模擬財經台"},
    {"id": 1331, "symbol": "PUL5", "zh": "綻放天空宣布擴建新竹廠區，預計明年量產", "en": "PulseOcean will expand its Hsinchu facility for next-year production.", "sentiment": 1, "hoursAgo": 635, "source": "虛構交易所快訊"},
    {"id": 1332, "symbol": "CORA", "zh": "供應鏈消息：絲絨海洋雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CoralFarm.", "sentiment": 1, "hoursAgo": 629, "source": "Pad Market Wire（模擬）"},
    {"id": 1333, "symbol": "GOLD", "zh": "雲端橋樑與GoldenBay簽署合作備忘錄", "en": "GoldenLink signed an MOU with GoldenBay.", "sentiment": -2, "hoursAgo": 501, "source": "模擬財經台"},
    {"id": 1334, "symbol": "MAC3", "zh": "分析師調升頂點光子目標價，理由是需求復甦", "en": "Analysts raised MacroAudio target on recovering demand.", "sentiment": 0, "hoursAgo": 401, "source": "Pad Market Wire（模擬）"},
    {"id": 1335, "symbol": "ECH3", "zh": "市場傳言月光光子評估併購VertexVector（未證實）", "en": "Rumors say EchoAudio is evaluating a deal with VertexVector (unconfirmed).", "sentiment": 1, "hoursAgo": 157, "source": "模擬財經台"},
    {"id": 1336, "symbol": "RET1", "zh": "市場傳言暮光科技評估併購NovaFlint（未證實）", "en": "Rumors say ReticulumTek is evaluating a deal with NovaFlint (unconfirmed).", "sentiment": -1, "hoursAgo": 159, "source": "虛構交易所快訊"},
    {"id": 1337, "symbol": "COB1", "zh": "市場傳言高峰花崗評估併購OrchidHorn（未證實）", "en": "Rumors say CobaltMarble is evaluating a deal with OrchidHorn (unconfirmed).", "sentiment": -2, "hoursAgo": 516, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1338, "symbol": "SCA1", "zh": "供應鏈消息：鋼鐵動力光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ScarletDynamics.", "sentiment": 2, "hoursAgo": 60, "source": "Pad Market Wire（模擬）"},
    {"id": 1339, "symbol": "NOV3", "zh": "新星光子上季營收優於模擬預期，毛利率改善", "en": "NovaAudio beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 589, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1340, "symbol": "VERT", "zh": "鈷藍核心董事會通過庫藏股計畫（模擬）", "en": "VertexVector board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 428, "source": "Pad Market Wire（模擬）"},
    {"id": 1341, "symbol": "ORIO", "zh": "天鷹燧石機器手臂需求強勁，產能利用率攀升", "en": "Demand for OrionQuartz robot arm lifted utilization.", "sentiment": 0, "hoursAgo": 307, "source": "Pad Market Wire（模擬）"},
    {"id": 1342, "symbol": "VEL2", "zh": "金色位元高層異動，新任技術長上任", "en": "VelvetPixel named a new CTO.", "sentiment": -2, "hoursAgo": 477, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1344, "symbol": "PULS", "zh": "分析師調升綻放中心目標價，理由是市占率提升", "en": "Analysts raised PulsePort target on share gains.", "sentiment": 1, "hoursAgo": 317, "source": "模擬財經台"},
    {"id": 1345, "symbol": "THER", "zh": "超能獸角發表新一代加速晶片，市場關注出貨進度", "en": "ThermoFin unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 430, "source": "模擬財經台"},
    {"id": 1346, "symbol": "VEG2", "zh": "市場傳言長蛇食品評估併購MacroAudio（未證實）", "en": "Rumors say VegaFoods is evaluating a deal with MacroAudio (unconfirmed).", "sentiment": -1, "hoursAgo": 124, "source": "模擬財經台"},
    {"id": 1347, "symbol": "SOLA", "zh": "鳳凰工業發表新一代農業無人機，市場關注出貨進度", "en": "SolarIndustries unveiled its next farm drone; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 262, "source": "模擬財經台"},
    {"id": 1348, "symbol": "AQU4", "zh": "船底核心量子模組需求強勁，產能利用率攀升", "en": "Demand for AquilaVector quantum module lifted utilization.", "sentiment": 2, "hoursAgo": 339, "source": "模擬財經台"},
    {"id": 1349, "symbol": "ECOR", "zh": "市場傳言光學機器人評估併購NovaFlint（未證實）", "en": "Rumors say EcoRobotics is evaluating a deal with NovaFlint (unconfirmed).", "sentiment": -2, "hoursAgo": 353, "source": "虛構交易所快訊"},
    {"id": 1350, "symbol": "ORI4", "zh": "市場傳言天鷹汽車評估併購LyraSky（未證實）", "en": "Rumors say OrionMotors is evaluating a deal with LyraSky (unconfirmed).", "sentiment": 2, "hoursAgo": 421, "source": "虛構交易所快訊"},
    {"id": 1351, "symbol": "BIOS", "zh": "熱力山峰發表新一代加速晶片，市場關注出貨進度", "en": "BioSun unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 352, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1352, "symbol": "CED1", "zh": "分析師調升靛藍食品目標價，理由是海外擴張", "en": "Analysts raised CedarFoods target on overseas expansion.", "sentiment": 1, "hoursAgo": 161, "source": "虛構交易所快訊"},
    {"id": 1353, "symbol": "AQU5", "zh": "船底電路高層異動，新任財務長上任", "en": "AquilaPhoton named a new CFO.", "sentiment": 0, "hoursAgo": 293, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1354, "symbol": "ASTR", "zh": "太空石英電動載具需求強勁，產能利用率攀升", "en": "Demand for AstraGarnet electric vehicle lifted utilization.", "sentiment": 0, "hoursAgo": 528, "source": "虛構交易所快訊"},
    {"id": 1355, "symbol": "ECHO", "zh": "市場傳言月光河流評估併購CygnusLake（未證實）", "en": "Rumors say EchoPeak is evaluating a deal with CygnusLake (unconfirmed).", "sentiment": 1, "hoursAgo": 602, "source": "虛構交易所快訊"},
    {"id": 1356, "symbol": "COR2", "zh": "分析師調升絲絨音訊目標價，理由是市占率提升", "en": "Analysts raised CoralVision target on share gains.", "sentiment": 1, "hoursAgo": 257, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1357, "symbol": "NEB1", "zh": "供應鏈消息：港灣月亮機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaStar.", "sentiment": 2, "hoursAgo": 224, "source": "虛構交易所快訊"},
    {"id": 1358, "symbol": "COR3", "zh": "絲絨太陽與SummitCell簽署合作備忘錄", "en": "CoralMoon signed an MOU with SummitCell.", "sentiment": 1, "hoursAgo": 144, "source": "Pad Market Wire（模擬）"},
    {"id": 1359, "symbol": "VEL6", "zh": "市場傳言矩尺鱗片評估併購CoralFarm（未證實）", "en": "Rumors say VelaHorn is evaluating a deal with CoralFarm (unconfirmed).", "sentiment": 1, "hoursAgo": 331, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1360, "symbol": "VEG3", "zh": "供應鏈消息：長蛇遊戲農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VegaGames.", "sentiment": -1, "hoursAgo": 383, "source": "虛構交易所快訊"},
    {"id": 1361, "symbol": "CORV", "zh": "劍魚生物發表新一代健康穿戴裝置，市場關注出貨進度", "en": "CorvusBio unveiled its next health wearable; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 272, "source": "模擬財經台"},
    {"id": 1362, "symbol": "RET1", "zh": "市場傳言暮光科技評估併購CobaltWood（未證實）", "en": "Rumors say ReticulumTek is evaluating a deal with CobaltWood (unconfirmed).", "sentiment": -2, "hoursAgo": 419, "source": "模擬財經台"},
    {"id": 1363, "symbol": "ORB3", "zh": "龍騰像素與MensaCell簽署合作備忘錄", "en": "OrbitKernel signed an MOU with MensaCell.", "sentiment": -1, "hoursAgo": 262, "source": "虛構交易所快訊"},
    {"id": 1364, "symbol": "VEGA", "zh": "市場傳言長蛇農場評估併購NovaFlint（未證實）", "en": "Rumors say VegaGene is evaluating a deal with NovaFlint (unconfirmed).", "sentiment": 0, "hoursAgo": 388, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1365, "symbol": "JADE", "zh": "迴聲光子新產品通過IATF 16949認證", "en": "JadeAudio product passed ISO 27001 certification.", "sentiment": 1, "hoursAgo": 655, "source": "虛構交易所快訊"},
    {"id": 1366, "symbol": "CYGN", "zh": "烏鴉農場推出訂閱服務，瞄準教育市場", "en": "CygnusGene launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 603, "source": "Pad Market Wire（模擬）"},
    {"id": 1367, "symbol": "AURO", "zh": "蓮花花崗高層異動，新任營運長上任", "en": "AuroraMarble named a new COO.", "sentiment": -1, "hoursAgo": 108, "source": "模擬財經台"},
    {"id": 1368, "symbol": "NEB6", "zh": "港灣紅寶發表新一代機器手臂，市場關注出貨進度", "en": "NebulaPearl unveiled its next robot arm; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 683, "source": "虛構交易所快訊"},
    {"id": 1369, "symbol": "PAV2", "zh": "市場傳言船帆花崗評估併購MacroVision（未證實）", "en": "Rumors say PavoMarble is evaluating a deal with MacroVision (unconfirmed).", "sentiment": 0, "hoursAgo": 623, "source": "虛構交易所快訊"},
    {"id": 1370, "symbol": "MEN4", "zh": "飛馳貝殼推出訂閱服務，瞄準消費者市場", "en": "MensaScale launched a subscription aimed at consumer customers.", "sentiment": 0, "hoursAgo": 217, "source": "Pad Market Wire（模擬）"},
    {"id": 1371, "symbol": "VELA", "zh": "矩尺葉片上季營收優於模擬預期，毛利率改善", "en": "VelaWood beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 702, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1372, "symbol": "FORG", "zh": "分析師調升織女細胞目標價，理由是新產品週期", "en": "Analysts raised ForgeChip target on a new product cycle.", "sentiment": 0, "hoursAgo": 86, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1373, "symbol": "NOR1", "zh": "躍升系統高層異動，新任營運長上任", "en": "NormaSystems named a new COO.", "sentiment": 0, "hoursAgo": 637, "source": "虛構交易所快訊"},
    {"id": 1374, "symbol": "NEU1", "zh": "市場傳言水力黃玉評估併購AtlasGames（未證實）", "en": "Rumors say NeuroOpal is evaluating a deal with AtlasGames (unconfirmed).", "sentiment": 2, "hoursAgo": 187, "source": "Pad Market Wire（模擬）"},
    {"id": 1376, "symbol": "PHOE", "zh": "珊瑚門戶宣布擴建新竹廠區，預計明年量產", "en": "PhoenixBridge will expand its Hsinchu facility for next-year production.", "sentiment": -2, "hoursAgo": 559, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1377, "symbol": "VEG2", "zh": "供應鏈消息：長蛇食品雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VegaFoods.", "sentiment": 1, "hoursAgo": 448, "source": "Pad Market Wire（模擬）"},
    {"id": 1379, "symbol": "PHO5", "zh": "分析師調升珊瑚中心目標價，理由是成本控制", "en": "Analysts raised PhoenixPort target on cost discipline.", "sentiment": -2, "hoursAgo": 611, "source": "模擬財經台"},
    {"id": 1380, "symbol": "THER", "zh": "超能獸角與OnyxSun簽署合作備忘錄", "en": "ThermoFin signed an MOU with OnyxSun.", "sentiment": -1, "hoursAgo": 361, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1382, "symbol": "LUN4", "zh": "市場傳言虎躍機器人評估併購BloomWorks（未證實）", "en": "Rumors say LunarRobotics is evaluating a deal with BloomWorks (unconfirmed).", "sentiment": 0, "hoursAgo": 123, "source": "模擬財經台"},
    {"id": 1383, "symbol": "LUN3", "zh": "虎躍系統上季營收優於模擬預期，毛利率改善", "en": "LunarSystems beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 310, "source": "Pad Market Wire（模擬）"},
    {"id": 1385, "symbol": "VEL9", "zh": "法人關注金色軟體現金流與市占率提升", "en": "Institutions focus on VelvetSoft cash flow and share gains.", "sentiment": 1, "hoursAgo": 562, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1386, "symbol": "AQUI", "zh": "船底山峰與BambooHub簽署合作備忘錄", "en": "AquilaSun signed an MOU with BambooHub.", "sentiment": 1, "hoursAgo": 408, "source": "模擬財經台"},
    {"id": 1387, "symbol": "HARB", "zh": "軌道科技在東京設立研發中心", "en": "HarborTek opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 313, "source": "模擬財經台"},
    {"id": 1388, "symbol": "ORC6", "zh": "供應鏈消息：雪松核心雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OrchidVector.", "sentiment": 0, "hoursAgo": 408, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1390, "symbol": "LUNA", "zh": "虎躍矩陣在台南設立研發中心", "en": "LunarCircuit opened an R&D center in Tainan.", "sentiment": 2, "hoursAgo": 82, "source": "Pad Market Wire（模擬）"},
    {"id": 1391, "symbol": "MAC3", "zh": "頂點光子發表新一代雲端平台，市場關注出貨進度", "en": "MacroAudio unveiled its next cloud platform; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 596, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1392, "symbol": "NEU3", "zh": "分析師調升水力核心目標價，理由是海外擴張", "en": "Analysts raised NeuroVector target on overseas expansion.", "sentiment": 0, "hoursAgo": 689, "source": "Pad Market Wire（模擬）"},
    {"id": 1393, "symbol": "LOT1", "zh": "像素工業董事會通過庫藏股計畫（模擬）", "en": "LotusIndustries board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 287, "source": "虛構交易所快訊"},
    {"id": 1394, "symbol": "GOL2", "zh": "雲端矩陣發表新一代健康穿戴裝置，市場關注出貨進度", "en": "GoldenCircuit unveiled its next health wearable; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 202, "source": "Pad Market Wire（模擬）"},
    {"id": 1395, "symbol": "THE2", "zh": "市場傳言超能珍珠評估併購BronzeOcean（未證實）", "en": "Rumors say ThermoShell is evaluating a deal with BronzeOcean (unconfirmed).", "sentiment": 1, "hoursAgo": 327, "source": "虛構交易所快訊"},
    {"id": 1396, "symbol": "ORB4", "zh": "供應鏈消息：龍騰動力資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OrbitDynamics.", "sentiment": 2, "hoursAgo": 143, "source": "模擬財經台"},
    {"id": 1397, "symbol": "DRI3", "zh": "地圖石英發布永續報告，碳排強度下降", "en": "DriftGarnet sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 270, "source": "Pad Market Wire（模擬）"},
    {"id": 1398, "symbol": "NEBU", "zh": "市場傳言港灣魚鰭評估併購PrimeAero（未證實）", "en": "Rumors say NebulaWing is evaluating a deal with PrimeAero (unconfirmed).", "sentiment": -2, "hoursAgo": 89, "source": "模擬財經台"},
    {"id": 1399, "symbol": "PRI1", "zh": "波動位元農業無人機需求強勁，產能利用率攀升", "en": "Demand for PrimePixel farm drone lifted utilization.", "sentiment": 1, "hoursAgo": 664, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1400, "symbol": "CED1", "zh": "供應鏈消息：靛藍食品光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CedarFoods.", "sentiment": 1, "hoursAgo": 244, "source": "虛構交易所快訊"},
    {"id": 1401, "symbol": "VEL8", "zh": "分析師調升矩尺港口目標價，理由是海外擴張", "en": "Analysts raised VelaGate target on overseas expansion.", "sentiment": -2, "hoursAgo": 93, "source": "Pad Market Wire（模擬）"},
    {"id": 1402, "symbol": "ATL1", "zh": "天鵝海洋上季營收優於模擬預期，毛利率改善", "en": "AtlasFarm beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 169, "source": "Pad Market Wire（模擬）"},
    {"id": 1403, "symbol": "ORC3", "zh": "雪松生物上季營收優於模擬預期，毛利率改善", "en": "OrchidBio beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 579, "source": "虛構交易所快訊"},
    {"id": 1404, "symbol": "ECOR", "zh": "法人關注光學機器人現金流與海外擴張", "en": "Institutions focus on EcoRobotics cash flow and overseas expansion.", "sentiment": -2, "hoursAgo": 43, "source": "模擬財經台"},
    {"id": 1405, "symbol": "PIX2", "zh": "水晶感知在台南設立研發中心", "en": "PixelMind opened an R&D center in Tainan.", "sentiment": -1, "hoursAgo": 60, "source": "虛構交易所快訊"},
    {"id": 1406, "symbol": "FORM", "zh": "巔峰像素宣布擴建新竹廠區，預計明年量產", "en": "FormoKernel will expand its Hsinchu facility for next-year production.", "sentiment": 1, "hoursAgo": 85, "source": "虛構交易所快訊"},
    {"id": 1407, "symbol": "MAPL", "zh": "琥珀心智高層異動，新任產品長上任", "en": "MapleForge named a new CPO.", "sentiment": 2, "hoursAgo": 505, "source": "Pad Market Wire（模擬）"},
    {"id": 1409, "symbol": "ECOL", "zh": "光學翅膀發布永續報告，碳排強度下降", "en": "EcoLeaf sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 408, "source": "模擬財經台"},
    {"id": 1410, "symbol": "VEL6", "zh": "矩尺鱗片上季營收優於模擬預期，毛利率改善", "en": "VelaHorn beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 25, "source": "Pad Market Wire（模擬）"},
    {"id": 1411, "symbol": "DRI1", "zh": "地圖系統在桃園設立研發中心", "en": "DriftSystems opened an R&D center in Taoyuan.", "sentiment": 0, "hoursAgo": 353, "source": "Pad Market Wire（模擬）"},
    {"id": 1412, "symbol": "BAM1", "zh": "瑪瑙網路智慧感測器需求強勁，產能利用率攀升", "en": "Demand for BambooNetworks smart sensor lifted utilization.", "sentiment": -1, "hoursAgo": 456, "source": "虛構交易所快訊"},
    {"id": 1414, "symbol": "MAPL", "zh": "法人關注琥珀心智現金流與需求復甦", "en": "Institutions focus on MapleForge cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 195, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1415, "symbol": "DOR1", "zh": "網罟月亮高層異動，新任技術長上任", "en": "DoradoStar named a new CTO.", "sentiment": -1, "hoursAgo": 455, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1416, "symbol": "PUL5", "zh": "綻放天空發布永續報告，碳排強度下降", "en": "PulseOcean sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 425, "source": "模擬財經台"},
    {"id": 1417, "symbol": "PULS", "zh": "綻放中心發布永續報告，碳排強度下降", "en": "PulsePort sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 169, "source": "Pad Market Wire（模擬）"},
    {"id": 1418, "symbol": "WHI1", "zh": "分析師調升太平洋湖泊目標價，理由是需求復甦", "en": "Analysts raised WhiskyRiver target on recovering demand.", "sentiment": 1, "hoursAgo": 270, "source": "模擬財經台"},
    {"id": 1419, "symbol": "LUN2", "zh": "供應鏈消息：虎躍網路電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LunarNetworks.", "sentiment": -2, "hoursAgo": 351, "source": "模擬財經台"},
    {"id": 1420, "symbol": "ORC4", "zh": "雪松石材上季營收優於模擬預期，毛利率改善", "en": "OrchidIsle beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 633, "source": "模擬財經台"},
    {"id": 1421, "symbol": "LYN3", "zh": "山案巢穴農業無人機需求強勁，產能利用率攀升", "en": "Demand for LynxHub farm drone lifted utilization.", "sentiment": 0, "hoursAgo": 463, "source": "模擬財經台"},
    {"id": 1422, "symbol": "SCA1", "zh": "鋼鐵動力推出訂閱服務，瞄準教育市場", "en": "ScarletDynamics launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 484, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1423, "symbol": "ATL2", "zh": "天鵝遊戲上季營收優於模擬預期，毛利率改善", "en": "AtlasGames beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 112, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1424, "symbol": "NOV2", "zh": "法人關注新星板岩現金流與需求復甦", "en": "Institutions focus on NovaFlint cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 4, "source": "Pad Market Wire（模擬）"},
    {"id": 1425, "symbol": "APEX", "zh": "脈衝健康董事會通過庫藏股計畫（模擬）", "en": "ApexHealth board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 56, "source": "虛構交易所快訊"},
    {"id": 1426, "symbol": "WAVE", "zh": "市場傳言鍛造港口評估併購CedarQuartz（未證實）", "en": "Rumors say WaveGate is evaluating a deal with CedarQuartz (unconfirmed).", "sentiment": -2, "hoursAgo": 597, "source": "虛構交易所快訊"},
    {"id": 1427, "symbol": "HYPE", "zh": "市場傳言核心大理評估併購SilverMoon（未證實）", "en": "Rumors say HyperSlate is evaluating a deal with SilverMoon (unconfirmed).", "sentiment": -2, "hoursAgo": 298, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1428, "symbol": "PHOE", "zh": "珊瑚門戶高層異動，新任產品長上任", "en": "PhoenixBridge named a new CPO.", "sentiment": 0, "hoursAgo": 445, "source": "虛構交易所快訊"},
    {"id": 1429, "symbol": "NORM", "zh": "躍升星辰宣布擴建新竹廠區，預計明年量產", "en": "NormaSky will expand its Hsinchu facility for next-year production.", "sentiment": 0, "hoursAgo": 375, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1430, "symbol": "WAVE", "zh": "鍛造港口健康穿戴裝置需求強勁，產能利用率攀升", "en": "Demand for WaveGate health wearable lifted utilization.", "sentiment": -1, "hoursAgo": 436, "source": "虛構交易所快訊"},
    {"id": 1431, "symbol": "SPA1", "zh": "分析師調升探索門戶目標價，理由是成本控制", "en": "Analysts raised SparkBridge target on cost discipline.", "sentiment": 1, "hoursAgo": 580, "source": "虛構交易所快訊"},
    {"id": 1432, "symbol": "BAMB", "zh": "瑪瑙巢穴新產品通過IATF 16949認證", "en": "BambooHub product passed ISO 27001 certification.", "sentiment": 2, "hoursAgo": 8, "source": "模擬財經台"},
    {"id": 1433, "symbol": "VEL6", "zh": "矩尺鱗片發表新一代電動載具，市場關注出貨進度", "en": "VelaHorn unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 201, "source": "Pad Market Wire（模擬）"},
    {"id": 1434, "symbol": "GOL1", "zh": "法人關注雲端島嶼現金流與成本控制", "en": "Institutions focus on GoldenBay cash flow and cost discipline.", "sentiment": -1, "hoursAgo": 160, "source": "虛構交易所快訊"},
    {"id": 1435, "symbol": "QUES", "zh": "獵戶食品推出訂閱服務，瞄準企業市場", "en": "QuestFoods launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 157, "source": "Pad Market Wire（模擬）"},
    {"id": 1436, "symbol": "QUE1", "zh": "獵戶光子量子模組需求強勁，產能利用率攀升", "en": "Demand for QuestAudio quantum module lifted utilization.", "sentiment": 1, "hoursAgo": 678, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1437, "symbol": "NEB1", "zh": "港灣月亮發布永續報告，碳排強度下降", "en": "NebulaStar sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 287, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1438, "symbol": "MAC1", "zh": "頂點系統發布永續報告，碳排強度下降", "en": "MacroSystems sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 22, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1439, "symbol": "COR3", "zh": "絲絨太陽董事會通過庫藏股計畫（模擬）", "en": "CoralMoon board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 211, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1440, "symbol": "CYG2", "zh": "烏鴉石英光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for CygnusGarnet optical lens lifted utilization.", "sentiment": -2, "hoursAgo": 204, "source": "模擬財經台"},
    {"id": 1442, "symbol": "LOT3", "zh": "法人關注像素紅寶現金流與需求復甦", "en": "Institutions focus on LotusPearl cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 185, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1443, "symbol": "CEDA", "zh": "供應鏈消息：靛藍燧石量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CedarQuartz.", "sentiment": 1, "hoursAgo": 216, "source": "Pad Market Wire（模擬）"},
    {"id": 1445, "symbol": "CORE", "zh": "分析師調升火花音訊目標價，理由是新產品週期", "en": "Analysts raised CoreVision target on a new product cycle.", "sentiment": -2, "hoursAgo": 243, "source": "Pad Market Wire（模擬）"},
    {"id": 1446, "symbol": "OPT2", "zh": "極致生物宣布擴建台中廠區，預計明年量產", "en": "OptiBio will expand its Taichung facility for next-year production.", "sentiment": 2, "hoursAgo": 118, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1447, "symbol": "AMBE", "zh": "銀色食品在東京設立研發中心", "en": "AmberFoods opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 397, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1448, "symbol": "QUAN", "zh": "星雲生物宣布擴建奧斯汀廠區，預計明年量產", "en": "QuantumBio will expand its Austin facility for next-year production.", "sentiment": -2, "hoursAgo": 581, "source": "模擬財經台"},
    {"id": 1449, "symbol": "DRA1", "zh": "竹林音訊遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for DragonVision game engine lifted utilization.", "sentiment": -2, "hoursAgo": 543, "source": "虛構交易所快訊"},
    {"id": 1450, "symbol": "VEG1", "zh": "長蛇智造電動載具需求強勁，產能利用率攀升", "en": "Demand for VegaGranite electric vehicle lifted utilization.", "sentiment": -2, "hoursAgo": 543, "source": "Pad Market Wire（模擬）"},
    {"id": 1451, "symbol": "ECH1", "zh": "月光晶片發表新一代量子模組，市場關注出貨進度", "en": "EchoByte unveiled its next quantum module; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 637, "source": "虛構交易所快訊"},
    {"id": 1452, "symbol": "TIG1", "zh": "楓葉河流與GoldenCircuit簽署合作備忘錄", "en": "TigerPeak signed an MOU with GoldenCircuit.", "sentiment": 0, "hoursAgo": 672, "source": "Pad Market Wire（模擬）"},
    {"id": 1453, "symbol": "ORB1", "zh": "龍騰河流新產品通過ISO 27001認證", "en": "OrbitPeak product passed UL certification.", "sentiment": 0, "hoursAgo": 386, "source": "Pad Market Wire（模擬）"},
    {"id": 1454, "symbol": "SUM1", "zh": "太陽能源遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for SummitEnergy game engine lifted utilization.", "sentiment": 0, "hoursAgo": 718, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1455, "symbol": "FOR1", "zh": "巔峰巢穴高層異動，新任營運長上任", "en": "FormoHub named a new COO.", "sentiment": -2, "hoursAgo": 307, "source": "虛構交易所快訊"},
    {"id": 1457, "symbol": "WHI2", "zh": "太平洋翅膀董事會通過庫藏股計畫（模擬）", "en": "WhiskyLeaf board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 529, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1458, "symbol": "MICR", "zh": "法人關注首選遊戲現金流與需求復甦", "en": "Institutions focus on MicroGames cash flow and recovering demand.", "sentiment": -1, "hoursAgo": 404, "source": "Pad Market Wire（模擬）"},
    {"id": 1459, "symbol": "FORG", "zh": "織女細胞上季營收優於模擬預期，毛利率改善", "en": "ForgeChip beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 146, "source": "虛構交易所快訊"},
    {"id": 1460, "symbol": "VEL8", "zh": "矩尺港口在奧斯汀設立研發中心", "en": "VelaGate opened an R&D center in Austin.", "sentiment": -1, "hoursAgo": 237, "source": "Pad Market Wire（模擬）"},
    {"id": 1461, "symbol": "THE1", "zh": "供應鏈消息：超能黃玉健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ThermoOpal.", "sentiment": -1, "hoursAgo": 616, "source": "虛構交易所快訊"},
    {"id": 1463, "symbol": "SUM2", "zh": "分析師調升太陽基因目標價，理由是需求復甦", "en": "Analysts raised SummitCell target on recovering demand.", "sentiment": 0, "hoursAgo": 8, "source": "Pad Market Wire（模擬）"},
    {"id": 1464, "symbol": "LUN6", "zh": "虎躍湖泊推出訂閱服務，瞄準企業市場", "en": "LunarRiver launched a subscription aimed at enterprise customers.", "sentiment": -2, "hoursAgo": 118, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1465, "symbol": "HYP1", "zh": "核心核心高層異動，新任產品長上任", "en": "HyperVector named a new CPO.", "sentiment": 0, "hoursAgo": 28, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1466, "symbol": "DRA3", "zh": "竹林光子董事會通過庫藏股計畫（模擬）", "en": "DragonAudio board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 475, "source": "虛構交易所快訊"},
    {"id": 1468, "symbol": "AQU4", "zh": "船底核心健康穿戴裝置需求強勁，產能利用率攀升", "en": "Demand for AquilaVector health wearable lifted utilization.", "sentiment": 0, "hoursAgo": 597, "source": "模擬財經台"},
    {"id": 1469, "symbol": "LUNA", "zh": "市場傳言虎躍矩陣評估併購VelaVision（未證實）", "en": "Rumors say LunarCircuit is evaluating a deal with VelaVision (unconfirmed).", "sentiment": -1, "hoursAgo": 325, "source": "Pad Market Wire（模擬）"},
    {"id": 1471, "symbol": "KAVA", "zh": "寶島鍛造與BloomWorks簽署合作備忘錄", "en": "KavaNest signed an MOU with BloomWorks.", "sentiment": -1, "hoursAgo": 562, "source": "虛構交易所快訊"},
    {"id": 1472, "symbol": "SUM1", "zh": "法人關注太陽能源現金流與需求復甦", "en": "Institutions focus on SummitEnergy cash flow and recovering demand.", "sentiment": 0, "hoursAgo": 553, "source": "Pad Market Wire（模擬）"},
    {"id": 1473, "symbol": "FORM", "zh": "供應鏈消息：巔峰像素雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for FormoKernel.", "sentiment": 0, "hoursAgo": 624, "source": "模擬財經台"},
    {"id": 1474, "symbol": "PACI", "zh": "供應鏈消息：極光湖泊量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PacificRiver.", "sentiment": -1, "hoursAgo": 23, "source": "虛構交易所快訊"},
    {"id": 1475, "symbol": "AMBE", "zh": "銀色食品發布永續報告，碳排強度下降", "en": "AmberFoods sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 443, "source": "模擬財經台"},
    {"id": 1476, "symbol": "DOR2", "zh": "供應鏈消息：網罟軟體農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for DoradoSoft.", "sentiment": -2, "hoursAgo": 143, "source": "Pad Market Wire（模擬）"},
    {"id": 1477, "symbol": "WHI2", "zh": "太平洋翅膀高層異動，新任技術長上任", "en": "WhiskyLeaf named a new CTO.", "sentiment": 0, "hoursAgo": 6, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1478, "symbol": "NOR1", "zh": "分析師調升躍升系統目標價，理由是成本控制", "en": "Analysts raised NormaSystems target on cost discipline.", "sentiment": 0, "hoursAgo": 528, "source": "Pad Market Wire（模擬）"},
    {"id": 1479, "symbol": "ATL2", "zh": "天鵝遊戲發布永續報告，碳排強度下降", "en": "AtlasGames sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 50, "source": "模擬財經台"},
    {"id": 1480, "symbol": "LUN2", "zh": "虎躍網路在台南設立研發中心", "en": "LunarNetworks opened an R&D center in Tainan.", "sentiment": 0, "hoursAgo": 105, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1481, "symbol": "PIX2", "zh": "供應鏈消息：水晶感知機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PixelMind.", "sentiment": 1, "hoursAgo": 512, "source": "模擬財經台"},
    {"id": 1482, "symbol": "AMBE", "zh": "銀色食品在奧斯汀設立研發中心", "en": "AmberFoods opened an R&D center in Austin.", "sentiment": 0, "hoursAgo": 625, "source": "虛構交易所快訊"},
    {"id": 1483, "symbol": "HYD1", "zh": "巨觀鍛造推出訂閱服務，瞄準醫療市場", "en": "HydroNest launched a subscription aimed at healthcare customers.", "sentiment": 0, "hoursAgo": 454, "source": "模擬財經台"},
    {"id": 1484, "symbol": "SCAR", "zh": "鋼鐵翅膀宣布擴建新加坡廠區，預計明年量產", "en": "ScarletLeaf will expand its Singapore facility for next-year production.", "sentiment": 0, "hoursAgo": 552, "source": "模擬財經台"},
    {"id": 1485, "symbol": "HAR1", "zh": "軌道電路高層異動，新任產品長上任", "en": "HarborPhoton named a new CPO.", "sentiment": 0, "hoursAgo": 595, "source": "Pad Market Wire（模擬）"},
    {"id": 1486, "symbol": "FOR1", "zh": "法人關注巔峰巢穴現金流與市占率提升", "en": "Institutions focus on FormoHub cash flow and share gains.", "sentiment": 1, "hoursAgo": 234, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1487, "symbol": "LYRA", "zh": "供應鏈消息：孔雀機器人健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LyraRobotics.", "sentiment": -2, "hoursAgo": 670, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1488, "symbol": "NEU3", "zh": "法人關注水力核心現金流與成本控制", "en": "Institutions focus on NeuroVector cash flow and cost discipline.", "sentiment": 2, "hoursAgo": 398, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1489, "symbol": "SUM1", "zh": "太陽能源在台中設立研發中心", "en": "SummitEnergy opened an R&D center in Taichung.", "sentiment": 1, "hoursAgo": 361, "source": "虛構交易所快訊"},
    {"id": 1490, "symbol": "CORE", "zh": "火花音訊推出訂閱服務，瞄準消費者市場", "en": "CoreVision launched a subscription aimed at consumer customers.", "sentiment": 0, "hoursAgo": 162, "source": "Pad Market Wire（模擬）"},
    {"id": 1491, "symbol": "PAV1", "zh": "供應鏈消息：船帆橋樑光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PavoLink.", "sentiment": 2, "hoursAgo": 688, "source": "虛構交易所快訊"},
    {"id": 1492, "symbol": "ORB2", "zh": "龍騰獸角推出訂閱服務，瞄準企業市場", "en": "OrbitFin launched a subscription aimed at enterprise customers.", "sentiment": 2, "hoursAgo": 171, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1493, "symbol": "LOT3", "zh": "像素紅寶新產品通過UL認證", "en": "LotusPearl product passed FCC certification.", "sentiment": 1, "hoursAgo": 471, "source": "虛構交易所快訊"},
    {"id": 1494, "symbol": "MAPL", "zh": "琥珀心智推出訂閱服務，瞄準醫療市場", "en": "MapleForge launched a subscription aimed at healthcare customers.", "sentiment": 1, "hoursAgo": 338, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1495, "symbol": "AQU6", "zh": "供應鏈消息：船底感知加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AquilaMind.", "sentiment": 1, "hoursAgo": 689, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1497, "symbol": "ORB1", "zh": "供應鏈消息：龍騰河流加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for OrbitPeak.", "sentiment": 0, "hoursAgo": 529, "source": "模擬財經台"},
    {"id": 1498, "symbol": "PUL4", "zh": "分析師調升綻放巢穴目標價，理由是海外擴張", "en": "Analysts raised PulseHub target on overseas expansion.", "sentiment": -2, "hoursAgo": 614, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1499, "symbol": "CAR1", "zh": "繪架音訊新產品通過FCC認證", "en": "CarinaVision product passed ISO 9001 certification.", "sentiment": -1, "hoursAgo": 395, "source": "虛構交易所快訊"},
    {"id": 1500, "symbol": "ECOL", "zh": "市場傳言光學翅膀評估併購MapleMind（未證實）", "en": "Rumors say EcoLeaf is evaluating a deal with MapleMind (unconfirmed).", "sentiment": 0, "hoursAgo": 273, "source": "Pad Market Wire（模擬）"},
    {"id": 1501, "symbol": "KAV2", "zh": "供應鏈消息：寶島實驗室農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for KavaLabs.", "sentiment": -1, "hoursAgo": 681, "source": "Pad Market Wire（模擬）"},
    {"id": 1502, "symbol": "AQU5", "zh": "船底電路推出訂閱服務，瞄準教育市場", "en": "AquilaPhoton launched a subscription aimed at education customers.", "sentiment": 0, "hoursAgo": 417, "source": "Pad Market Wire（模擬）"},
    {"id": 1504, "symbol": "ORI3", "zh": "天鷹木材高層異動，新任產品長上任", "en": "OrionStone named a new CPO.", "sentiment": 0, "hoursAgo": 181, "source": "虛構交易所快訊"},
    {"id": 1505, "symbol": "FOR5", "zh": "巔峰大理董事會通過庫藏股計畫（模擬）", "en": "FormoSlate board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 616, "source": "Pad Market Wire（模擬）"},
    {"id": 1506, "symbol": "CYG2", "zh": "烏鴉石英農業無人機需求強勁，產能利用率攀升", "en": "Demand for CygnusGarnet farm drone lifted utilization.", "sentiment": 0, "hoursAgo": 568, "source": "虛構交易所快訊"},
    {"id": 1507, "symbol": "RET1", "zh": "法人關注暮光科技現金流與訂閱收入成長", "en": "Institutions focus on ReticulumTek cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 148, "source": "模擬財經台"},
    {"id": 1509, "symbol": "HYD3", "zh": "天貓木材電池模組需求強勁，產能利用率攀升", "en": "Demand for HydraStone battery module lifted utilization.", "sentiment": 2, "hoursAgo": 532, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1510, "symbol": "CORE", "zh": "火花音訊上季營收優於模擬預期，毛利率改善", "en": "CoreVision beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 227, "source": "模擬財經台"},
    {"id": 1511, "symbol": "GOL2", "zh": "雲端矩陣上季營收優於模擬預期，毛利率改善", "en": "GoldenCircuit beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 356, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1512, "symbol": "THE3", "zh": "超能石材宣布擴建高雄廠區，預計明年量產", "en": "ThermoIsle will expand its Kaohsiung facility for next-year production.", "sentiment": 1, "hoursAgo": 23, "source": "虛構交易所快訊"},
    {"id": 1513, "symbol": "VEL3", "zh": "金色板岩宣布擴建台中廠區，預計明年量產", "en": "VelvetFlint will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 310, "source": "Pad Market Wire（模擬）"},
    {"id": 1514, "symbol": "QUAN", "zh": "星雲生物董事會通過庫藏股計畫（模擬）", "en": "QuantumBio board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 712, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1515, "symbol": "LYN2", "zh": "山案電路高層異動，新任營運長上任", "en": "LynxPhoton named a new COO.", "sentiment": 1, "hoursAgo": 59, "source": "模擬財經台"},
    {"id": 1516, "symbol": "PUL1", "zh": "分析師調升綻放紅寶目標價，理由是海外擴張", "en": "Analysts raised PulsePearl target on overseas expansion.", "sentiment": 2, "hoursAgo": 177, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1517, "symbol": "SUM4", "zh": "法人關注太陽木材現金流與需求復甦", "en": "Institutions focus on SummitStone cash flow and recovering demand.", "sentiment": 2, "hoursAgo": 30, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1518, "symbol": "CYG2", "zh": "分析師調升烏鴉石英目標價，理由是訂閱收入成長", "en": "Analysts raised CygnusGarnet target on subscription growth.", "sentiment": 0, "hoursAgo": 210, "source": "Pad Market Wire（模擬）"},
    {"id": 1519, "symbol": "ORI2", "zh": "天鷹生物宣布擴建台中廠區，預計明年量產", "en": "OrionBio will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 153, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1520, "symbol": "NEB1", "zh": "港灣月亮推出訂閱服務，瞄準企業市場", "en": "NebulaStar launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 491, "source": "Pad Market Wire（模擬）"},
    {"id": 1521, "symbol": "LOT1", "zh": "像素工業上季營收優於模擬預期，毛利率改善", "en": "LotusIndustries beat simulated revenue estimates as margins improved.", "sentiment": -1, "hoursAgo": 518, "source": "模擬財經台"},
    {"id": 1522, "symbol": "PHO5", "zh": "珊瑚中心高層異動，新任財務長上任", "en": "PhoenixPort named a new CFO.", "sentiment": -1, "hoursAgo": 58, "source": "Pad Market Wire（模擬）"},
    {"id": 1523, "symbol": "THER", "zh": "超能獸角推出訂閱服務，瞄準消費者市場", "en": "ThermoFin launched a subscription aimed at consumer customers.", "sentiment": 1, "hoursAgo": 547, "source": "模擬財經台"},
    {"id": 1524, "symbol": "MACR", "zh": "頂點島嶼高層異動，新任財務長上任", "en": "MacroBay named a new CFO.", "sentiment": -2, "hoursAgo": 671, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1526, "symbol": "GOL1", "zh": "雲端島嶼在新竹設立研發中心", "en": "GoldenBay opened an R&D center in Hsinchu.", "sentiment": 0, "hoursAgo": 556, "source": "Pad Market Wire（模擬）"},
    {"id": 1527, "symbol": "AQU5", "zh": "分析師調升船底電路目標價，理由是成本控制", "en": "Analysts raised AquilaPhoton target on cost discipline.", "sentiment": -1, "hoursAgo": 434, "source": "虛構交易所快訊"},
    {"id": 1528, "symbol": "MAP1", "zh": "琥珀感知加速晶片需求強勁，產能利用率攀升", "en": "Demand for MapleMind accelerator chip lifted utilization.", "sentiment": 1, "hoursAgo": 248, "source": "模擬財經台"},
    {"id": 1529, "symbol": "TIG1", "zh": "楓葉河流與VelaWood簽署合作備忘錄", "en": "TigerPeak signed an MOU with VelaWood.", "sentiment": 0, "hoursAgo": 120, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1530, "symbol": "PRIM", "zh": "波動橋樑在新加坡設立研發中心", "en": "PrimeLink opened an R&D center in Singapore.", "sentiment": 0, "hoursAgo": 433, "source": "虛構交易所快訊"},
    {"id": 1531, "symbol": "CRY1", "zh": "蘭花星辰推出訂閱服務，瞄準教育市場", "en": "CrystalSky launched a subscription aimed at education customers.", "sentiment": 0, "hoursAgo": 303, "source": "虛構交易所快訊"},
    {"id": 1532, "symbol": "COB1", "zh": "高峰花崗發表新一代資安套件，市場關注出貨進度", "en": "CobaltMarble unveiled its next security suite; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 485, "source": "虛構交易所快訊"},
    {"id": 1533, "symbol": "VEGA", "zh": "長蛇農場新產品通過UL認證", "en": "VegaGene product passed ISO 27001 certification.", "sentiment": 2, "hoursAgo": 313, "source": "Pad Market Wire（模擬）"},
    {"id": 1534, "symbol": "AST2", "zh": "市場傳言太空雲端評估併購WhiskyIsle（未證實）", "en": "Rumors say AstraCloud is evaluating a deal with WhiskyIsle (unconfirmed).", "sentiment": 1, "hoursAgo": 2, "source": "Pad Market Wire（模擬）"},
    {"id": 1535, "symbol": "ATL1", "zh": "天鵝海洋發布永續報告，碳排強度下降", "en": "AtlasFarm sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 221, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1536, "symbol": "BLO1", "zh": "法人關注天琴工坊現金流與海外擴張", "en": "Institutions focus on BloomWorks cash flow and overseas expansion.", "sentiment": 2, "hoursAgo": 432, "source": "模擬財經台"},
    {"id": 1537, "symbol": "LYR1", "zh": "孔雀科技上季營收優於模擬預期，毛利率改善", "en": "LyraTek beat simulated revenue estimates as margins improved.", "sentiment": 2, "hoursAgo": 593, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1538, "symbol": "DRAG", "zh": "竹林獸角發表新一代雲端平台，市場關注出貨進度", "en": "DragonFin unveiled its next cloud platform; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 707, "source": "虛構交易所快訊"},
    {"id": 1539, "symbol": "VEL2", "zh": "金色位元與LunarHealth簽署合作備忘錄", "en": "VelvetPixel signed an MOU with LunarHealth.", "sentiment": -1, "hoursAgo": 387, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1540, "symbol": "DOR2", "zh": "網罟軟體發布永續報告，碳排強度下降", "en": "DoradoSoft sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 156, "source": "Pad Market Wire（模擬）"},
    {"id": 1541, "symbol": "APE1", "zh": "市場傳言脈衝農場評估併購OnyxSun（未證實）", "en": "Rumors say ApexGene is evaluating a deal with OnyxSun (unconfirmed).", "sentiment": -2, "hoursAgo": 105, "source": "模擬財經台"},
    {"id": 1545, "symbol": "SUMM", "zh": "太陽中心光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for SummitPort optical lens lifted utilization.", "sentiment": 2, "hoursAgo": 435, "source": "Pad Market Wire（模擬）"},
    {"id": 1546, "symbol": "VEL5", "zh": "金色海灣與DragonFin簽署合作備忘錄", "en": "VelvetLake signed an MOU with DragonFin.", "sentiment": -1, "hoursAgo": 362, "source": "虛構交易所快訊"},
    {"id": 1547, "symbol": "CYGN", "zh": "烏鴉農場雲端平台需求強勁，產能利用率攀升", "en": "Demand for CygnusGene cloud platform lifted utilization.", "sentiment": 2, "hoursAgo": 502, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1548, "symbol": "AQU5", "zh": "船底電路董事會通過庫藏股計畫（模擬）", "en": "AquilaPhoton board approved a simulated buyback plan.", "sentiment": -2, "hoursAgo": 20, "source": "模擬財經台"},
    {"id": 1549, "symbol": "LYRA", "zh": "孔雀機器人與WhiskyLeaf簽署合作備忘錄", "en": "LyraRobotics signed an MOU with WhiskyLeaf.", "sentiment": -1, "hoursAgo": 101, "source": "模擬財經台"},
    {"id": 1550, "symbol": "WHI1", "zh": "太平洋湖泊在高雄設立研發中心", "en": "WhiskyRiver opened an R&D center in Kaohsiung.", "sentiment": -1, "hoursAgo": 191, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1551, "symbol": "PRI1", "zh": "市場傳言波動位元評估併購NeuroGene（未證實）", "en": "Rumors say PrimePixel is evaluating a deal with NeuroGene (unconfirmed).", "sentiment": -2, "hoursAgo": 309, "source": "Pad Market Wire（模擬）"},
    {"id": 1552, "symbol": "ORC4", "zh": "雪松石材發表新一代光學鏡頭，市場關注出貨進度", "en": "OrchidIsle unveiled its next optical lens; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 13, "source": "虛構交易所快訊"},
    {"id": 1553, "symbol": "BIOS", "zh": "熱力山峰在桃園設立研發中心", "en": "BioSun opened an R&D center in Taoyuan.", "sentiment": 0, "hoursAgo": 532, "source": "Pad Market Wire（模擬）"},
    {"id": 1554, "symbol": "DOR1", "zh": "網罟月亮新產品通過CE認證", "en": "DoradoStar product passed FCC certification.", "sentiment": -1, "hoursAgo": 316, "source": "Pad Market Wire（模擬）"},
    {"id": 1555, "symbol": "SIL1", "zh": "數據貝殼推出訂閱服務，瞄準消費者市場", "en": "SilverScale launched a subscription aimed at consumer customers.", "sentiment": 0, "hoursAgo": 611, "source": "模擬財經台"},
    {"id": 1556, "symbol": "CYG1", "zh": "烏鴉海灣高層異動，新任技術長上任", "en": "CygnusLake named a new CTO.", "sentiment": 1, "hoursAgo": 720, "source": "模擬財經台"},
    {"id": 1557, "symbol": "DRA3", "zh": "竹林光子在台中設立研發中心", "en": "DragonAudio opened an R&D center in Taichung.", "sentiment": -2, "hoursAgo": 603, "source": "Pad Market Wire（模擬）"},
    {"id": 1558, "symbol": "ECH1", "zh": "月光晶片宣布擴建桃園廠區，預計明年量產", "en": "EchoByte will expand its Taoyuan facility for next-year production.", "sentiment": 1, "hoursAgo": 459, "source": "Pad Market Wire（模擬）"},
    {"id": 1559, "symbol": "PHO2", "zh": "供應鏈消息：珊瑚機器人健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PhoenixRobotics.", "sentiment": 1, "hoursAgo": 520, "source": "虛構交易所快訊"},
    {"id": 1561, "symbol": "ORI4", "zh": "天鷹汽車資安套件需求強勁，產能利用率攀升", "en": "Demand for OrionMotors security suite lifted utilization.", "sentiment": 0, "hoursAgo": 648, "source": "虛構交易所快訊"},
    {"id": 1562, "symbol": "AQU2", "zh": "船底能源新產品通過UL認證", "en": "AquilaEnergy product passed FCC certification.", "sentiment": 0, "hoursAgo": 239, "source": "Pad Market Wire（模擬）"},
    {"id": 1563, "symbol": "CYG2", "zh": "市場傳言烏鴉石英評估併購CrystalVector（未證實）", "en": "Rumors say CygnusGarnet is evaluating a deal with CrystalVector (unconfirmed).", "sentiment": 2, "hoursAgo": 509, "source": "Pad Market Wire（模擬）"},
    {"id": 1564, "symbol": "AURO", "zh": "分析師調升蓮花花崗目標價，理由是需求復甦", "en": "Analysts raised AuroraMarble target on recovering demand.", "sentiment": 2, "hoursAgo": 18, "source": "Pad Market Wire（模擬）"},
    {"id": 1565, "symbol": "VEG2", "zh": "供應鏈消息：長蛇食品智慧感測器訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VegaFoods.", "sentiment": 1, "hoursAgo": 376, "source": "虛構交易所快訊"},
    {"id": 1566, "symbol": "COR3", "zh": "絲絨太陽高層異動，新任技術長上任", "en": "CoralMoon named a new CTO.", "sentiment": -2, "hoursAgo": 357, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1567, "symbol": "PHO5", "zh": "法人關注珊瑚中心現金流與市占率提升", "en": "Institutions focus on PhoenixPort cash flow and share gains.", "sentiment": -2, "hoursAgo": 442, "source": "模擬財經台"},
    {"id": 1568, "symbol": "PIC1", "zh": "晨曦獸角推出訂閱服務，瞄準教育市場", "en": "PictorFin launched a subscription aimed at education customers.", "sentiment": 0, "hoursAgo": 262, "source": "模擬財經台"},
    {"id": 1569, "symbol": "AQU4", "zh": "船底核心新產品通過UL認證", "en": "AquilaVector product passed FCC certification.", "sentiment": -2, "hoursAgo": 235, "source": "模擬財經台"},
    {"id": 1570, "symbol": "CED1", "zh": "靛藍食品發表新一代量子模組，市場關注出貨進度", "en": "CedarFoods unveiled its next quantum module; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 21, "source": "虛構交易所快訊"},
    {"id": 1571, "symbol": "QUAN", "zh": "分析師調升星雲生物目標價，理由是海外擴張", "en": "Analysts raised QuantumBio target on overseas expansion.", "sentiment": -2, "hoursAgo": 344, "source": "模擬財經台"},
    {"id": 1573, "symbol": "AST3", "zh": "太空系統發表新一代遊戲引擎，市場關注出貨進度", "en": "AstraSystems unveiled its next game engine; investors watch shipment pace.", "sentiment": -2, "hoursAgo": 7, "source": "虛構交易所快訊"},
    {"id": 1574, "symbol": "BLO2", "zh": "天琴遊戲宣布擴建高雄廠區，預計明年量產", "en": "BloomGames will expand its Kaohsiung facility for next-year production.", "sentiment": 2, "hoursAgo": 597, "source": "Pad Market Wire（模擬）"},
    {"id": 1575, "symbol": "OPT3", "zh": "極致紅寶宣布擴建奧斯汀廠區，預計明年量產", "en": "OptiPearl will expand its Austin facility for next-year production.", "sentiment": 1, "hoursAgo": 650, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1576, "symbol": "WAV2", "zh": "法人關注鍛造光子現金流與新產品週期", "en": "Institutions focus on WaveAudio cash flow and a new product cycle.", "sentiment": 1, "hoursAgo": 555, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1577, "symbol": "AST2", "zh": "法人關注太空雲端現金流與海外擴張", "en": "Institutions focus on AstraCloud cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 661, "source": "虛構交易所快訊"},
    {"id": 1578, "symbol": "PRI2", "zh": "波動航太推出訂閱服務，瞄準醫療市場", "en": "PrimeAero launched a subscription aimed at healthcare customers.", "sentiment": 1, "hoursAgo": 299, "source": "Pad Market Wire（模擬）"},
    {"id": 1579, "symbol": "AQU4", "zh": "船底核心董事會通過庫藏股計畫（模擬）", "en": "AquilaVector board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 558, "source": "虛構交易所快訊"},
    {"id": 1580, "symbol": "MAP2", "zh": "琥珀食品發表新一代電池模組，市場關注出貨進度", "en": "MapleFoods unveiled its next battery module; investors watch shipment pace.", "sentiment": 2, "hoursAgo": 264, "source": "虛構交易所快訊"},
    {"id": 1581, "symbol": "MAPL", "zh": "琥珀心智與WaveAudio簽署合作備忘錄", "en": "MapleForge signed an MOU with WaveAudio.", "sentiment": -1, "hoursAgo": 650, "source": "虛構交易所快訊"},
    {"id": 1582, "symbol": "SIL2", "zh": "市場傳言數據連結評估併購SilverScale（未證實）", "en": "Rumors say SilverWare is evaluating a deal with SilverScale (unconfirmed).", "sentiment": 1, "hoursAgo": 220, "source": "模擬財經台"},
    {"id": 1583, "symbol": "AQUI", "zh": "船底山峰新產品通過FCC認證", "en": "AquilaSun product passed FCC certification.", "sentiment": -1, "hoursAgo": 419, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1584, "symbol": "MEN4", "zh": "飛馳貝殼發表新一代資安套件，市場關注出貨進度", "en": "MensaScale unveiled its next security suite; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 7, "source": "虛構交易所快訊"},
    {"id": 1585, "symbol": "DRA3", "zh": "竹林光子宣布擴建奧斯汀廠區，預計明年量產", "en": "DragonAudio will expand its Austin facility for next-year production.", "sentiment": 1, "hoursAgo": 572, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1587, "symbol": "AQUI", "zh": "船底山峰與PixelPearl簽署合作備忘錄", "en": "AquilaSun signed an MOU with PixelPearl.", "sentiment": 0, "hoursAgo": 45, "source": "Pad Market Wire（模擬）"},
    {"id": 1588, "symbol": "CED1", "zh": "靛藍食品農業無人機需求強勁，產能利用率攀升", "en": "Demand for CedarFoods farm drone lifted utilization.", "sentiment": 1, "hoursAgo": 417, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1590, "symbol": "CYG3", "zh": "烏鴉海洋新產品通過ISO 27001認證", "en": "CygnusFarm product passed CE certification.", "sentiment": 0, "hoursAgo": 373, "source": "虛構交易所快訊"},
    {"id": 1592, "symbol": "THER", "zh": "超能獸角與CrystalGene簽署合作備忘錄", "en": "ThermoFin signed an MOU with CrystalGene.", "sentiment": 1, "hoursAgo": 698, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1593, "symbol": "VERT", "zh": "鈷藍核心發表新一代資安套件，市場關注出貨進度", "en": "VertexVector unveiled its next security suite; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 640, "source": "Pad Market Wire（模擬）"},
    {"id": 1594, "symbol": "COB1", "zh": "高峰花崗上季營收優於模擬預期，毛利率改善", "en": "CobaltMarble beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 520, "source": "虛構交易所快訊"},
    {"id": 1595, "symbol": "MEN2", "zh": "飛馳基因推出訂閱服務，瞄準企業市場", "en": "MensaCell launched a subscription aimed at enterprise customers.", "sentiment": 1, "hoursAgo": 349, "source": "模擬財經台"},
    {"id": 1596, "symbol": "PHO3", "zh": "分析師調升珊瑚實驗室目標價，理由是新產品週期", "en": "Analysts raised PhoenixLabs target on a new product cycle.", "sentiment": 0, "hoursAgo": 678, "source": "模擬財經台"},
    {"id": 1597, "symbol": "WHIS", "zh": "太平洋石材在台中設立研發中心", "en": "WhiskyIsle opened an R&D center in Taichung.", "sentiment": 2, "hoursAgo": 374, "source": "模擬財經台"},
    {"id": 1598, "symbol": "BIOF", "zh": "熱力板岩與NebulaWing簽署合作備忘錄", "en": "BioFlint signed an MOU with NebulaWing.", "sentiment": 1, "hoursAgo": 671, "source": "虛構交易所快訊"},
    {"id": 1599, "symbol": "ONYX", "zh": "緋紅晶片董事會通過庫藏股計畫（模擬）", "en": "OnyxByte board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 319, "source": "虛構交易所快訊"},
    {"id": 1600, "symbol": "NOV2", "zh": "供應鏈消息：新星板岩雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NovaFlint.", "sentiment": -2, "hoursAgo": 428, "source": "Pad Market Wire（模擬）"},
    {"id": 1601, "symbol": "COBA", "zh": "市場傳言高峰湖泊評估併購AstraCloud（未證實）", "en": "Rumors say CobaltRiver is evaluating a deal with AstraCloud (unconfirmed).", "sentiment": 0, "hoursAgo": 199, "source": "Pad Market Wire（模擬）"},
    {"id": 1602, "symbol": "LOTU", "zh": "像素天空發表新一代遊戲引擎，市場關注出貨進度", "en": "LotusOcean unveiled its next game engine; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 155, "source": "Pad Market Wire（模擬）"},
    {"id": 1603, "symbol": "VEL1", "zh": "金色石榴上季營收優於模擬預期，毛利率改善", "en": "VelvetTopaz beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 13, "source": "虛構交易所快訊"},
    {"id": 1604, "symbol": "LYN2", "zh": "市場傳言山案電路評估併購VegaGene（未證實）", "en": "Rumors say LynxPhoton is evaluating a deal with VegaGene (unconfirmed).", "sentiment": -1, "hoursAgo": 543, "source": "虛構交易所快訊"},
    {"id": 1605, "symbol": "LYN3", "zh": "法人關注山案巢穴現金流與成本控制", "en": "Institutions focus on LynxHub cash flow and cost discipline.", "sentiment": -2, "hoursAgo": 403, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1606, "symbol": "FOR1", "zh": "供應鏈消息：巔峰巢穴雲端平台訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for FormoHub.", "sentiment": -2, "hoursAgo": 295, "source": "虛構交易所快訊"},
    {"id": 1607, "symbol": "VEL3", "zh": "金色板岩在新加坡設立研發中心", "en": "VelvetFlint opened an R&D center in Singapore.", "sentiment": 2, "hoursAgo": 333, "source": "虛構交易所快訊"},
    {"id": 1608, "symbol": "CORV", "zh": "劍魚生物上季營收優於模擬預期，毛利率改善", "en": "CorvusBio beat simulated revenue estimates as margins improved.", "sentiment": 0, "hoursAgo": 60, "source": "Pad Market Wire（模擬）"},
    {"id": 1609, "symbol": "ORI3", "zh": "天鷹木材遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for OrionStone game engine lifted utilization.", "sentiment": 2, "hoursAgo": 116, "source": "Pad Market Wire（模擬）"},
    {"id": 1610, "symbol": "NEBU", "zh": "供應鏈消息：港灣魚鰭光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaWing.", "sentiment": 2, "hoursAgo": 189, "source": "Pad Market Wire（模擬）"},
    {"id": 1611, "symbol": "BAMB", "zh": "瑪瑙巢穴發布永續報告，碳排強度下降", "en": "BambooHub sustainability report shows lower carbon intensity.", "sentiment": -2, "hoursAgo": 321, "source": "Pad Market Wire（模擬）"},
    {"id": 1613, "symbol": "LYN2", "zh": "山案電路董事會通過庫藏股計畫（模擬）", "en": "LynxPhoton board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 405, "source": "Pad Market Wire（模擬）"},
    {"id": 1614, "symbol": "AST3", "zh": "太空系統宣布擴建台南廠區，預計明年量產", "en": "AstraSystems will expand its Tainan facility for next-year production.", "sentiment": 1, "hoursAgo": 63, "source": "Pad Market Wire（模擬）"},
    {"id": 1615, "symbol": "HAR2", "zh": "軌道天空新產品通過IATF 16949認證", "en": "HarborOcean product passed FCC certification.", "sentiment": -1, "hoursAgo": 71, "source": "模擬財經台"},
    {"id": 1616, "symbol": "PAV2", "zh": "船帆花崗董事會通過庫藏股計畫（模擬）", "en": "PavoMarble board approved a simulated buyback plan.", "sentiment": 1, "hoursAgo": 650, "source": "Pad Market Wire（模擬）"},
    {"id": 1617, "symbol": "VEL9", "zh": "金色軟體推出訂閱服務，瞄準中小企業市場", "en": "VelvetSoft launched a subscription aimed at SMB customers.", "sentiment": -1, "hoursAgo": 26, "source": "虛構交易所快訊"},
    {"id": 1618, "symbol": "ASTR", "zh": "法人關注太空石英現金流與海外擴張", "en": "Institutions focus on AstraGarnet cash flow and overseas expansion.", "sentiment": 1, "hoursAgo": 655, "source": "模擬財經台"},
    {"id": 1619, "symbol": "THER", "zh": "超能獸角量子模組需求強勁，產能利用率攀升", "en": "Demand for ThermoFin quantum module lifted utilization.", "sentiment": -2, "hoursAgo": 278, "source": "模擬財經台"},
    {"id": 1620, "symbol": "SPA1", "zh": "市場傳言探索門戶評估併購ForgeLake（未證實）", "en": "Rumors say SparkBridge is evaluating a deal with ForgeLake (unconfirmed).", "sentiment": -1, "hoursAgo": 89, "source": "模擬財經台"},
    {"id": 1621, "symbol": "DOR1", "zh": "法人關注網罟月亮現金流與訂閱收入成長", "en": "Institutions focus on DoradoStar cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 202, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1622, "symbol": "TIG1", "zh": "楓葉河流宣布擴建台中廠區，預計明年量產", "en": "TigerPeak will expand its Taichung facility for next-year production.", "sentiment": 0, "hoursAgo": 72, "source": "模擬財經台"},
    {"id": 1623, "symbol": "AMBE", "zh": "銀色食品與MapleForge簽署合作備忘錄", "en": "AmberFoods signed an MOU with MapleForge.", "sentiment": 0, "hoursAgo": 30, "source": "虛構交易所快訊"},
    {"id": 1625, "symbol": "NEU2", "zh": "水力農場高層異動，新任產品長上任", "en": "NeuroGene named a new CPO.", "sentiment": -2, "hoursAgo": 631, "source": "虛構交易所快訊"},
    {"id": 1626, "symbol": "LYN1", "zh": "供應鏈消息：山案矩陣機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LynxCircuit.", "sentiment": -1, "hoursAgo": 525, "source": "虛構交易所快訊"},
    {"id": 1627, "symbol": "CRY1", "zh": "供應鏈消息：蘭花星辰電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CrystalSky.", "sentiment": 0, "hoursAgo": 416, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1628, "symbol": "ORC3", "zh": "雪松生物在台中設立研發中心", "en": "OrchidBio opened an R&D center in Taichung.", "sentiment": 0, "hoursAgo": 96, "source": "虛構交易所快訊"},
    {"id": 1629, "symbol": "ECHO", "zh": "月光河流高層異動，新任產品長上任", "en": "EchoPeak named a new CPO.", "sentiment": 2, "hoursAgo": 572, "source": "模擬財經台"},
    {"id": 1630, "symbol": "LUN4", "zh": "虎躍機器人高層異動，新任產品長上任", "en": "LunarRobotics named a new CPO.", "sentiment": 2, "hoursAgo": 422, "source": "模擬財經台"},
    {"id": 1631, "symbol": "NEB6", "zh": "法人關注港灣紅寶現金流與海外擴張", "en": "Institutions focus on NebulaPearl cash flow and overseas expansion.", "sentiment": -1, "hoursAgo": 1, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1632, "symbol": "TIG1", "zh": "法人關注楓葉河流現金流與市占率提升", "en": "Institutions focus on TigerPeak cash flow and share gains.", "sentiment": -1, "hoursAgo": 695, "source": "模擬財經台"},
    {"id": 1633, "symbol": "BIOS", "zh": "熱力山峰農業無人機需求強勁，產能利用率攀升", "en": "Demand for BioSun farm drone lifted utilization.", "sentiment": -1, "hoursAgo": 304, "source": "虛構交易所快訊"},
    {"id": 1634, "symbol": "QUE2", "zh": "市場傳言獵戶汽車評估併購OrchidRiver（未證實）", "en": "Rumors say QuestMotors is evaluating a deal with OrchidRiver (unconfirmed).", "sentiment": 1, "hoursAgo": 232, "source": "模擬財經台"},
    {"id": 1636, "symbol": "LYRA", "zh": "孔雀機器人新產品通過CE認證", "en": "LyraRobotics product passed CE certification.", "sentiment": 1, "hoursAgo": 434, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1637, "symbol": "HYPE", "zh": "供應鏈消息：核心大理健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for HyperSlate.", "sentiment": -1, "hoursAgo": 154, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1638, "symbol": "NEU1", "zh": "水力黃玉宣布擴建奧斯汀廠區，預計明年量產", "en": "NeuroOpal will expand its Austin facility for next-year production.", "sentiment": -2, "hoursAgo": 296, "source": "Pad Market Wire（模擬）"},
    {"id": 1639, "symbol": "ASTR", "zh": "供應鏈消息：太空石英健康穿戴裝置訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for AstraGarnet.", "sentiment": 2, "hoursAgo": 191, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1641, "symbol": "FORG", "zh": "織女細胞發布永續報告，碳排強度下降", "en": "ForgeChip sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 495, "source": "虛構交易所快訊"},
    {"id": 1642, "symbol": "ORIO", "zh": "天鷹燧石與BloomCell簽署合作備忘錄", "en": "OrionQuartz signed an MOU with BloomCell.", "sentiment": -1, "hoursAgo": 660, "source": "Pad Market Wire（模擬）"},
    {"id": 1643, "symbol": "SUM4", "zh": "法人關注太陽木材現金流與市占率提升", "en": "Institutions focus on SummitStone cash flow and share gains.", "sentiment": 1, "hoursAgo": 115, "source": "虛構交易所快訊"},
    {"id": 1644, "symbol": "LOT2", "zh": "像素鱗片與NebulaEnergy簽署合作備忘錄", "en": "LotusHorn signed an MOU with NebulaEnergy.", "sentiment": -1, "hoursAgo": 400, "source": "Pad Market Wire（模擬）"},
    {"id": 1645, "symbol": "FLU1", "zh": "漂流核心上季營收優於模擬預期，毛利率改善", "en": "FluxVector beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 31, "source": "Pad Market Wire（模擬）"},
    {"id": 1646, "symbol": "SOLA", "zh": "鳳凰工業高層異動，新任財務長上任", "en": "SolarIndustries named a new CFO.", "sentiment": -2, "hoursAgo": 325, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1647, "symbol": "RETI", "zh": "供應鏈消息：暮光石榴光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ReticulumTopaz.", "sentiment": -1, "hoursAgo": 265, "source": "Pad Market Wire（模擬）"},
    {"id": 1648, "symbol": "NEUR", "zh": "法人關注水力葉片現金流與新產品週期", "en": "Institutions focus on NeuroWood cash flow and a new product cycle.", "sentiment": 0, "hoursAgo": 89, "source": "虛構交易所快訊"},
    {"id": 1649, "symbol": "MIC1", "zh": "市場傳言首選農場評估併購OnyxByte（未證實）", "en": "Rumors say MicroGene is evaluating a deal with OnyxByte (unconfirmed).", "sentiment": 0, "hoursAgo": 334, "source": "模擬財經台"},
    {"id": 1650, "symbol": "BRO1", "zh": "神經位元與OrionStone簽署合作備忘錄", "en": "BronzePixel signed an MOU with OrionStone.", "sentiment": -1, "hoursAgo": 458, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1651, "symbol": "WAVE", "zh": "鍛造港口發表新一代加速晶片，市場關注出貨進度", "en": "WaveGate unveiled its next accelerator chip; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 595, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1652, "symbol": "LUN2", "zh": "虎躍網路高層異動，新任產品長上任", "en": "LunarNetworks named a new CPO.", "sentiment": 0, "hoursAgo": 26, "source": "虛構交易所快訊"},
    {"id": 1653, "symbol": "LYN3", "zh": "山案巢穴宣布擴建高雄廠區，預計明年量產", "en": "LynxHub will expand its Kaohsiung facility for next-year production.", "sentiment": 0, "hoursAgo": 575, "source": "模擬財經台"},
    {"id": 1654, "symbol": "LYNX", "zh": "山案橋樑董事會通過庫藏股計畫（模擬）", "en": "LynxLink board approved a simulated buyback plan.", "sentiment": -1, "hoursAgo": 206, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1655, "symbol": "PHO1", "zh": "珊瑚葉片宣布擴建新加坡廠區，預計明年量產", "en": "PhoenixWood will expand its Singapore facility for next-year production.", "sentiment": -1, "hoursAgo": 506, "source": "Pad Market Wire（模擬）"},
    {"id": 1656, "symbol": "GOL1", "zh": "雲端島嶼董事會通過庫藏股計畫（模擬）", "en": "GoldenBay board approved a simulated buyback plan.", "sentiment": 2, "hoursAgo": 16, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1657, "symbol": "PHO5", "zh": "珊瑚中心宣布擴建東京廠區，預計明年量產", "en": "PhoenixPort will expand its Tokyo facility for next-year production.", "sentiment": -2, "hoursAgo": 351, "source": "虛構交易所快訊"},
    {"id": 1658, "symbol": "NOV3", "zh": "新星光子發表新一代電動載具，市場關注出貨進度", "en": "NovaAudio unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 675, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1660, "symbol": "LYR2", "zh": "供應鏈消息：孔雀星辰機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LyraSky.", "sentiment": -1, "hoursAgo": 497, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1661, "symbol": "COR4", "zh": "分析師調升絲絨獸角目標價，理由是新產品週期", "en": "Analysts raised CoralFin target on a new product cycle.", "sentiment": 0, "hoursAgo": 165, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1662, "symbol": "MEN3", "zh": "飛馳網路農業無人機需求強勁，產能利用率攀升", "en": "Demand for MensaNetworks farm drone lifted utilization.", "sentiment": -2, "hoursAgo": 643, "source": "Pad Market Wire（模擬）"},
    {"id": 1663, "symbol": "JAD1", "zh": "迴聲翅膀電池模組需求強勁，產能利用率攀升", "en": "Demand for JadeLeaf battery module lifted utilization.", "sentiment": 2, "hoursAgo": 503, "source": "Pad Market Wire（模擬）"},
    {"id": 1664, "symbol": "NEB2", "zh": "港灣湖泊遊戲引擎需求強勁，產能利用率攀升", "en": "Demand for NebulaRiver game engine lifted utilization.", "sentiment": 1, "hoursAgo": 394, "source": "模擬財經台"},
    {"id": 1666, "symbol": "WAVE", "zh": "鍛造港口在東京設立研發中心", "en": "WaveGate opened an R&D center in Tokyo.", "sentiment": 0, "hoursAgo": 375, "source": "虛構交易所快訊"},
    {"id": 1667, "symbol": "FORG", "zh": "織女細胞新產品通過IATF 16949認證", "en": "ForgeChip product passed CE certification.", "sentiment": 0, "hoursAgo": 298, "source": "模擬財經台"},
    {"id": 1668, "symbol": "LYNX", "zh": "山案橋樑推出訂閱服務，瞄準中小企業市場", "en": "LynxLink launched a subscription aimed at SMB customers.", "sentiment": 1, "hoursAgo": 11, "source": "模擬財經台"},
    {"id": 1670, "symbol": "ECOL", "zh": "市場傳言光學翅膀評估併購KavaLabs（未證實）", "en": "Rumors say EcoLeaf is evaluating a deal with KavaLabs (unconfirmed).", "sentiment": -1, "hoursAgo": 31, "source": "虛構交易所快訊"},
    {"id": 1671, "symbol": "HYDR", "zh": "天貓系統宣布擴建新竹廠區，預計明年量產", "en": "HydraSystems will expand its Hsinchu facility for next-year production.", "sentiment": -1, "hoursAgo": 35, "source": "模擬財經台"},
    {"id": 1672, "symbol": "ATLA", "zh": "天鵝光子高層異動，新任技術長上任", "en": "AtlasAudio named a new CTO.", "sentiment": -1, "hoursAgo": 652, "source": "Pad Market Wire（模擬）"},
    {"id": 1673, "symbol": "NEU3", "zh": "水力核心董事會通過庫藏股計畫（模擬）", "en": "NeuroVector board approved a simulated buyback plan.", "sentiment": 0, "hoursAgo": 586, "source": "虛構交易所快訊"},
    {"id": 1674, "symbol": "MEN1", "zh": "供應鏈消息：飛馳燧石農業無人機訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for MensaQuartz.", "sentiment": 0, "hoursAgo": 450, "source": "虛構交易所快訊"},
    {"id": 1675, "symbol": "MAC1", "zh": "分析師調升頂點系統目標價，理由是市占率提升", "en": "Analysts raised MacroSystems target on share gains.", "sentiment": 0, "hoursAgo": 448, "source": "模擬財經台"},
    {"id": 1676, "symbol": "ORB2", "zh": "龍騰獸角發表新一代電動載具，市場關注出貨進度", "en": "OrbitFin unveiled its next electric vehicle; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 473, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1677, "symbol": "FOR3", "zh": "巔峰航太發表新一代量子模組，市場關注出貨進度", "en": "FormoAero unveiled its next quantum module; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 568, "source": "Pad Market Wire（模擬）"},
    {"id": 1678, "symbol": "AQU1", "zh": "船底位元與OrionBio簽署合作備忘錄", "en": "AquilaPixel signed an MOU with OrionBio.", "sentiment": -1, "hoursAgo": 559, "source": "Pad Market Wire（模擬）"},
    {"id": 1679, "symbol": "CLOU", "zh": "市場傳言生態巢穴評估併購KavaSystems（未證實）", "en": "Rumors say CloudHub is evaluating a deal with KavaSystems (unconfirmed).", "sentiment": 0, "hoursAgo": 59, "source": "模擬財經台"},
    {"id": 1680, "symbol": "NOR1", "zh": "供應鏈消息：躍升系統加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NormaSystems.", "sentiment": -1, "hoursAgo": 708, "source": "虛構交易所快訊"},
    {"id": 1681, "symbol": "APE1", "zh": "脈衝農場在桃園設立研發中心", "en": "ApexGene opened an R&D center in Taoyuan.", "sentiment": 2, "hoursAgo": 180, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1682, "symbol": "AQU2", "zh": "船底能源宣布擴建東京廠區，預計明年量產", "en": "AquilaEnergy will expand its Tokyo facility for next-year production.", "sentiment": -1, "hoursAgo": 677, "source": "虛構交易所快訊"},
    {"id": 1683, "symbol": "SCA1", "zh": "市場傳言鋼鐵動力評估併購PulseNest（未證實）", "en": "Rumors say ScarletDynamics is evaluating a deal with PulseNest (unconfirmed).", "sentiment": -2, "hoursAgo": 593, "source": "虛構交易所快訊"},
    {"id": 1684, "symbol": "BLOO", "zh": "天琴基因在東京設立研發中心", "en": "BloomCell opened an R&D center in Tokyo.", "sentiment": -1, "hoursAgo": 258, "source": "模擬財經台"},
    {"id": 1685, "symbol": "OPTI", "zh": "極致像素發布永續報告，碳排強度下降", "en": "OptiKernel sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 601, "source": "模擬財經台"},
    {"id": 1687, "symbol": "FOR5", "zh": "巔峰大理發表新一代智慧感測器，市場關注出貨進度", "en": "FormoSlate unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 339, "source": "虛構交易所快訊"},
    {"id": 1688, "symbol": "LOT1", "zh": "供應鏈消息：像素工業光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LotusIndustries.", "sentiment": -2, "hoursAgo": 480, "source": "模擬財經台"},
    {"id": 1689, "symbol": "QUES", "zh": "獵戶食品推出訂閱服務，瞄準教育市場", "en": "QuestFoods launched a subscription aimed at education customers.", "sentiment": 0, "hoursAgo": 690, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1690, "symbol": "LUN5", "zh": "虎躍動力高層異動，新任產品長上任", "en": "LunarDynamics named a new CPO.", "sentiment": -2, "hoursAgo": 285, "source": "Pad Market Wire（模擬）"},
    {"id": 1691, "symbol": "NEU2", "zh": "水力農場宣布擴建奧斯汀廠區，預計明年量產", "en": "NeuroGene will expand its Austin facility for next-year production.", "sentiment": 1, "hoursAgo": 650, "source": "模擬財經台"},
    {"id": 1692, "symbol": "LOT2", "zh": "像素鱗片光學鏡頭需求強勁，產能利用率攀升", "en": "Demand for LotusHorn optical lens lifted utilization.", "sentiment": -1, "hoursAgo": 567, "source": "Pad Market Wire（模擬）"},
    {"id": 1693, "symbol": "AST2", "zh": "太空雲端推出訂閱服務，瞄準企業市場", "en": "AstraCloud launched a subscription aimed at enterprise customers.", "sentiment": -1, "hoursAgo": 417, "source": "虛構交易所快訊"},
    {"id": 1694, "symbol": "PIX1", "zh": "水晶雲端上季營收優於模擬預期，毛利率改善", "en": "PixelCloud beat simulated revenue estimates as margins improved.", "sentiment": -2, "hoursAgo": 574, "source": "虛構交易所快訊"},
    {"id": 1695, "symbol": "JADE", "zh": "法人關注迴聲光子現金流與海外擴張", "en": "Institutions focus on JadeAudio cash flow and overseas expansion.", "sentiment": 0, "hoursAgo": 32, "source": "Pad Market Wire（模擬）"},
    {"id": 1696, "symbol": "RET1", "zh": "供應鏈消息：暮光科技電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for ReticulumTek.", "sentiment": 1, "hoursAgo": 361, "source": "模擬財經台"},
    {"id": 1697, "symbol": "PUL3", "zh": "供應鏈消息：綻放矩陣資安套件訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for PulseCircuit.", "sentiment": -1, "hoursAgo": 44, "source": "Pad Market Wire（模擬）"},
    {"id": 1698, "symbol": "ORI1", "zh": "分析師調升天鷹雲端目標價，理由是需求復甦", "en": "Analysts raised OrionCloud target on recovering demand.", "sentiment": 1, "hoursAgo": 131, "source": "模擬財經台"},
    {"id": 1699, "symbol": "COR2", "zh": "絲絨音訊發表新一代資安套件，市場關注出貨進度", "en": "CoralVision unveiled its next security suite; investors watch shipment pace.", "sentiment": 0, "hoursAgo": 395, "source": "模擬財經台"},
    {"id": 1700, "symbol": "NEB4", "zh": "供應鏈消息：港灣燧石機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaQuartz.", "sentiment": -2, "hoursAgo": 428, "source": "虛構交易所快訊"},
    {"id": 1701, "symbol": "NEBU", "zh": "供應鏈消息：港灣魚鰭量子模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaWing.", "sentiment": 2, "hoursAgo": 98, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1702, "symbol": "VERT", "zh": "分析師調升鈷藍核心目標價，理由是需求復甦", "en": "Analysts raised VertexVector target on recovering demand.", "sentiment": -1, "hoursAgo": 292, "source": "模擬財經台"},
    {"id": 1703, "symbol": "HYD2", "zh": "天貓能源發表新一代農業無人機，市場關注出貨進度", "en": "HydraEnergy unveiled its next farm drone; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 560, "source": "虛構交易所快訊"},
    {"id": 1705, "symbol": "VERT", "zh": "供應鏈消息：鈷藍核心電池模組訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VertexVector.", "sentiment": 1, "hoursAgo": 645, "source": "Pad Market Wire（模擬）"},
    {"id": 1706, "symbol": "MIC2", "zh": "首選矩陣新產品通過FCC認證", "en": "MicroCircuit product passed UL certification.", "sentiment": 1, "hoursAgo": 62, "source": "Pad Market Wire（模擬）"},
    {"id": 1708, "symbol": "NEBU", "zh": "供應鏈消息：港灣魚鰭電動載具訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for NebulaWing.", "sentiment": 0, "hoursAgo": 497, "source": "虛構交易所快訊"},
    {"id": 1709, "symbol": "QUAN", "zh": "星雲生物宣布擴建台中廠區，預計明年量產", "en": "QuantumBio will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 292, "source": "模擬財經台"},
    {"id": 1710, "symbol": "ORC1", "zh": "雪松鱗片發表新一代量子模組，市場關注出貨進度", "en": "OrchidHorn unveiled its next quantum module; investors watch shipment pace.", "sentiment": 2, "hoursAgo": 694, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1711, "symbol": "WAV2", "zh": "法人關注鍛造光子現金流與訂閱收入成長", "en": "Institutions focus on WaveAudio cash flow and subscription growth.", "sentiment": 1, "hoursAgo": 423, "source": "模擬財經台"},
    {"id": 1712, "symbol": "LYR2", "zh": "孔雀星辰雲端平台需求強勁，產能利用率攀升", "en": "Demand for LyraSky cloud platform lifted utilization.", "sentiment": 2, "hoursAgo": 695, "source": "Pad Market Wire（模擬）"},
    {"id": 1713, "symbol": "COR1", "zh": "劍魚珍珠宣布擴建台中廠區，預計明年量產", "en": "CorvusShell will expand its Taichung facility for next-year production.", "sentiment": 1, "hoursAgo": 719, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1714, "symbol": "LOT1", "zh": "像素工業宣布擴建桃園廠區，預計明年量產", "en": "LotusIndustries will expand its Taoyuan facility for next-year production.", "sentiment": 2, "hoursAgo": 544, "source": "Pad Market Wire（模擬）"},
    {"id": 1715, "symbol": "PULS", "zh": "綻放中心高層異動，新任產品長上任", "en": "PulsePort named a new CPO.", "sentiment": -1, "hoursAgo": 378, "source": "虛構交易所快訊"},
    {"id": 1716, "symbol": "TIGE", "zh": "楓葉山峰宣布擴建奧斯汀廠區，預計明年量產", "en": "TigerSun will expand its Austin facility for next-year production.", "sentiment": -2, "hoursAgo": 625, "source": "Pad Market Wire（模擬）"},
    {"id": 1717, "symbol": "LYN2", "zh": "供應鏈消息：山案電路機器手臂訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for LynxPhoton.", "sentiment": 0, "hoursAgo": 158, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1718, "symbol": "SIL2", "zh": "法人關注數據連結現金流與成本控制", "en": "Institutions focus on SilverWare cash flow and cost discipline.", "sentiment": 1, "hoursAgo": 440, "source": "虛構交易所快訊"},
    {"id": 1719, "symbol": "DRI4", "zh": "法人關注地圖電路現金流與海外擴張", "en": "Institutions focus on DriftPhoton cash flow and overseas expansion.", "sentiment": 0, "hoursAgo": 188, "source": "虛構交易所快訊"},
    {"id": 1720, "symbol": "CYG1", "zh": "供應鏈消息：烏鴉海灣光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for CygnusLake.", "sentiment": 0, "hoursAgo": 663, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1721, "symbol": "SUM2", "zh": "太陽基因發布永續報告，碳排強度下降", "en": "SummitCell sustainability report shows lower carbon intensity.", "sentiment": 2, "hoursAgo": 497, "source": "虛構交易所快訊"},
    {"id": 1722, "symbol": "TIG1", "zh": "市場傳言楓葉河流評估併購NeuroWood（未證實）", "en": "Rumors say TigerPeak is evaluating a deal with NeuroWood (unconfirmed).", "sentiment": -1, "hoursAgo": 176, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1723, "symbol": "PACI", "zh": "分析師調升極光湖泊目標價，理由是需求復甦", "en": "Analysts raised PacificRiver target on recovering demand.", "sentiment": -2, "hoursAgo": 456, "source": "Pad Market Wire（模擬）"},
    {"id": 1724, "symbol": "PAV1", "zh": "船帆橋樑推出訂閱服務，瞄準企業市場", "en": "PavoLink launched a subscription aimed at enterprise customers.", "sentiment": -2, "hoursAgo": 553, "source": "Pad Market Wire（模擬）"},
    {"id": 1725, "symbol": "VEG1", "zh": "供應鏈消息：長蛇智造光學鏡頭訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for VegaGranite.", "sentiment": -2, "hoursAgo": 604, "source": "Pad Market Wire（模擬）"},
    {"id": 1726, "symbol": "NEB2", "zh": "港灣湖泊高層異動，新任產品長上任", "en": "NebulaRiver named a new CPO.", "sentiment": -2, "hoursAgo": 597, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1727, "symbol": "VEG1", "zh": "長蛇智造推出訂閱服務，瞄準消費者市場", "en": "VegaGranite launched a subscription aimed at consumer customers.", "sentiment": -2, "hoursAgo": 89, "source": "模擬財經台"},
    {"id": 1728, "symbol": "AQU3", "zh": "船底葉片發表新一代農業無人機，市場關注出貨進度", "en": "AquilaWood unveiled its next farm drone; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 154, "source": "模擬財經台"},
    {"id": 1729, "symbol": "PIX1", "zh": "分析師調升水晶雲端目標價，理由是訂閱收入成長", "en": "Analysts raised PixelCloud target on subscription growth.", "sentiment": 0, "hoursAgo": 716, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1730, "symbol": "FLUX", "zh": "漂流農場在新竹設立研發中心", "en": "FluxGene opened an R&D center in Hsinchu.", "sentiment": -1, "hoursAgo": 439, "source": "Pad Market Wire（模擬）"},
    {"id": 1731, "symbol": "KAV2", "zh": "法人關注寶島實驗室現金流與海外擴張", "en": "Institutions focus on KavaLabs cash flow and overseas expansion.", "sentiment": 0, "hoursAgo": 507, "source": "Pad Market Wire（模擬）"},
    {"id": 1732, "symbol": "QUE1", "zh": "獵戶光子發表新一代光學鏡頭，市場關注出貨進度", "en": "QuestAudio unveiled its next optical lens; investors watch shipment pace.", "sentiment": -1, "hoursAgo": 241, "source": "Pad Market Wire（模擬）"},
    {"id": 1733, "symbol": "TAIB", "zh": "供應鏈消息：量子門戶加速晶片訂單能見度提升", "en": "Supply-chain checks suggest better order visibility for TaiBridge.", "sentiment": -1, "hoursAgo": 633, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1734, "symbol": "SIL2", "zh": "數據連結推出訂閱服務，瞄準教育市場", "en": "SilverWare launched a subscription aimed at education customers.", "sentiment": 1, "hoursAgo": 447, "source": "模擬財經台"},
    {"id": 1735, "symbol": "DRI3", "zh": "市場傳言地圖石英評估併購DragonFin（未證實）", "en": "Rumors say DriftGarnet is evaluating a deal with DragonFin (unconfirmed).", "sentiment": -1, "hoursAgo": 342, "source": "模擬財經台"},
    {"id": 1736, "symbol": "CRYS", "zh": "蘭花農場在桃園設立研發中心", "en": "CrystalGene opened an R&D center in Taoyuan.", "sentiment": -1, "hoursAgo": 94, "source": "Pad Market Wire（模擬）"},
    {"id": 1737, "symbol": "LUN1", "zh": "虎躍健康與NebulaQuartz簽署合作備忘錄", "en": "LunarHealth signed an MOU with NebulaQuartz.", "sentiment": 1, "hoursAgo": 337, "source": "Pad Market Wire（模擬）"},
    {"id": 1738, "symbol": "CLOU", "zh": "生態巢穴上季營收優於模擬預期，毛利率改善", "en": "CloudHub beat simulated revenue estimates as margins improved.", "sentiment": 1, "hoursAgo": 690, "source": "模擬財經台"},
    {"id": 1739, "symbol": "ECH3", "zh": "月光光子新產品通過IATF 16949認證", "en": "EchoAudio product passed IATF 16949 certification.", "sentiment": 1, "hoursAgo": 599, "source": "Pad Market Wire（模擬）"},
    {"id": 1740, "symbol": "DRA2", "zh": "竹林鱗片高層異動，新任技術長上任", "en": "DragonHorn named a new CTO.", "sentiment": -1, "hoursAgo": 24, "source": "模擬財經台"},
    {"id": 1741, "symbol": "PHOE", "zh": "珊瑚門戶發布永續報告，碳排強度下降", "en": "PhoenixBridge sustainability report shows lower carbon intensity.", "sentiment": 0, "hoursAgo": 372, "source": "模擬財經台"},
    {"id": 1742, "symbol": "COB1", "zh": "高峰花崗在新加坡設立研發中心", "en": "CobaltMarble opened an R&D center in Singapore.", "sentiment": 0, "hoursAgo": 582, "source": "模擬財經台"},
    {"id": 1743, "symbol": "CRY2", "zh": "蘭花核心新產品通過ISO 27001認證", "en": "CrystalVector product passed ISO 27001 certification.", "sentiment": 0, "hoursAgo": 708, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1744, "symbol": "VEG3", "zh": "長蛇遊戲發表新一代智慧感測器，市場關注出貨進度", "en": "VegaGames unveiled its next smart sensor; investors watch shipment pace.", "sentiment": 1, "hoursAgo": 691, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1745, "symbol": "FOR2", "zh": "織女海灣宣布擴建桃園廠區，預計明年量產", "en": "ForgeLake will expand its Taoyuan facility for next-year production.", "sentiment": -1, "hoursAgo": 13, "source": "模擬財經台"},
    {"id": 1746, "symbol": "AST3", "zh": "太空系統資安套件需求強勁，產能利用率攀升", "en": "Demand for AstraSystems security suite lifted utilization.", "sentiment": -2, "hoursAgo": 350, "source": "WhiskyBoss Research（模擬）"},
    {"id": 1747, "symbol": "PHO1", "zh": "珊瑚葉片發布永續報告，碳排強度下降", "en": "PhoenixWood sustainability report shows lower carbon intensity.", "sentiment": 1, "hoursAgo": 616, "source": "模擬財經台"},
    {"id": 1748, "symbol": "BLO2", "zh": "天琴遊戲發布永續報告，碳排強度下降", "en": "BloomGames sustainability report shows lower carbon intensity.", "sentiment": -1, "hoursAgo": 78, "source": "Pad Market Wire（模擬）"},
    {"id": 1749, "symbol": "TAIH", "zh": "量子鱗片發布永續報告，碳排強度下降", "en": "TaiHorn sustainability report shows lower carbon intensity.", "sentiment": -2, "hoursAgo": 645, "source": "虛構交易所快訊"},
    {"id": 1750, "symbol": "FOR2", "zh": "法人關注織女海灣現金流與需求復甦", "en": "Institutions focus on ForgeLake cash flow and recovering demand.", "sentiment": 1, "hoursAgo": 653, "source": "模擬財經台"},
  ];
  var GLOSSARY = [
    {"term": "股價", "defn": "一股股票的市場價格", "cat": "基礎"},
    {"term": "市值", "defn": "股價乘以流通股數", "cat": "技術分析"},
    {"term": "本益比", "defn": "股價除以每股盈餘", "cat": "交易"},
    {"term": "每股盈餘", "defn": "公司獲利除以股數", "cat": "財務"},
    {"term": "股利", "defn": "公司分配給股東的現金或股票", "cat": "市場"},
    {"term": "殖利率", "defn": "股利除以股價", "cat": "策略"},
    {"term": "貝塔值", "defn": "股價相對大盤的波動程度", "cat": "基礎"},
    {"term": "成交量", "defn": "一段時間內成交的股數", "cat": "技術分析"},
    {"term": "漲跌幅", "defn": "價格變動百分比", "cat": "交易"},
    {"term": "開盤價", "defn": "交易日第一筆成交價", "cat": "財務"},
    {"term": "收盤價", "defn": "交易日最後一筆成交價", "cat": "市場"},
    {"term": "最高價", "defn": "期間內最高成交價", "cat": "策略"},
    {"term": "最低價", "defn": "期間內最低成交價", "cat": "基礎"},
    {"term": "K線", "defn": "以開高低收繪製的價格圖", "cat": "技術分析"},
    {"term": "移動平均線", "defn": "一段期間收盤價的平均", "cat": "交易"},
    {"term": "RSI", "defn": "相對強弱指標，衡量動能", "cat": "財務"},
    {"term": "MACD", "defn": "指數平滑異同移動平均線", "cat": "市場"},
    {"term": "布林通道", "defn": "以標準差繪製的價格通道", "cat": "策略"},
    {"term": "支撐", "defn": "價格不易跌破的區域", "cat": "基礎"},
    {"term": "壓力", "defn": "價格不易突破的區域", "cat": "技術分析"},
    {"term": "多頭", "defn": "看好後市的投資人", "cat": "交易"},
    {"term": "空頭", "defn": "看壞後市的投資人", "cat": "財務"},
    {"term": "牛市", "defn": "長期上漲的市場", "cat": "市場"},
    {"term": "熊市", "defn": "長期下跌的市場", "cat": "策略"},
    {"term": "波動率", "defn": "價格變動的劇烈程度", "cat": "基礎"},
    {"term": "流動性", "defn": "買賣成交的容易程度", "cat": "技術分析"},
    {"term": "買價", "defn": "買方願意支付的價格", "cat": "交易"},
    {"term": "賣價", "defn": "賣方願意接受的價格", "cat": "財務"},
    {"term": "價差", "defn": "買價與賣價的差距", "cat": "市場"},
    {"term": "限價單", "defn": "指定價格或更優價格成交的委託", "cat": "策略"},
    {"term": "市價單", "defn": "以當下市場價格成交的委託", "cat": "基礎"},
    {"term": "停損", "defn": "虧損達門檻時賣出", "cat": "技術分析"},
    {"term": "停利", "defn": "獲利達門檻時賣出", "cat": "交易"},
    {"term": "分散投資", "defn": "將資金分配到不同資產", "cat": "財務"},
    {"term": "資產配置", "defn": "依目標分配各類資產比例", "cat": "市場"},
    {"term": "風險報酬", "defn": "承擔風險與預期報酬的關係", "cat": "策略"},
    {"term": "財報", "defn": "公司財務狀況報告", "cat": "基礎"},
    {"term": "營收", "defn": "公司銷售收入", "cat": "技術分析"},
    {"term": "毛利率", "defn": "毛利除以營收", "cat": "交易"},
    {"term": "淨利率", "defn": "淨利除以營收", "cat": "財務"},
    {"term": "負債比", "defn": "負債除以資產", "cat": "市場"},
    {"term": "現金流", "defn": "現金進出公司的流量", "cat": "策略"},
    {"term": "自由現金流", "defn": "營運現金流減資本支出", "cat": "基礎"},
    {"term": "股東權益", "defn": "資產減負債", "cat": "技術分析"},
    {"term": "庫藏股", "defn": "公司買回自家股票", "cat": "交易"},
    {"term": "增資", "defn": "公司發行新股籌資", "cat": "財務"},
    {"term": "減資", "defn": "公司減少資本額", "cat": "市場"},
    {"term": "除息", "defn": "股利發放後股價調整", "cat": "策略"},
    {"term": "除權", "defn": "股票股利發放後股價調整", "cat": "基礎"},
    {"term": "填息", "defn": "除息後股價回到除息前水準", "cat": "技術分析"},
    {"term": "貼息", "defn": "除息後股價低於除息前", "cat": "交易"},
    {"term": "ETF", "defn": "指數股票型基金", "cat": "財務"},
    {"term": "指數", "defn": "衡量一籃子股票表現的指標", "cat": "市場"},
    {"term": "權值股", "defn": "在指數中權重較大的股票", "cat": "策略"},
    {"term": "法人", "defn": "機構投資人", "cat": "基礎"},
    {"term": "外資", "defn": "外國機構投資人", "cat": "技術分析"},
    {"term": "投信", "defn": "證券投資信託公司", "cat": "交易"},
    {"term": "自營商", "defn": "證券公司自有資金交易部門", "cat": "財務"},
    {"term": "融資", "defn": "向券商借錢買股", "cat": "市場"},
    {"term": "融券", "defn": "向券商借股賣出", "cat": "策略"},
    {"term": "當沖", "defn": "同一交易日買賣同一股票", "cat": "基礎"},
    {"term": "交割", "defn": "完成款券交換", "cat": "技術分析"},
    {"term": "手續費", "defn": "交易時支付給券商的費用", "cat": "交易"},
    {"term": "證交稅", "defn": "賣出股票時課徵的稅", "cat": "財務"},
    {"term": "漲停", "defn": "單日漲幅上限", "cat": "市場"},
    {"term": "跌停", "defn": "單日跌幅上限", "cat": "策略"},
    {"term": "跳空", "defn": "開盤價與前收盤價差距明顯", "cat": "基礎"},
    {"term": "盤整", "defn": "價格在區間內震盪", "cat": "技術分析"},
    {"term": "突破", "defn": "價格穿越重要價位", "cat": "交易"},
    {"term": "回檔", "defn": "上漲後短暫下跌", "cat": "財務"},
    {"term": "反彈", "defn": "下跌後短暫上漲", "cat": "市場"},
    {"term": "趨勢", "defn": "價格長期方向", "cat": "策略"},
    {"term": "動能", "defn": "價格變動的速度與力量", "cat": "基礎"},
    {"term": "價值投資", "defn": "尋找被低估的公司", "cat": "技術分析"},
    {"term": "成長投資", "defn": "投資高成長公司", "cat": "交易"},
    {"term": "股息投資", "defn": "重視穩定股利的策略", "cat": "財務"},
    {"term": "定期定額", "defn": "固定時間投入固定金額", "cat": "市場"},
    {"term": "複利", "defn": "利息再產生利息", "cat": "策略"},
    {"term": "年化報酬", "defn": "換算成一年的報酬率", "cat": "基礎"},
    {"term": "最大回撤", "defn": "從高點到低點的最大跌幅", "cat": "技術分析"},
    {"term": "夏普比率", "defn": "單位風險的超額報酬", "cat": "交易"},
    {"term": "停牌", "defn": "暫停交易", "cat": "財務"},
    {"term": "下市", "defn": "股票從交易所移除", "cat": "市場"},
    {"term": "上市", "defn": "股票在交易所公開交易", "cat": "策略"},
    {"term": "上櫃", "defn": "股票在櫃檯買賣中心交易", "cat": "基礎"},
    {"term": "興櫃", "defn": "未上市櫃股票的交易市場", "cat": "技術分析"},
    {"term": "公開說明書", "defn": "公司募資時揭露的文件", "cat": "交易"},
    {"term": "法說會", "defn": "公司向法人說明營運的會議", "cat": "財務"},
    {"term": "股東會", "defn": "股東行使權利的會議", "cat": "市場"},
    {"term": "董事會", "defn": "公司最高決策機構", "cat": "策略"},
    {"term": "監察人", "defn": "監督公司業務的人", "cat": "基礎"},
    {"term": "公司治理", "defn": "公司管理與監督制度", "cat": "技術分析"},
    {"term": "ESG", "defn": "環境、社會與公司治理", "cat": "交易"},
    {"term": "碳權", "defn": "碳排放交易權利", "cat": "財務"},
    {"term": "綠色債券", "defn": "資金用於環保專案的債券", "cat": "市場"},
    {"term": "可轉債", "defn": "可轉換成股票的債券", "cat": "策略"},
    {"term": "特別股", "defn": "優先分配股利的股票", "cat": "基礎"},
    {"term": "普通股", "defn": "一般股東持有的股票", "cat": "技術分析"},
    {"term": "認股權證", "defn": "以約定價格買股的權利", "cat": "交易"},
    {"term": "期貨", "defn": "約定未來交易的合約", "cat": "財務"},
    {"term": "選擇權", "defn": "買賣權利的合約", "cat": "市場"},
    {"term": "避險", "defn": "降低風險的操作", "cat": "策略"},
    {"term": "槓桿", "defn": "以較少資金放大部位", "cat": "基礎"},
    {"term": "保證金", "defn": "槓桿交易需繳的擔保金", "cat": "技術分析"},
    {"term": "追繳", "defn": "保證金不足時補繳", "cat": "交易"},
    {"term": "斷頭", "defn": "保證金不足被強制平倉", "cat": "財務"},
    {"term": "基本面", "defn": "公司營運與財務狀況", "cat": "市場"},
    {"term": "技術面", "defn": "以價格與成交量分析", "cat": "策略"},
    {"term": "籌碼面", "defn": "分析持股分布與買賣方", "cat": "基礎"},
    {"term": "消息面", "defn": "影響股價的新聞事件", "cat": "技術分析"},
    {"term": "題材股", "defn": "因特定題材受關注的股票", "cat": "交易"},
    {"term": "概念股", "defn": "與某產業概念相關的股票", "cat": "財務"},
    {"term": "類股", "defn": "同一產業的股票群", "cat": "市場"},
    {"term": "族群", "defn": "相關股票群體", "cat": "策略"},
    {"term": "輪動", "defn": "資金在類股間移動", "cat": "基礎"},
    {"term": "補漲", "defn": "落後大盤後上漲", "cat": "技術分析"},
    {"term": "領漲", "defn": "率先上漲帶動市場", "cat": "交易"},
    {"term": "權證", "defn": "認購或認售權證", "cat": "財務"},
    {"term": "零股", "defn": "不足一張的股票", "cat": "市場"},
    {"term": "整張", "defn": "一千股為一張（台股）", "cat": "策略"},
    {"term": "盤前", "defn": "正式開盤前的時段", "cat": "基礎"},
    {"term": "盤後", "defn": "收盤後的時段", "cat": "技術分析"},
    {"term": "夜盤", "defn": "夜間交易時段", "cat": "交易"},
    {"term": "結算", "defn": "計算並完成交易款項", "cat": "財務"},
    {"term": "部位", "defn": "持有的投資數量", "cat": "市場"},
    {"term": "持股比例", "defn": "持有股數占總股數比例", "cat": "策略"},
    {"term": "平均成本", "defn": "買入成本的平均", "cat": "基礎"},
    {"term": "未實現損益", "defn": "尚未賣出的帳面損益", "cat": "技術分析"},
    {"term": "已實現損益", "defn": "已賣出確定的損益", "cat": "交易"},
    {"term": "報酬率", "defn": "損益除以投入成本", "cat": "財務"},
    {"term": "風險管理", "defn": "控制損失的規劃", "cat": "市場"},
    {"term": "投資組合", "defn": "持有的全部投資", "cat": "策略"},
    {"term": "再平衡", "defn": "調整回目標配置比例", "cat": "基礎"},
    {"term": "通貨膨脹", "defn": "物價普遍上漲", "cat": "技術分析"},
    {"term": "利率", "defn": "借貸資金的價格", "cat": "交易"},
    {"term": "升息", "defn": "中央銀行提高利率", "cat": "財務"},
    {"term": "降息", "defn": "中央銀行降低利率", "cat": "市場"},
    {"term": "匯率", "defn": "兩種貨幣的兌換比率", "cat": "策略"},
    {"term": "GDP", "defn": "國內生產毛額", "cat": "基礎"},
    {"term": "CPI", "defn": "消費者物價指數", "cat": "技術分析"},
    {"term": "失業率", "defn": "失業人口占勞動力比例", "cat": "交易"},
  ];
  var bySymbol = {};
  TICKERS.forEach(function (t) { bySymbol[t.symbol] = t; });
  var SECTORS = [];
  TICKERS.forEach(function (t) { if (SECTORS.indexOf(t.sector) < 0) SECTORS.push(t.sector); });
  var INDICES = [
    { id: 'WBPX', name: 'WhiskyBoss 綜合指數', zh: '綜合指數（模擬）', base: 18420.55, vol: 0.009 },
    { id: 'TECH', name: 'Pad Tech 50', zh: '科技指數（模擬）', base: 6420.18, vol: 0.013 },
    { id: 'GREEN', name: 'Pad Green Energy', zh: '綠能指數（模擬）', base: 1284.72, vol: 0.016 },
    { id: 'BIO', name: 'Pad Biotech', zh: '生技指數（模擬）', base: 986.40, vol: 0.018 },
    { id: 'FIN', name: 'Pad Financials', zh: '金融指數（模擬）', base: 2210.09, vol: 0.008 },
    { id: 'SMALL', name: 'Pad Small Cap', zh: '小型股指數（模擬）', base: 742.31, vol: 0.015 }
  ];
  function dayKey(ts) {
    var d = new Date(ts || Date.now());
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function history(symbol, days, endTs) {
    var t = bySymbol[symbol];
    if (!t) return [];
    days = days || 180;
    var r = rng('hist:' + symbol + ':' + days);
    var drift = (hash(symbol) % 100 / 100 - 0.46) * 0.0016;
    var price = t.price * Math.exp(-drift * days) * (0.72 + (hash(symbol + 'x') % 50) / 100);
    var out = [], i, open, close, high, low, vol;
    var end = endTs || Date.now();
    for (i = days - 1; i >= 0; i--) {
      var regime = Math.sin((days - i) / 23 + hash(symbol) % 7) * 0.004;
      var shock = gauss(r) * t.vol;
      var jump = r() < 0.018 ? gauss(r) * t.vol * 3.2 : 0;
      open = price;
      close = Math.max(0.5, open * Math.exp(drift + regime + shock + jump));
      high = Math.max(open, close) * (1 + Math.abs(gauss(r)) * t.vol * 0.55);
      low = Math.min(open, close) * (1 - Math.abs(gauss(r)) * t.vol * 0.55);
      vol = Math.round((t.sharesM * 10000) * (0.35 + r() * 1.5) * (1 + Math.abs(shock) * 18));
      out.push({
        ts: end - i * 86400000, open: round2(open), high: round2(high),
        low: round2(low), close: round2(close), volume: vol
      });
      price = close;
    }
    var scale = t.price / out[out.length - 1].close;
    out.forEach(function (c) {
      c.open = round2(c.open * scale); c.high = round2(c.high * scale);
      c.low = round2(c.low * scale); c.close = round2(c.close * scale);
    });
    return out;
  }
  function intraday(symbol, points, seedSuffix) {
    var t = bySymbol[symbol];
    if (!t) return [];
    points = points || 78;
    var hist = history(symbol, 3);
    var prevClose = hist[hist.length - 2].close;
    var r = rng('intra:' + symbol + ':' + dayKey() + ':' + (seedSuffix || ''));
    var price = prevClose * (1 + gauss(r) * t.vol * 0.4);
    var out = [], i;
    for (i = 0; i < points; i++) {
      var uShape = 1 + Math.abs(i / points - 0.5) * 1.4;
      price = Math.max(0.5, price * Math.exp(gauss(r) * t.vol * 0.16 * uShape));
      out.push({
        minute: i * 5, price: round2(price),
        volume: Math.round(t.sharesM * 900 * (0.3 + r() * uShape))
      });
    }
    return { prevClose: prevClose, points: out };
  }
  function quote(symbol, tick) {
    var t = bySymbol[symbol];
    if (!t) return null;
    var intra = intraday(symbol, 78, 'q');
    var base = intra.points[intra.points.length - 1].price;
    var r = rng('tick:' + symbol + ':' + (tick || 0));
    var price = round2(base * (1 + gauss(r) * t.vol * 0.05));
    var change = round2(price - intra.prevClose);
    var hist = history(symbol, 260);
    var closes = hist.map(function (c) { return c.close; });
    return {
      symbol: symbol, name: t.name, zh: t.zh, sector: t.sector,
      price: price, prevClose: intra.prevClose, change: change,
      changePct: intra.prevClose ? change / intra.prevClose * 100 : 0,
      open: intra.points[0].price,
      high: Math.max.apply(null, intra.points.map(function (p) { return p.price; }).concat([price])),
      low: Math.min.apply(null, intra.points.map(function (p) { return p.price; }).concat([price])),
      volume: intra.points.reduce(function (a, p) { return a + p.volume; }, 0),
      marketCapM: round2(price * t.sharesM),
      pe: t.pe, eps: t.eps, dividendYield: t.dividendYield, beta: t.beta,
      week52High: Math.max.apply(null, closes), week52Low: Math.min.apply(null, closes),
      bid: round2(price * 0.999), ask: round2(price * 1.001)
    };
  }
  function sma(values, period) {
    var out = [], sum = 0, i;
    for (i = 0; i < values.length; i++) {
      sum += values[i];
      if (i >= period) sum -= values[i - period];
      out.push(i >= period - 1 ? sum / period : null);
    }
    return out;
  }
  function ema(values, period) {
    var k = 2 / (period + 1), out = [], prev = null, i;
    for (i = 0; i < values.length; i++) {
      prev = prev === null ? values[i] : values[i] * k + prev * (1 - k);
      out.push(i >= period - 1 ? prev : null);
    }
    return out;
  }
  function rsi(values, period) {
    period = period || 14;
    var out = values.map(function () { return null; });
    if (values.length <= period) return out;
    var gain = 0, loss = 0, i, diff;
    for (i = 1; i <= period; i++) {
      diff = values[i] - values[i - 1];
      if (diff > 0) gain += diff; else loss -= diff;
    }
    gain /= period; loss /= period;
    out[period] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    for (i = period + 1; i < values.length; i++) {
      diff = values[i] - values[i - 1];
      gain = (gain * (period - 1) + Math.max(diff, 0)) / period;
      loss = (loss * (period - 1) + Math.max(-diff, 0)) / period;
      out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    }
    return out;
  }
  function macd(values) {
    var fast = ema(values, 12), slow = ema(values, 26);
    var line = values.map(function (_, i) {
      return fast[i] !== null && slow[i] !== null ? fast[i] - slow[i] : null;
    });
    var compact = line.filter(function (v) { return v !== null; });
    var signalCompact = ema(compact, 9);
    var signal = line.map(function () { return null; });
    var idx = 0;
    line.forEach(function (v, i) { if (v !== null) signal[i] = signalCompact[idx++]; });
    var hist = line.map(function (v, i) {
      return v !== null && signal[i] !== null ? v - signal[i] : null;
    });
    return { line: line, signal: signal, hist: hist };
  }
  function bollinger(values, period, mult) {
    period = period || 20; mult = mult || 2;
    var mid = sma(values, period), upper = [], lower = [], i, j;
    for (i = 0; i < values.length; i++) {
      if (mid[i] === null) { upper.push(null); lower.push(null); continue; }
      var slice = values.slice(i - period + 1, i + 1);
      var mean = mid[i], varSum = 0;
      for (j = 0; j < slice.length; j++) varSum += (slice[j] - mean) * (slice[j] - mean);
      var sd = Math.sqrt(varSum / period);
      upper.push(mean + mult * sd);
      lower.push(mean - mult * sd);
    }
    return { mid: mid, upper: upper, lower: lower };
  }
  function stochastic(candles, period) {
    period = period || 14;
    var k = candles.map(function () { return null; }), i, j;
    for (i = period - 1; i < candles.length; i++) {
      var hh = -Infinity, ll = Infinity;
      for (j = i - period + 1; j <= i; j++) {
        hh = Math.max(hh, candles[j].high);
        ll = Math.min(ll, candles[j].low);
      }
      k[i] = hh === ll ? 50 : (candles[i].close - ll) / (hh - ll) * 100;
    }
    var compact = k.filter(function (v) { return v !== null; });
    var dCompact = sma(compact, 3);
    var d = k.map(function () { return null; }), idx = 0;
    k.forEach(function (v, i) { if (v !== null) d[i] = dCompact[idx++]; });
    return { k: k, d: d };
  }
  function atr(candles, period) {
    period = period || 14;
    var trs = candles.map(function (c, i) {
      if (i === 0) return c.high - c.low;
      var pc = candles[i - 1].close;
      return Math.max(c.high - c.low, Math.abs(c.high - pc), Math.abs(c.low - pc));
    });
    return sma(trs, period);
  }
  function returns(values) {
    var out = [];
    for (var i = 1; i < values.length; i++) out.push(values[i] / values[i - 1] - 1);
    return out;
  }
  function volatility(values, annualize) {
    var r = returns(values);
    if (r.length < 2) return 0;
    var mean = r.reduce(function (a, b) { return a + b; }, 0) / r.length;
    var variance = r.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / (r.length - 1);
    var sd = Math.sqrt(variance);
    return annualize ? sd * Math.sqrt(252) : sd;
  }
  function maxDrawdown(values) {
    var peak = -Infinity, worst = 0;
    values.forEach(function (v) {
      peak = Math.max(peak, v);
      if (peak > 0) worst = Math.min(worst, v / peak - 1);
    });
    return worst;
  }
  function sharpe(values, riskFree) {
    var r = returns(values);
    if (r.length < 2) return 0;
    var mean = r.reduce(function (a, b) { return a + b; }, 0) / r.length;
    var sd = volatility(values, false);
    if (!sd) return 0;
    return (mean * 252 - (riskFree || 0.02)) / (sd * Math.sqrt(252));
  }
  function supportResistance(candles, lookback) {
    lookback = lookback || 60;
    var slice = candles.slice(-lookback);
    var lows = slice.map(function (c) { return c.low; }).sort(function (a, b) { return a - b; });
    var highs = slice.map(function (c) { return c.high; }).sort(function (a, b) { return b - a; });
    return {
      support: round2((lows[0] + lows[1] + lows[2]) / 3),
      resistance: round2((highs[0] + highs[1] + highs[2]) / 3),
      pivot: round2((slice[slice.length - 1].high + slice[slice.length - 1].low + slice[slice.length - 1].close) / 3)
    };
  }
  function orderBook(symbol, tick, levels) {
    var q = quote(symbol, tick);
    if (!q) return { bids: [], asks: [] };
    levels = levels || 10;
    var r = rng('book:' + symbol + ':' + (tick || 0));
    var bids = [], asks = [], i, spread = Math.max(0.01, q.price * 0.0008);
    for (i = 0; i < levels; i++) {
      bids.push({ price: round2(q.price - spread * (i + 1)), qty: Math.round(100 * (0.4 + r() * 4) * (1 + i * 0.22)), orders: Math.round(1 + r() * 38) });
      asks.push({ price: round2(q.price + spread * (i + 1)), qty: Math.round(100 * (0.4 + r() * 4) * (1 + i * 0.22)), orders: Math.round(1 + r() * 38) });
    }
    return { bids: bids, asks: asks, spread: round2(asks[0].price - bids[0].price) };
  }
  function indexQuote(idx, tick) {
    var r = rng('idx:' + idx.id + ':' + dayKey());
    var drift = (r() - 0.47) * idx.vol * 2;
    var value = idx.base * (1 + drift);
    var r2 = rng('idxtick:' + idx.id + ':' + (tick || 0));
    value *= 1 + (r2() - 0.5) * idx.vol * 0.24;
    var change = value - idx.base;
    var points = [], price = idx.base, rp = rng('idxpts:' + idx.id + ':' + dayKey());
    for (var i = 0; i < 78; i++) {
      price *= Math.exp((rp() - 0.5) * idx.vol * 0.22 + drift / 78);
      points.push(round2(price));
    }
    return { id: idx.id, name: idx.name, zh: idx.zh, value: round2(value), change: round2(change), changePct: change / idx.base * 100, points: points };
  }
  function search(query, limit) {
    query = String(query || '').trim().toLowerCase();
    if (!query) return TICKERS.slice(0, limit || 30);
    var scored = [];
    TICKERS.forEach(function (t) {
      var score = 0;
      if (t.symbol.toLowerCase() === query) score += 100;
      else if (t.symbol.toLowerCase().indexOf(query) === 0) score += 60;
      if (t.name.toLowerCase().indexOf(query) >= 0) score += 40;
      if (t.zh.indexOf(query) >= 0) score += 45;
      if (t.sector.indexOf(query) >= 0 || t.sectorEn.toLowerCase().indexOf(query) >= 0) score += 20;
      if (score) scored.push({ t: t, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, limit || 50).map(function (x) { return x.t; });
  }
  function screener(filters, tick) {
    filters = filters || {};
    return TICKERS.map(function (t) { return quote(t.symbol, tick || 0); }).filter(function (q) {
      if (filters.sector && q.sector !== filters.sector) return false;
      if (filters.minPrice != null && q.price < filters.minPrice) return false;
      if (filters.maxPrice != null && q.price > filters.maxPrice) return false;
      if (filters.maxPe != null && q.pe > filters.maxPe) return false;
      if (filters.minYield != null && q.dividendYield < filters.minYield) return false;
      if (filters.minChange != null && q.changePct < filters.minChange) return false;
      if (filters.maxBeta != null && q.beta > filters.maxBeta) return false;
      if (filters.minCapM != null && q.marketCapM < filters.minCapM) return false;
      return true;
    }).sort(function (a, b) {
      var key = filters.sortBy || 'marketCapM';
      return (b[key] - a[key]) * (filters.asc ? -1 : 1);
    });
  }
  function movers(tick, n) {
    var all = TICKERS.map(function (t) { return quote(t.symbol, tick || 0); });
    var byChange = all.slice().sort(function (a, b) { return b.changePct - a.changePct; });
    var byVolume = all.slice().sort(function (a, b) { return b.volume - a.volume; });
    return {
      gainers: byChange.slice(0, n || 8),
      losers: byChange.slice(-(n || 8)).reverse(),
      active: byVolume.slice(0, n || 8),
      breadth: {
        up: all.filter(function (q) { return q.changePct > 0.05; }).length,
        down: all.filter(function (q) { return q.changePct < -0.05; }).length,
        flat: all.filter(function (q) { return Math.abs(q.changePct) <= 0.05; }).length
      }
    };
  }
  function sectorStats(tick) {
    return SECTORS.map(function (sec) {
      var qs = TICKERS.filter(function (t) { return t.sector === sec; })
        .map(function (t) { return quote(t.symbol, tick || 0); });
      var avg = qs.reduce(function (a, q) { return a + q.changePct; }, 0) / Math.max(1, qs.length);
      var cap = qs.reduce(function (a, q) { return a + q.marketCapM; }, 0);
      var vol = qs.reduce(function (a, q) { return a + q.volume; }, 0);
      return { sector: sec, count: qs.length, avgChangePct: avg, marketCapM: cap, volume: vol,
        best: qs.slice().sort(function (a, b) { return b.changePct - a.changePct; })[0] };
    }).sort(function (a, b) { return b.avgChangePct - a.avgChangePct; });
  }
  function newsFor(symbol, limit) {
    var list = symbol ? NEWS.filter(function (n) { return n.symbol === symbol; }) : NEWS.slice();
    list.sort(function (a, b) { return a.hoursAgo - b.hoursAgo; });
    return list.slice(0, limit || 30);
  }
  function sentiment(symbol) {
    var list = newsFor(symbol, 80);
    if (!list.length) return { score: 0, label: '中性', count: 0 };
    var weighted = 0, weights = 0;
    list.forEach(function (n) {
      var w = Math.exp(-n.hoursAgo / 240);
      weighted += n.sentiment * w; weights += w;
    });
    var score = weighted / weights;
    return { score: score, count: list.length,
      label: score > 0.7 ? '偏多' : score > 0.2 ? '略偏多' : score < -0.7 ? '偏空' : score < -0.2 ? '略偏空' : '中性' };
  }
  /* ---------- portfolio simulation ---------- */
  function newPortfolio(cash) {
    return { cash: cash == null ? 1000000 : cash, positions: {}, trades: [], realized: 0, createdAt: Date.now() };
  }
  function tradeFee(amount) { return Math.max(20, Math.round(amount * 0.001425)); }
  function buy(pf, symbol, qty, price) {
    qty = Math.floor(qty);
    if (!bySymbol[symbol]) return { ok: false, error: '找不到代號 ' + symbol };
    if (!(qty > 0)) return { ok: false, error: '股數必須大於 0' };
    price = price || quote(symbol).price;
    var amount = price * qty, fee = tradeFee(amount);
    if (amount + fee > pf.cash) return { ok: false, error: '現金不足（需要 ' + Math.round(amount + fee).toLocaleString() + '）' };
    pf.cash = round2(pf.cash - amount - fee);
    var pos = pf.positions[symbol] || { symbol: symbol, qty: 0, avgCost: 0 };
    pos.avgCost = round2((pos.avgCost * pos.qty + amount + fee) / (pos.qty + qty));
    pos.qty += qty;
    pf.positions[symbol] = pos;
    var trade = { id: 'tr' + Date.now().toString(36) + Math.floor(Math.random() * 1e6), ts: Date.now(),
      side: 'buy', symbol: symbol, qty: qty, price: price, fee: fee, amount: round2(amount) };
    pf.trades.unshift(trade);
    return { ok: true, trade: trade, portfolio: pf };
  }
  function sell(pf, symbol, qty, price) {
    qty = Math.floor(qty);
    var pos = pf.positions[symbol];
    if (!pos || pos.qty <= 0) return { ok: false, error: '未持有 ' + symbol };
    if (!(qty > 0)) return { ok: false, error: '股數必須大於 0' };
    if (qty > pos.qty) return { ok: false, error: '持有股數不足（持有 ' + pos.qty + '）' };
    price = price || quote(symbol).price;
    var amount = price * qty, fee = tradeFee(amount), tax = Math.round(amount * 0.003);
    var realized = round2(amount - fee - tax - pos.avgCost * qty);
    pf.cash = round2(pf.cash + amount - fee - tax);
    pf.realized = round2((pf.realized || 0) + realized);
    pos.qty -= qty;
    if (pos.qty === 0) delete pf.positions[symbol];
    var trade = { id: 'tr' + Date.now().toString(36) + Math.floor(Math.random() * 1e6), ts: Date.now(),
      side: 'sell', symbol: symbol, qty: qty, price: price, fee: fee, tax: tax,
      amount: round2(amount), realized: realized };
    pf.trades.unshift(trade);
    return { ok: true, trade: trade, portfolio: pf };
  }
  function portfolioValue(pf, tick) {
    var holdings = Object.keys(pf.positions).map(function (sym) {
      var pos = pf.positions[sym], q = quote(sym, tick || 0);
      var value = q.price * pos.qty, cost = pos.avgCost * pos.qty;
      return { symbol: sym, zh: q.zh, name: q.name, qty: pos.qty, avgCost: pos.avgCost,
        price: q.price, value: round2(value), cost: round2(cost),
        pnl: round2(value - cost), pnlPct: cost ? (value - cost) / cost * 100 : 0,
        changePct: q.changePct, sector: q.sector };
    }).sort(function (a, b) { return b.value - a.value; });
    var stockValue = holdings.reduce(function (a, h) { return a + h.value; }, 0);
    var cost = holdings.reduce(function (a, h) { return a + h.cost; }, 0);
    var total = pf.cash + stockValue;
    holdings.forEach(function (h) { h.weight = total ? h.value / total * 100 : 0; });
    var bySector = {};
    holdings.forEach(function (h) { bySector[h.sector] = (bySector[h.sector] || 0) + h.value; });
    return { cash: pf.cash, stockValue: round2(stockValue), total: round2(total),
      cost: round2(cost), unrealized: round2(stockValue - cost),
      unrealizedPct: cost ? (stockValue - cost) / cost * 100 : 0,
      realized: pf.realized || 0, holdings: holdings, bySector: bySector,
      cashWeight: total ? pf.cash / total * 100 : 100 };
  }
  function checkAlerts(alerts, tick) {
    var triggered = [];
    (alerts || []).forEach(function (a) {
      if (!a.active) return;
      var q = quote(a.symbol, tick || 0);
      if (!q) return;
      var hit = a.condition === 'above' ? q.price >= a.price
        : a.condition === 'below' ? q.price <= a.price
        : a.condition === 'pctUp' ? q.changePct >= a.price
        : a.condition === 'pctDown' ? q.changePct <= -Math.abs(a.price) : false;
      if (hit) { a.active = false; a.triggeredAt = Date.now(); a.triggeredPrice = q.price; triggered.push(a); }
    });
    return triggered;
  }
  function dcaPlan(monthly, years, annualReturn) {
    var months = Math.round(years * 12), r = Math.pow(1 + annualReturn, 1 / 12) - 1;
    var balance = 0, contributed = 0, series = [], i;
    for (i = 1; i <= months; i++) {
      balance = balance * (1 + r) + monthly;
      contributed += monthly;
      if (i % 12 === 0 || i === months) series.push({ year: Math.ceil(i / 12), balance: round2(balance), contributed: contributed });
    }
    return { final: round2(balance), contributed: contributed, gain: round2(balance - contributed), series: series };
  }
  function dividendEstimate(holdings) {
    return holdings.map(function (h) {
      var t = bySymbol[h.symbol];
      var annual = t ? h.value * t.dividendYield / 100 : 0;
      return { symbol: h.symbol, yieldPct: t ? t.dividendYield : 0, annual: round2(annual), monthly: round2(annual / 12) };
    });
  }
  function backtestSma(symbol, fast, slow, days) {
    var candles = history(symbol, days || 500);
    var closes = candles.map(function (c) { return c.close; });
    var f = sma(closes, fast), s = sma(closes, slow);
    var cash = 100000, shares = 0, trades = 0, equity = [], i;
    for (i = 0; i < closes.length; i++) {
      if (f[i] !== null && s[i] !== null && i > 0 && f[i - 1] !== null && s[i - 1] !== null) {
        if (f[i - 1] <= s[i - 1] && f[i] > s[i] && shares === 0) {
          shares = Math.floor(cash / closes[i]); cash -= shares * closes[i]; trades++;
        } else if (f[i - 1] >= s[i - 1] && f[i] < s[i] && shares > 0) {
          cash += shares * closes[i]; shares = 0; trades++;
        }
      }
      equity.push(cash + shares * closes[i]);
    }
    var final = equity[equity.length - 1];
    var buyHold = 100000 / closes[slow] * closes[closes.length - 1];
    return { final: round2(final), returnPct: (final / 100000 - 1) * 100,
      buyHold: round2(buyHold), buyHoldPct: (buyHold / 100000 - 1) * 100,
      trades: trades, maxDrawdown: maxDrawdown(equity), equity: equity };
  }
  var Stocks = {
    TICKERS: TICKERS, NEWS: NEWS, GLOSSARY: GLOSSARY, SECTORS: SECTORS, INDICES: INDICES,
    bySymbol: bySymbol, history: history, intraday: intraday, quote: quote,
    sma: sma, ema: ema, rsi: rsi, macd: macd, bollinger: bollinger,
    stochastic: stochastic, atr: atr, returns: returns, volatility: volatility,
    maxDrawdown: maxDrawdown, sharpe: sharpe, supportResistance: supportResistance,
    orderBook: orderBook, indexQuote: indexQuote, search: search, screener: screener,
    movers: movers, sectorStats: sectorStats, newsFor: newsFor, sentiment: sentiment,
    newPortfolio: newPortfolio, buy: buy, sell: sell, tradeFee: tradeFee,
    portfolioValue: portfolioValue, checkAlerts: checkAlerts, dcaPlan: dcaPlan,
    dividendEstimate: dividendEstimate, backtestSma: backtestSma, rng: rng, hash: hash
  };
  WBP.Stocks = Stocks;
  /* ================= UI ================= */
  function openStocks(el, ctx) {
    var S = WBP.AppsCShared;
    var store = S.storage(ctx, 'stocks');
    var state = {
      tab: store.get('tab', 'market'),
      symbol: store.get('symbol', TICKERS[0].symbol),
      watchlist: store.get('watchlist', TICKERS.slice(0, 8).map(function (t) { return t.symbol; })),
      portfolio: store.get('portfolio', null) || newPortfolio(1000000),
      alerts: store.get('alerts', []),
      range: store.get('range', 90),
      chartType: store.get('chartType', 'candle'),
      indicators: store.get('indicators', { ma: true, boll: false, volume: true, rsi: false, macd: false }),
      query: '', sector: '', tick: 0, live: true, sortBy: 'marketCapM'
    };
    if (!bySymbol[state.symbol]) state.symbol = TICKERS[0].symbol;
    var timers = [];
    var layout = S.layout('ac-stocks');
    el.appendChild(layout.root);
    var side = layout.side, main = layout.main;
    function persist() {
      store.set('tab', state.tab); store.set('symbol', state.symbol);
      store.set('watchlist', state.watchlist); store.set('portfolio', state.portfolio);
      store.set('alerts', state.alerts); store.set('range', state.range);
      store.set('chartType', state.chartType); store.set('indicators', state.indicators);
    }
    function colorCls(pct) { return pct > 0.05 ? 'ac-up' : pct < -0.05 ? 'ac-down' : 'ac-flat'; }
    function priceText(q) { return S.fmtNum(q.price, 2); }
    function renderSide() {
      S.clear(side);
      side.appendChild(S.header('股市', '模擬資料 · 非投資建議'));
      var search = S.searchInput('搜尋代號 / 公司 / 產業', function (q) {
        state.query = q; renderSideList();
      });
      side.appendChild(search);
      var nav = S.h('div', 'ac-nav');
      [['market', '📈 市場總覽'], ['watch', '★ 自選股'], ['portfolio', '💼 模擬投資組合'],
       ['screener', '🔎 選股器'], ['news', '📰 模擬新聞'], ['tools', '🧮 工具與辭典']
      ].forEach(function (item) {
        nav.appendChild(S.btn(item[1], function () {
          state.tab = item[0]; persist(); renderSide(); renderMain();
        }, 'ac-nav-item' + (state.tab === item[0] ? ' ac-nav-active' : '')));
      });
      side.appendChild(nav);
      var idxBox = S.h('div', 'ac-index-strip');
      INDICES.forEach(function (idx) {
        var iq = indexQuote(idx, state.tick);
        var row = S.h('div', 'ac-index-row');
        var left = S.h('div', 'ac-index-left');
        S.add(left, S.h('div', 'ac-index-name', iq.zh), S.h('div', 'ac-index-id', iq.id));
        var right = S.h('div', 'ac-index-right');
        S.add(right,
          S.h('div', 'ac-index-value', S.fmtNum(iq.value, 2)),
          S.h('div', 'ac-index-change ' + colorCls(iq.changePct),
            (iq.change >= 0 ? '▲ ' : '▼ ') + S.fmtNum(Math.abs(iq.change), 2) + ' (' + S.fmtPct(iq.changePct) + ')'));
        var spark = document.createElement('canvas');
        spark.className = 'ac-spark';
        S.add(row, left, spark, right);
        idxBox.appendChild(row);
        S.sparkline(spark, iq.points, iq.changePct >= 0 ? '#ff3b30' : '#34c759', 74, 30);
      });
      side.appendChild(idxBox);
      var listHead = S.sectionTitle(state.query ? '搜尋結果' : '自選股', S.badge(state.watchlist.length + ' 檔'));
      side.appendChild(listHead);
      var list = S.h('div', 'ac-stock-list');
      list.id = 'ac-stock-list';
      side.appendChild(list);
      renderSideList();
      side.appendChild(S.h('div', 'ac-disclaimer',
        '⚠️ 本 App 所有公司、價格與新聞皆為虛構模擬資料，僅供教育娛樂，非投資建議。投資有風險，請自行評估。'));
    }
    function renderSideList() {
      var list = side.querySelector('#ac-stock-list');
      if (!list) return;
      S.clear(list);
      var symbols = state.query
        ? search(state.query, 40).map(function (t) { return t.symbol; })
        : state.watchlist;
      if (!symbols.length) {
        list.appendChild(S.empty('★', '自選股是空的', '搜尋公司後點星號加入'));
        return;
      }
      symbols.forEach(function (sym) {
        var q = quote(sym, state.tick);
        if (!q) return;
        var item = S.h('button', 'ac-quote-row' + (sym === state.symbol ? ' ac-quote-active' : ''));
        item.type = 'button';
        var left = S.h('span', 'ac-quote-left');
        S.add(left, S.h('span', 'ac-quote-sym', sym), S.h('span', 'ac-quote-name', q.zh));
        var spark = document.createElement('canvas');
        spark.className = 'ac-spark';
        var right = S.h('span', 'ac-quote-right');
        S.add(right,
          S.h('span', 'ac-quote-price', priceText(q)),
          S.h('span', 'ac-quote-change ' + colorCls(q.changePct), S.fmtPct(q.changePct)));
        S.add(item, left, spark, right);
        item.addEventListener('click', function () {
          state.symbol = sym;
          if (state.tab !== 'market' && state.tab !== 'watch') state.tab = 'market';
          persist(); renderSide(); renderMain();
        });
        list.appendChild(item);
        var intra = intraday(sym, 39, 'q');
        S.sparkline(spark, intra.points.map(function (p) { return p.price; }),
          q.changePct >= 0 ? '#ff3b30' : '#34c759', 64, 28);
      });
    }
    function renderMain() {
      S.clear(main);
      if (state.tab === 'market' || state.tab === 'watch') renderDetail();
      else if (state.tab === 'portfolio') renderPortfolio();
      else if (state.tab === 'screener') renderScreener();
      else if (state.tab === 'news') renderNews();
      else if (state.tab === 'tools') renderTools();
    }
    function toggleWatch(sym) {
      var i = state.watchlist.indexOf(sym);
      if (i >= 0) state.watchlist.splice(i, 1);
      else state.watchlist.unshift(sym);
      persist(); renderSide(); renderMain();
    }
    function renderDetail() {
      var sym = state.symbol, t = bySymbol[sym], q = quote(sym, state.tick);
      var watched = state.watchlist.indexOf(sym) >= 0;
      var head = S.header(t.zh + '  ' + sym,
        t.name + ' · ' + t.sector + ' · 模擬資料，非投資建議',
        [S.btn(watched ? '★ 已加入自選' : '☆ 加入自選', function () { toggleWatch(sym); },
           watched ? 'ac-btn-primary' : ''),
         S.btn(state.live ? '⏸ 暫停即時模擬' : '▶ 即時模擬', function () {
           state.live = !state.live; renderMain();
         }, 'ac-btn-ghost')]);
      main.appendChild(head);
      var priceRow = S.h('div', 'ac-price-row');
      S.add(priceRow,
        S.h('span', 'ac-big-price ' + colorCls(q.changePct), priceText(q)),
        S.h('span', 'ac-big-change ' + colorCls(q.changePct),
          (q.change >= 0 ? '▲ ' : '▼ ') + S.fmtNum(Math.abs(q.change), 2) + '  ' + S.fmtPct(q.changePct)),
        S.badge('模擬', 'ac-badge-warn'),
        S.h('span', 'ac-muted', '更新 ' + S.fmtClock(Date.now()) + ' · tick ' + state.tick));
      main.appendChild(priceRow);
      var stats = S.h('div', 'ac-stat-grid');
      [['開盤', S.fmtNum(q.open, 2)], ['最高', S.fmtNum(q.high, 2)], ['最低', S.fmtNum(q.low, 2)],
       ['昨收', S.fmtNum(q.prevClose, 2)], ['成交量', S.fmtNum(q.volume)],
       ['市值（百萬）', S.fmtNum(q.marketCapM)], ['本益比', q.pe.toFixed(1)],
       ['EPS', q.eps.toFixed(2)], ['殖利率', q.dividendYield.toFixed(2) + '%'],
       ['Beta', q.beta.toFixed(2)], ['52週高', S.fmtNum(q.week52High, 2)],
       ['52週低', S.fmtNum(q.week52Low, 2)]
      ].forEach(function (pair) { stats.appendChild(S.stat(pair[0], pair[1])); });
      main.appendChild(stats);
      var controls = S.h('div', 'ac-chart-controls');
      controls.appendChild(S.segmented(
        [{ id: 30, label: '1月' }, { id: 90, label: '3月' }, { id: 180, label: '6月' },
         { id: 365, label: '1年' }, { id: 730, label: '2年' }],
        state.range, function (v) { state.range = v; persist(); renderMain(); }));
      controls.appendChild(S.segmented(
        [{ id: 'candle', label: 'K線' }, { id: 'line', label: '線圖' }, { id: 'area', label: '面積' }, { id: 'intra', label: '分時' }],
        state.chartType, function (v) { state.chartType = v; persist(); renderMain(); }));
      [['ma', '均線'], ['boll', '布林'], ['volume', '量'], ['rsi', 'RSI'], ['macd', 'MACD']].forEach(function (pair) {
        controls.appendChild(S.chip(pair[1], function () {
          state.indicators[pair[0]] = !state.indicators[pair[0]];
          persist(); renderMain();
        }, state.indicators[pair[0]]));
      });
      main.appendChild(controls);
      var chartWrap = S.h('div', 'ac-chart-wrap');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-chart';
      chartWrap.appendChild(canvas);
      var readout = S.h('div', 'ac-chart-readout', '移動指標查看 OHLC');
      chartWrap.appendChild(readout);
      main.appendChild(chartWrap);
      drawChart(canvas, readout);
      var grid = S.h('div', 'ac-two-col');
      grid.appendChild(tradePanel(q));
      grid.appendChild(bookPanel(sym));
      main.appendChild(grid);
      var grid2 = S.h('div', 'ac-two-col');
      grid2.appendChild(analysisPanel(sym));
      grid2.appendChild(alertPanel(q));
      main.appendChild(grid2);
      var about = S.card();
      S.add(about, S.sectionTitle('公司簡介（虛構）'),
        S.h('p', 'ac-body-text', t.desc),
        S.kv('成立年份', String(t.founded)),
        S.kv('員工數（模擬）', S.fmtNum(t.employees)),
        S.kv('流通股數（百萬）', S.fmtNum(t.sharesM)),
        S.kv('產業', t.sector + ' / ' + t.sectorEn));
      main.appendChild(about);
      main.appendChild(newsPanel(sym, 8));
      if (state.tab === 'watch') main.appendChild(moversPanel());
    }
    function drawChart(canvas, readout) {
      var sym = state.symbol;
      var w = Math.max(520, main.clientWidth - 48 || 760);
      var subCount = (state.indicators.volume ? 1 : 0) + (state.indicators.rsi ? 1 : 0) + (state.indicators.macd ? 1 : 0);
      var h = 340 + subCount * 74;
      var ctx2 = S.fitCanvas(canvas, w, h);
      var pad = { l: 58, r: 14, t: 14, b: 26 };
      var mainH = 340 - pad.t - pad.b;
      ctx2.fillStyle = 'rgba(120,130,150,0.06)';
      ctx2.fillRect(0, 0, w, h);
      if (state.chartType === 'intra') {
        var intra = intraday(sym, 78, 'q');
        var prices = intra.points.map(function (p) { return p.price; });
        var minI = Math.min.apply(null, prices.concat([intra.prevClose]));
        var maxI = Math.max.apply(null, prices.concat([intra.prevClose]));
        var spanI = (maxI - minI) || 1;
        minI -= spanI * 0.08; maxI += spanI * 0.08;
        S.drawAxes(ctx2, w, pad.t + mainH + pad.b, pad, minI, maxI, function (v) { return v.toFixed(1); });
        var yPrev = pad.t + mainH * (1 - (intra.prevClose - minI) / (maxI - minI));
        ctx2.save();
        ctx2.setLineDash([5, 5]); ctx2.strokeStyle = 'rgba(150,160,180,0.8)';
        ctx2.beginPath(); ctx2.moveTo(pad.l, yPrev); ctx2.lineTo(w - pad.r, yPrev); ctx2.stroke();
        ctx2.restore();
        var pts = prices.map(function (p, i) {
          return { x: pad.l + (w - pad.l - pad.r) * i / (prices.length - 1),
                   y: pad.t + mainH * (1 - (p - minI) / (maxI - minI)) };
        });
        var up = prices[prices.length - 1] >= intra.prevClose;
        S.drawLine(ctx2, pts, up ? '#ff3b30' : '#34c759', 2.2,
          { baseY: pad.t + mainH, color: up ? 'rgba(255,59,48,0.14)' : 'rgba(52,199,89,0.14)' });
        readout.textContent = '分時（模擬）昨收 ' + intra.prevClose.toFixed(2) +
          ' · 現價 ' + prices[prices.length - 1].toFixed(2);
        canvas.onmousemove = function (e) {
          var rect = canvas.getBoundingClientRect();
          var i = Math.round((e.clientX - rect.left - pad.l) / (w - pad.l - pad.r) * (prices.length - 1));
          i = clamp(i, 0, prices.length - 1);
          var mins = 9 * 60 + i * 5;
          readout.textContent = S.pad(Math.floor(mins / 60)) + ':' + S.pad(mins % 60) +
            ' 價格 ' + prices[i].toFixed(2) + ' 量 ' + S.fmtNum(intra.points[i].volume);
        };
        return;
      }
      var candles = history(sym, state.range);
      var closes = candles.map(function (c) { return c.close; });
      var min = Math.min.apply(null, candles.map(function (c) { return c.low; }));
      var max = Math.max.apply(null, candles.map(function (c) { return c.high; }));
      var boll = bollinger(closes, 20, 2);
      if (state.indicators.boll) {
        boll.upper.forEach(function (v) { if (v !== null) max = Math.max(max, v); });
        boll.lower.forEach(function (v) { if (v !== null) min = Math.min(min, v); });
      }
      var span = (max - min) || 1;
      min -= span * 0.05; max += span * 0.05;
      S.drawAxes(ctx2, w, pad.t + mainH + pad.b, pad, min, max, function (v) { return v >= 100 ? v.toFixed(0) : v.toFixed(1); });
      var plotW = w - pad.l - pad.r;
      var step = plotW / candles.length;
      function X(i) { return pad.l + step * (i + 0.5); }
      function Y(v) { return pad.t + mainH * (1 - (v - min) / (max - min)); }
      if (state.chartType === 'candle') {
        var bw = Math.max(1.5, step * 0.66);
        candles.forEach(function (c, i) {
          var upC = c.close >= c.open;
          ctx2.strokeStyle = upC ? '#ff3b30' : '#34c759';
          ctx2.fillStyle = upC ? '#ff3b30' : '#34c759';
          ctx2.lineWidth = 1;
          ctx2.beginPath(); ctx2.moveTo(X(i), Y(c.high)); ctx2.lineTo(X(i), Y(c.low)); ctx2.stroke();
          var y1 = Y(Math.max(c.open, c.close)), y2 = Y(Math.min(c.open, c.close));
          ctx2.fillRect(X(i) - bw / 2, y1, bw, Math.max(1, y2 - y1));
        });
      } else {
        var linePts = closes.map(function (v, i) { return { x: X(i), y: Y(v) }; });
        var trendUp = closes[closes.length - 1] >= closes[0];
        S.drawLine(ctx2, linePts, trendUp ? '#ff3b30' : '#34c759', 2.2,
          state.chartType === 'area'
            ? { baseY: pad.t + mainH, color: trendUp ? 'rgba(255,59,48,0.15)' : 'rgba(52,199,89,0.15)' }
            : null);
      }
      function overlay(values, color, width) {
        var pts2 = [];
        values.forEach(function (v, i) { if (v !== null) pts2.push({ x: X(i), y: Y(v) }); });
        S.drawLine(ctx2, pts2, color, width || 1.4, null);
      }
      if (state.indicators.ma) {
        overlay(sma(closes, 5), '#ff9500');
        overlay(sma(closes, 20), '#0a84ff');
        overlay(sma(closes, 60), '#bf5af2');
      }
      if (state.indicators.boll) {
        overlay(boll.upper, 'rgba(100,210,255,0.85)');
        overlay(boll.mid, 'rgba(100,210,255,0.45)');
        overlay(boll.lower, 'rgba(100,210,255,0.85)');
      }
      ctx2.fillStyle = 'rgba(150,160,180,0.95)';
      ctx2.font = '11px system-ui, sans-serif';
      ctx2.textAlign = 'left';
      var legend = [];
      if (state.indicators.ma) legend.push('MA5 橙 · MA20 藍 · MA60 紫');
      if (state.indicators.boll) legend.push('布林通道(20,2)');
      ctx2.fillText(legend.join('   '), pad.l + 4, pad.t + 12);
      var dateFmt = function (ts) { var d = new Date(ts); return (d.getMonth() + 1) + '/' + d.getDate(); };
      ctx2.textAlign = 'center';
      [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
        var i = Math.min(candles.length - 1, Math.floor(f * (candles.length - 1)));
        ctx2.fillText(dateFmt(candles[i].ts), X(i), pad.t + mainH + 17);
      });
      var subY = pad.t + mainH + pad.b + 6;
      function subPanel(title, height, draw) {
        ctx2.fillStyle = 'rgba(150,160,180,0.95)';
        ctx2.textAlign = 'left';
        ctx2.fillText(title, pad.l + 4, subY + 11);
        ctx2.strokeStyle = 'rgba(128,140,160,0.22)';
        ctx2.strokeRect(pad.l, subY, plotW, height);
        draw(subY, height);
        subY += height + 8;
      }
      if (state.indicators.volume) {
        subPanel('成交量', 62, function (top, height) {
          var maxV = Math.max.apply(null, candles.map(function (c) { return c.volume; }));
          candles.forEach(function (c, i) {
            var bh = height * c.volume / maxV;
            ctx2.fillStyle = c.close >= c.open ? 'rgba(255,59,48,0.65)' : 'rgba(52,199,89,0.65)';
            ctx2.fillRect(X(i) - Math.max(1, step * 0.33), top + height - bh, Math.max(1.5, step * 0.66), bh);
          });
        });
      }
      if (state.indicators.rsi) {
        var rsiVals = rsi(closes, 14);
        subPanel('RSI(14)', 62, function (top, height) {
          [30, 70].forEach(function (lvl) {
            var y = top + height * (1 - lvl / 100);
            ctx2.save(); ctx2.setLineDash([4, 4]);
            ctx2.strokeStyle = 'rgba(255,149,0,0.6)';
            ctx2.beginPath(); ctx2.moveTo(pad.l, y); ctx2.lineTo(pad.l + plotW, y); ctx2.stroke();
            ctx2.restore();
          });
          var pts3 = [];
          rsiVals.forEach(function (v, i) {
            if (v !== null) pts3.push({ x: X(i), y: top + height * (1 - v / 100) });
          });
          S.drawLine(ctx2, pts3, '#ffd60a', 1.6, null);
        });
      }
      if (state.indicators.macd) {
        var m = macd(closes);
        subPanel('MACD(12,26,9)', 62, function (top, height) {
          var vals = m.line.concat(m.signal).filter(function (v) { return v !== null; });
          var lo = Math.min.apply(null, vals.concat([0])), hi = Math.max.apply(null, vals.concat([0]));
          var sp = (hi - lo) || 1;
          function MY(v) { return top + height * (1 - (v - lo) / sp); }
          m.hist.forEach(function (v, i) {
            if (v === null) return;
            ctx2.fillStyle = v >= 0 ? 'rgba(255,59,48,0.6)' : 'rgba(52,199,89,0.6)';
            ctx2.fillRect(X(i) - Math.max(1, step * 0.3), Math.min(MY(0), MY(v)),
              Math.max(1.5, step * 0.6), Math.abs(MY(v) - MY(0)));
          });
          var lp = [], sp2 = [];
          m.line.forEach(function (v, i) { if (v !== null) lp.push({ x: X(i), y: MY(v) }); });
          m.signal.forEach(function (v, i) { if (v !== null) sp2.push({ x: X(i), y: MY(v) }); });
          S.drawLine(ctx2, lp, '#0a84ff', 1.5, null);
          S.drawLine(ctx2, sp2, '#ff9500', 1.5, null);
        });
      }
      var last = candles[candles.length - 1];
      readout.textContent = '最新（模擬）開 ' + last.open.toFixed(2) + ' 高 ' + last.high.toFixed(2) +
        ' 低 ' + last.low.toFixed(2) + ' 收 ' + last.close.toFixed(2) + ' 量 ' + S.fmtNum(last.volume);
      canvas.onmousemove = function (e) {
        var rect = canvas.getBoundingClientRect();
        var i = Math.floor((e.clientX - rect.left - pad.l) / step);
        i = clamp(i, 0, candles.length - 1);
        var c = candles[i];
        var chg = i > 0 ? (c.close / candles[i - 1].close - 1) * 100 : 0;
        readout.textContent = S.fmtDate(c.ts) + ' 開 ' + c.open.toFixed(2) + ' 高 ' + c.high.toFixed(2) +
          ' 低 ' + c.low.toFixed(2) + ' 收 ' + c.close.toFixed(2) + ' (' + S.fmtPct(chg) + ') 量 ' + S.fmtNum(c.volume);
      };
    }
    function tradePanel(q) {
      var card = S.card('ac-trade-panel');
      card.appendChild(S.sectionTitle('模擬交易'));
      var pos = state.portfolio.positions[q.symbol];
      card.appendChild(S.kv('可用現金', S.fmtMoney(state.portfolio.cash, 'NT$')));
      card.appendChild(S.kv('持有', pos ? pos.qty + ' 股 · 均價 ' + pos.avgCost.toFixed(2) : '未持有'));
      var qtyInput = S.input('股數', '1000');
      qtyInput.type = 'number'; qtyInput.min = '1';
      card.appendChild(S.field('股數（1 張 = 1000 股）', qtyInput));
      var quick = S.h('div', 'ac-chip-row');
      [100, 500, 1000, 5000, 10000].forEach(function (n) {
        quick.appendChild(S.chip(S.fmtNum(n), function () { qtyInput.value = n; updateEstimate(); }));
      });
      card.appendChild(quick);
      var estimate = S.h('div', 'ac-muted');
      card.appendChild(estimate);
      function updateEstimate() {
        var qty = parseInt(qtyInput.value, 10) || 0;
        var amount = qty * q.price;
        estimate.textContent = '預估金額 ' + S.fmtMoney(amount, 'NT$') +
          ' · 手續費約 ' + S.fmtMoney(tradeFee(amount), 'NT$') + '（模擬）';
      }
      qtyInput.addEventListener('input', updateEstimate);
      updateEstimate();
      var row = S.h('div', 'ac-btn-row');
      row.appendChild(S.btn('買入', function () {
        var res = buy(state.portfolio, q.symbol, parseInt(qtyInput.value, 10) || 0, q.price);
        if (!res.ok) { S.toast(layout.root, '⚠️ ' + res.error); return; }
        persist();
        S.ctxNotify(ctx, '模擬買入完成', q.symbol + ' ' + res.trade.qty + ' 股 @ ' + q.price.toFixed(2));
        S.toast(layout.root, '✅ 已模擬買入 ' + res.trade.qty + ' 股');
        renderSide(); renderMain();
      }, 'ac-btn-buy'));
      row.appendChild(S.btn('賣出', function () {
        var res = sell(state.portfolio, q.symbol, parseInt(qtyInput.value, 10) || 0, q.price);
        if (!res.ok) { S.toast(layout.root, '⚠️ ' + res.error); return; }
        persist();
        S.ctxNotify(ctx, '模擬賣出完成', q.symbol + ' 已實現損益 ' + S.fmtMoney(res.trade.realized, 'NT$'));
        S.toast(layout.root, '✅ 已模擬賣出，已實現 ' + S.fmtMoney(res.trade.realized, 'NT$'));
        renderSide(); renderMain();
      }, 'ac-btn-sell'));
      if (pos) row.appendChild(S.btn('全部賣出', function () {
        qtyInput.value = pos.qty; updateEstimate();
      }, 'ac-btn-ghost'));
      card.appendChild(row);
      card.appendChild(S.h('div', 'ac-disclaimer', '模擬交易使用虛擬資金，不會真的下單。非投資建議。'));
      return card;
    }
    function bookPanel(sym) {
      var card = S.card();
      card.appendChild(S.sectionTitle('五檔報價（模擬）'));
      var book = orderBook(sym, state.tick, 8);
      var table = S.h('div', 'ac-book');
      var maxQty = Math.max.apply(null, book.bids.concat(book.asks).map(function (r) { return r.qty; }));
      book.asks.slice().reverse().forEach(function (r, i) {
        table.appendChild(bookRow('賣' + (book.asks.length - i), r, maxQty, 'ac-down'));
      });
      table.appendChild(S.h('div', 'ac-book-spread', '價差 ' + book.spread.toFixed(2)));
      book.bids.forEach(function (r, i) {
        table.appendChild(bookRow('買' + (i + 1), r, maxQty, 'ac-up'));
      });
      card.appendChild(table);
      return card;
      function bookRow(label, r, maxQ, cls) {
        var row = S.h('div', 'ac-book-row');
        var bar = S.h('span', 'ac-book-bar ' + cls);
        bar.style.width = (r.qty / maxQ * 100).toFixed(1) + '%';
        S.add(row, bar, S.h('span', 'ac-book-label', label),
          S.h('span', 'ac-book-price ' + cls, r.price.toFixed(2)),
          S.h('span', 'ac-book-qty', S.fmtNum(r.qty) + ' 股 · ' + r.orders + ' 筆'));
        return row;
      }
    }
    function analysisPanel(sym) {
      var card = S.card();
      card.appendChild(S.sectionTitle('技術分析（模擬）'));
      var candles = history(sym, 365);
      var closes = candles.map(function (c) { return c.close; });
      var rsiVals = rsi(closes, 14);
      var lastRsi = rsiVals[rsiVals.length - 1];
      var m = macd(closes);
      var sr = supportResistance(candles, 60);
      var sent = sentiment(sym);
      var rows = [
        ['MA5 / MA20 / MA60', [5, 20, 60].map(function (p) {
          var v = sma(closes, p); return v[v.length - 1].toFixed(1);
        }).join(' / ')],
        ['RSI(14)', lastRsi.toFixed(1) + (lastRsi > 70 ? '（超買區）' : lastRsi < 30 ? '（超賣區）' : '（中性）')],
        ['MACD', m.line[m.line.length - 1].toFixed(2) + ' / 訊號 ' + m.signal[m.signal.length - 1].toFixed(2)],
        ['年化波動率', (volatility(closes, true) * 100).toFixed(1) + '%'],
        ['最大回撤（1年）', (maxDrawdown(closes) * 100).toFixed(1) + '%'],
        ['夏普比率（模擬）', sharpe(closes).toFixed(2)],
        ['支撐 / 壓力', sr.support.toFixed(2) + ' / ' + sr.resistance.toFixed(2)],
        ['樞紐點', sr.pivot.toFixed(2)],
        ['新聞情緒', sent.label + '（' + sent.score.toFixed(2) + '，' + sent.count + ' 則模擬新聞）']
      ];
      rows.forEach(function (r) { card.appendChild(S.kv(r[0], r[1])); });
      var bt = backtestSma(sym, 10, 30, 500);
      card.appendChild(S.h('div', 'ac-subhead', '均線交叉回測（模擬，過去績效不代表未來）'));
      card.appendChild(S.kv('MA10/30 策略', S.fmtPct(bt.returnPct, 1) + ' · ' + bt.trades + ' 次交易'));
      card.appendChild(S.kv('買入持有', S.fmtPct(bt.buyHoldPct, 1)));
      card.appendChild(S.kv('策略最大回撤', (bt.maxDrawdown * 100).toFixed(1) + '%'));
      return card;
    }
    function alertPanel(q) {
      var card = S.card();
      card.appendChild(S.sectionTitle('價格提醒（模擬）'));
      var mine = state.alerts.filter(function (a) { return a.symbol === q.symbol; });
      if (!mine.length) card.appendChild(S.h('div', 'ac-muted', '尚無提醒'));
      mine.forEach(function (a) {
        var row = S.h('div', 'ac-alert-row');
        var label = a.condition === 'above' ? '漲到 ' + a.price
          : a.condition === 'below' ? '跌到 ' + a.price
          : a.condition === 'pctUp' ? '單日漲 ' + a.price + '%'
          : '單日跌 ' + a.price + '%';
        S.add(row,
          S.h('span', '', (a.active ? '🔔 ' : '✅ ') + label + (a.triggeredPrice ? '（觸發於 ' + a.triggeredPrice + '）' : '')),
          S.iconBtn('✕', '刪除提醒', function () {
            state.alerts = state.alerts.filter(function (x) { return x.id !== a.id; });
            persist(); renderMain();
          }));
        card.appendChild(row);
      });
      var condSel = S.select([
        { value: 'above', label: '價格漲到' }, { value: 'below', label: '價格跌到' },
        { value: 'pctUp', label: '單日漲幅 %' }, { value: 'pctDown', label: '單日跌幅 %' }
      ], 'above');
      var priceInput = S.input('目標', (q.price * 1.05).toFixed(2));
      priceInput.type = 'number'; priceInput.step = '0.01';
      var form = S.h('div', 'ac-inline-form');
      S.add(form, condSel, priceInput, S.btn('新增提醒', function () {
        var v = parseFloat(priceInput.value);
        if (!(v > 0)) { S.toast(layout.root, '請輸入有效數字'); return; }
        state.alerts.unshift({ id: S.uid('alert'), symbol: q.symbol, condition: condSel.value,
          price: v, active: true, createdAt: Date.now() });
        persist(); renderMain();
        S.toast(layout.root, '🔔 提醒已建立（模擬）');
      }, 'ac-btn-primary'));
      card.appendChild(form);
      return card;
    }
    function newsPanel(sym, limit) {
      var card = S.card();
      card.appendChild(S.sectionTitle(sym ? '相關新聞（模擬）' : '市場新聞（模擬）'));
      newsFor(sym, limit || 12).forEach(function (n) {
        var item = S.h('button', 'ac-news-item');
        item.type = 'button';
        var dot = S.h('span', 'ac-sent-dot ' + (n.sentiment > 0 ? 'ac-up' : n.sentiment < 0 ? 'ac-down' : 'ac-flat'),
          n.sentiment > 0 ? '▲' : n.sentiment < 0 ? '▼' : '●');
        var body = S.h('span', 'ac-news-body');
        S.add(body, S.h('span', 'ac-news-title', n.zh),
          S.h('span', 'ac-news-meta', n.symbol + ' · ' + n.source + ' · ' +
            (n.hoursAgo < 24 ? n.hoursAgo + ' 小時前' : Math.floor(n.hoursAgo / 24) + ' 天前')));
        S.add(item, dot, body);
        item.addEventListener('click', function () {
          state.symbol = n.symbol; state.tab = 'market';
          persist(); renderSide(); renderMain();
        });
        card.appendChild(item);
      });
      return card;
    }
    function moversPanel() {
      var mv = movers(state.tick, 8);
      var card = S.card();
      card.appendChild(S.sectionTitle('市場排行（模擬）',
        S.badge('上漲 ' + mv.breadth.up + ' · 下跌 ' + mv.breadth.down + ' · 平盤 ' + mv.breadth.flat)));
      var cols = S.h('div', 'ac-three-col');
      [['漲幅榜', mv.gainers], ['跌幅榜', mv.losers], ['成交量榜', mv.active]].forEach(function (pair) {
        var col = S.h('div', 'ac-mover-col');
        col.appendChild(S.h('div', 'ac-subhead', pair[0]));
        pair[1].forEach(function (q) {
          col.appendChild(S.listItem({
            title: q.symbol + ' ' + q.zh, sub: S.fmtNum(q.price, 2),
            meta: S.fmtPct(q.changePct),
            onClick: function () { state.symbol = q.symbol; persist(); renderSide(); renderMain(); }
          }));
        });
        cols.appendChild(col);
      });
      card.appendChild(cols);
      return card;
    }
    function renderPortfolio() {
      var pv = portfolioValue(state.portfolio, state.tick);
      main.appendChild(S.header('模擬投資組合', '虛擬資金 · 非投資建議',
        [S.btn('重置組合', function () {
          S.confirm(layout.root, '重置模擬組合', '將清除所有持股與交易紀錄，現金回到 NT$1,000,000。', '重置', function () {
            state.portfolio = newPortfolio(1000000); persist(); renderMain();
          });
        }, 'ac-btn-ghost')]));
      var stats = S.h('div', 'ac-stat-grid');
      stats.appendChild(S.stat('總資產', S.fmtMoney(pv.total, 'NT$')));
      stats.appendChild(S.stat('現金', S.fmtMoney(pv.cash, 'NT$'), pv.cashWeight.toFixed(1) + '%'));
      stats.appendChild(S.stat('股票市值', S.fmtMoney(pv.stockValue, 'NT$')));
      stats.appendChild(S.stat('未實現損益', S.fmtMoney(pv.unrealized, 'NT$'), S.fmtPct(pv.unrealizedPct)));
      stats.appendChild(S.stat('已實現損益', S.fmtMoney(pv.realized, 'NT$')));
      stats.appendChild(S.stat('持股檔數', String(pv.holdings.length)));
      main.appendChild(stats);
      if (!pv.holdings.length) {
        main.appendChild(S.empty('💼', '尚無持股', '到市場總覽挑一檔虛構股票，用虛擬資金練習買賣'));
      } else {
        var table = S.h('div', 'ac-table');
        var head = S.h('div', 'ac-table-head ac-holdings-grid');
        ['代號', '股數', '均價', '現價', '市值', '損益', '權重'].forEach(function (t) {
          head.appendChild(S.h('span', '', t));
        });
        table.appendChild(head);
        pv.holdings.forEach(function (hld) {
          var row = S.h('button', 'ac-table-row ac-holdings-grid');
          row.type = 'button';
          S.add(row,
            S.h('span', '', hld.symbol + ' ' + hld.zh),
            S.h('span', '', S.fmtNum(hld.qty)),
            S.h('span', '', hld.avgCost.toFixed(2)),
            S.h('span', '', hld.price.toFixed(2)),
            S.h('span', '', S.fmtMoney(hld.value, 'NT$')),
            S.h('span', colorCls(hld.pnlPct), S.fmtMoney(hld.pnl, 'NT$') + ' (' + S.fmtPct(hld.pnlPct, 1) + ')'),
            S.h('span', '', hld.weight.toFixed(1) + '%'));
          row.addEventListener('click', function () {
            state.symbol = hld.symbol; state.tab = 'market';
            persist(); renderSide(); renderMain();
          });
          table.appendChild(row);
        });
        main.appendChild(table);
        var alloc = S.card();
        alloc.appendChild(S.sectionTitle('產業配置'));
        Object.keys(pv.bySector).sort(function (a, b) { return pv.bySector[b] - pv.bySector[a]; })
          .forEach(function (sec) {
            var row = S.h('div', 'ac-alloc-row');
            S.add(row, S.h('span', 'ac-alloc-name', sec),
              S.progress(pv.total ? pv.bySector[sec] / pv.total : 0),
              S.h('span', 'ac-alloc-val', (pv.bySector[sec] / pv.total * 100).toFixed(1) + '%'));
            alloc.appendChild(row);
          });
        var divs = dividendEstimate(pv.holdings);
        var totalDiv = divs.reduce(function (a, d) { return a + d.annual; }, 0);
        alloc.appendChild(S.kv('預估年股利（模擬）', S.fmtMoney(totalDiv, 'NT$') + ' · 月均 ' + S.fmtMoney(totalDiv / 12, 'NT$')));
        main.appendChild(alloc);
      }
      var trades = S.card();
      trades.appendChild(S.sectionTitle('交易紀錄', S.badge(state.portfolio.trades.length + ' 筆')));
      if (!state.portfolio.trades.length) trades.appendChild(S.h('div', 'ac-muted', '尚無交易'));
      state.portfolio.trades.slice(0, 40).forEach(function (tr) {
        trades.appendChild(S.kv(
          (tr.side === 'buy' ? '🟥 買入 ' : '🟩 賣出 ') + tr.symbol + ' ' + S.fmtNum(tr.qty) + ' 股 @ ' + tr.price.toFixed(2),
          S.fmtDateTime(tr.ts) + (tr.realized != null ? ' · 已實現 ' + S.fmtMoney(tr.realized, 'NT$') : '')));
      });
      main.appendChild(trades);
    }
    function renderScreener() {
      main.appendChild(S.header('選股器', '從 ' + TICKERS.length + ' 檔虛構股票中篩選（模擬）'));
      var filters = { sector: '', maxPe: '', minYield: '', minChange: '', maxBeta: '', sortBy: 'marketCapM' };
      var form = S.card('ac-filter-form');
      var sectorSel = S.select([{ value: '', label: '全部產業' }].concat(
        SECTORS.map(function (s) { return { value: s, label: s }; })), '');
      var peInput = S.input('例如 20', ''); peInput.type = 'number';
      var yieldInput = S.input('例如 2', ''); yieldInput.type = 'number'; yieldInput.step = '0.1';
      var changeInput = S.input('例如 1', ''); changeInput.type = 'number'; changeInput.step = '0.1';
      var betaInput = S.input('例如 1.2', ''); betaInput.type = 'number'; betaInput.step = '0.1';
      var sortSel = S.select([
        { value: 'marketCapM', label: '市值' }, { value: 'changePct', label: '漲跌幅' },
        { value: 'volume', label: '成交量' }, { value: 'dividendYield', label: '殖利率' },
        { value: 'pe', label: '本益比' }, { value: 'price', label: '股價' }
      ], 'marketCapM');
      var grid = S.h('div', 'ac-form-grid');
      S.add(grid,
        S.field('產業', sectorSel), S.field('本益比上限', peInput),
        S.field('殖利率下限 %', yieldInput), S.field('今日漲幅下限 %', changeInput),
        S.field('Beta 上限', betaInput), S.field('排序', sortSel));
      form.appendChild(grid);
      var results = S.h('div', 'ac-screener-results');
      function run() {
        filters.sector = sectorSel.value;
        filters.maxPe = peInput.value === '' ? null : parseFloat(peInput.value);
        filters.minYield = yieldInput.value === '' ? null : parseFloat(yieldInput.value);
        filters.minChange = changeInput.value === '' ? null : parseFloat(changeInput.value);
        filters.maxBeta = betaInput.value === '' ? null : parseFloat(betaInput.value);
        filters.sortBy = sortSel.value;
        var list = screener(filters, state.tick).slice(0, 60);
        S.clear(results);
        results.appendChild(S.sectionTitle('結果', S.badge(list.length + ' 檔')));
        if (!list.length) { results.appendChild(S.empty('🔎', '沒有符合條件的股票', '放寬篩選條件再試')); return; }
        var table = S.h('div', 'ac-table');
        var head = S.h('div', 'ac-table-head ac-screener-grid');
        ['代號', '現價', '漲跌', '本益比', '殖利率', 'Beta', '市值(百萬)'].forEach(function (t) {
          head.appendChild(S.h('span', '', t));
        });
        table.appendChild(head);
        list.forEach(function (q) {
          var row = S.h('button', 'ac-table-row ac-screener-grid');
          row.type = 'button';
          S.add(row,
            S.h('span', '', q.symbol + ' ' + q.zh),
            S.h('span', '', q.price.toFixed(2)),
            S.h('span', colorCls(q.changePct), S.fmtPct(q.changePct)),
            S.h('span', '', q.pe.toFixed(1)),
            S.h('span', '', q.dividendYield.toFixed(2) + '%'),
            S.h('span', '', q.beta.toFixed(2)),
            S.h('span', '', S.fmtNum(q.marketCapM)));
          row.addEventListener('click', function () {
            state.symbol = q.symbol; state.tab = 'market';
            persist(); renderSide(); renderMain();
          });
          table.appendChild(row);
        });
        results.appendChild(table);
      }
      form.appendChild(S.btn('套用篩選', run, 'ac-btn-primary'));
      main.appendChild(form);
      main.appendChild(results);
      var sectorsCard = S.card();
      sectorsCard.appendChild(S.sectionTitle('產業熱力（模擬）'));
      var heat = S.h('div', 'ac-heat-grid');
      sectorStats(state.tick).forEach(function (s) {
        var cell = S.h('button', 'ac-heat-cell');
        cell.type = 'button';
        var intensity = clamp(Math.abs(s.avgChangePct) / 3, 0.08, 0.85);
        cell.style.background = s.avgChangePct >= 0
          ? 'rgba(255,59,48,' + intensity + ')' : 'rgba(52,199,89,' + intensity + ')';
        S.add(cell, S.h('span', 'ac-heat-name', s.sector),
          S.h('span', 'ac-heat-val', S.fmtPct(s.avgChangePct)),
          S.h('span', 'ac-heat-sub', s.count + ' 檔 · 領漲 ' + (s.best ? s.best.symbol : '—')));
        cell.addEventListener('click', function () { sectorSel.value = s.sector; run(); });
        heat.appendChild(cell);
      });
      sectorsCard.appendChild(heat);
      main.appendChild(sectorsCard);
      run();
    }
    function renderNews() {
      main.appendChild(S.header('模擬新聞', NEWS.length + ' 則虛構新聞 · 非投資建議'));
      var search = S.searchInput('搜尋新聞關鍵字或代號', function (q) { draw(q); });
      main.appendChild(search);
      var box = S.h('div', '');
      main.appendChild(box);
      function draw(q) {
        S.clear(box);
        var list = NEWS.filter(function (n) {
          return !q || n.zh.indexOf(q) >= 0 || n.symbol.toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
            n.en.toLowerCase().indexOf(q.toLowerCase()) >= 0;
        }).slice().sort(function (a, b) { return a.hoursAgo - b.hoursAgo; }).slice(0, 60);
        if (!list.length) { box.appendChild(S.empty('📰', '找不到新聞', '換個關鍵字試試')); return; }
        list.forEach(function (n) {
          var card = S.card('ac-news-card');
          S.add(card,
            S.h('div', 'ac-news-card-title', n.zh),
            S.h('div', 'ac-news-card-en', n.en),
            S.h('div', 'ac-news-meta', n.symbol + ' · ' + n.source + ' · 情緒 ' +
              (n.sentiment > 0 ? '偏多' : n.sentiment < 0 ? '偏空' : '中性') + ' · ' +
              (n.hoursAgo < 24 ? n.hoursAgo + ' 小時前' : Math.floor(n.hoursAgo / 24) + ' 天前')));
          card.addEventListener('click', function () {
            state.symbol = n.symbol; state.tab = 'market';
            persist(); renderSide(); renderMain();
          });
          box.appendChild(card);
        });
      }
      draw('');
    }
    function renderTools() {
      main.appendChild(S.header('工具與辭典', '定期定額試算 · 股市辭典（教育用途）'));
      var dca = S.card();
      dca.appendChild(S.sectionTitle('定期定額試算（假設報酬，非保證）'));
      var monthly = S.input('每月金額', '10000'); monthly.type = 'number';
      var years = S.input('年數', '10'); years.type = 'number';
      var ret = S.input('假設年報酬 %', '6'); ret.type = 'number'; ret.step = '0.5';
      var dcaOut = S.h('div', '');
      var dcaCanvas = document.createElement('canvas');
      dcaCanvas.className = 'ac-chart';
      function runDca() {
        var plan = dcaPlan(parseFloat(monthly.value) || 0, parseFloat(years.value) || 0,
          (parseFloat(ret.value) || 0) / 100);
        S.clear(dcaOut);
        S.add(dcaOut,
          S.kv('投入總額', S.fmtMoney(plan.contributed, 'NT$')),
          S.kv('期末金額（假設）', S.fmtMoney(plan.final, 'NT$')),
          S.kv('假設獲利', S.fmtMoney(plan.gain, 'NT$')));
        var w = Math.max(420, main.clientWidth - 80 || 640), h = 180;
        var c = S.fitCanvas(dcaCanvas, w, h);
        var maxV = Math.max.apply(null, plan.series.map(function (p) { return p.balance; }).concat([1]));
        var ptsB = plan.series.map(function (p, i) {
          return { x: 40 + (w - 56) * i / Math.max(1, plan.series.length - 1), y: 12 + (h - 36) * (1 - p.balance / maxV) };
        });
        var ptsC = plan.series.map(function (p, i) {
          return { x: 40 + (w - 56) * i / Math.max(1, plan.series.length - 1), y: 12 + (h - 36) * (1 - p.contributed / maxV) };
        });
        S.drawLine(c, ptsB, '#0a84ff', 2.4, { baseY: h - 24, color: 'rgba(10,132,255,0.15)' });
        S.drawLine(c, ptsC, '#ff9500', 2, null);
        c.fillStyle = 'rgba(150,160,180,0.95)';
        c.font = '11px system-ui, sans-serif';
        c.fillText('藍：假設期末金額　橙：投入總額', 40, h - 6);
      }
      var grid = S.h('div', 'ac-form-grid');
      S.add(grid, S.field('每月投入 NT$', monthly), S.field('年數', years), S.field('假設年報酬 %', ret));
      dca.appendChild(grid);
      dca.appendChild(S.btn('試算', runDca, 'ac-btn-primary'));
      dca.appendChild(dcaOut);
      dca.appendChild(dcaCanvas);
      main.appendChild(dca);
      runDca();
      var dict = S.card();
      dict.appendChild(S.sectionTitle('股市辭典', S.badge(GLOSSARY.length + ' 詞')));
      var dictBox = S.h('div', '');
      var dictSearch = S.searchInput('搜尋詞彙', function (q) { drawDict(q); });
      dict.appendChild(dictSearch);
      dict.appendChild(dictBox);
      function drawDict(q) {
        S.clear(dictBox);
        var list = GLOSSARY.filter(function (g) {
          return !q || g.term.indexOf(q) >= 0 || g.defn.indexOf(q) >= 0;
        }).slice(0, 80);
        if (!list.length) { dictBox.appendChild(S.empty('📖', '找不到詞彙')); return; }
        list.forEach(function (g) {
          var row = S.h('div', 'ac-dict-row');
          S.add(row, S.h('span', 'ac-dict-term', g.term),
            S.badge(g.cat), S.h('span', 'ac-dict-def', g.defn));
          dictBox.appendChild(row);
        });
      }
      drawDict('');
      main.appendChild(dict);
      main.appendChild(S.h('div', 'ac-disclaimer',
        '⚠️ 全部為模擬資料與教育內容，非投資建議。過去模擬績效不代表未來結果。'));
    }
    renderSide();
    renderMain();
    var liveTimer = setInterval(function () {
      if (!state.live) return;
      state.tick++;
      var triggered = checkAlerts(state.alerts, state.tick);
      if (triggered.length) {
        persist();
        triggered.forEach(function (a) {
          S.ctxNotify(ctx, '🔔 價格提醒（模擬）', a.symbol + ' 已觸發，現價 ' + a.triggeredPrice);
          S.toast(layout.root, '🔔 ' + a.symbol + ' 提醒觸發：' + a.triggeredPrice);
        });
      }
      renderSide();
      if (state.tab === 'market' || state.tab === 'watch' || state.tab === 'portfolio') renderMain();
    }, 6000);
    timers.push(liveTimer);
    return { destroy: function () { timers.forEach(clearInterval); persist(); } };
  }
  S_register();
  function S_register() {
    if (typeof WBP !== 'undefined' && WBP.registerApp) {
      WBP.registerApp({
        id: 'stocks', name: '股市', icon: '📈', category: 'Finance',
        open: function (el, ctx) { return openStocks(el, ctx); }
      });
    }
  }
})();

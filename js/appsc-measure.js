/* WhiskyBossPad Measure — AR-style ruler, units, level, protractor.
   Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var UNITS = [
    {"cat": "長度", "id": "mm", "zh": "毫米", "en": "millimeter", "factor": 0.001, "symbol": "mm"},
    {"cat": "長度", "id": "cm", "zh": "公分", "en": "centimeter", "factor": 0.01, "symbol": "cm"},
    {"cat": "長度", "id": "m", "zh": "公尺", "en": "meter", "factor": 1, "symbol": "m"},
    {"cat": "長度", "id": "km", "zh": "公里", "en": "kilometer", "factor": 1000, "symbol": "km"},
    {"cat": "長度", "id": "in", "zh": "英吋", "en": "inch", "factor": 0.0254, "symbol": "in"},
    {"cat": "長度", "id": "ft", "zh": "英尺", "en": "foot", "factor": 0.3048, "symbol": "ft"},
    {"cat": "長度", "id": "yd", "zh": "碼", "en": "yard", "factor": 0.9144, "symbol": "yd"},
    {"cat": "長度", "id": "mi", "zh": "英里", "en": "mile", "factor": 1609.344, "symbol": "mi"},
    {"cat": "長度", "id": "nmi", "zh": "海里", "en": "nautical mile", "factor": 1852, "symbol": "nmi"},
    {"cat": "長度", "id": "li", "zh": "里（市制）", "en": "li", "factor": 500, "symbol": "里"},
    {"cat": "長度", "id": "zhang", "zh": "丈", "en": "zhang", "factor": 3.3333, "symbol": "丈"},
    {"cat": "長度", "id": "chi", "zh": "尺（台尺）", "en": "taiwan chi", "factor": 0.30303, "symbol": "尺"},
    {"cat": "長度", "id": "cun", "zh": "寸", "en": "cun", "factor": 0.030303, "symbol": "寸"},
    {"cat": "長度", "id": "fen", "zh": "分", "en": "fen", "factor": 0.0030303, "symbol": "分"},
    {"cat": "長度", "id": "au", "zh": "天文單位", "en": "astronomical unit", "factor": 149600000000.0, "symbol": "AU"},
    {"cat": "長度", "id": "ly", "zh": "光年", "en": "light year", "factor": 9461000000000000.0, "symbol": "ly"},
    {"cat": "長度", "id": "pc", "zh": "秒差距", "en": "parsec", "factor": 3.086e+16, "symbol": "pc"},
    {"cat": "長度", "id": "angstrom", "zh": "埃", "en": "angstrom", "factor": 1e-10, "symbol": "Å"},
    {"cat": "長度", "id": "nm", "zh": "奈米", "en": "nanometer", "factor": 1e-09, "symbol": "nm"},
    {"cat": "長度", "id": "um", "zh": "微米", "en": "micrometer", "factor": 1e-06, "symbol": "µm"},
    {"cat": "長度", "id": "fathom", "zh": "噚", "en": "fathom", "factor": 1.8288, "symbol": "ftm"},
    {"cat": "長度", "id": "chain", "zh": "鏈", "en": "chain", "factor": 20.1168, "symbol": "ch"},
    {"cat": "長度", "id": "furlong", "zh": "浪", "en": "furlong", "factor": 201.168, "symbol": "fur"},
    {"cat": "長度", "id": "league", "zh": "里格", "en": "league", "factor": 4828.03, "symbol": "lea"},
    {"cat": "長度", "id": "hand", "zh": "掌（馬高）", "en": "hand", "factor": 0.1016, "symbol": "hh"},
    {"cat": "長度", "id": "span", "zh": "拃", "en": "span", "factor": 0.2286, "symbol": "span"},
    {"cat": "長度", "id": "cubit", "zh": "腕尺", "en": "cubit", "factor": 0.4572, "symbol": "cubit"},
    {"cat": "面積", "id": "mm2", "zh": "平方毫米", "en": "square millimeter", "factor": 1e-06, "symbol": "mm²"},
    {"cat": "面積", "id": "cm2", "zh": "平方公分", "en": "square centimeter", "factor": 0.0001, "symbol": "cm²"},
    {"cat": "面積", "id": "m2", "zh": "平方公尺", "en": "square meter", "factor": 1, "symbol": "m²"},
    {"cat": "面積", "id": "km2", "zh": "平方公里", "en": "square kilometer", "factor": 1000000.0, "symbol": "km²"},
    {"cat": "面積", "id": "ha", "zh": "公頃", "en": "hectare", "factor": 10000, "symbol": "ha"},
    {"cat": "面積", "id": "are", "zh": "公畝", "en": "are", "factor": 100, "symbol": "a"},
    {"cat": "面積", "id": "acre", "zh": "英畝", "en": "acre", "factor": 4046.86, "symbol": "ac"},
    {"cat": "面積", "id": "ft2", "zh": "平方英尺", "en": "square foot", "factor": 0.092903, "symbol": "ft²"},
    {"cat": "面積", "id": "in2", "zh": "平方英吋", "en": "square inch", "factor": 0.00064516, "symbol": "in²"},
    {"cat": "面積", "id": "yd2", "zh": "平方碼", "en": "square yard", "factor": 0.836127, "symbol": "yd²"},
    {"cat": "面積", "id": "mi2", "zh": "平方英里", "en": "square mile", "factor": 2589988, "symbol": "mi²"},
    {"cat": "面積", "id": "ping", "zh": "坪", "en": "ping", "factor": 3.30579, "symbol": "坪"},
    {"cat": "面積", "id": "jia", "zh": "甲（台）", "en": "jia", "factor": 9699.17, "symbol": "甲"},
    {"cat": "面積", "id": "fen_area", "zh": "分（台）", "en": "fen area", "factor": 969.917, "symbol": "分"},
    {"cat": "面積", "id": "mu", "zh": "畝（市）", "en": "mu", "factor": 666.667, "symbol": "畝"},
    {"cat": "面積", "id": "qing", "zh": "頃", "en": "qing", "factor": 66666.7, "symbol": "頃"},
    {"cat": "體積", "id": "ml", "zh": "毫升", "en": "milliliter", "factor": 0.001, "symbol": "mL"},
    {"cat": "體積", "id": "l", "zh": "公升", "en": "liter", "factor": 1, "symbol": "L"},
    {"cat": "體積", "id": "m3", "zh": "立方公尺", "en": "cubic meter", "factor": 1000, "symbol": "m³"},
    {"cat": "體積", "id": "cm3", "zh": "立方公分", "en": "cubic centimeter", "factor": 0.001, "symbol": "cm³"},
    {"cat": "體積", "id": "cc", "zh": "cc", "en": "cc", "factor": 0.001, "symbol": "cc"},
    {"cat": "體積", "id": "gal_us", "zh": "美制加侖", "en": "US gallon", "factor": 3.78541, "symbol": "gal"},
    {"cat": "體積", "id": "gal_uk", "zh": "英制加侖", "en": "UK gallon", "factor": 4.54609, "symbol": "gal"},
    {"cat": "體積", "id": "qt", "zh": "夸脫", "en": "quart", "factor": 0.946353, "symbol": "qt"},
    {"cat": "體積", "id": "pt", "zh": "品脫", "en": "pint", "factor": 0.473176, "symbol": "pt"},
    {"cat": "體積", "id": "cup", "zh": "杯（美）", "en": "cup", "factor": 0.236588, "symbol": "cup"},
    {"cat": "體積", "id": "floz", "zh": "液體盎司", "en": "fluid ounce", "factor": 0.0295735, "symbol": "fl oz"},
    {"cat": "體積", "id": "tbsp", "zh": "大匙", "en": "tablespoon", "factor": 0.0147868, "symbol": "tbsp"},
    {"cat": "體積", "id": "tsp", "zh": "小匙", "en": "teaspoon", "factor": 0.00492892, "symbol": "tsp"},
    {"cat": "體積", "id": "bbl", "zh": "桶（石油）", "en": "barrel", "factor": 158.987, "symbol": "bbl"},
    {"cat": "體積", "id": "ft3", "zh": "立方英尺", "en": "cubic foot", "factor": 28.3168, "symbol": "ft³"},
    {"cat": "體積", "id": "in3", "zh": "立方英吋", "en": "cubic inch", "factor": 0.0163871, "symbol": "in³"},
    {"cat": "體積", "id": "yd3", "zh": "立方碼", "en": "cubic yard", "factor": 764.555, "symbol": "yd³"},
    {"cat": "體積", "id": "dou", "zh": "斗（台）", "en": "dou", "factor": 18.04, "symbol": "斗"},
    {"cat": "體積", "id": "sheng", "zh": "升（台）", "en": "sheng", "factor": 1.804, "symbol": "升"},
    {"cat": "質量", "id": "mg", "zh": "毫克", "en": "milligram", "factor": 1e-06, "symbol": "mg"},
    {"cat": "質量", "id": "g", "zh": "公克", "en": "gram", "factor": 0.001, "symbol": "g"},
    {"cat": "質量", "id": "kg", "zh": "公斤", "en": "kilogram", "factor": 1, "symbol": "kg"},
    {"cat": "質量", "id": "t", "zh": "公噸", "en": "tonne", "factor": 1000, "symbol": "t"},
    {"cat": "質量", "id": "lb", "zh": "磅", "en": "pound", "factor": 0.453592, "symbol": "lb"},
    {"cat": "質量", "id": "oz", "zh": "盎司", "en": "ounce", "factor": 0.0283495, "symbol": "oz"},
    {"cat": "質量", "id": "st", "zh": "英石", "en": "stone", "factor": 6.35029, "symbol": "st"},
    {"cat": "質量", "id": "jin_tw", "zh": "台斤", "en": "taiwan jin", "factor": 0.6, "symbol": "台斤"},
    {"cat": "質量", "id": "liang_tw", "zh": "台兩", "en": "taiwan liang", "factor": 0.0375, "symbol": "台兩"},
    {"cat": "質量", "id": "jin_cn", "zh": "市斤", "en": "jin", "factor": 0.5, "symbol": "斤"},
    {"cat": "質量", "id": "liang_cn", "zh": "市兩", "en": "liang", "factor": 0.05, "symbol": "兩"},
    {"cat": "質量", "id": "carat", "zh": "克拉", "en": "carat", "factor": 0.0002, "symbol": "ct"},
    {"cat": "質量", "id": "grain", "zh": "格令", "en": "grain", "factor": 6.47989e-05, "symbol": "gr"},
    {"cat": "質量", "id": "dram", "zh": "打蘭", "en": "dram", "factor": 0.00177185, "symbol": "dr"},
    {"cat": "質量", "id": "ton_us", "zh": "美噸", "en": "short ton", "factor": 907.185, "symbol": "ton"},
    {"cat": "質量", "id": "ton_uk", "zh": "英噸", "en": "long ton", "factor": 1016.05, "symbol": "ton"},
    {"cat": "速度", "id": "ms", "zh": "公尺/秒", "en": "meter per second", "factor": 1, "symbol": "m/s"},
    {"cat": "速度", "id": "kmh", "zh": "公里/小時", "en": "kilometer per hour", "factor": 0.2777777777777778, "symbol": "km/h"},
    {"cat": "速度", "id": "mph", "zh": "英里/小時", "en": "mile per hour", "factor": 0.44704, "symbol": "mph"},
    {"cat": "速度", "id": "knot", "zh": "節", "en": "knot", "factor": 0.514444, "symbol": "kn"},
    {"cat": "速度", "id": "fts", "zh": "英尺/秒", "en": "foot per second", "factor": 0.3048, "symbol": "ft/s"},
    {"cat": "速度", "id": "mach", "zh": "馬赫", "en": "mach", "factor": 343, "symbol": "Ma"},
    {"cat": "速度", "id": "c", "zh": "光速", "en": "speed of light", "factor": 299792458, "symbol": "c"},
    {"cat": "壓力", "id": "pa", "zh": "帕斯卡", "en": "pascal", "factor": 1, "symbol": "Pa"},
    {"cat": "壓力", "id": "kpa", "zh": "千帕", "en": "kilopascal", "factor": 1000, "symbol": "kPa"},
    {"cat": "壓力", "id": "bar", "zh": "巴", "en": "bar", "factor": 100000, "symbol": "bar"},
    {"cat": "壓力", "id": "atm", "zh": "大氣壓", "en": "atmosphere", "factor": 101325, "symbol": "atm"},
    {"cat": "壓力", "id": "psi", "zh": "磅/平方英吋", "en": "psi", "factor": 6894.76, "symbol": "psi"},
    {"cat": "壓力", "id": "mmhg", "zh": "毫米汞柱", "en": "mmHg", "factor": 133.322, "symbol": "mmHg"},
    {"cat": "壓力", "id": "torr", "zh": "托", "en": "torr", "factor": 133.322, "symbol": "Torr"},
    {"cat": "壓力", "id": "inhg", "zh": "英吋汞柱", "en": "inch of mercury", "factor": 3386.39, "symbol": "inHg"},
    {"cat": "壓力", "id": "kgcm2", "zh": "公斤/平方公分", "en": "kg per cm2", "factor": 98066.5, "symbol": "kgf/cm²"},
    {"cat": "能量", "id": "j", "zh": "焦耳", "en": "joule", "factor": 1, "symbol": "J"},
    {"cat": "能量", "id": "kj", "zh": "千焦", "en": "kilojoule", "factor": 1000, "symbol": "kJ"},
    {"cat": "能量", "id": "cal", "zh": "卡路里", "en": "calorie", "factor": 4.184, "symbol": "cal"},
    {"cat": "能量", "id": "kcal", "zh": "大卡", "en": "kilocalorie", "factor": 4184, "symbol": "kcal"},
    {"cat": "能量", "id": "kwh", "zh": "度（千瓦時）", "en": "kilowatt hour", "factor": 3600000, "symbol": "kWh"},
    {"cat": "能量", "id": "ev", "zh": "電子伏特", "en": "electron volt", "factor": 1.602e-19, "symbol": "eV"},
    {"cat": "能量", "id": "btu", "zh": "英熱單位", "en": "BTU", "factor": 1055.06, "symbol": "BTU"},
    {"cat": "能量", "id": "ftlb", "zh": "英尺磅", "en": "foot pound", "factor": 1.35582, "symbol": "ft·lb"},
    {"cat": "功率", "id": "w", "zh": "瓦特", "en": "watt", "factor": 1, "symbol": "W"},
    {"cat": "功率", "id": "kw", "zh": "千瓦", "en": "kilowatt", "factor": 1000, "symbol": "kW"},
    {"cat": "功率", "id": "mw", "zh": "百萬瓦", "en": "megawatt", "factor": 1000000.0, "symbol": "MW"},
    {"cat": "功率", "id": "hp", "zh": "馬力", "en": "horsepower", "factor": 745.7, "symbol": "hp"},
    {"cat": "功率", "id": "ps", "zh": "公制馬力", "en": "metric horsepower", "factor": 735.5, "symbol": "PS"},
    {"cat": "功率", "id": "btuh", "zh": "BTU/小時", "en": "BTU per hour", "factor": 0.293071, "symbol": "BTU/h"},
    {"cat": "角度", "id": "deg", "zh": "度", "en": "degree", "factor": 1, "symbol": "°"},
    {"cat": "角度", "id": "rad", "zh": "弧度", "en": "radian", "factor": 57.2958, "symbol": "rad"},
    {"cat": "角度", "id": "grad", "zh": "百分度", "en": "gradian", "factor": 0.9, "symbol": "gon"},
    {"cat": "角度", "id": "arcmin", "zh": "角分", "en": "arcminute", "factor": 0.016666666666666666, "symbol": "′"},
    {"cat": "角度", "id": "arcsec", "zh": "角秒", "en": "arcsecond", "factor": 0.0002777777777777778, "symbol": "″"},
    {"cat": "角度", "id": "turn", "zh": "圈", "en": "turn", "factor": 360, "symbol": "turn"},
    {"cat": "角度", "id": "quadrant", "zh": "直角", "en": "quadrant", "factor": 90, "symbol": "quad"},
    {"cat": "時間", "id": "ms_t", "zh": "毫秒", "en": "millisecond", "factor": 0.001, "symbol": "ms"},
    {"cat": "時間", "id": "s", "zh": "秒", "en": "second", "factor": 1, "symbol": "s"},
    {"cat": "時間", "id": "min", "zh": "分鐘", "en": "minute", "factor": 60, "symbol": "min"},
    {"cat": "時間", "id": "h", "zh": "小時", "en": "hour", "factor": 3600, "symbol": "h"},
    {"cat": "時間", "id": "day", "zh": "天", "en": "day", "factor": 86400, "symbol": "d"},
    {"cat": "時間", "id": "week", "zh": "星期", "en": "week", "factor": 604800, "symbol": "wk"},
    {"cat": "時間", "id": "month", "zh": "月（平均）", "en": "month", "factor": 2629746, "symbol": "mo"},
    {"cat": "時間", "id": "year", "zh": "年", "en": "year", "factor": 31557600, "symbol": "yr"},
    {"cat": "時間", "id": "decade", "zh": "十年", "en": "decade", "factor": 315576000, "symbol": "dec"},
    {"cat": "時間", "id": "century", "zh": "世紀", "en": "century", "factor": 3155760000, "symbol": "cent"},
    {"cat": "資料", "id": "bit", "zh": "位元", "en": "bit", "factor": 0.125, "symbol": "bit"},
    {"cat": "資料", "id": "byte", "zh": "位元組", "en": "byte", "factor": 1, "symbol": "B"},
    {"cat": "資料", "id": "kb", "zh": "KB", "en": "kilobyte", "factor": 1000, "symbol": "KB"},
    {"cat": "資料", "id": "mb", "zh": "MB", "en": "megabyte", "factor": 1000000.0, "symbol": "MB"},
    {"cat": "資料", "id": "gb", "zh": "GB", "en": "gigabyte", "factor": 1000000000.0, "symbol": "GB"},
    {"cat": "資料", "id": "tb", "zh": "TB", "en": "terabyte", "factor": 1000000000000.0, "symbol": "TB"},
    {"cat": "資料", "id": "pb", "zh": "PB", "en": "petabyte", "factor": 1000000000000000.0, "symbol": "PB"},
    {"cat": "資料", "id": "kib", "zh": "KiB", "en": "kibibyte", "factor": 1024, "symbol": "KiB"},
    {"cat": "資料", "id": "mib", "zh": "MiB", "en": "mebibyte", "factor": 1048576, "symbol": "MiB"},
    {"cat": "資料", "id": "gib", "zh": "GiB", "en": "gibibyte", "factor": 1073741824, "symbol": "GiB"},
    {"cat": "資料", "id": "tib", "zh": "TiB", "en": "tebibyte", "factor": 1099511627776, "symbol": "TiB"},
    {"cat": "力", "id": "n", "zh": "牛頓", "en": "newton", "factor": 1, "symbol": "N"},
    {"cat": "力", "id": "kn_f", "zh": "千牛頓", "en": "kilonewton", "factor": 1000, "symbol": "kN"},
    {"cat": "力", "id": "dyn", "zh": "達因", "en": "dyne", "factor": 1e-05, "symbol": "dyn"},
    {"cat": "力", "id": "kgf", "zh": "公斤力", "en": "kilogram force", "factor": 9.80665, "symbol": "kgf"},
    {"cat": "力", "id": "lbf", "zh": "磅力", "en": "pound force", "factor": 4.44822, "symbol": "lbf"},
    {"cat": "力", "id": "pdl", "zh": "磅達", "en": "poundal", "factor": 0.138255, "symbol": "pdl"},
    {"cat": "頻率", "id": "hz", "zh": "赫茲", "en": "hertz", "factor": 1, "symbol": "Hz"},
    {"cat": "頻率", "id": "khz", "zh": "千赫", "en": "kilohertz", "factor": 1000, "symbol": "kHz"},
    {"cat": "頻率", "id": "mhz", "zh": "百萬赫", "en": "megahertz", "factor": 1000000.0, "symbol": "MHz"},
    {"cat": "頻率", "id": "ghz", "zh": "十億赫", "en": "gigahertz", "factor": 1000000000.0, "symbol": "GHz"},
    {"cat": "頻率", "id": "rpm", "zh": "轉/分鐘", "en": "rpm", "factor": 0.016666666666666666, "symbol": "rpm"},
    {"cat": "照度", "id": "lux", "zh": "勒克斯", "en": "lux", "factor": 1, "symbol": "lx"},
    {"cat": "照度", "id": "fc", "zh": "英尺燭光", "en": "foot candle", "factor": 10.7639, "symbol": "fc"},
    {"cat": "照度", "id": "ph", "zh": "輻透", "en": "phot", "factor": 10000, "symbol": "ph"},
    {"cat": "溫度", "id": "celsius", "zh": "攝氏", "en": "Celsius", "factor": 1, "symbol": "°C"},
    {"cat": "溫度", "id": "fahrenheit", "zh": "華氏", "en": "Fahrenheit", "factor": 1, "symbol": "°F"},
    {"cat": "溫度", "id": "kelvin", "zh": "克耳文", "en": "Kelvin", "factor": 1, "symbol": "K"},
    {"cat": "溫度", "id": "rankine", "zh": "蘭金", "en": "Rankine", "factor": 1, "symbol": "°R"},
  ];
  var REFS = [
    {"name": "Credit card", "zh": "信用卡", "cat": "卡片", "lengthCm": 8.56, "widthCm": 5.4, "heightCm": 0.08},
    {"name": "NT$1000 bill", "zh": "千元鈔票", "cat": "貨幣", "lengthCm": 16.5, "widthCm": 7.0, "heightCm": 0.01},
    {"name": "NT$100 bill", "zh": "百元鈔票", "cat": "貨幣", "lengthCm": 14.5, "widthCm": 6.0, "heightCm": 0.01},
    {"name": "Coin 50", "zh": "50元硬幣", "cat": "貨幣", "lengthCm": 2.8, "widthCm": 2.8, "heightCm": 0.2},
    {"name": "Coin 10", "zh": "10元硬幣", "cat": "貨幣", "lengthCm": 2.6, "widthCm": 2.6, "heightCm": 0.18},
    {"name": "A4 paper", "zh": "A4紙", "cat": "紙張", "lengthCm": 29.7, "widthCm": 21.0, "heightCm": 0.01},
    {"name": "A5 paper", "zh": "A5紙", "cat": "紙張", "lengthCm": 21.0, "widthCm": 14.85, "heightCm": 0.01},
    {"name": "Business card", "zh": "名片", "cat": "卡片", "lengthCm": 9.0, "widthCm": 5.4, "heightCm": 0.03},
    {"name": "Smartphone", "zh": "智慧型手機", "cat": "3C", "lengthCm": 16.0, "widthCm": 7.5, "heightCm": 0.8},
    {"name": "Tablet 11in", "zh": "11吋平板", "cat": "3C", "lengthCm": 24.8, "widthCm": 17.9, "heightCm": 0.6},
    {"name": "Laptop 14in", "zh": "14吋筆電", "cat": "3C", "lengthCm": 32.5, "widthCm": 22.0, "heightCm": 1.6},
    {"name": "Keyboard", "zh": "鍵盤", "cat": "3C", "lengthCm": 44.0, "widthCm": 13.0, "heightCm": 3.0},
    {"name": "Mouse", "zh": "滑鼠", "cat": "3C", "lengthCm": 10.0, "widthCm": 6.0, "heightCm": 3.5},
    {"name": "USB drive", "zh": "隨身碟", "cat": "3C", "lengthCm": 5.5, "widthCm": 1.8, "heightCm": 0.8},
    {"name": "Earphone case", "zh": "耳機盒", "cat": "3C", "lengthCm": 6.0, "widthCm": 4.5, "heightCm": 2.2},
    {"name": "Watch", "zh": "手錶錶面", "cat": "配件", "lengthCm": 4.2, "widthCm": 4.2, "heightCm": 1.1},
    {"name": "Glasses", "zh": "眼鏡", "cat": "配件", "lengthCm": 14.0, "widthCm": 4.5, "heightCm": 14.0},
    {"name": "Wallet", "zh": "皮夾", "cat": "配件", "lengthCm": 11.0, "widthCm": 9.0, "heightCm": 2.0},
    {"name": "Backpack", "zh": "後背包", "cat": "配件", "lengthCm": 45.0, "widthCm": 30.0, "heightCm": 18.0},
    {"name": "Suitcase 28in", "zh": "28吋行李箱", "cat": "旅行", "lengthCm": 70.0, "widthCm": 48.0, "heightCm": 28.0},
    {"name": "Umbrella folded", "zh": "摺疊傘", "cat": "配件", "lengthCm": 25.0, "widthCm": 5.0, "heightCm": 5.0},
    {"name": "Water bottle 600ml", "zh": "600ml水瓶", "cat": "生活", "lengthCm": 21.0, "widthCm": 6.5, "heightCm": 6.5},
    {"name": "Mug", "zh": "馬克杯", "cat": "生活", "lengthCm": 9.5, "widthCm": 8.0, "heightCm": 8.0},
    {"name": "Rice bowl", "zh": "飯碗", "cat": "生活", "lengthCm": 11.5, "widthCm": 11.5, "heightCm": 6.0},
    {"name": "Chopsticks", "zh": "筷子", "cat": "生活", "lengthCm": 24.0, "widthCm": 0.8, "heightCm": 0.8},
    {"name": "Spoon", "zh": "湯匙", "cat": "生活", "lengthCm": 19.0, "widthCm": 4.0, "heightCm": 2.0},
    {"name": "Toothbrush", "zh": "牙刷", "cat": "生活", "lengthCm": 19.0, "widthCm": 1.5, "heightCm": 1.5},
    {"name": "Towel", "zh": "毛巾", "cat": "生活", "lengthCm": 75.0, "widthCm": 35.0, "heightCm": 0.5},
    {"name": "Pillow", "zh": "枕頭", "cat": "家具", "lengthCm": 65.0, "widthCm": 40.0, "heightCm": 15.0},
    {"name": "Single bed", "zh": "單人床", "cat": "家具", "lengthCm": 190.0, "widthCm": 100.0, "heightCm": 45.0},
    {"name": "Double bed", "zh": "雙人床", "cat": "家具", "lengthCm": 190.0, "widthCm": 150.0, "heightCm": 45.0},
    {"name": "Desk", "zh": "書桌", "cat": "家具", "lengthCm": 120.0, "widthCm": 60.0, "heightCm": 75.0},
    {"name": "Chair", "zh": "椅子", "cat": "家具", "lengthCm": 45.0, "widthCm": 45.0, "heightCm": 85.0},
    {"name": "Sofa 3-seat", "zh": "三人沙發", "cat": "家具", "lengthCm": 200.0, "widthCm": 90.0, "heightCm": 85.0},
    {"name": "Dining table", "zh": "餐桌", "cat": "家具", "lengthCm": 150.0, "widthCm": 90.0, "heightCm": 75.0},
    {"name": "Wardrobe", "zh": "衣櫃", "cat": "家具", "lengthCm": 120.0, "widthCm": 60.0, "heightCm": 200.0},
    {"name": "Door", "zh": "房門", "cat": "建築", "lengthCm": 210.0, "widthCm": 90.0, "heightCm": 4.0},
    {"name": "Ceiling height", "zh": "天花板高", "cat": "建築", "lengthCm": 300.0, "widthCm": 0, "heightCm": 0},
    {"name": "Elevator door", "zh": "電梯門", "cat": "建築", "lengthCm": 210.0, "widthCm": 110.0, "heightCm": 0},
    {"name": "Parking space", "zh": "停車格", "cat": "交通", "lengthCm": 550.0, "widthCm": 250.0, "heightCm": 0},
    {"name": "Sedan car", "zh": "轎車", "cat": "交通", "lengthCm": 470.0, "widthCm": 180.0, "heightCm": 145.0},
    {"name": "SUV", "zh": "休旅車", "cat": "交通", "lengthCm": 460.0, "widthCm": 185.0, "heightCm": 170.0},
    {"name": "Scooter", "zh": "機車", "cat": "交通", "lengthCm": 185.0, "widthCm": 70.0, "heightCm": 110.0},
    {"name": "Bicycle", "zh": "腳踏車", "cat": "交通", "lengthCm": 170.0, "widthCm": 60.0, "heightCm": 105.0},
    {"name": "Bus", "zh": "公車", "cat": "交通", "lengthCm": 1100.0, "widthCm": 250.0, "heightCm": 320.0},
    {"name": "Airplane 737", "zh": "波音737", "cat": "交通", "lengthCm": 3960.0, "widthCm": 3580.0, "heightCm": 1250.0},
    {"name": "Train car", "zh": "火車車廂", "cat": "交通", "lengthCm": 2000.0, "widthCm": 290.0, "heightCm": 380.0},
    {"name": "Basketball hoop", "zh": "籃框高度", "cat": "運動", "lengthCm": 305.0, "widthCm": 45.0, "heightCm": 45.0},
    {"name": "Basketball", "zh": "籃球直徑", "cat": "運動", "lengthCm": 24.0, "widthCm": 24.0, "heightCm": 24.0},
    {"name": "Soccer ball", "zh": "足球直徑", "cat": "運動", "lengthCm": 22.0, "widthCm": 22.0, "heightCm": 22.0},
    {"name": "Baseball", "zh": "棒球直徑", "cat": "運動", "lengthCm": 7.4, "widthCm": 7.4, "heightCm": 7.4},
    {"name": "Tennis ball", "zh": "網球直徑", "cat": "運動", "lengthCm": 6.7, "widthCm": 6.7, "heightCm": 6.7},
    {"name": "Golf ball", "zh": "高爾夫球", "cat": "運動", "lengthCm": 4.3, "widthCm": 4.3, "heightCm": 4.3},
    {"name": "Ping pong ball", "zh": "桌球", "cat": "運動", "lengthCm": 4.0, "widthCm": 4.0, "heightCm": 4.0},
    {"name": "Badminton court", "zh": "羽球場長", "cat": "運動", "lengthCm": 1340.0, "widthCm": 610.0, "heightCm": 0},
    {"name": "Tennis court", "zh": "網球場長", "cat": "運動", "lengthCm": 2377.0, "widthCm": 1097.0, "heightCm": 0},
    {"name": "Basketball court", "zh": "籃球場", "cat": "運動", "lengthCm": 2800.0, "widthCm": 1500.0, "heightCm": 0},
    {"name": "Soccer field", "zh": "足球場", "cat": "運動", "lengthCm": 10500.0, "widthCm": 6800.0, "heightCm": 0},
    {"name": "Olympic pool", "zh": "奧運泳池", "cat": "運動", "lengthCm": 5000.0, "widthCm": 2500.0, "heightCm": 200.0},
    {"name": "Marathon", "zh": "馬拉松距離", "cat": "運動", "lengthCm": 4219500.0, "widthCm": 0, "heightCm": 0},
    {"name": "Adult height TW", "zh": "成人平均身高", "cat": "人體", "lengthCm": 170.0, "widthCm": 0, "heightCm": 0},
    {"name": "Hand span", "zh": "手掌張開寬", "cat": "人體", "lengthCm": 20.0, "widthCm": 0, "heightCm": 0},
    {"name": "Foot length", "zh": "腳長(27cm鞋)", "cat": "人體", "lengthCm": 27.0, "widthCm": 10.0, "heightCm": 0},
    {"name": "Arm span", "zh": "臂展", "cat": "人體", "lengthCm": 170.0, "widthCm": 0, "heightCm": 0},
    {"name": "Cat", "zh": "家貓身長", "cat": "動物", "lengthCm": 46.0, "widthCm": 0, "heightCm": 25.0},
    {"name": "Dog medium", "zh": "中型犬", "cat": "動物", "lengthCm": 70.0, "widthCm": 0, "heightCm": 55.0},
    {"name": "Elephant", "zh": "大象身高", "cat": "動物", "lengthCm": 600.0, "widthCm": 0, "heightCm": 330.0},
    {"name": "Giraffe", "zh": "長頸鹿身高", "cat": "動物", "lengthCm": 400.0, "widthCm": 0, "heightCm": 550.0},
    {"name": "Blue whale", "zh": "藍鯨身長", "cat": "動物", "lengthCm": 3000.0, "widthCm": 0, "heightCm": 0},
    {"name": "Panda", "zh": "貓熊身長", "cat": "動物", "lengthCm": 150.0, "widthCm": 0, "heightCm": 75.0},
    {"name": "Penguin", "zh": "企鵝身高", "cat": "動物", "lengthCm": 0, "widthCm": 0, "heightCm": 110.0},
    {"name": "Eiffel Tower", "zh": "艾菲爾鐵塔", "cat": "地標", "lengthCm": 0, "widthCm": 0, "heightCm": 33000.0},
    {"name": "Taipei 101", "zh": "台北101", "cat": "地標", "lengthCm": 0, "widthCm": 0, "heightCm": 50800.0},
    {"name": "Statue of Liberty", "zh": "自由女神像", "cat": "地標", "lengthCm": 0, "widthCm": 0, "heightCm": 9300.0},
    {"name": "Great Wall width", "zh": "萬里長城寬", "cat": "地標", "lengthCm": 600.0, "widthCm": 0, "heightCm": 700.0},
    {"name": "Pyramid Giza", "zh": "吉薩金字塔高", "cat": "地標", "lengthCm": 23000.0, "widthCm": 23000.0, "heightCm": 14700.0},
    {"name": "Mount Everest", "zh": "聖母峰高", "cat": "自然", "lengthCm": 0, "widthCm": 0, "heightCm": 884900.0},
    {"name": "Yushan", "zh": "玉山高", "cat": "自然", "lengthCm": 0, "widthCm": 0, "heightCm": 395200.0},
    {"name": "Banana", "zh": "香蕉長", "cat": "食物", "lengthCm": 20.0, "widthCm": 4.0, "heightCm": 4.0},
    {"name": "Apple", "zh": "蘋果直徑", "cat": "食物", "lengthCm": 8.0, "widthCm": 8.0, "heightCm": 8.0},
    {"name": "Egg", "zh": "雞蛋長", "cat": "食物", "lengthCm": 5.5, "widthCm": 4.2, "heightCm": 4.2},
    {"name": "Bread slice", "zh": "吐司片", "cat": "食物", "lengthCm": 12.0, "widthCm": 12.0, "heightCm": 1.5},
    {"name": "Pizza 12in", "zh": "12吋披薩", "cat": "食物", "lengthCm": 30.0, "widthCm": 30.0, "heightCm": 2.0},
    {"name": "Bubble tea cup", "zh": "珍奶杯高", "cat": "食物", "lengthCm": 18.0, "widthCm": 9.5, "heightCm": 9.5},
    {"name": "Book novel", "zh": "小說書", "cat": "書籍", "lengthCm": 21.0, "widthCm": 14.8, "heightCm": 2.5},
    {"name": "Magazine", "zh": "雜誌", "cat": "書籍", "lengthCm": 29.7, "widthCm": 21.0, "heightCm": 0.5},
    {"name": "Guitar", "zh": "吉他長", "cat": "樂器", "lengthCm": 100.0, "widthCm": 40.0, "heightCm": 12.0},
    {"name": "Piano grand", "zh": "平台鋼琴", "cat": "樂器", "lengthCm": 270.0, "widthCm": 155.0, "heightCm": 100.0},
    {"name": "Violin", "zh": "小提琴", "cat": "樂器", "lengthCm": 59.0, "widthCm": 21.0, "heightCm": 12.0},
    {"name": "Drum stick", "zh": "鼓棒", "cat": "樂器", "lengthCm": 40.0, "widthCm": 1.5, "heightCm": 1.5},
    {"name": "Brick", "zh": "紅磚", "cat": "建材", "lengthCm": 23.0, "widthCm": 11.0, "heightCm": 6.0},
    {"name": "Tile 60cm", "zh": "60cm地磚", "cat": "建材", "lengthCm": 60.0, "widthCm": 60.0, "heightCm": 1.0},
    {"name": "Tatami", "zh": "榻榻米", "cat": "建材", "lengthCm": 180.0, "widthCm": 90.0, "heightCm": 5.5},
    {"name": "Container 20ft", "zh": "20呎貨櫃", "cat": "物流", "lengthCm": 605.0, "widthCm": 244.0, "heightCm": 259.0},
    {"name": "Container 40ft", "zh": "40呎貨櫃", "cat": "物流", "lengthCm": 1219.0, "widthCm": 244.0, "heightCm": 259.0},
    {"name": "Pallet", "zh": "棧板", "cat": "物流", "lengthCm": 120.0, "widthCm": 100.0, "heightCm": 15.0},
    {"name": "Cardboard box M", "zh": "中型紙箱", "cat": "物流", "lengthCm": 45.0, "widthCm": 35.0, "heightCm": 35.0},
    {"name": "Smartphone 小號", "zh": "智慧型手機小號", "cat": "3C", "lengthCm": 12.0, "widthCm": 5.6, "heightCm": 0.6},
    {"name": "Smartphone 大號", "zh": "智慧型手機大號", "cat": "3C", "lengthCm": 20.8, "widthCm": 9.8, "heightCm": 1.0},
    {"name": "Tablet 11in 小號", "zh": "11吋平板小號", "cat": "3C", "lengthCm": 18.6, "widthCm": 13.4, "heightCm": 0.4},
    {"name": "Tablet 11in 大號", "zh": "11吋平板大號", "cat": "3C", "lengthCm": 32.2, "widthCm": 23.3, "heightCm": 0.8},
    {"name": "Laptop 14in 小號", "zh": "14吋筆電小號", "cat": "3C", "lengthCm": 24.4, "widthCm": 16.5, "heightCm": 1.2},
    {"name": "Laptop 14in 大號", "zh": "14吋筆電大號", "cat": "3C", "lengthCm": 42.2, "widthCm": 28.6, "heightCm": 2.1},
    {"name": "Keyboard 小號", "zh": "鍵盤小號", "cat": "3C", "lengthCm": 33.0, "widthCm": 9.8, "heightCm": 2.2},
    {"name": "Keyboard 大號", "zh": "鍵盤大號", "cat": "3C", "lengthCm": 57.2, "widthCm": 16.9, "heightCm": 3.9},
    {"name": "Mouse 小號", "zh": "滑鼠小號", "cat": "3C", "lengthCm": 7.5, "widthCm": 4.5, "heightCm": 2.6},
    {"name": "Mouse 大號", "zh": "滑鼠大號", "cat": "3C", "lengthCm": 13.0, "widthCm": 7.8, "heightCm": 4.5},
    {"name": "USB drive 小號", "zh": "隨身碟小號", "cat": "3C", "lengthCm": 4.1, "widthCm": 1.4, "heightCm": 0.6},
    {"name": "USB drive 大號", "zh": "隨身碟大號", "cat": "3C", "lengthCm": 7.2, "widthCm": 2.3, "heightCm": 1.0},
    {"name": "Earphone case 小號", "zh": "耳機盒小號", "cat": "3C", "lengthCm": 4.5, "widthCm": 3.4, "heightCm": 1.7},
    {"name": "Earphone case 大號", "zh": "耳機盒大號", "cat": "3C", "lengthCm": 7.8, "widthCm": 5.9, "heightCm": 2.9},
    {"name": "Watch 小號", "zh": "手錶錶面小號", "cat": "配件", "lengthCm": 3.2, "widthCm": 3.2, "heightCm": 0.8},
    {"name": "Watch 大號", "zh": "手錶錶面大號", "cat": "配件", "lengthCm": 5.5, "widthCm": 5.5, "heightCm": 1.4},
    {"name": "Glasses 小號", "zh": "眼鏡小號", "cat": "配件", "lengthCm": 10.5, "widthCm": 3.4, "heightCm": 10.5},
    {"name": "Glasses 大號", "zh": "眼鏡大號", "cat": "配件", "lengthCm": 18.2, "widthCm": 5.9, "heightCm": 18.2},
    {"name": "Wallet 小號", "zh": "皮夾小號", "cat": "配件", "lengthCm": 8.2, "widthCm": 6.8, "heightCm": 1.5},
    {"name": "Wallet 大號", "zh": "皮夾大號", "cat": "配件", "lengthCm": 14.3, "widthCm": 11.7, "heightCm": 2.6},
    {"name": "Backpack 小號", "zh": "後背包小號", "cat": "配件", "lengthCm": 33.8, "widthCm": 22.5, "heightCm": 13.5},
    {"name": "Backpack 大號", "zh": "後背包大號", "cat": "配件", "lengthCm": 58.5, "widthCm": 39.0, "heightCm": 23.4},
    {"name": "Umbrella folded 小號", "zh": "摺疊傘小號", "cat": "配件", "lengthCm": 18.8, "widthCm": 3.8, "heightCm": 3.8},
    {"name": "Umbrella folded 大號", "zh": "摺疊傘大號", "cat": "配件", "lengthCm": 32.5, "widthCm": 6.5, "heightCm": 6.5},
    {"name": "Water bottle 600ml 小號", "zh": "600ml水瓶小號", "cat": "生活", "lengthCm": 15.8, "widthCm": 4.9, "heightCm": 4.9},
    {"name": "Water bottle 600ml 大號", "zh": "600ml水瓶大號", "cat": "生活", "lengthCm": 27.3, "widthCm": 8.5, "heightCm": 8.5},
    {"name": "Mug 小號", "zh": "馬克杯小號", "cat": "生活", "lengthCm": 7.1, "widthCm": 6.0, "heightCm": 6.0},
    {"name": "Mug 大號", "zh": "馬克杯大號", "cat": "生活", "lengthCm": 12.3, "widthCm": 10.4, "heightCm": 10.4},
    {"name": "Rice bowl 小號", "zh": "飯碗小號", "cat": "生活", "lengthCm": 8.6, "widthCm": 8.6, "heightCm": 4.5},
    {"name": "Rice bowl 大號", "zh": "飯碗大號", "cat": "生活", "lengthCm": 15.0, "widthCm": 15.0, "heightCm": 7.8},
    {"name": "Chopsticks 小號", "zh": "筷子小號", "cat": "生活", "lengthCm": 18.0, "widthCm": 0.6, "heightCm": 0.6},
    {"name": "Chopsticks 大號", "zh": "筷子大號", "cat": "生活", "lengthCm": 31.2, "widthCm": 1.0, "heightCm": 1.0},
    {"name": "Spoon 小號", "zh": "湯匙小號", "cat": "生活", "lengthCm": 14.2, "widthCm": 3.0, "heightCm": 1.5},
    {"name": "Spoon 大號", "zh": "湯匙大號", "cat": "生活", "lengthCm": 24.7, "widthCm": 5.2, "heightCm": 2.6},
    {"name": "Toothbrush 小號", "zh": "牙刷小號", "cat": "生活", "lengthCm": 14.2, "widthCm": 1.1, "heightCm": 1.1},
    {"name": "Toothbrush 大號", "zh": "牙刷大號", "cat": "生活", "lengthCm": 24.7, "widthCm": 2.0, "heightCm": 2.0},
    {"name": "Towel 小號", "zh": "毛巾小號", "cat": "生活", "lengthCm": 56.2, "widthCm": 26.2, "heightCm": 0.4},
    {"name": "Towel 大號", "zh": "毛巾大號", "cat": "生活", "lengthCm": 97.5, "widthCm": 45.5, "heightCm": 0.7},
    {"name": "Pillow 小號", "zh": "枕頭小號", "cat": "家具", "lengthCm": 48.8, "widthCm": 30.0, "heightCm": 11.2},
    {"name": "Pillow 大號", "zh": "枕頭大號", "cat": "家具", "lengthCm": 84.5, "widthCm": 52.0, "heightCm": 19.5},
    {"name": "Single bed 小號", "zh": "單人床小號", "cat": "家具", "lengthCm": 142.5, "widthCm": 75.0, "heightCm": 33.8},
    {"name": "Single bed 大號", "zh": "單人床大號", "cat": "家具", "lengthCm": 247.0, "widthCm": 130.0, "heightCm": 58.5},
    {"name": "Double bed 小號", "zh": "雙人床小號", "cat": "家具", "lengthCm": 142.5, "widthCm": 112.5, "heightCm": 33.8},
    {"name": "Double bed 大號", "zh": "雙人床大號", "cat": "家具", "lengthCm": 247.0, "widthCm": 195.0, "heightCm": 58.5},
    {"name": "Desk 小號", "zh": "書桌小號", "cat": "家具", "lengthCm": 90.0, "widthCm": 45.0, "heightCm": 56.2},
    {"name": "Desk 大號", "zh": "書桌大號", "cat": "家具", "lengthCm": 156.0, "widthCm": 78.0, "heightCm": 97.5},
    {"name": "Chair 小號", "zh": "椅子小號", "cat": "家具", "lengthCm": 33.8, "widthCm": 33.8, "heightCm": 63.8},
    {"name": "Chair 大號", "zh": "椅子大號", "cat": "家具", "lengthCm": 58.5, "widthCm": 58.5, "heightCm": 110.5},
    {"name": "Sofa 3-seat 小號", "zh": "三人沙發小號", "cat": "家具", "lengthCm": 150.0, "widthCm": 67.5, "heightCm": 63.8},
    {"name": "Sofa 3-seat 大號", "zh": "三人沙發大號", "cat": "家具", "lengthCm": 260.0, "widthCm": 117.0, "heightCm": 110.5},
    {"name": "Dining table 小號", "zh": "餐桌小號", "cat": "家具", "lengthCm": 112.5, "widthCm": 67.5, "heightCm": 56.2},
    {"name": "Dining table 大號", "zh": "餐桌大號", "cat": "家具", "lengthCm": 195.0, "widthCm": 117.0, "heightCm": 97.5},
    {"name": "Wardrobe 小號", "zh": "衣櫃小號", "cat": "家具", "lengthCm": 90.0, "widthCm": 45.0, "heightCm": 150.0},
    {"name": "Wardrobe 大號", "zh": "衣櫃大號", "cat": "家具", "lengthCm": 156.0, "widthCm": 78.0, "heightCm": 260.0},
    {"name": "Book novel 小號", "zh": "小說書小號", "cat": "書籍", "lengthCm": 15.8, "widthCm": 11.1, "heightCm": 1.9},
    {"name": "Book novel 大號", "zh": "小說書大號", "cat": "書籍", "lengthCm": 27.3, "widthCm": 19.2, "heightCm": 3.2},
    {"name": "Magazine 小號", "zh": "雜誌小號", "cat": "書籍", "lengthCm": 22.3, "widthCm": 15.8, "heightCm": 0.4},
    {"name": "Magazine 大號", "zh": "雜誌大號", "cat": "書籍", "lengthCm": 38.6, "widthCm": 27.3, "heightCm": 0.7},
    {"name": "Container 20ft 小號", "zh": "20呎貨櫃小號", "cat": "物流", "lengthCm": 453.8, "widthCm": 183.0, "heightCm": 194.2},
    {"name": "Container 20ft 大號", "zh": "20呎貨櫃大號", "cat": "物流", "lengthCm": 786.5, "widthCm": 317.2, "heightCm": 336.7},
    {"name": "Container 40ft 小號", "zh": "40呎貨櫃小號", "cat": "物流", "lengthCm": 914.2, "widthCm": 183.0, "heightCm": 194.2},
    {"name": "Container 40ft 大號", "zh": "40呎貨櫃大號", "cat": "物流", "lengthCm": 1584.7, "widthCm": 317.2, "heightCm": 336.7},
    {"name": "Pallet 小號", "zh": "棧板小號", "cat": "物流", "lengthCm": 90.0, "widthCm": 75.0, "heightCm": 11.2},
    {"name": "Pallet 大號", "zh": "棧板大號", "cat": "物流", "lengthCm": 156.0, "widthCm": 130.0, "heightCm": 19.5},
    {"name": "Cardboard box M 小號", "zh": "中型紙箱小號", "cat": "物流", "lengthCm": 33.8, "widthCm": 26.2, "heightCm": 26.2},
    {"name": "Cardboard box M 大號", "zh": "中型紙箱大號", "cat": "物流", "lengthCm": 58.5, "widthCm": 45.5, "heightCm": 45.5},
    {"name": "Credit card 迷你版", "zh": "信用卡迷你版", "cat": "卡片", "lengthCm": 4.3, "widthCm": 2.7, "heightCm": 0.0},
    {"name": "Credit card 特大版", "zh": "信用卡特大版", "cat": "卡片", "lengthCm": 13.7, "widthCm": 8.6, "heightCm": 0.1},
    {"name": "NT$1000 bill 迷你版", "zh": "千元鈔票迷你版", "cat": "貨幣", "lengthCm": 8.2, "widthCm": 3.5, "heightCm": 0.0},
    {"name": "NT$1000 bill 特大版", "zh": "千元鈔票特大版", "cat": "貨幣", "lengthCm": 26.4, "widthCm": 11.2, "heightCm": 0.0},
    {"name": "NT$100 bill 迷你版", "zh": "百元鈔票迷你版", "cat": "貨幣", "lengthCm": 7.2, "widthCm": 3.0, "heightCm": 0.0},
    {"name": "NT$100 bill 特大版", "zh": "百元鈔票特大版", "cat": "貨幣", "lengthCm": 23.2, "widthCm": 9.6, "heightCm": 0.0},
    {"name": "Coin 50 迷你版", "zh": "50元硬幣迷你版", "cat": "貨幣", "lengthCm": 1.4, "widthCm": 1.4, "heightCm": 0.1},
    {"name": "Coin 50 特大版", "zh": "50元硬幣特大版", "cat": "貨幣", "lengthCm": 4.5, "widthCm": 4.5, "heightCm": 0.3},
    {"name": "Coin 10 迷你版", "zh": "10元硬幣迷你版", "cat": "貨幣", "lengthCm": 1.3, "widthCm": 1.3, "heightCm": 0.1},
    {"name": "Coin 10 特大版", "zh": "10元硬幣特大版", "cat": "貨幣", "lengthCm": 4.2, "widthCm": 4.2, "heightCm": 0.3},
    {"name": "A4 paper 迷你版", "zh": "A4紙迷你版", "cat": "紙張", "lengthCm": 14.8, "widthCm": 10.5, "heightCm": 0.0},
    {"name": "A4 paper 特大版", "zh": "A4紙特大版", "cat": "紙張", "lengthCm": 47.5, "widthCm": 33.6, "heightCm": 0.0},
    {"name": "A5 paper 迷你版", "zh": "A5紙迷你版", "cat": "紙張", "lengthCm": 10.5, "widthCm": 7.4, "heightCm": 0.0},
    {"name": "A5 paper 特大版", "zh": "A5紙特大版", "cat": "紙張", "lengthCm": 33.6, "widthCm": 23.8, "heightCm": 0.0},
    {"name": "Business card 迷你版", "zh": "名片迷你版", "cat": "卡片", "lengthCm": 4.5, "widthCm": 2.7, "heightCm": 0.0},
    {"name": "Business card 特大版", "zh": "名片特大版", "cat": "卡片", "lengthCm": 14.4, "widthCm": 8.6, "heightCm": 0.0},
    {"name": "Smartphone 迷你版", "zh": "智慧型手機迷你版", "cat": "3C", "lengthCm": 8.0, "widthCm": 3.8, "heightCm": 0.4},
    {"name": "Smartphone 特大版", "zh": "智慧型手機特大版", "cat": "3C", "lengthCm": 25.6, "widthCm": 12.0, "heightCm": 1.3},
    {"name": "Tablet 11in 迷你版", "zh": "11吋平板迷你版", "cat": "3C", "lengthCm": 12.4, "widthCm": 8.9, "heightCm": 0.3},
    {"name": "Tablet 11in 特大版", "zh": "11吋平板特大版", "cat": "3C", "lengthCm": 39.7, "widthCm": 28.6, "heightCm": 1.0},
    {"name": "Laptop 14in 迷你版", "zh": "14吋筆電迷你版", "cat": "3C", "lengthCm": 16.2, "widthCm": 11.0, "heightCm": 0.8},
    {"name": "Laptop 14in 特大版", "zh": "14吋筆電特大版", "cat": "3C", "lengthCm": 52.0, "widthCm": 35.2, "heightCm": 2.6},
    {"name": "Keyboard 迷你版", "zh": "鍵盤迷你版", "cat": "3C", "lengthCm": 22.0, "widthCm": 6.5, "heightCm": 1.5},
    {"name": "Keyboard 特大版", "zh": "鍵盤特大版", "cat": "3C", "lengthCm": 70.4, "widthCm": 20.8, "heightCm": 4.8},
    {"name": "Mouse 迷你版", "zh": "滑鼠迷你版", "cat": "3C", "lengthCm": 5.0, "widthCm": 3.0, "heightCm": 1.8},
    {"name": "Mouse 特大版", "zh": "滑鼠特大版", "cat": "3C", "lengthCm": 16.0, "widthCm": 9.6, "heightCm": 5.6},
    {"name": "USB drive 迷你版", "zh": "隨身碟迷你版", "cat": "3C", "lengthCm": 2.8, "widthCm": 0.9, "heightCm": 0.4},
    {"name": "USB drive 特大版", "zh": "隨身碟特大版", "cat": "3C", "lengthCm": 8.8, "widthCm": 2.9, "heightCm": 1.3},
    {"name": "Earphone case 迷你版", "zh": "耳機盒迷你版", "cat": "3C", "lengthCm": 3.0, "widthCm": 2.2, "heightCm": 1.1},
    {"name": "Earphone case 特大版", "zh": "耳機盒特大版", "cat": "3C", "lengthCm": 9.6, "widthCm": 7.2, "heightCm": 3.5},
    {"name": "Watch 迷你版", "zh": "手錶錶面迷你版", "cat": "配件", "lengthCm": 2.1, "widthCm": 2.1, "heightCm": 0.6},
    {"name": "Watch 特大版", "zh": "手錶錶面特大版", "cat": "配件", "lengthCm": 6.7, "widthCm": 6.7, "heightCm": 1.8},
    {"name": "Glasses 迷你版", "zh": "眼鏡迷你版", "cat": "配件", "lengthCm": 7.0, "widthCm": 2.2, "heightCm": 7.0},
    {"name": "Glasses 特大版", "zh": "眼鏡特大版", "cat": "配件", "lengthCm": 22.4, "widthCm": 7.2, "heightCm": 22.4},
    {"name": "Wallet 迷你版", "zh": "皮夾迷你版", "cat": "配件", "lengthCm": 5.5, "widthCm": 4.5, "heightCm": 1.0},
    {"name": "Wallet 特大版", "zh": "皮夾特大版", "cat": "配件", "lengthCm": 17.6, "widthCm": 14.4, "heightCm": 3.2},
    {"name": "Backpack 迷你版", "zh": "後背包迷你版", "cat": "配件", "lengthCm": 22.5, "widthCm": 15.0, "heightCm": 9.0},
    {"name": "Backpack 特大版", "zh": "後背包特大版", "cat": "配件", "lengthCm": 72.0, "widthCm": 48.0, "heightCm": 28.8},
    {"name": "Suitcase 28in 迷你版", "zh": "28吋行李箱迷你版", "cat": "旅行", "lengthCm": 35.0, "widthCm": 24.0, "heightCm": 14.0},
    {"name": "Suitcase 28in 特大版", "zh": "28吋行李箱特大版", "cat": "旅行", "lengthCm": 112.0, "widthCm": 76.8, "heightCm": 44.8},
    {"name": "Umbrella folded 迷你版", "zh": "摺疊傘迷你版", "cat": "配件", "lengthCm": 12.5, "widthCm": 2.5, "heightCm": 2.5},
    {"name": "Umbrella folded 特大版", "zh": "摺疊傘特大版", "cat": "配件", "lengthCm": 40.0, "widthCm": 8.0, "heightCm": 8.0},
    {"name": "Water bottle 600ml 迷你版", "zh": "600ml水瓶迷你版", "cat": "生活", "lengthCm": 10.5, "widthCm": 3.2, "heightCm": 3.2},
    {"name": "Water bottle 600ml 特大版", "zh": "600ml水瓶特大版", "cat": "生活", "lengthCm": 33.6, "widthCm": 10.4, "heightCm": 10.4},
    {"name": "Mug 迷你版", "zh": "馬克杯迷你版", "cat": "生活", "lengthCm": 4.8, "widthCm": 4.0, "heightCm": 4.0},
    {"name": "Mug 特大版", "zh": "馬克杯特大版", "cat": "生活", "lengthCm": 15.2, "widthCm": 12.8, "heightCm": 12.8},
    {"name": "Rice bowl 迷你版", "zh": "飯碗迷你版", "cat": "生活", "lengthCm": 5.8, "widthCm": 5.8, "heightCm": 3.0},
    {"name": "Rice bowl 特大版", "zh": "飯碗特大版", "cat": "生活", "lengthCm": 18.4, "widthCm": 18.4, "heightCm": 9.6},
    {"name": "Chopsticks 迷你版", "zh": "筷子迷你版", "cat": "生活", "lengthCm": 12.0, "widthCm": 0.4, "heightCm": 0.4},
    {"name": "Chopsticks 特大版", "zh": "筷子特大版", "cat": "生活", "lengthCm": 38.4, "widthCm": 1.3, "heightCm": 1.3},
    {"name": "Spoon 迷你版", "zh": "湯匙迷你版", "cat": "生活", "lengthCm": 9.5, "widthCm": 2.0, "heightCm": 1.0},
    {"name": "Spoon 特大版", "zh": "湯匙特大版", "cat": "生活", "lengthCm": 30.4, "widthCm": 6.4, "heightCm": 3.2},
    {"name": "Toothbrush 迷你版", "zh": "牙刷迷你版", "cat": "生活", "lengthCm": 9.5, "widthCm": 0.8, "heightCm": 0.8},
    {"name": "Toothbrush 特大版", "zh": "牙刷特大版", "cat": "生活", "lengthCm": 30.4, "widthCm": 2.4, "heightCm": 2.4},
    {"name": "Towel 迷你版", "zh": "毛巾迷你版", "cat": "生活", "lengthCm": 37.5, "widthCm": 17.5, "heightCm": 0.2},
    {"name": "Towel 特大版", "zh": "毛巾特大版", "cat": "生活", "lengthCm": 120.0, "widthCm": 56.0, "heightCm": 0.8},
    {"name": "Pillow 迷你版", "zh": "枕頭迷你版", "cat": "家具", "lengthCm": 32.5, "widthCm": 20.0, "heightCm": 7.5},
    {"name": "Pillow 特大版", "zh": "枕頭特大版", "cat": "家具", "lengthCm": 104.0, "widthCm": 64.0, "heightCm": 24.0},
    {"name": "Single bed 迷你版", "zh": "單人床迷你版", "cat": "家具", "lengthCm": 95.0, "widthCm": 50.0, "heightCm": 22.5},
    {"name": "Single bed 特大版", "zh": "單人床特大版", "cat": "家具", "lengthCm": 304.0, "widthCm": 160.0, "heightCm": 72.0},
    {"name": "Double bed 迷你版", "zh": "雙人床迷你版", "cat": "家具", "lengthCm": 95.0, "widthCm": 75.0, "heightCm": 22.5},
    {"name": "Double bed 特大版", "zh": "雙人床特大版", "cat": "家具", "lengthCm": 304.0, "widthCm": 240.0, "heightCm": 72.0},
    {"name": "Desk 迷你版", "zh": "書桌迷你版", "cat": "家具", "lengthCm": 60.0, "widthCm": 30.0, "heightCm": 37.5},
    {"name": "Desk 特大版", "zh": "書桌特大版", "cat": "家具", "lengthCm": 192.0, "widthCm": 96.0, "heightCm": 120.0},
    {"name": "Chair 迷你版", "zh": "椅子迷你版", "cat": "家具", "lengthCm": 22.5, "widthCm": 22.5, "heightCm": 42.5},
    {"name": "Chair 特大版", "zh": "椅子特大版", "cat": "家具", "lengthCm": 72.0, "widthCm": 72.0, "heightCm": 136.0},
    {"name": "Sofa 3-seat 迷你版", "zh": "三人沙發迷你版", "cat": "家具", "lengthCm": 100.0, "widthCm": 45.0, "heightCm": 42.5},
    {"name": "Sofa 3-seat 特大版", "zh": "三人沙發特大版", "cat": "家具", "lengthCm": 320.0, "widthCm": 144.0, "heightCm": 136.0},
    {"name": "Dining table 迷你版", "zh": "餐桌迷你版", "cat": "家具", "lengthCm": 75.0, "widthCm": 45.0, "heightCm": 37.5},
    {"name": "Dining table 特大版", "zh": "餐桌特大版", "cat": "家具", "lengthCm": 240.0, "widthCm": 144.0, "heightCm": 120.0},
    {"name": "Wardrobe 迷你版", "zh": "衣櫃迷你版", "cat": "家具", "lengthCm": 60.0, "widthCm": 30.0, "heightCm": 100.0},
    {"name": "Wardrobe 特大版", "zh": "衣櫃特大版", "cat": "家具", "lengthCm": 192.0, "widthCm": 96.0, "heightCm": 320.0},
    {"name": "Door 迷你版", "zh": "房門迷你版", "cat": "建築", "lengthCm": 105.0, "widthCm": 45.0, "heightCm": 2.0},
    {"name": "Door 特大版", "zh": "房門特大版", "cat": "建築", "lengthCm": 336.0, "widthCm": 144.0, "heightCm": 6.4},
    {"name": "Ceiling height 迷你版", "zh": "天花板高迷你版", "cat": "建築", "lengthCm": 150.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Ceiling height 特大版", "zh": "天花板高特大版", "cat": "建築", "lengthCm": 480.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Elevator door 迷你版", "zh": "電梯門迷你版", "cat": "建築", "lengthCm": 105.0, "widthCm": 55.0, "heightCm": 0.0},
    {"name": "Elevator door 特大版", "zh": "電梯門特大版", "cat": "建築", "lengthCm": 336.0, "widthCm": 176.0, "heightCm": 0.0},
    {"name": "Parking space 迷你版", "zh": "停車格迷你版", "cat": "交通", "lengthCm": 275.0, "widthCm": 125.0, "heightCm": 0.0},
    {"name": "Parking space 特大版", "zh": "停車格特大版", "cat": "交通", "lengthCm": 880.0, "widthCm": 400.0, "heightCm": 0.0},
    {"name": "Sedan car 迷你版", "zh": "轎車迷你版", "cat": "交通", "lengthCm": 235.0, "widthCm": 90.0, "heightCm": 72.5},
    {"name": "Sedan car 特大版", "zh": "轎車特大版", "cat": "交通", "lengthCm": 752.0, "widthCm": 288.0, "heightCm": 232.0},
    {"name": "SUV 迷你版", "zh": "休旅車迷你版", "cat": "交通", "lengthCm": 230.0, "widthCm": 92.5, "heightCm": 85.0},
    {"name": "SUV 特大版", "zh": "休旅車特大版", "cat": "交通", "lengthCm": 736.0, "widthCm": 296.0, "heightCm": 272.0},
    {"name": "Scooter 迷你版", "zh": "機車迷你版", "cat": "交通", "lengthCm": 92.5, "widthCm": 35.0, "heightCm": 55.0},
    {"name": "Scooter 特大版", "zh": "機車特大版", "cat": "交通", "lengthCm": 296.0, "widthCm": 112.0, "heightCm": 176.0},
    {"name": "Bicycle 迷你版", "zh": "腳踏車迷你版", "cat": "交通", "lengthCm": 85.0, "widthCm": 30.0, "heightCm": 52.5},
    {"name": "Bicycle 特大版", "zh": "腳踏車特大版", "cat": "交通", "lengthCm": 272.0, "widthCm": 96.0, "heightCm": 168.0},
    {"name": "Bus 迷你版", "zh": "公車迷你版", "cat": "交通", "lengthCm": 550.0, "widthCm": 125.0, "heightCm": 160.0},
    {"name": "Bus 特大版", "zh": "公車特大版", "cat": "交通", "lengthCm": 1760.0, "widthCm": 400.0, "heightCm": 512.0},
    {"name": "Airplane 737 迷你版", "zh": "波音737迷你版", "cat": "交通", "lengthCm": 1980.0, "widthCm": 1790.0, "heightCm": 625.0},
    {"name": "Airplane 737 特大版", "zh": "波音737特大版", "cat": "交通", "lengthCm": 6336.0, "widthCm": 5728.0, "heightCm": 2000.0},
    {"name": "Train car 迷你版", "zh": "火車車廂迷你版", "cat": "交通", "lengthCm": 1000.0, "widthCm": 145.0, "heightCm": 190.0},
    {"name": "Train car 特大版", "zh": "火車車廂特大版", "cat": "交通", "lengthCm": 3200.0, "widthCm": 464.0, "heightCm": 608.0},
    {"name": "Basketball hoop 迷你版", "zh": "籃框高度迷你版", "cat": "運動", "lengthCm": 152.5, "widthCm": 22.5, "heightCm": 22.5},
    {"name": "Basketball hoop 特大版", "zh": "籃框高度特大版", "cat": "運動", "lengthCm": 488.0, "widthCm": 72.0, "heightCm": 72.0},
    {"name": "Basketball 迷你版", "zh": "籃球直徑迷你版", "cat": "運動", "lengthCm": 12.0, "widthCm": 12.0, "heightCm": 12.0},
    {"name": "Basketball 特大版", "zh": "籃球直徑特大版", "cat": "運動", "lengthCm": 38.4, "widthCm": 38.4, "heightCm": 38.4},
    {"name": "Soccer ball 迷你版", "zh": "足球直徑迷你版", "cat": "運動", "lengthCm": 11.0, "widthCm": 11.0, "heightCm": 11.0},
    {"name": "Soccer ball 特大版", "zh": "足球直徑特大版", "cat": "運動", "lengthCm": 35.2, "widthCm": 35.2, "heightCm": 35.2},
    {"name": "Baseball 迷你版", "zh": "棒球直徑迷你版", "cat": "運動", "lengthCm": 3.7, "widthCm": 3.7, "heightCm": 3.7},
    {"name": "Baseball 特大版", "zh": "棒球直徑特大版", "cat": "運動", "lengthCm": 11.8, "widthCm": 11.8, "heightCm": 11.8},
    {"name": "Tennis ball 迷你版", "zh": "網球直徑迷你版", "cat": "運動", "lengthCm": 3.4, "widthCm": 3.4, "heightCm": 3.4},
    {"name": "Tennis ball 特大版", "zh": "網球直徑特大版", "cat": "運動", "lengthCm": 10.7, "widthCm": 10.7, "heightCm": 10.7},
    {"name": "Golf ball 迷你版", "zh": "高爾夫球迷你版", "cat": "運動", "lengthCm": 2.1, "widthCm": 2.1, "heightCm": 2.1},
    {"name": "Golf ball 特大版", "zh": "高爾夫球特大版", "cat": "運動", "lengthCm": 6.9, "widthCm": 6.9, "heightCm": 6.9},
    {"name": "Ping pong ball 迷你版", "zh": "桌球迷你版", "cat": "運動", "lengthCm": 2.0, "widthCm": 2.0, "heightCm": 2.0},
    {"name": "Ping pong ball 特大版", "zh": "桌球特大版", "cat": "運動", "lengthCm": 6.4, "widthCm": 6.4, "heightCm": 6.4},
    {"name": "Badminton court 迷你版", "zh": "羽球場長迷你版", "cat": "運動", "lengthCm": 670.0, "widthCm": 305.0, "heightCm": 0.0},
    {"name": "Badminton court 特大版", "zh": "羽球場長特大版", "cat": "運動", "lengthCm": 2144.0, "widthCm": 976.0, "heightCm": 0.0},
    {"name": "Tennis court 迷你版", "zh": "網球場長迷你版", "cat": "運動", "lengthCm": 1188.5, "widthCm": 548.5, "heightCm": 0.0},
    {"name": "Tennis court 特大版", "zh": "網球場長特大版", "cat": "運動", "lengthCm": 3803.2, "widthCm": 1755.2, "heightCm": 0.0},
    {"name": "Basketball court 迷你版", "zh": "籃球場迷你版", "cat": "運動", "lengthCm": 1400.0, "widthCm": 750.0, "heightCm": 0.0},
    {"name": "Basketball court 特大版", "zh": "籃球場特大版", "cat": "運動", "lengthCm": 4480.0, "widthCm": 2400.0, "heightCm": 0.0},
    {"name": "Soccer field 迷你版", "zh": "足球場迷你版", "cat": "運動", "lengthCm": 5250.0, "widthCm": 3400.0, "heightCm": 0.0},
    {"name": "Soccer field 特大版", "zh": "足球場特大版", "cat": "運動", "lengthCm": 16800.0, "widthCm": 10880.0, "heightCm": 0.0},
    {"name": "Olympic pool 迷你版", "zh": "奧運泳池迷你版", "cat": "運動", "lengthCm": 2500.0, "widthCm": 1250.0, "heightCm": 100.0},
    {"name": "Olympic pool 特大版", "zh": "奧運泳池特大版", "cat": "運動", "lengthCm": 8000.0, "widthCm": 4000.0, "heightCm": 320.0},
    {"name": "Marathon 迷你版", "zh": "馬拉松距離迷你版", "cat": "運動", "lengthCm": 2109750.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Marathon 特大版", "zh": "馬拉松距離特大版", "cat": "運動", "lengthCm": 6751200.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Adult height TW 迷你版", "zh": "成人平均身高迷你版", "cat": "人體", "lengthCm": 85.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Adult height TW 特大版", "zh": "成人平均身高特大版", "cat": "人體", "lengthCm": 272.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Hand span 迷你版", "zh": "手掌張開寬迷你版", "cat": "人體", "lengthCm": 10.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Hand span 特大版", "zh": "手掌張開寬特大版", "cat": "人體", "lengthCm": 32.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Foot length 迷你版", "zh": "腳長(27cm鞋)迷你版", "cat": "人體", "lengthCm": 13.5, "widthCm": 5.0, "heightCm": 0.0},
    {"name": "Foot length 特大版", "zh": "腳長(27cm鞋)特大版", "cat": "人體", "lengthCm": 43.2, "widthCm": 16.0, "heightCm": 0.0},
    {"name": "Arm span 迷你版", "zh": "臂展迷你版", "cat": "人體", "lengthCm": 85.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Arm span 特大版", "zh": "臂展特大版", "cat": "人體", "lengthCm": 272.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Cat 迷你版", "zh": "家貓身長迷你版", "cat": "動物", "lengthCm": 23.0, "widthCm": 0.0, "heightCm": 12.5},
    {"name": "Cat 特大版", "zh": "家貓身長特大版", "cat": "動物", "lengthCm": 73.6, "widthCm": 0.0, "heightCm": 40.0},
    {"name": "Dog medium 迷你版", "zh": "中型犬迷你版", "cat": "動物", "lengthCm": 35.0, "widthCm": 0.0, "heightCm": 27.5},
    {"name": "Dog medium 特大版", "zh": "中型犬特大版", "cat": "動物", "lengthCm": 112.0, "widthCm": 0.0, "heightCm": 88.0},
    {"name": "Elephant 迷你版", "zh": "大象身高迷你版", "cat": "動物", "lengthCm": 300.0, "widthCm": 0.0, "heightCm": 165.0},
    {"name": "Elephant 特大版", "zh": "大象身高特大版", "cat": "動物", "lengthCm": 960.0, "widthCm": 0.0, "heightCm": 528.0},
    {"name": "Giraffe 迷你版", "zh": "長頸鹿身高迷你版", "cat": "動物", "lengthCm": 200.0, "widthCm": 0.0, "heightCm": 275.0},
    {"name": "Giraffe 特大版", "zh": "長頸鹿身高特大版", "cat": "動物", "lengthCm": 640.0, "widthCm": 0.0, "heightCm": 880.0},
    {"name": "Blue whale 迷你版", "zh": "藍鯨身長迷你版", "cat": "動物", "lengthCm": 1500.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Blue whale 特大版", "zh": "藍鯨身長特大版", "cat": "動物", "lengthCm": 4800.0, "widthCm": 0.0, "heightCm": 0.0},
    {"name": "Panda 迷你版", "zh": "貓熊身長迷你版", "cat": "動物", "lengthCm": 75.0, "widthCm": 0.0, "heightCm": 37.5},
    {"name": "Panda 特大版", "zh": "貓熊身長特大版", "cat": "動物", "lengthCm": 240.0, "widthCm": 0.0, "heightCm": 120.0},
    {"name": "Great Wall width 迷你版", "zh": "萬里長城寬迷你版", "cat": "地標", "lengthCm": 300.0, "widthCm": 0.0, "heightCm": 350.0},
    {"name": "Great Wall width 特大版", "zh": "萬里長城寬特大版", "cat": "地標", "lengthCm": 960.0, "widthCm": 0.0, "heightCm": 1120.0},
    {"name": "Pyramid Giza 迷你版", "zh": "吉薩金字塔高迷你版", "cat": "地標", "lengthCm": 11500.0, "widthCm": 11500.0, "heightCm": 7350.0},
    {"name": "Pyramid Giza 特大版", "zh": "吉薩金字塔高特大版", "cat": "地標", "lengthCm": 36800.0, "widthCm": 36800.0, "heightCm": 23520.0},
    {"name": "Banana 迷你版", "zh": "香蕉長迷你版", "cat": "食物", "lengthCm": 10.0, "widthCm": 2.0, "heightCm": 2.0},
    {"name": "Banana 特大版", "zh": "香蕉長特大版", "cat": "食物", "lengthCm": 32.0, "widthCm": 6.4, "heightCm": 6.4},
    {"name": "Apple 迷你版", "zh": "蘋果直徑迷你版", "cat": "食物", "lengthCm": 4.0, "widthCm": 4.0, "heightCm": 4.0},
    {"name": "Apple 特大版", "zh": "蘋果直徑特大版", "cat": "食物", "lengthCm": 12.8, "widthCm": 12.8, "heightCm": 12.8},
    {"name": "Egg 迷你版", "zh": "雞蛋長迷你版", "cat": "食物", "lengthCm": 2.8, "widthCm": 2.1, "heightCm": 2.1},
    {"name": "Egg 特大版", "zh": "雞蛋長特大版", "cat": "食物", "lengthCm": 8.8, "widthCm": 6.7, "heightCm": 6.7},
    {"name": "Bread slice 迷你版", "zh": "吐司片迷你版", "cat": "食物", "lengthCm": 6.0, "widthCm": 6.0, "heightCm": 0.8},
    {"name": "Bread slice 特大版", "zh": "吐司片特大版", "cat": "食物", "lengthCm": 19.2, "widthCm": 19.2, "heightCm": 2.4},
    {"name": "Pizza 12in 迷你版", "zh": "12吋披薩迷你版", "cat": "食物", "lengthCm": 15.0, "widthCm": 15.0, "heightCm": 1.0},
    {"name": "Pizza 12in 特大版", "zh": "12吋披薩特大版", "cat": "食物", "lengthCm": 48.0, "widthCm": 48.0, "heightCm": 3.2},
    {"name": "Bubble tea cup 迷你版", "zh": "珍奶杯高迷你版", "cat": "食物", "lengthCm": 9.0, "widthCm": 4.8, "heightCm": 4.8},
    {"name": "Bubble tea cup 特大版", "zh": "珍奶杯高特大版", "cat": "食物", "lengthCm": 28.8, "widthCm": 15.2, "heightCm": 15.2},
    {"name": "Book novel 迷你版", "zh": "小說書迷你版", "cat": "書籍", "lengthCm": 10.5, "widthCm": 7.4, "heightCm": 1.2},
    {"name": "Book novel 特大版", "zh": "小說書特大版", "cat": "書籍", "lengthCm": 33.6, "widthCm": 23.7, "heightCm": 4.0},
    {"name": "Magazine 迷你版", "zh": "雜誌迷你版", "cat": "書籍", "lengthCm": 14.8, "widthCm": 10.5, "heightCm": 0.2},
    {"name": "Magazine 特大版", "zh": "雜誌特大版", "cat": "書籍", "lengthCm": 47.5, "widthCm": 33.6, "heightCm": 0.8},
    {"name": "Guitar 迷你版", "zh": "吉他長迷你版", "cat": "樂器", "lengthCm": 50.0, "widthCm": 20.0, "heightCm": 6.0},
    {"name": "Guitar 特大版", "zh": "吉他長特大版", "cat": "樂器", "lengthCm": 160.0, "widthCm": 64.0, "heightCm": 19.2},
    {"name": "Piano grand 迷你版", "zh": "平台鋼琴迷你版", "cat": "樂器", "lengthCm": 135.0, "widthCm": 77.5, "heightCm": 50.0},
    {"name": "Piano grand 特大版", "zh": "平台鋼琴特大版", "cat": "樂器", "lengthCm": 432.0, "widthCm": 248.0, "heightCm": 160.0},
    {"name": "Violin 迷你版", "zh": "小提琴迷你版", "cat": "樂器", "lengthCm": 29.5, "widthCm": 10.5, "heightCm": 6.0},
    {"name": "Violin 特大版", "zh": "小提琴特大版", "cat": "樂器", "lengthCm": 94.4, "widthCm": 33.6, "heightCm": 19.2},
    {"name": "Drum stick 迷你版", "zh": "鼓棒迷你版", "cat": "樂器", "lengthCm": 20.0, "widthCm": 0.8, "heightCm": 0.8},
    {"name": "Drum stick 特大版", "zh": "鼓棒特大版", "cat": "樂器", "lengthCm": 64.0, "widthCm": 2.4, "heightCm": 2.4},
    {"name": "Brick 迷你版", "zh": "紅磚迷你版", "cat": "建材", "lengthCm": 11.5, "widthCm": 5.5, "heightCm": 3.0},
    {"name": "Brick 特大版", "zh": "紅磚特大版", "cat": "建材", "lengthCm": 36.8, "widthCm": 17.6, "heightCm": 9.6},
    {"name": "Tile 60cm 迷你版", "zh": "60cm地磚迷你版", "cat": "建材", "lengthCm": 30.0, "widthCm": 30.0, "heightCm": 0.5},
    {"name": "Tile 60cm 特大版", "zh": "60cm地磚特大版", "cat": "建材", "lengthCm": 96.0, "widthCm": 96.0, "heightCm": 1.6},
    {"name": "Tatami 迷你版", "zh": "榻榻米迷你版", "cat": "建材", "lengthCm": 90.0, "widthCm": 45.0, "heightCm": 2.8},
    {"name": "Tatami 特大版", "zh": "榻榻米特大版", "cat": "建材", "lengthCm": 288.0, "widthCm": 144.0, "heightCm": 8.8},
    {"name": "Container 20ft 迷你版", "zh": "20呎貨櫃迷你版", "cat": "物流", "lengthCm": 302.5, "widthCm": 122.0, "heightCm": 129.5},
    {"name": "Container 20ft 特大版", "zh": "20呎貨櫃特大版", "cat": "物流", "lengthCm": 968.0, "widthCm": 390.4, "heightCm": 414.4},
    {"name": "Container 40ft 迷你版", "zh": "40呎貨櫃迷你版", "cat": "物流", "lengthCm": 609.5, "widthCm": 122.0, "heightCm": 129.5},
    {"name": "Container 40ft 特大版", "zh": "40呎貨櫃特大版", "cat": "物流", "lengthCm": 1950.4, "widthCm": 390.4, "heightCm": 414.4},
    {"name": "Pallet 迷你版", "zh": "棧板迷你版", "cat": "物流", "lengthCm": 60.0, "widthCm": 50.0, "heightCm": 7.5},
    {"name": "Pallet 特大版", "zh": "棧板特大版", "cat": "物流", "lengthCm": 192.0, "widthCm": 160.0, "heightCm": 24.0},
    {"name": "Cardboard box M 迷你版", "zh": "中型紙箱迷你版", "cat": "物流", "lengthCm": 22.5, "widthCm": 17.5, "heightCm": 17.5},
    {"name": "Cardboard box M 特大版", "zh": "中型紙箱特大版", "cat": "物流", "lengthCm": 72.0, "widthCm": 56.0, "heightCm": 56.0},
    {"name": "Burj Khalifa", "zh": "哈里發塔高", "cat": "自然地標", "lengthCm": 82800, "widthCm": 0, "heightCm": 0},
    {"name": "Tokyo Skytree", "zh": "晴空塔高", "cat": "自然地標", "lengthCm": 63400, "widthCm": 0, "heightCm": 0},
    {"name": "CN Tower", "zh": "加拿大國家電視塔", "cat": "自然地標", "lengthCm": 55300, "widthCm": 0, "heightCm": 0},
    {"name": "Empire State", "zh": "帝國大廈高", "cat": "自然地標", "lengthCm": 44300, "widthCm": 0, "heightCm": 0},
    {"name": "Golden Gate span", "zh": "金門大橋主跨", "cat": "自然地標", "lengthCm": 128000, "widthCm": 0, "heightCm": 0},
    {"name": "Akashi Bridge span", "zh": "明石海峽大橋主跨", "cat": "自然地標", "lengthCm": 199100, "widthCm": 0, "heightCm": 0},
    {"name": "Channel Tunnel", "zh": "英吉利海峽隧道長", "cat": "自然地標", "lengthCm": 5030000, "widthCm": 0, "heightCm": 0},
    {"name": "Panama Canal", "zh": "巴拿馬運河長", "cat": "自然地標", "lengthCm": 8200000, "widthCm": 0, "heightCm": 0},
    {"name": "Suez Canal", "zh": "蘇伊士運河長", "cat": "自然地標", "lengthCm": 19330000, "widthCm": 0, "heightCm": 0},
    {"name": "Great Wall length", "zh": "萬里長城長", "cat": "自然地標", "lengthCm": 2119600000, "widthCm": 0, "heightCm": 0},
    {"name": "Nile River", "zh": "尼羅河長", "cat": "自然地標", "lengthCm": 665000000, "widthCm": 0, "heightCm": 0},
    {"name": "Amazon River", "zh": "亞馬遜河長", "cat": "自然地標", "lengthCm": 640000000, "widthCm": 0, "heightCm": 0},
    {"name": "Sahara width", "zh": "撒哈拉沙漠寬", "cat": "自然地標", "lengthCm": 480000000, "widthCm": 0, "heightCm": 0},
    {"name": "Pacific width", "zh": "太平洋最寬處", "cat": "自然地標", "lengthCm": 1980000000, "widthCm": 0, "heightCm": 0},
    {"name": "Moon diameter", "zh": "月球直徑", "cat": "自然地標", "lengthCm": 347400000, "widthCm": 0, "heightCm": 0},
    {"name": "Earth diameter", "zh": "地球直徑", "cat": "自然地標", "lengthCm": 1274200000, "widthCm": 0, "heightCm": 0},
    {"name": "Sun diameter", "zh": "太陽直徑", "cat": "自然地標", "lengthCm": 139270000000, "widthCm": 0, "heightCm": 0},
    {"name": "ISS length", "zh": "國際太空站長", "cat": "自然地標", "lengthCm": 10900, "widthCm": 0, "heightCm": 0},
    {"name": "Boeing 747 length", "zh": "波音747長", "cat": "自然地標", "lengthCm": 7070, "widthCm": 0, "heightCm": 0},
    {"name": "Airbus A380 wingspan", "zh": "A380翼展", "cat": "自然地標", "lengthCm": 7980, "widthCm": 0, "heightCm": 0},
    {"name": "Titanic length", "zh": "鐵達尼號長", "cat": "自然地標", "lengthCm": 26900, "widthCm": 0, "heightCm": 0},
    {"name": "Queen Mary 2 length", "zh": "瑪麗皇后2號長", "cat": "自然地標", "lengthCm": 34500, "widthCm": 0, "heightCm": 0},
    {"name": "Blue whale heart", "zh": "藍鯨心臟大小", "cat": "自然地標", "lengthCm": 150, "widthCm": 0, "heightCm": 0},
    {"name": "Giraffe neck", "zh": "長頸鹿脖子長", "cat": "自然地標", "lengthCm": 180, "widthCm": 0, "heightCm": 0},
    {"name": "Elephant tusk", "zh": "象牙長", "cat": "自然地標", "lengthCm": 250, "widthCm": 0, "heightCm": 0},
    {"name": "Kangaroo jump", "zh": "袋鼠跳躍距離", "cat": "自然地標", "lengthCm": 900, "widthCm": 0, "heightCm": 0},
    {"name": "Cheetah stride", "zh": "獵豹步幅", "cat": "自然地標", "lengthCm": 700, "widthCm": 0, "heightCm": 0},
    {"name": "Human hair width", "zh": "頭髮直徑", "cat": "自然地標", "lengthCm": 0.01, "widthCm": 0, "heightCm": 0},
    {"name": "Red blood cell", "zh": "紅血球直徑", "cat": "自然地標", "lengthCm": 0.0008, "widthCm": 0, "heightCm": 0},
    {"name": "Bacteria size", "zh": "細菌大小", "cat": "自然地標", "lengthCm": 0.0002, "widthCm": 0, "heightCm": 0},
    {"name": "Virus size", "zh": "病毒大小", "cat": "自然地標", "lengthCm": 1e-05, "widthCm": 0, "heightCm": 0},
    {"name": "DNA width", "zh": "DNA寬度", "cat": "自然地標", "lengthCm": 2e-07, "widthCm": 0, "heightCm": 0},
    {"name": "Atom size", "zh": "原子大小", "cat": "自然地標", "lengthCm": 1e-08, "widthCm": 0, "heightCm": 0},
    {"name": "Rain drop", "zh": "雨滴直徑", "cat": "自然地標", "lengthCm": 0.2, "widthCm": 0, "heightCm": 0},
    {"name": "Snowflake", "zh": "雪花大小", "cat": "自然地標", "lengthCm": 0.5, "widthCm": 0, "heightCm": 0},
    {"name": "Sand grain", "zh": "沙粒大小", "cat": "自然地標", "lengthCm": 0.05, "widthCm": 0, "heightCm": 0},
    {"name": "Rice grain", "zh": "米粒長", "cat": "自然地標", "lengthCm": 0.6, "widthCm": 0, "heightCm": 0},
    {"name": "Sesame seed", "zh": "芝麻大小", "cat": "自然地標", "lengthCm": 0.3, "widthCm": 0, "heightCm": 0},
    {"name": "Peanut", "zh": "花生長", "cat": "自然地標", "lengthCm": 2.0, "widthCm": 0, "heightCm": 0},
    {"name": "Strawberry", "zh": "草莓大小", "cat": "自然地標", "lengthCm": 3.0, "widthCm": 0, "heightCm": 0},
    {"name": "Lemon", "zh": "檸檬長", "cat": "自然地標", "lengthCm": 7.0, "widthCm": 0, "heightCm": 0},
    {"name": "Avocado", "zh": "酪梨長", "cat": "自然地標", "lengthCm": 12.0, "widthCm": 0, "heightCm": 0},
    {"name": "Watermelon", "zh": "西瓜直徑", "cat": "自然地標", "lengthCm": 25.0, "widthCm": 0, "heightCm": 0},
    {"name": "Pumpkin", "zh": "南瓜直徑", "cat": "自然地標", "lengthCm": 30.0, "widthCm": 0, "heightCm": 0},
    {"name": "Coconut", "zh": "椰子直徑", "cat": "自然地標", "lengthCm": 15.0, "widthCm": 0, "heightCm": 0},
    {"name": "Pineapple", "zh": "鳳梨高", "cat": "自然地標", "lengthCm": 30.0, "widthCm": 0, "heightCm": 0},
    {"name": "Durian", "zh": "榴槤長", "cat": "自然地標", "lengthCm": 30.0, "widthCm": 0, "heightCm": 0},
    {"name": "Bamboo daily growth", "zh": "竹子日生長", "cat": "自然地標", "lengthCm": 91.0, "widthCm": 0, "heightCm": 0},
    {"name": "Sunflower height", "zh": "向日葵高", "cat": "自然地標", "lengthCm": 300.0, "widthCm": 0, "heightCm": 0},
    {"name": "Sequoia height", "zh": "紅杉高", "cat": "自然地標", "lengthCm": 11500.0, "widthCm": 0, "heightCm": 0},
    {"name": "Baobab trunk", "zh": "猴麵包樹幹徑", "cat": "自然地標", "lengthCm": 1000.0, "widthCm": 0, "heightCm": 0},
  ];
  var MATERIALS = [
    {"zh": "水", "density": 1.0},
    {"zh": "冰", "density": 0.92},
    {"zh": "海水", "density": 1.025},
    {"zh": "牛奶", "density": 1.03},
    {"zh": "蜂蜜", "density": 1.42},
    {"zh": "橄欖油", "density": 0.91},
    {"zh": "酒精", "density": 0.789},
    {"zh": "汽油", "density": 0.74},
    {"zh": "柴油", "density": 0.85},
    {"zh": "鋁", "density": 2.7},
    {"zh": "鐵", "density": 7.87},
    {"zh": "鋼", "density": 7.85},
    {"zh": "銅", "density": 8.96},
    {"zh": "黃銅", "density": 8.5},
    {"zh": "銀", "density": 10.49},
    {"zh": "金", "density": 19.32},
    {"zh": "鉛", "density": 11.34},
    {"zh": "鋅", "density": 7.13},
    {"zh": "錫", "density": 7.31},
    {"zh": "鎳", "density": 8.91},
    {"zh": "鈦", "density": 4.51},
    {"zh": "鉑", "density": 21.45},
    {"zh": "汞", "density": 13.53},
    {"zh": "玻璃", "density": 2.5},
    {"zh": "混凝土", "density": 2.4},
    {"zh": "紅磚", "density": 1.8},
    {"zh": "大理石", "density": 2.71},
    {"zh": "花崗岩", "density": 2.75},
    {"zh": "砂", "density": 1.6},
    {"zh": "土壤", "density": 1.3},
    {"zh": "木材(松木)", "density": 0.5},
    {"zh": "木材(橡木)", "density": 0.75},
    {"zh": "竹子", "density": 0.4},
    {"zh": "塑膠(PVC)", "density": 1.38},
    {"zh": "塑膠(PP)", "density": 0.9},
    {"zh": "塑膠(PE)", "density": 0.95},
    {"zh": "壓克力", "density": 1.18},
    {"zh": "橡膠", "density": 1.1},
    {"zh": "皮革", "density": 0.86},
    {"zh": "紙", "density": 0.8},
    {"zh": "棉花", "density": 0.08},
    {"zh": "羊毛", "density": 0.13},
    {"zh": "人體", "density": 1.01},
    {"zh": "骨頭", "density": 1.85},
    {"zh": "肌肉", "density": 1.06},
    {"zh": "脂肪", "density": 0.92},
    {"zh": "空氣", "density": 0.0012},
    {"zh": "二氧化碳", "density": 0.0018},
    {"zh": "氫氣", "density": 9e-05},
    {"zh": "氧氣", "density": 0.0014},
    {"zh": "鑽石", "density": 3.51},
    {"zh": "石英", "density": 2.65},
    {"zh": "鹽", "density": 2.16},
    {"zh": "糖", "density": 1.59},
    {"zh": "麵粉", "density": 0.59},
    {"zh": "米", "density": 0.85},
    {"zh": "咖啡豆", "density": 0.43},
    {"zh": "巧克力", "density": 1.3},
    {"zh": "奶油", "density": 0.96},
    {"zh": "起司", "density": 1.05},
    {"zh": "蠟", "density": 0.93},
    {"zh": "瀝青", "density": 1.03},
    {"zh": "陶瓷", "density": 2.4},
    {"zh": "瓷器", "density": 2.4},
    {"zh": "碳纖維", "density": 1.6},
    {"zh": "鋰", "density": 0.53},
    {"zh": "鎂", "density": 1.74},
    {"zh": "矽", "density": 2.33},
    {"zh": "硫磺", "density": 2.07},
    {"zh": "磷", "density": 1.82},
    {"zh": "碘", "density": 4.93},
    {"zh": "溴", "density": 3.11},
    {"zh": "鎢", "density": 19.25},
    {"zh": "鉻", "density": 7.19},
    {"zh": "錳", "density": 7.21},
    {"zh": "鈷", "density": 8.9},
    {"zh": "鉬", "density": 10.28},
    {"zh": "錫合金", "density": 7.3},
    {"zh": "不鏽鋼", "density": 8.0},
    {"zh": "鑄鐵", "density": 7.2},
    {"zh": "青銅", "density": 8.8},
    {"zh": "鎳銀", "density": 8.7},
    {"zh": "軟木", "density": 0.24},
    {"zh": "保麗龍", "density": 0.03},
    {"zh": "海綿", "density": 0.05},
    {"zh": "羽毛", "density": 0.02},
    {"zh": "雪(新)", "density": 0.1},
    {"zh": "雪(壓實)", "density": 0.4},
    {"zh": "木炭", "density": 0.21},
    {"zh": "石墨", "density": 2.26},
    {"zh": "雲母", "density": 2.8},
    {"zh": "滑石", "density": 2.75},
    {"zh": "石膏", "density": 2.32},
    {"zh": "石灰岩", "density": 2.71},
    {"zh": "砂岩", "density": 2.32},
    {"zh": "頁岩", "density": 2.4},
    {"zh": "玄武岩", "density": 2.9},
    {"zh": "浮石", "density": 0.64},
    {"zh": "珍珠", "density": 2.71},
    {"zh": "珊瑚", "density": 2.6},
    {"zh": "象牙", "density": 1.85},
    {"zh": "琥珀", "density": 1.08},
    {"zh": "玉", "density": 3.3},
    {"zh": "翡翠", "density": 3.3},
    {"zh": "水晶", "density": 2.65},
    {"zh": "黑曜石", "density": 2.4},
    {"zh": "鈾", "density": 19.1},
    {"zh": "鈽", "density": 19.85},
    {"zh": "鋨", "density": 22.59},
    {"zh": "銥", "density": 22.56},
    {"zh": "金合金18K", "density": 15.5},
    {"zh": "玫瑰金", "density": 15.2},
    {"zh": "白金合金", "density": 20.5},
    {"zh": "鈀", "density": 12.02},
    {"zh": "銠", "density": 12.41},
    {"zh": "釕", "density": 12.45},
    {"zh": "錸", "density": 21.02},
    {"zh": "鉿", "density": 13.31},
    {"zh": "鉭", "density": 16.65},
    {"zh": "鈮", "density": 8.57},
    {"zh": "鋯", "density": 6.51},
    {"zh": "釩", "density": 6.11},
    {"zh": "鈧", "density": 2.99},
    {"zh": "釔", "density": 4.47},
    {"zh": "鑭", "density": 6.15},
    {"zh": "鈰", "density": 6.77},
    {"zh": "鐠", "density": 6.77},
    {"zh": "釹", "density": 7.01},
    {"zh": "釤", "density": 7.52},
    {"zh": "銪", "density": 5.24},
    {"zh": "釓", "density": 7.9},
    {"zh": "鋱", "density": 8.23},
    {"zh": "鏑", "density": 8.55},
    {"zh": "鈥", "density": 8.8},
    {"zh": "鉺", "density": 9.07},
    {"zh": "銩", "density": 9.32},
    {"zh": "鐿", "density": 6.9},
    {"zh": "鎦", "density": 9.84},
    {"zh": "錒", "density": 10.07},
    {"zh": "釷", "density": 11.72},
    {"zh": "鏷", "density": 15.37},
    {"zh": "鎿", "density": 20.45},
    {"zh": "鎇", "density": 13.67},
    {"zh": "鋦", "density": 13.51},
    {"zh": "錇", "density": 14.0},
    {"zh": "鉲", "density": 15.1},
    {"zh": "鑀", "density": 8.84},
    {"zh": "鐨", "density": 9.7},
  ];
  var PAPERS = [
    {"name": "A0", "widthMm": 841, "heightMm": 1189},
    {"name": "A1", "widthMm": 594, "heightMm": 841},
    {"name": "A2", "widthMm": 420, "heightMm": 594},
    {"name": "A3", "widthMm": 297, "heightMm": 420},
    {"name": "A4", "widthMm": 210, "heightMm": 297},
    {"name": "A5", "widthMm": 148, "heightMm": 210},
    {"name": "A6", "widthMm": 105, "heightMm": 148},
    {"name": "A7", "widthMm": 74, "heightMm": 105},
    {"name": "A8", "widthMm": 52, "heightMm": 74},
    {"name": "A9", "widthMm": 37, "heightMm": 52},
    {"name": "A10", "widthMm": 26, "heightMm": 37},
    {"name": "B0", "widthMm": 1000, "heightMm": 1414},
    {"name": "B1", "widthMm": 707, "heightMm": 1000},
    {"name": "B2", "widthMm": 500, "heightMm": 707},
    {"name": "B3", "widthMm": 353, "heightMm": 500},
    {"name": "B4", "widthMm": 250, "heightMm": 353},
    {"name": "B5", "widthMm": 176, "heightMm": 250},
    {"name": "B6", "widthMm": 125, "heightMm": 176},
    {"name": "B7", "widthMm": 88, "heightMm": 125},
    {"name": "B8", "widthMm": 62, "heightMm": 88},
    {"name": "B9", "widthMm": 44, "heightMm": 62},
    {"name": "B10", "widthMm": 31, "heightMm": 44},
  ];
  var SHOES = [
    {"cm": 21.0, "usMen": 4.0, "usWomen": 5.5, "uk": 3.5, "eu": 34},
    {"cm": 21.5, "usMen": 4.5, "usWomen": 6.0, "uk": 4.0, "eu": 34},
    {"cm": 22.0, "usMen": 5.0, "usWomen": 6.5, "uk": 4.5, "eu": 35},
    {"cm": 22.5, "usMen": 6.0, "usWomen": 7.5, "uk": 5.5, "eu": 36},
    {"cm": 23.0, "usMen": 7.0, "usWomen": 8.5, "uk": 6.5, "eu": 37},
    {"cm": 23.5, "usMen": 7.5, "usWomen": 9.0, "uk": 7.0, "eu": 38},
    {"cm": 24.0, "usMen": 8.0, "usWomen": 9.5, "uk": 7.5, "eu": 38},
    {"cm": 24.5, "usMen": 9.0, "usWomen": 10.5, "uk": 8.5, "eu": 39},
    {"cm": 25.0, "usMen": 10.0, "usWomen": 11.5, "uk": 9.5, "eu": 40},
    {"cm": 25.5, "usMen": 10.5, "usWomen": 12.0, "uk": 10.0, "eu": 40},
    {"cm": 26.0, "usMen": 11.0, "usWomen": 12.5, "uk": 10.5, "eu": 41},
    {"cm": 26.5, "usMen": 12.0, "usWomen": 13.5, "uk": 11.5, "eu": 42},
    {"cm": 27.0, "usMen": 13.0, "usWomen": 14.5, "uk": 12.5, "eu": 43},
    {"cm": 27.5, "usMen": 13.5, "usWomen": 15.0, "uk": 13.0, "eu": 44},
    {"cm": 28.0, "usMen": 14.0, "usWomen": 15.5, "uk": 13.5, "eu": 44},
    {"cm": 28.5, "usMen": 15.0, "usWomen": 16.5, "uk": 14.5, "eu": 45},
    {"cm": 29.0, "usMen": 16.0, "usWomen": 17.5, "uk": 15.5, "eu": 46},
    {"cm": 29.5, "usMen": 16.5, "usWomen": 18.0, "uk": 16.0, "eu": 46},
    {"cm": 30.0, "usMen": 17.0, "usWomen": 18.5, "uk": 16.5, "eu": 47},
    {"cm": 30.5, "usMen": 18.0, "usWomen": 19.5, "uk": 17.5, "eu": 48},
    {"cm": 31.0, "usMen": 19.0, "usWomen": 20.5, "uk": 18.5, "eu": 49},
    {"cm": 31.5, "usMen": 19.5, "usWomen": 21.0, "uk": 19.0, "eu": 50},
    {"cm": 32.0, "usMen": 20.0, "usWomen": 21.5, "uk": 19.5, "eu": 50},
    {"cm": 32.5, "usMen": 21.0, "usWomen": 22.5, "uk": 20.5, "eu": 51},
    {"cm": 33.0, "usMen": 22.0, "usWomen": 23.5, "uk": 21.5, "eu": 52},
    {"cm": 33.5, "usMen": 22.5, "usWomen": 24.0, "uk": 22.0, "eu": 52},
    {"cm": 34.0, "usMen": 23.0, "usWomen": 24.5, "uk": 22.5, "eu": 53},
    {"cm": 34.5, "usMen": 24.0, "usWomen": 25.5, "uk": 23.5, "eu": 54},
    {"cm": 35.0, "usMen": 25.0, "usWomen": 26.5, "uk": 24.5, "eu": 55},
    {"cm": 35.5, "usMen": 25.5, "usWomen": 27.0, "uk": 25.0, "eu": 56},
    {"cm": 36.0, "usMen": 26.0, "usWomen": 27.5, "uk": 25.5, "eu": 56},
  ];
  var FORMULAS = [
    {"id": "rect-area", "zh": "長方形面積", "cat": "面積", "formula": "長 × 寬", "params": ["長", "寬"], "unit": "平方單位"},
    {"id": "tri-area", "zh": "三角形面積", "cat": "面積", "formula": "底 × 高 ÷ 2", "params": ["底", "高"], "unit": "平方單位"},
    {"id": "circle-area", "zh": "圓面積", "cat": "面積", "formula": "π × 半徑²", "params": ["半徑"], "unit": "平方單位"},
    {"id": "circle-circ", "zh": "圓周長", "cat": "周長", "formula": "2 × π × 半徑", "params": ["半徑"], "unit": "單位"},
    {"id": "trap-area", "zh": "梯形面積", "cat": "面積", "formula": "(上底+下底) × 高 ÷ 2", "params": ["上底", "下底", "高"], "unit": "平方單位"},
    {"id": "para-area", "zh": "平行四邊形面積", "cat": "面積", "formula": "底 × 高", "params": ["底", "高"], "unit": "平方單位"},
    {"id": "ellipse-area", "zh": "橢圓面積", "cat": "面積", "formula": "π × 長半軸 × 短半軸", "params": ["長半軸", "短半軸"], "unit": "平方單位"},
    {"id": "sphere-vol", "zh": "球體積", "cat": "體積", "formula": "4/3 × π × 半徑³", "params": ["半徑"], "unit": "立方單位"},
    {"id": "sphere-area", "zh": "球表面積", "cat": "面積", "formula": "4 × π × 半徑²", "params": ["半徑"], "unit": "平方單位"},
    {"id": "cylinder-vol", "zh": "圓柱體積", "cat": "體積", "formula": "π × 半徑² × 高", "params": ["半徑", "高"], "unit": "立方單位"},
    {"id": "cone-vol", "zh": "圓錐體積", "cat": "體積", "formula": "1/3 × π × 半徑² × 高", "params": ["半徑", "高"], "unit": "立方單位"},
    {"id": "cube-vol", "zh": "立方體體積", "cat": "體積", "formula": "邊長³", "params": ["邊長"], "unit": "立方單位"},
    {"id": "box-vol", "zh": "長方體體積", "cat": "體積", "formula": "長 × 寬 × 高", "params": ["長", "寬", "高"], "unit": "立方單位"},
    {"id": "pyramid-vol", "zh": "角錐體積", "cat": "體積", "formula": "1/3 × 底面積 × 高", "params": ["底面積", "高"], "unit": "立方單位"},
    {"id": "hypotenuse", "zh": "斜邊長（畢氏定理）", "cat": "三角", "formula": "√(a² + b²)", "params": ["邊a", "邊b"], "unit": "單位"},
    {"id": "slope", "zh": "坡度百分比", "cat": "工程", "formula": "上升 ÷ 水平距離 × 100%", "params": ["上升", "水平距離"], "unit": "%"},
    {"id": "bmi", "zh": "BMI 身體質量指數", "cat": "健康", "formula": "體重(kg) ÷ 身高(m)²", "params": ["體重kg", "身高m"], "unit": ""},
    {"id": "speed", "zh": "速度", "cat": "物理", "formula": "距離 ÷ 時間", "params": ["距離", "時間"], "unit": "距離/時間"},
    {"id": "density", "zh": "密度", "cat": "物理", "formula": "質量 ÷ 體積", "params": ["質量", "體積"], "unit": "質量/體積"},
    {"id": "pressure", "zh": "壓力", "cat": "物理", "formula": "力 ÷ 面積", "params": ["力", "面積"], "unit": "力/面積"},
  ];
  var unitById = {}, unitsByCat = {};
  UNITS.forEach(function (u) {
    unitById[u.id] = u;
    if (!unitsByCat[u.cat]) unitsByCat[u.cat] = [];
    unitsByCat[u.cat].push(u);
  });
  var CATEGORIES = Object.keys(unitsByCat);
  function convertTemp(value, from, to) {
    var celsius;
    if (from === 'celsius') celsius = value;
    else if (from === 'fahrenheit') celsius = (value - 32) * 5 / 9;
    else if (from === 'kelvin') celsius = value - 273.15;
    else if (from === 'rankine') celsius = value * 5 / 9 - 273.15;
    else return NaN;
    if (to === 'celsius') return celsius;
    if (to === 'fahrenheit') return celsius * 9 / 5 + 32;
    if (to === 'kelvin') return celsius + 273.15;
    if (to === 'rankine') return (celsius + 273.15) * 9 / 5;
    return NaN;
  }
  function convert(value, fromId, toId) {
    var from = unitById[fromId], to = unitById[toId];
    if (!from || !to) return NaN;
    if (from.cat === '溫度' && to.cat === '溫度') return convertTemp(value, fromId, toId);
    if (from.cat !== to.cat) return NaN;
    return value * from.factor / to.factor;
  }
  function convertAll(value, fromId) {
    var from = unitById[fromId];
    if (!from) return [];
    return unitsByCat[from.cat].map(function (u) {
      return { unit: u, value: convert(value, fromId, u.id) };
    });
  }
  function formatValue(v) {
    if (!isFinite(v)) return '—';
    if (v !== 0 && (Math.abs(v) >= 1e9 || Math.abs(v) < 0.0001)) {
      return v.toExponential(4);
    }
    var rounded = Math.round(v * 10000) / 10000;
    return rounded.toLocaleString('en-US', { maximumFractionDigits: 4 });
  }
  function distPx(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }
  function angleAt(vertex, a, b) {
    var v1 = { x: a.x - vertex.x, y: a.y - vertex.y };
    var v2 = { x: b.x - vertex.x, y: b.y - vertex.y };
    var dot = v1.x * v2.x + v1.y * v2.y;
    var mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
    if (!mag) return 0;
    return Math.acos(clamp(dot / mag, -1, 1)) * 180 / Math.PI;
  }
  function polygonAreaPx(points) {
    var area = 0, i;
    for (i = 0; i < points.length; i++) {
      var a = points[i], b = points[(i + 1) % points.length];
      area += a.x * b.y - b.x * a.y;
    }
    return Math.abs(area / 2);
  }
  function polygonPerimeterPx(points, closed) {
    var total = 0, i;
    for (i = 1; i < points.length; i++) total += distPx(points[i - 1], points[i]);
    if (closed && points.length > 2) total += distPx(points[points.length - 1], points[0]);
    return total;
  }
  function measureScene(points, pxPerCm, mode) {
    if (!points || points.length < 2 || !(pxPerCm > 0)) {
      return { segments: [], totalCm: 0, areaCm2: 0, angles: [] };
    }
    var segments = [], i;
    for (i = 1; i < points.length; i++) {
      segments.push({
        from: i - 1, to: i,
        cm: distPx(points[i - 1], points[i]) / pxPerCm,
        angleDeg: Math.atan2(points[i].y - points[i - 1].y,
          points[i].x - points[i - 1].x) * 180 / Math.PI
      });
    }
    var angles = [];
    for (i = 1; i < points.length - 1; i++) {
      angles.push({ at: i, deg: angleAt(points[i], points[i - 1], points[i + 1]) });
    }
    var area = mode === 'area' && points.length >= 3
      ? polygonAreaPx(points) / (pxPerCm * pxPerCm) : 0;
    return {
      segments: segments,
      totalCm: segments.reduce(function (a, s) { return a + s.cm; }, 0),
      perimeterCm: polygonPerimeterPx(points, mode === 'area') / pxPerCm,
      areaCm2: area, angles: angles
    };
  }
  function estimateHeight(distanceM, angleDeg, eyeHeightM) {
    return (eyeHeightM || 1.6) + distanceM * Math.tan(angleDeg * Math.PI / 180);
  }
  function estimateDistance(heightM, angleDeg) {
    var tan = Math.tan(angleDeg * Math.PI / 180);
    return tan ? heightM / tan : Infinity;
  }
  function slopeGrade(rise, run) {
    return {
      percent: run ? rise / run * 100 : Infinity,
      angleDeg: Math.atan2(rise, run) * 180 / Math.PI,
      ratio: run && rise ? '1 : ' + (run / rise).toFixed(2) : '—'
    };
  }
  function aspectRatio(w, h) {
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    var g = gcd(Math.round(w), Math.round(h)) || 1;
    return { ratio: (Math.round(w) / g) + ' : ' + (Math.round(h) / g),
      decimal: h ? w / h : 0 };
  }
  function scaleConvert(value, scaleDenominator, direction) {
    return direction === 'realToMap' ? value / scaleDenominator : value * scaleDenominator;
  }
  function computeFormula(id, params) {
    var p = params || [];
    switch (id) {
      case 'rect-area': return p[0] * p[1];
      case 'tri-area': return p[0] * p[1] / 2;
      case 'circle-area': return Math.PI * p[0] * p[0];
      case 'circle-circ': return 2 * Math.PI * p[0];
      case 'trap-area': return (p[0] + p[1]) * p[2] / 2;
      case 'para-area': return p[0] * p[1];
      case 'ellipse-area': return Math.PI * p[0] * p[1];
      case 'sphere-vol': return 4 / 3 * Math.PI * Math.pow(p[0], 3);
      case 'sphere-area': return 4 * Math.PI * p[0] * p[0];
      case 'cylinder-vol': return Math.PI * p[0] * p[0] * p[1];
      case 'cone-vol': return Math.PI * p[0] * p[0] * p[1] / 3;
      case 'cube-vol': return Math.pow(p[0], 3);
      case 'box-vol': return p[0] * p[1] * p[2];
      case 'pyramid-vol': return p[0] * p[1] / 3;
      case 'hypotenuse': return Math.hypot(p[0], p[1]);
      case 'slope': return p[1] ? p[0] / p[1] * 100 : NaN;
      case 'bmi': return p[1] ? p[0] / (p[1] * p[1]) : NaN;
      case 'speed': return p[1] ? p[0] / p[1] : NaN;
      case 'density': return p[1] ? p[0] / p[1] : NaN;
      case 'pressure': return p[1] ? p[0] / p[1] : NaN;
      default: return NaN;
    }
  }
  function bmiCategory(bmi) {
    if (bmi < 18.5) return '過輕';
    if (bmi < 24) return '正常';
    if (bmi < 27) return '過重';
    if (bmi < 30) return '輕度肥胖';
    if (bmi < 35) return '中度肥胖';
    return '重度肥胖';
  }
  function searchRefs(query, cat) {
    var q = String(query || '').trim().toLowerCase();
    return REFS.filter(function (r) {
      if (cat && r.cat !== cat) return false;
      return !q || r.zh.indexOf(q) >= 0 || r.name.toLowerCase().indexOf(q) >= 0 ||
        r.cat.indexOf(q) >= 0;
    }).sort(function (a, b) { return b.lengthCm - a.lengthCm; });
  }
  function compareToRef(cm, ref) {
    var base = ref.lengthCm || ref.heightCm;
    if (!base) return null;
    return { ratio: cm / base, count: cm / base };
  }
  function levelFromOrientation(beta, gamma) {
    var pitch = beta || 0, roll = gamma || 0;
    var tilt = Math.sqrt(pitch * pitch + roll * roll);
    return { pitch: pitch, roll: roll, tilt: tilt, isLevel: tilt < 1.5 };
  }
  var Measure = {
    UNITS: UNITS, REFS: REFS, MATERIALS: MATERIALS, PAPERS: PAPERS,
    SHOES: SHOES, FORMULAS: FORMULAS, CATEGORIES: CATEGORIES,
    unitById: unitById, unitsByCat: unitsByCat,
    convert: convert, convertTemp: convertTemp, convertAll: convertAll,
    formatValue: formatValue, distPx: distPx, angleAt: angleAt,
    polygonAreaPx: polygonAreaPx, polygonPerimeterPx: polygonPerimeterPx,
    measureScene: measureScene, estimateHeight: estimateHeight,
    estimateDistance: estimateDistance, slopeGrade: slopeGrade,
    aspectRatio: aspectRatio, scaleConvert: scaleConvert,
    computeFormula: computeFormula, bmiCategory: bmiCategory,
    searchRefs: searchRefs, compareToRef: compareToRef,
    levelFromOrientation: levelFromOrientation
  };
  WBP.Measure = Measure;
  /* ================= UI ================= */
  function openMeasure(el, ctx) {
    var S = WBP.AppsCShared;
    var store = S.storage(ctx, 'measure');
    var state = {
      tab: store.get('tab', 'ruler'),
      mode: store.get('mode', 'distance'),
      points: [],
      pxPerCm: store.get('pxPerCm', 14),
      unit: store.get('unit', 'cm'),
      history: store.get('history', []),
      stream: null, video: null, useCamera: false,
      pitch: 0, roll: 0, sensor: false,
      protractorAngle: 45,
      convCat: '長度', convFrom: 'cm', convTo: 'in', convValue: '100',
      refQuery: '', refCat: ''
    };
    var layout = S.layout('ac-measure');
    el.appendChild(layout.root);
    var side = layout.side, main = layout.main;
    var raf = null, destroyed = false, timers = [];
    function persist() {
      store.set('tab', state.tab); store.set('mode', state.mode);
      store.set('pxPerCm', state.pxPerCm); store.set('unit', state.unit);
      store.set('history', state.history.slice(0, 60));
    }
    function fmtCm(cm) {
      if (state.unit === 'm') return (cm / 100).toFixed(3) + ' m';
      if (state.unit === 'in') return (cm / 2.54).toFixed(2) + ' in';
      if (state.unit === 'ft') return (cm / 30.48).toFixed(2) + ' ft';
      if (cm >= 100) return (cm / 100).toFixed(2) + ' m（' + cm.toFixed(1) + ' cm）';
      return cm.toFixed(1) + ' cm';
    }
    function renderSide() {
      S.clear(side);
      side.appendChild(S.header('測量', 'AR 尺 · 單位換算 · 水平儀'));
      var nav = S.h('div', 'ac-nav');
      [['ruler', '📏 AR 測量尺'], ['convert', '🔄 單位換算'], ['refs', '📐 尺寸參考'],
       ['level', '🫧 水平儀'], ['protractor', '📐 量角器'], ['tools', '🧮 測量工具'],
       ['history', '🕘 測量紀錄']
      ].forEach(function (item) {
        nav.appendChild(S.btn(item[1], function () {
          state.tab = item[0]; persist(); renderSide(); renderMain();
        }, 'ac-nav-item' + (state.tab === item[0] ? ' ac-nav-active' : '')));
      });
      side.appendChild(nav);
      var card = S.card();
      card.appendChild(S.sectionTitle('校準與單位'));
      card.appendChild(S.h('div', 'ac-muted',
        '校準：把已知長度（例如信用卡 8.56 cm）對齊畫面，調整下方滑桿使刻度吻合。'));
      var calLabel = S.h('div', 'ac-muted', state.pxPerCm.toFixed(1) + ' px / cm');
      var calSlider = S.range(4, 40, 0.5, state.pxPerCm, function (v) {
        state.pxPerCm = v;
        calLabel.textContent = v.toFixed(1) + ' px / cm';
        persist(); drawScene();
      });
      card.appendChild(calSlider);
      card.appendChild(calLabel);
      card.appendChild(S.field('顯示單位', S.select([
        { value: 'cm', label: '公分 cm' }, { value: 'm', label: '公尺 m' },
        { value: 'in', label: '英吋 in' }, { value: 'ft', label: '英尺 ft' }
      ], state.unit, function (v) { state.unit = v; persist(); renderMain(); })));
      side.appendChild(card);
      var stats = S.card();
      stats.appendChild(S.sectionTitle('資料庫'));
      stats.appendChild(S.kv('單位', UNITS.length + ' 種'));
      stats.appendChild(S.kv('尺寸參考', REFS.length + ' 項'));
      stats.appendChild(S.kv('材料密度', MATERIALS.length + ' 種'));
      stats.appendChild(S.kv('測量紀錄', state.history.length + ' 筆'));
      side.appendChild(stats);
      side.appendChild(S.h('div', 'ac-disclaimer',
        '畫面測量為示意估算，精度取決於校準與拍攝角度，重要尺寸請用實體工具複核。'));
    }
    function renderMain() {
      S.clear(main);
      if (state.tab === 'ruler') renderRuler();
      else if (state.tab === 'convert') renderConvert();
      else if (state.tab === 'refs') renderRefs();
      else if (state.tab === 'level') renderLevel();
      else if (state.tab === 'protractor') renderProtractor();
      else if (state.tab === 'tools') renderTools();
      else if (state.tab === 'history') renderHistory();
    }
    function renderRuler() {
      main.appendChild(S.header('AR 測量尺',
        state.useCamera ? '相機畫面（僅本機）' : '示意場景 · 點按畫面放置測量點',
        [S.btn(state.useCamera ? '關閉相機' : '📷 開啟相機背景', function () {
           if (state.useCamera) { stopCamera(); renderMain(); }
           else startCamera();
         }, 'ac-btn-ghost')]));
      var modeRow = S.h('div', 'ac-chip-row');
      [['distance', '📏 距離'], ['angle', '📐 角度'], ['area', '⬠ 面積/周長']].forEach(function (pair) {
        modeRow.appendChild(S.chip(pair[1], function () {
          state.mode = pair[0]; state.points = []; persist(); renderMain();
        }, state.mode === pair[0]));
      });
      modeRow.appendChild(S.chip('↩ 復原一點', function () {
        state.points.pop(); drawScene(); updateReadout();
      }));
      modeRow.appendChild(S.chip('✕ 清除全部', function () {
        state.points = []; drawScene(); updateReadout();
      }));
      modeRow.appendChild(S.chip('💾 儲存測量', saveMeasurement));
      main.appendChild(modeRow);
      var stage = S.h('div', 'ac-measure-stage');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-measure-canvas';
      stage.appendChild(canvas);
      main.appendChild(stage);
      state._sceneCanvas = canvas;
      var readout = S.card('ac-measure-readout');
      main.appendChild(readout);
      state._readout = readout;
      canvas.addEventListener('pointerdown', function (e) {
        var rect = canvas.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var size = sceneSize();
        var px = { x: x * size.w, y: y * size.h };
        var nearIdx = -1;
        state.points.forEach(function (p, i) {
          if (Math.hypot(p.x - px.x, p.y - px.y) < 22) nearIdx = i;
        });
        if (nearIdx >= 0) {
          state._dragIdx = nearIdx;
        } else {
          state.points.push(px);
          state._dragIdx = state.points.length - 1;
        }
        canvas.setPointerCapture(e.pointerId);
        drawScene(); updateReadout();
      });
      canvas.addEventListener('pointermove', function (e) {
        if (state._dragIdx == null || state._dragIdx < 0) return;
        var rect = canvas.getBoundingClientRect();
        var size = sceneSize();
        state.points[state._dragIdx] = {
          x: clamp((e.clientX - rect.left) / rect.width, 0, 1) * size.w,
          y: clamp((e.clientY - rect.top) / rect.height, 0, 1) * size.h
        };
        drawScene(); updateReadout();
      });
      canvas.addEventListener('pointerup', function () { state._dragIdx = -1; });
      drawScene();
      updateReadout();
      var tips = S.card();
      tips.appendChild(S.sectionTitle('測量技巧'));
      ['先用信用卡或已知長度校準 px/cm，精度會好很多。',
       '距離模式：依序點起點與終點，可連續測多段。',
       '角度模式：點三個點，中間點為角度頂點。',
       '面積模式：沿邊界點一圈，自動計算面積與周長。',
       '拖曳已放置的點可以微調位置。'].forEach(function (tip) {
        tips.appendChild(S.h('div', 'ac-tip-line', '• ' + tip));
      });
      main.appendChild(tips);
    }
    function sceneSize() {
      var w = Math.max(560, main.clientWidth - 48 || 820);
      return { w: w, h: Math.round(w * 0.62) };
    }
    function drawScene() {
      var canvas = state._sceneCanvas;
      if (!canvas || !document.body.contains(canvas)) return;
      var size = sceneSize(), w = size.w, h = size.h;
      var ctx2 = S.fitCanvas(canvas, w, h);
      if (state.useCamera && state.video && state.video.readyState >= 2) {
        ctx2.drawImage(state.video, 0, 0, w, h);
        ctx2.fillStyle = 'rgba(10,16,26,0.18)';
        ctx2.fillRect(0, 0, w, h);
      } else {
        drawRoomScene(ctx2, w, h);
      }
      drawGrid(ctx2, w, h);
      var result = measureScene(state.points, state.pxPerCm, state.mode);
      if (state.mode === 'area' && state.points.length >= 3) {
        ctx2.beginPath();
        state.points.forEach(function (p, i) {
          if (i === 0) ctx2.moveTo(p.x, p.y); else ctx2.lineTo(p.x, p.y);
        });
        ctx2.closePath();
        ctx2.fillStyle = 'rgba(255,214,10,0.22)';
        ctx2.fill();
      }
      if (state.points.length >= 2) {
        ctx2.strokeStyle = '#ffd60a';
        ctx2.lineWidth = 3;
        ctx2.setLineDash([8, 5]);
        ctx2.beginPath();
        state.points.forEach(function (p, i) {
          if (i === 0) ctx2.moveTo(p.x, p.y); else ctx2.lineTo(p.x, p.y);
        });
        if (state.mode === 'area' && state.points.length >= 3) ctx2.closePath();
        ctx2.stroke();
        ctx2.setLineDash([]);
      }
      result.segments.forEach(function (seg) {
        var a = state.points[seg.from], b = state.points[seg.to];
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        var label = fmtCm(seg.cm);
        ctx2.font = '700 15px system-ui, sans-serif';
        var tw = ctx2.measureText(label).width + 18;
        ctx2.fillStyle = 'rgba(10,16,26,0.78)';
        S.roundRect(ctx2, mx - tw / 2, my - 26, tw, 26, 13);
        ctx2.fill();
        ctx2.fillStyle = '#ffd60a';
        ctx2.textAlign = 'center';
        ctx2.fillText(label, mx, my - 8);
      });
      result.angles.forEach(function (ang) {
        var p = state.points[ang.at];
        ctx2.fillStyle = 'rgba(10,16,26,0.78)';
        S.roundRect(ctx2, p.x - 34, p.y + 16, 68, 26, 13);
        ctx2.fill();
        ctx2.fillStyle = '#64d2ff';
        ctx2.font = '700 14px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(ang.deg.toFixed(1) + '°', p.x, p.y + 34);
      });
      state.points.forEach(function (p, i) {
        ctx2.fillStyle = '#ffd60a';
        ctx2.strokeStyle = '#1c2432';
        ctx2.lineWidth = 2.5;
        ctx2.beginPath(); ctx2.arc(p.x, p.y, 11, 0, Math.PI * 2); ctx2.fill(); ctx2.stroke();
        ctx2.fillStyle = '#1c2432';
        ctx2.font = '800 12px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(String(i + 1), p.x, p.y + 4);
        ctx2.strokeStyle = 'rgba(255,214,10,0.75)';
        ctx2.lineWidth = 1.4;
        ctx2.beginPath();
        ctx2.moveTo(p.x - 20, p.y); ctx2.lineTo(p.x - 14, p.y);
        ctx2.moveTo(p.x + 14, p.y); ctx2.lineTo(p.x + 20, p.y);
        ctx2.moveTo(p.x, p.y - 20); ctx2.lineTo(p.x, p.y - 14);
        ctx2.moveTo(p.x, p.y + 14); ctx2.lineTo(p.x, p.y + 20);
        ctx2.stroke();
      });
      if (!state.points.length) {
        ctx2.fillStyle = 'rgba(10,16,26,0.55)';
        S.roundRect(ctx2, w / 2 - 170, h - 58, 340, 38, 19);
        ctx2.fill();
        ctx2.fillStyle = '#fff';
        ctx2.font = '600 16px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText('👆 點按畫面放置第一個測量點', w / 2, h - 34);
      }
    }
    function drawGrid(ctx2, w, h) {
      ctx2.save();
      ctx2.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx2.lineWidth = 1;
      var step = state.pxPerCm * 5;
      for (var x = step; x < w; x += step) {
        ctx2.beginPath(); ctx2.moveTo(x, 0); ctx2.lineTo(x, h); ctx2.stroke();
      }
      for (var y = step; y < h; y += step) {
        ctx2.beginPath(); ctx2.moveTo(0, y); ctx2.lineTo(w, y); ctx2.stroke();
      }
      ctx2.fillStyle = 'rgba(255,255,255,0.75)';
      ctx2.font = '11px system-ui, sans-serif';
      ctx2.textAlign = 'left';
      ctx2.fillText('格線 = 5 cm（依校準）', 12, 20);
      ctx2.restore();
    }
    function drawRoomScene(ctx2, w, h) {
      var grad = ctx2.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#8fb6d9');
      grad.addColorStop(0.62, '#d9e6ef');
      grad.addColorStop(0.63, '#b08968');
      grad.addColorStop(1, '#8a6642');
      ctx2.fillStyle = grad;
      ctx2.fillRect(0, 0, w, h);
      ctx2.fillStyle = 'rgba(255,255,255,0.88)';
      ctx2.fillRect(w * 0.66, h * 0.1, w * 0.24, h * 0.42);
      ctx2.strokeStyle = '#5b7a99';
      ctx2.lineWidth = 6;
      ctx2.strokeRect(w * 0.66, h * 0.1, w * 0.24, h * 0.42);
      ctx2.beginPath();
      ctx2.moveTo(w * 0.78, h * 0.1); ctx2.lineTo(w * 0.78, h * 0.52);
      ctx2.moveTo(w * 0.66, h * 0.31); ctx2.lineTo(w * 0.9, h * 0.31);
      ctx2.stroke();
      ctx2.fillStyle = '#ffe9a8';
      ctx2.beginPath(); ctx2.arc(w * 0.84, h * 0.2, 24, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#7a4a2b';
      ctx2.fillRect(w * 0.14, h * 0.58, w * 0.52, 16);
      ctx2.fillRect(w * 0.17, h * 0.58, 14, h * 0.3);
      ctx2.fillRect(w * 0.6, h * 0.58, 14, h * 0.3);
      ctx2.fillStyle = '#2f3e55';
      S.roundRect(ctx2, w * 0.3, h * 0.34, w * 0.22, h * 0.24, 8); ctx2.fill();
      ctx2.fillStyle = '#64d2ff';
      ctx2.fillRect(w * 0.315, h * 0.365, w * 0.19, h * 0.17);
      ctx2.fillStyle = '#41546e';
      ctx2.fillRect(w * 0.39, h * 0.58, w * 0.04, 10);
      ctx2.fillStyle = '#c94f4f';
      ctx2.beginPath(); ctx2.arc(w * 0.22, h * 0.53, 20, 0, Math.PI * 2); ctx2.fill();
      ctx2.strokeStyle = '#6b3a2a';
      ctx2.lineWidth = 4;
      ctx2.beginPath();
      ctx2.moveTo(w * 0.22, h * 0.5);
      ctx2.quadraticCurveTo(w * 0.24, h * 0.44, w * 0.27, h * 0.45);
      ctx2.stroke();
      ctx2.fillStyle = '#3f7d4e';
      ctx2.beginPath(); ctx2.ellipse(w * 0.27, h * 0.45, 13, 7, -0.5, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#e8eef5';
      S.roundRect(ctx2, w * 0.56, h * 0.48, 52, 62, 6); ctx2.fill();
      ctx2.fillStyle = '#9fb4cc';
      ctx2.fillRect(w * 0.56 + 8, h * 0.48 + 10, 36, 4);
      ctx2.fillRect(w * 0.56 + 8, h * 0.48 + 22, 36, 4);
      ctx2.fillRect(w * 0.56 + 8, h * 0.48 + 34, 24, 4);
      ctx2.strokeStyle = 'rgba(90,60,35,0.5)';
      ctx2.lineWidth = 2;
      for (var i = 0; i < 7; i++) {
        ctx2.beginPath();
        ctx2.moveTo(0, h * (0.66 + i * 0.05));
        ctx2.lineTo(w, h * (0.66 + i * 0.05));
        ctx2.stroke();
      }
      ctx2.fillStyle = 'rgba(255,255,255,0.92)';
      ctx2.font = '600 14px system-ui, sans-serif';
      ctx2.textAlign = 'left';
      ctx2.fillText('示意場景：書桌 · 螢幕 · 蘋果 · 文件', 14, h - 14);
    }
    function updateReadout() {
      var box = state._readout;
      if (!box) return;
      S.clear(box);
      var result = measureScene(state.points, state.pxPerCm, state.mode);
      box.appendChild(S.sectionTitle('測量結果'));
      if (state.points.length < 2) {
        box.appendChild(S.h('div', 'ac-muted',
          state.mode === 'angle' ? '需要 3 個點（中間為頂點）'
            : state.mode === 'area' ? '需要至少 3 個點圍出面積'
            : '需要至少 2 個點'));
        return;
      }
      result.segments.forEach(function (seg, i) {
        box.appendChild(S.kv('第 ' + (i + 1) + ' 段（點 ' + (seg.from + 1) +
          ' → ' + (seg.to + 1) + '）', fmtCm(seg.cm)));
      });
      box.appendChild(S.kv('總長度', fmtCm(result.totalCm)));
      if (state.mode === 'area') {
        box.appendChild(S.kv('周長', fmtCm(result.perimeterCm)));
        box.appendChild(S.kv('面積', result.areaCm2 >= 10000
          ? (result.areaCm2 / 10000).toFixed(3) + ' m²'
          : result.areaCm2.toFixed(1) + ' cm²'));
        box.appendChild(S.kv('約當坪數', (result.areaCm2 / 33057.9).toFixed(3) + ' 坪'));
      }
      result.angles.forEach(function (ang) {
        box.appendChild(S.kv('點 ' + (ang.at + 1) + ' 角度', ang.deg.toFixed(1) + '°'));
      });
      var nearestRef = REFS.filter(function (r) { return r.lengthCm > 0; })
        .sort(function (a, b) {
          return Math.abs(a.lengthCm - result.totalCm) - Math.abs(b.lengthCm - result.totalCm);
        })[0];
      if (nearestRef) {
        box.appendChild(S.kv('最接近的參考物',
          nearestRef.zh + '（' + nearestRef.lengthCm + ' cm）'));
      }
    }
    function saveMeasurement() {
      var result = measureScene(state.points, state.pxPerCm, state.mode);
      if (state.points.length < 2) {
        S.toast(layout.root, '請先放置至少 2 個測量點');
        return;
      }
      var summary = state.mode === 'area'
        ? '面積 ' + result.areaCm2.toFixed(1) + ' cm² · 周長 ' + fmtCm(result.perimeterCm)
        : state.mode === 'angle' && result.angles.length
          ? '角度 ' + result.angles[0].deg.toFixed(1) + '° · 總長 ' + fmtCm(result.totalCm)
          : '距離 ' + fmtCm(result.totalCm);
      state.history.unshift({
        id: S.uid('meas'), mode: state.mode, summary: summary,
        totalCm: result.totalCm, areaCm2: result.areaCm2,
        points: state.points.length, ts: Date.now()
      });
      persist(); renderSide();
      S.ctxNotify(ctx, '📏 測量已儲存', summary);
      S.toast(layout.root, '💾 已儲存：' + summary);
    }
    function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        S.toast(layout.root, '此裝置不支援相機，使用示意場景');
        return;
      }
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        .then(function (stream) {
          state.stream = stream;
          var video = document.createElement('video');
          video.srcObject = stream;
          video.muted = true;
          video.playsInline = true;
          video.play();
          state.video = video;
          state.useCamera = true;
          renderMain();
          S.toast(layout.root, '📷 相機背景已開啟（僅本機顯示）');
        })
        .catch(function () {
          S.toast(layout.root, '相機權限被拒絕，使用示意場景');
        });
    }
    function stopCamera() {
      if (state.stream) state.stream.getTracks().forEach(function (t) { t.stop(); });
      state.stream = null; state.video = null; state.useCamera = false;
    }
    function renderConvert() {
      main.appendChild(S.header('單位換算', UNITS.length + ' 種單位 · ' + CATEGORIES.length + ' 大類'));
      var card = S.card();
      var catRow = S.h('div', 'ac-chip-row');
      CATEGORIES.forEach(function (cat) {
        catRow.appendChild(S.chip(cat, function () {
          state.convCat = cat;
          var units = unitsByCat[cat];
          state.convFrom = units[0].id;
          state.convTo = units[1] ? units[1].id : units[0].id;
          renderMain();
        }, state.convCat === cat));
      });
      card.appendChild(catRow);
      var units = unitsByCat[state.convCat];
      var valueInput = S.input('數值', state.convValue);
      valueInput.type = 'number'; valueInput.step = 'any';
      var fromSel = S.select(units.map(function (u) {
        return { value: u.id, label: u.zh + ' ' + u.symbol };
      }), state.convFrom);
      var toSel = S.select(units.map(function (u) {
        return { value: u.id, label: u.zh + ' ' + u.symbol };
      }), state.convTo);
      var resultBox = S.h('div', 'ac-convert-result');
      function update() {
        state.convValue = valueInput.value;
        state.convFrom = fromSel.value;
        state.convTo = toSel.value;
        var value = parseFloat(valueInput.value);
        var result = convert(value, fromSel.value, toSel.value);
        var from = unitById[fromSel.value], to = unitById[toSel.value];
        S.clear(resultBox);
        S.add(resultBox,
          S.h('div', 'ac-convert-big',
            formatValue(value) + ' ' + from.symbol + ' = ' + formatValue(result) + ' ' + to.symbol),
          S.h('div', 'ac-muted', from.zh + ' → ' + to.zh));
        var allBox = S.h('div', 'ac-convert-all');
        convertAll(value, fromSel.value).forEach(function (item) {
          var row = S.h('div', 'ac-kv');
          S.add(row, S.h('span', 'ac-kv-k', item.unit.zh + ' ' + item.unit.symbol),
            S.h('span', 'ac-kv-v', formatValue(item.value)));
          allBox.appendChild(row);
        });
        resultBox.appendChild(allBox);
      }
      valueInput.addEventListener('input', update);
      fromSel.addEventListener('change', update);
      toSel.addEventListener('change', update);
      var form = S.h('div', 'ac-inline-form');
      S.add(form, valueInput, fromSel,
        S.iconBtn('⇄', '交換單位', function () {
          var tmp = fromSel.value;
          fromSel.value = toSel.value;
          toSel.value = tmp;
          update();
        }), toSel);
      card.appendChild(form);
      card.appendChild(resultBox);
      main.appendChild(card);
      update();
      var quick = S.card();
      quick.appendChild(S.sectionTitle('常用換算速查'));
      [['1 坪', '3.306 m²'], ['1 台斤', '600 g'], ['1 台兩', '37.5 g'],
       ['1 英吋', '2.54 cm'], ['1 英尺', '30.48 cm'], ['1 英里', '1.609 km'],
       ['1 磅', '453.6 g'], ['1 盎司', '28.35 g'], ['1 加侖（美）', '3.785 L'],
       ['100°F', '37.8°C'], ['0°C', '32°F'], ['1 馬力', '745.7 W'],
       ['1 度電', '3.6 MJ'], ['1 公頃', '10,000 m² = 3,025 坪'],
       ['1 甲', '9,699 m²'], ['1 海里', '1.852 km']
      ].forEach(function (pair) { quick.appendChild(S.kv(pair[0], pair[1])); });
      main.appendChild(quick);
      var paperCard = S.card();
      paperCard.appendChild(S.sectionTitle('紙張尺寸'));
      PAPERS.forEach(function (p) {
        paperCard.appendChild(S.kv(p.name, p.widthMm + ' × ' + p.heightMm + ' mm'));
      });
      main.appendChild(paperCard);
      var shoeCard = S.card();
      shoeCard.appendChild(S.sectionTitle('鞋碼對照'));
      var shoeGrid = S.h('div', 'ac-shoe-grid');
      SHOES.forEach(function (s) {
        var cell = S.h('div', 'ac-shoe-cell');
        S.add(cell, S.h('span', 'ac-shoe-cm', s.cm.toFixed(1) + ' cm'),
          S.h('span', 'ac-muted', 'US男 ' + s.usMen + ' · US女 ' + s.usWomen +
            ' · UK ' + s.uk + ' · EU ' + s.eu));
        shoeGrid.appendChild(cell);
      });
      shoeCard.appendChild(shoeGrid);
      main.appendChild(shoeCard);
    }
    function renderRefs() {
      main.appendChild(S.header('尺寸參考', REFS.length + ' 項常見物品尺寸'));
      var search = S.searchInput('搜尋物品', function (q) {
        state.refQuery = q; draw();
      });
      main.appendChild(search);
      var cats = [];
      REFS.forEach(function (r) { if (cats.indexOf(r.cat) < 0) cats.push(r.cat); });
      var catRow = S.h('div', 'ac-chip-row');
      catRow.appendChild(S.chip('全部', function () {
        state.refCat = ''; renderMain();
      }, !state.refCat));
      cats.forEach(function (cat) {
        catRow.appendChild(S.chip(cat, function () {
          state.refCat = cat; renderMain();
        }, state.refCat === cat));
      });
      main.appendChild(catRow);
      var compareCard = S.card();
      compareCard.appendChild(S.sectionTitle('長度視覺比較'));
      var compareInput = S.input('輸入長度（cm）', '100');
      compareInput.type = 'number';
      var compareOut = S.h('div', '');
      function drawCompare() {
        var cm = parseFloat(compareInput.value) || 0;
        S.clear(compareOut);
        var samples = REFS.filter(function (r) {
          return ['信用卡', '智慧型手機', '書桌', '轎車', '籃框高度', '成人平均身高']
            .indexOf(r.zh) >= 0;
        });
        var maxCm = Math.max(cm, Math.max.apply(null, samples.map(function (r) {
          return r.lengthCm || r.heightCm;
        })));
        var myRow = S.h('div', 'ac-alloc-row');
        S.add(myRow, S.h('span', 'ac-alloc-name', '你的長度'),
          S.progress(maxCm ? cm / maxCm : 0),
          S.h('span', 'ac-alloc-val', fmtCm(cm)));
        compareOut.appendChild(myRow);
        samples.forEach(function (r) {
          var base = r.lengthCm || r.heightCm;
          var row = S.h('div', 'ac-alloc-row');
          S.add(row, S.h('span', 'ac-alloc-name', r.zh),
            S.progress(maxCm ? base / maxCm : 0),
            S.h('span', 'ac-alloc-val', base + ' cm'));
          compareOut.appendChild(row);
        });
      }
      compareInput.addEventListener('input', drawCompare);
      compareCard.appendChild(S.field('長度（cm）', compareInput));
      compareCard.appendChild(compareOut);
      main.appendChild(compareCard);
      drawCompare();
      var box = S.h('div', 'ac-ref-list');
      main.appendChild(box);
      function draw() {
        S.clear(box);
        var list = searchRefs(state.refQuery, state.refCat).slice(0, 90);
        box.appendChild(S.h('div', 'ac-muted', '顯示 ' + list.length + ' 項'));
        list.forEach(function (r) {
          var row = S.h('div', 'ac-ref-row');
          var dims = [];
          if (r.lengthCm) dims.push('長 ' + r.lengthCm + ' cm');
          if (r.widthCm) dims.push('寬 ' + r.widthCm + ' cm');
          if (r.heightCm) dims.push('高 ' + r.heightCm + ' cm');
          S.add(row,
            S.h('span', 'ac-ref-name', r.zh),
            S.badge(r.cat, 'ac-badge-soft'),
            S.h('span', 'ac-ref-dims', dims.join(' · ')),
            S.h('span', 'ac-muted', r.name));
          box.appendChild(row);
        });
        if (!list.length) box.appendChild(S.empty('📐', '找不到物品'));
      }
      draw();
      var matCard = S.card();
      matCard.appendChild(S.sectionTitle('材料密度（g/cm³）'));
      var matSearch = S.searchInput('搜尋材料', function (q) { drawMat(q); });
      matCard.appendChild(matSearch);
      var matBox = S.h('div', '');
      matCard.appendChild(matBox);
      function drawMat(q) {
        S.clear(matBox);
        MATERIALS.filter(function (m) { return !q || m.zh.indexOf(q) >= 0; })
          .slice(0, 60).forEach(function (m) {
            matBox.appendChild(S.kv(m.zh, m.density + ' g/cm³'));
          });
      }
      drawMat('');
      main.appendChild(matCard);
    }
    function renderLevel() {
      main.appendChild(S.header('水平儀', state.sensor ? '裝置感測器' : '模擬傾斜'));
      var wrap = S.h('div', 'ac-level-wrap');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-level';
      wrap.appendChild(canvas);
      main.appendChild(wrap);
      state._levelCanvas = canvas;
      var stats = S.h('div', 'ac-stat-grid');
      main.appendChild(stats);
      state._levelStats = stats;
      var controls = S.card();
      controls.appendChild(S.sectionTitle('模擬傾斜'));
      var pitchSlider = S.range(-45, 45, 0.5, state.pitch, function (v) {
        state.pitch = v; updateLevel();
      });
      var rollSlider = S.range(-45, 45, 0.5, state.roll, function (v) {
        state.roll = v; updateLevel();
      });
      controls.appendChild(S.field('前後傾斜 Pitch', pitchSlider));
      controls.appendChild(S.field('左右傾斜 Roll', rollSlider));
      var row = S.h('div', 'ac-btn-row');
      S.add(row,
        S.btn('歸零', function () {
          state.pitch = 0; state.roll = 0;
          pitchSlider.value = 0; rollSlider.value = 0; updateLevel();
        }, 'ac-btn-primary'),
        S.btn('🧭 啟用感測器', requestSensor, 'ac-btn-ghost'));
      controls.appendChild(row);
      main.appendChild(controls);
      updateLevel();
      function updateLevel() {
        drawLevel(canvas);
        var level = levelFromOrientation(state.pitch, state.roll);
        S.clear(stats);
        stats.appendChild(S.stat('Pitch', state.pitch.toFixed(1) + '°'));
        stats.appendChild(S.stat('Roll', state.roll.toFixed(1) + '°'));
        stats.appendChild(S.stat('總傾斜', level.tilt.toFixed(1) + '°'));
        stats.appendChild(S.stat('狀態', level.isLevel ? '✅ 水平' : '⚠️ 未水平'));
      }
      state._updateLevel = updateLevel;
    }
    function drawLevel(canvas) {
      var size = Math.min(420, Math.max(280, (main.clientWidth || 560) - 120));
      var ctx2 = S.fitCanvas(canvas, size, size);
      var cx = size / 2, cy = size / 2, R = size / 2 - 10;
      ctx2.clearRect(0, 0, size, size);
      var grad = ctx2.createRadialGradient(cx, cy, 10, cx, cy, R);
      grad.addColorStop(0, 'rgba(90,200,120,0.28)');
      grad.addColorStop(1, 'rgba(30,60,45,0.45)');
      ctx2.fillStyle = grad;
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.fill();
      ctx2.strokeStyle = 'rgba(170,220,190,0.7)';
      ctx2.lineWidth = 2;
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.stroke();
      [0.25, 0.5, 0.75].forEach(function (f) {
        ctx2.beginPath(); ctx2.arc(cx, cy, R * f, 0, Math.PI * 2);
        ctx2.strokeStyle = 'rgba(170,220,190,0.35)';
        ctx2.lineWidth = 1;
        ctx2.stroke();
      });
      ctx2.strokeStyle = 'rgba(200,240,215,0.55)';
      ctx2.beginPath();
      ctx2.moveTo(cx - R, cy); ctx2.lineTo(cx + R, cy);
      ctx2.moveTo(cx, cy - R); ctx2.lineTo(cx, cy + R);
      ctx2.stroke();
      var bx = cx + clamp(state.roll / 30, -1, 1) * (R - 42);
      var by = cy + clamp(state.pitch / 30, -1, 1) * (R - 42);
      var level = levelFromOrientation(state.pitch, state.roll);
      var bgrad = ctx2.createRadialGradient(bx - 10, by - 12, 4, bx, by, 34);
      bgrad.addColorStop(0, 'rgba(255,255,255,0.95)');
      bgrad.addColorStop(0.55, level.isLevel ? 'rgba(120,255,170,0.75)' : 'rgba(255,210,110,0.80)');
      bgrad.addColorStop(1, level.isLevel ? 'rgba(40,180,90,0.55)' : 'rgba(230,150,40,0.55)');
      ctx2.fillStyle = bgrad;
      ctx2.beginPath(); ctx2.arc(bx, by, 34, 0, Math.PI * 2); ctx2.fill();
      ctx2.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx2.stroke();
      ctx2.fillStyle = 'rgba(230,245,235,0.95)';
      ctx2.font = '700 17px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText(level.tilt.toFixed(1) + '°', cx, cy + R - 18);
      if (level.isLevel) {
        ctx2.fillStyle = '#34c759';
        ctx2.font = '700 20px system-ui, sans-serif';
        ctx2.fillText('✅ 水平', cx, 34);
      }
    }
    function requestSensor() {
      function enable() {
        window.addEventListener('deviceorientation', onOrientation);
        state.sensor = true;
        S.toast(layout.root, '🧭 已啟用方向感測器');
        renderMain();
      }
      if (typeof DeviceOrientationEvent !== 'undefined' &&
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(function (result) {
          if (result === 'granted') enable();
          else S.toast(layout.root, '感測器權限被拒絕，使用模擬傾斜');
        }).catch(function () {
          S.toast(layout.root, '無法取得感測器權限，使用模擬傾斜');
        });
      } else if (typeof DeviceOrientationEvent !== 'undefined') {
        enable();
      } else {
        S.toast(layout.root, '此裝置不支援方向感測器，使用模擬傾斜');
      }
    }
    function onOrientation(e) {
      state.pitch = e.beta || 0;
      state.roll = e.gamma || 0;
    }
    function renderProtractor() {
      main.appendChild(S.header('量角器', '拖曳滑桿或點按畫面設定角度'));
      var wrap = S.h('div', 'ac-protractor-wrap');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-protractor';
      wrap.appendChild(canvas);
      main.appendChild(wrap);
      state._protractorCanvas = canvas;
      var readout = S.h('div', 'ac-heading-readout');
      main.appendChild(readout);
      state._protractorReadout = readout;
      var slider = S.range(0, 180, 0.5, state.protractorAngle, function (v) {
        state.protractorAngle = v; drawProtractor();
      }, 'ac-heading-slider');
      main.appendChild(slider);
      var chipRow = S.h('div', 'ac-chip-row');
      [0, 15, 30, 45, 60, 75, 90, 120, 135, 150, 180].forEach(function (deg) {
        chipRow.appendChild(S.chip(deg + '°', function () {
          state.protractorAngle = deg; slider.value = deg; drawProtractor();
        }));
      });
      main.appendChild(chipRow);
      var info = S.card();
      info.appendChild(S.sectionTitle('角度知識'));
      [['銳角', '小於 90°'], ['直角', '等於 90°'], ['鈍角', '大於 90° 小於 180°'],
       ['平角', '等於 180°'], ['餘角', '兩角和為 90°'], ['補角', '兩角和為 180°'],
       ['三角形內角和', '180°'], ['四邊形內角和', '360°']
      ].forEach(function (pair) { info.appendChild(S.kv(pair[0], pair[1])); });
      main.appendChild(info);
      canvas.addEventListener('pointerdown', function (e) {
        updateFromPointer(e);
        canvas.setPointerCapture(e.pointerId);
        state._protractorDrag = true;
      });
      canvas.addEventListener('pointermove', function (e) {
        if (state._protractorDrag) updateFromPointer(e);
      });
      canvas.addEventListener('pointerup', function () { state._protractorDrag = false; });
      function updateFromPointer(e) {
        var rect = canvas.getBoundingClientRect();
        var size = protractorSize();
        var cx = size.w / 2, cy = size.h * 0.82;
        var x = (e.clientX - rect.left) / rect.width * size.w;
        var y = (e.clientY - rect.top) / rect.height * size.h;
        var angle = Math.atan2(cy - y, x - cx) * 180 / Math.PI;
        state.protractorAngle = clamp(angle, 0, 180);
        slider.value = state.protractorAngle;
        drawProtractor();
      }
      drawProtractor();
    }
    function protractorSize() {
      var w = Math.max(540, main.clientWidth - 48 || 780);
      return { w: w, h: Math.round(w * 0.58) };
    }
    function drawProtractor() {
      var canvas = state._protractorCanvas;
      if (!canvas || !document.body.contains(canvas)) return;
      var size = protractorSize(), w = size.w, h = size.h;
      var ctx2 = S.fitCanvas(canvas, w, h);
      var cx = w / 2, cy = h * 0.82, R = Math.min(w * 0.44, h * 0.74);
      ctx2.clearRect(0, 0, w, h);
      ctx2.fillStyle = 'rgba(120,170,220,0.14)';
      ctx2.beginPath();
      ctx2.arc(cx, cy, R, Math.PI, Math.PI * 2);
      ctx2.closePath(); ctx2.fill();
      ctx2.strokeStyle = 'rgba(170,200,235,0.85)';
      ctx2.lineWidth = 2.4;
      ctx2.beginPath(); ctx2.arc(cx, cy, R, Math.PI, Math.PI * 2); ctx2.stroke();
      ctx2.beginPath(); ctx2.moveTo(cx - R, cy); ctx2.lineTo(cx + R, cy); ctx2.stroke();
      var i;
      for (i = 0; i <= 180; i += 1) {
        var a = Math.PI - i * Math.PI / 180;
        var major = i % 10 === 0, mid = i % 5 === 0;
        var len = major ? 20 : mid ? 13 : 7;
        ctx2.strokeStyle = major ? 'rgba(230,240,252,0.95)' : 'rgba(170,195,225,0.6)';
        ctx2.lineWidth = major ? 2 : 1;
        ctx2.beginPath();
        ctx2.moveTo(cx + Math.cos(a) * R, cy - Math.sin(a) * R);
        ctx2.lineTo(cx + Math.cos(a) * (R - len), cy - Math.sin(a) * (R - len));
        ctx2.stroke();
        if (major) {
          ctx2.fillStyle = 'rgba(220,234,250,0.95)';
          ctx2.font = '600 13px system-ui, sans-serif';
          ctx2.textAlign = 'center';
          ctx2.fillText(String(i), cx + Math.cos(a) * (R - 36), cy - Math.sin(a) * (R - 36) + 4);
        }
      }
      var angle = state.protractorAngle;
      var rad = angle * Math.PI / 180;
      ctx2.fillStyle = 'rgba(255,214,10,0.22)';
      ctx2.beginPath();
      ctx2.moveTo(cx, cy);
      ctx2.arc(cx, cy, R * 0.62, Math.PI, Math.PI + rad, false);
      ctx2.closePath(); ctx2.fill();
      ctx2.strokeStyle = '#ffd60a';
      ctx2.lineWidth = 4;
      ctx2.beginPath();
      ctx2.moveTo(cx, cy);
      ctx2.lineTo(cx + Math.cos(Math.PI - rad) * R * 1.04,
        cy - Math.sin(Math.PI - rad) * R * 1.04);
      ctx2.stroke();
      ctx2.strokeStyle = 'rgba(230,240,252,0.9)';
      ctx2.lineWidth = 3;
      ctx2.beginPath();
      ctx2.moveTo(cx, cy); ctx2.lineTo(cx - R * 1.04, cy);
      ctx2.stroke();
      ctx2.fillStyle = '#ffd60a';
      ctx2.beginPath(); ctx2.arc(cx, cy, 9, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#fff';
      ctx2.font = '800 30px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText(angle.toFixed(1) + '°', cx, cy - R * 0.34);
      if (state._protractorReadout) {
        var kind = angle < 90 ? '銳角' : angle === 90 ? '直角' : angle < 180 ? '鈍角' : '平角';
        S.clear(state._protractorReadout);
        S.add(state._protractorReadout,
          S.h('span', 'ac-heading-deg', angle.toFixed(1) + '°'),
          S.h('span', 'ac-heading-cardinal', kind +
            ' · 弧度 ' + (angle * Math.PI / 180).toFixed(3) + ' rad' +
            ' · 餘角 ' + Math.max(0, 90 - angle).toFixed(1) + '°' +
            ' · 補角 ' + (180 - angle).toFixed(1) + '°'));
      }
    }
    function renderTools() {
      main.appendChild(S.header('測量工具', '高度估算 · 坡度 · 公式計算機'));
      var heightCard = S.card();
      heightCard.appendChild(S.sectionTitle('🏢 高度估算（三角測量）'));
      var distInput = S.input('距離（公尺）', '20'); distInput.type = 'number';
      var angleInput = S.input('仰角（度）', '35'); angleInput.type = 'number';
      var eyeInput = S.input('眼睛高度（公尺）', '1.6'); eyeInput.type = 'number'; eyeInput.step = '0.1';
      var heightOut = S.h('div', 'ac-convert-big');
      function calcHeight() {
        var h = estimateHeight(parseFloat(distInput.value) || 0,
          parseFloat(angleInput.value) || 0, parseFloat(eyeInput.value) || 0);
        heightOut.textContent = '估計高度 ≈ ' + h.toFixed(2) + ' 公尺';
      }
      [distInput, angleInput, eyeInput].forEach(function (input) {
        input.addEventListener('input', calcHeight);
      });
      var hForm = S.h('div', 'ac-form-grid');
      S.add(hForm, S.field('到物體距離（m）', distInput),
        S.field('仰角（°）', angleInput), S.field('眼睛高度（m）', eyeInput));
      heightCard.appendChild(hForm);
      heightCard.appendChild(heightOut);
      main.appendChild(heightCard);
      calcHeight();
      var slopeCard = S.card();
      slopeCard.appendChild(S.sectionTitle('📐 坡度計算'));
      var riseInput = S.input('上升（公尺）', '1'); riseInput.type = 'number'; riseInput.step = '0.1';
      var runInput = S.input('水平距離（公尺）', '12'); runInput.type = 'number';
      var slopeOut = S.h('div', '');
      function calcSlope() {
        var s = slopeGrade(parseFloat(riseInput.value) || 0, parseFloat(runInput.value) || 0);
        S.clear(slopeOut);
        S.add(slopeOut,
          S.kv('坡度', s.percent.toFixed(2) + '%'),
          S.kv('角度', s.angleDeg.toFixed(2) + '°'),
          S.kv('比例', s.ratio),
          S.kv('無障礙坡道參考', s.percent <= 8.33 ? '✅ 符合 1:12 建議' : '⚠️ 陡於 1:12 建議'));
      }
      riseInput.addEventListener('input', calcSlope);
      runInput.addEventListener('input', calcSlope);
      var sForm = S.h('div', 'ac-form-grid');
      S.add(sForm, S.field('上升（m）', riseInput), S.field('水平距離（m）', runInput));
      slopeCard.appendChild(sForm);
      slopeCard.appendChild(slopeOut);
      main.appendChild(slopeCard);
      calcSlope();
      var formulaCard = S.card();
      formulaCard.appendChild(S.sectionTitle('🧮 公式計算機'));
      var formulaSel = S.select(FORMULAS.map(function (f) {
        return { value: f.id, label: f.zh + '（' + f.cat + '）' };
      }), FORMULAS[0].id);
      var paramsBox = S.h('div', 'ac-form-grid');
      var formulaOut = S.h('div', 'ac-convert-big');
      function drawFormula() {
        var formula = FORMULAS.filter(function (f) { return f.id === formulaSel.value; })[0];
        S.clear(paramsBox);
        var inputs = formula.params.map(function (param) {
          var input = S.input(param, '10');
          input.type = 'number'; input.step = 'any';
          input.addEventListener('input', calc);
          paramsBox.appendChild(S.field(param, input));
          return input;
        });
        function calc() {
          var values = inputs.map(function (i) { return parseFloat(i.value) || 0; });
          var result = computeFormula(formula.id, values);
          formulaOut.textContent = formula.formula + ' = ' + formatValue(result) +
            (formula.unit ? ' ' + formula.unit : '') +
            (formula.id === 'bmi' ? '（' + bmiCategory(result) + '）' : '');
        }
        calc();
      }
      formulaSel.addEventListener('change', drawFormula);
      formulaCard.appendChild(formulaSel);
      formulaCard.appendChild(paramsBox);
      formulaCard.appendChild(formulaOut);
      main.appendChild(formulaCard);
      drawFormula();
      var scaleCard = S.card();
      scaleCard.appendChild(S.sectionTitle('🗺️ 比例尺換算'));
      var mapInput = S.input('圖上距離（cm）', '5'); mapInput.type = 'number'; mapInput.step = '0.1';
      var scaleInput = S.input('比例尺分母', '25000'); scaleInput.type = 'number';
      var scaleOut = S.h('div', 'ac-convert-big');
      function calcScale() {
        var realCm = scaleConvert(parseFloat(mapInput.value) || 0,
          parseFloat(scaleInput.value) || 1, 'mapToReal');
        scaleOut.textContent = '實際距離 ≈ ' + (realCm / 100000).toFixed(3) + ' km（' +
          (realCm / 100).toFixed(1) + ' m）';
      }
      mapInput.addEventListener('input', calcScale);
      scaleInput.addEventListener('input', calcScale);
      var scaleForm = S.h('div', 'ac-form-grid');
      S.add(scaleForm, S.field('圖上距離（cm）', mapInput),
        S.field('比例尺 1 :', scaleInput));
      scaleCard.appendChild(scaleForm);
      scaleCard.appendChild(scaleOut);
      main.appendChild(scaleCard);
      calcScale();
      var aspectCard = S.card();
      aspectCard.appendChild(S.sectionTitle('🖼️ 長寬比'));
      var wInput = S.input('寬', '1920'); wInput.type = 'number';
      var hInput = S.input('高', '1080'); hInput.type = 'number';
      var aspectOut = S.h('div', 'ac-convert-big');
      function calcAspect() {
        var a = aspectRatio(parseFloat(wInput.value) || 0, parseFloat(hInput.value) || 0);
        aspectOut.textContent = a.ratio + '（' + a.decimal.toFixed(3) + '）';
      }
      wInput.addEventListener('input', calcAspect);
      hInput.addEventListener('input', calcAspect);
      var aForm = S.h('div', 'ac-form-grid');
      S.add(aForm, S.field('寬', wInput), S.field('高', hInput));
      aspectCard.appendChild(aForm);
      aspectCard.appendChild(aspectOut);
      main.appendChild(aspectCard);
      calcAspect();
    }
    function renderHistory() {
      main.appendChild(S.header('測量紀錄', state.history.length + ' 筆',
        [S.btn('清除紀錄', function () {
           state.history = []; persist(); renderSide(); renderMain();
         }, 'ac-btn-ghost')]));
      if (!state.history.length) {
        main.appendChild(S.empty('📏', '尚無測量紀錄', '在 AR 測量尺點「儲存測量」'));
        return;
      }
      state.history.forEach(function (h) {
        var card = S.card('ac-history-card');
        S.add(card,
          S.h('div', 'ac-history-title',
            (h.mode === 'area' ? '⬠ ' : h.mode === 'angle' ? '📐 ' : '📏 ') + h.summary),
          S.h('div', 'ac-muted', S.fmtDateTime(h.ts) + ' · ' + h.points + ' 個測量點'));
        var row = S.h('div', 'ac-btn-row');
        S.add(row, S.btn('刪除', function () {
          state.history = state.history.filter(function (x) { return x.id !== h.id; });
          persist(); renderSide(); renderMain();
        }, 'ac-btn-ghost'));
        card.appendChild(row);
        main.appendChild(card);
      });
    }
    function animationLoop() {
      if (destroyed) return;
      if (state.tab === 'ruler' && state.useCamera) drawScene();
      if (state.sensor && state.tab === 'level' && state._updateLevel) state._updateLevel();
      raf = requestAnimationFrame(animationLoop);
    }
    renderSide();
    renderMain();
    animationLoop();
    return { destroy: function () {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      timers.forEach(clearInterval);
      stopCamera();
      window.removeEventListener('deviceorientation', onOrientation);
      persist();
    } };
  }
  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'measure', name: '測量', icon: '📏', category: 'Utilities',
      open: function (el, ctx) { return openMeasure(el, ctx); }
    });
  }
})();

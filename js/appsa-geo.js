/* WhiskyBossPad appsa geo/science helpers.
   Copyright (c) WhiskyBoss, All Rights Reserved.
   Shared by weather, maps and clock. Pure logic, no DOM at load. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  var DEG = Math.PI / 180;

  /* ---------- geodesy ---------- */
  var EARTH_RADIUS_KM = 6371.0088;
  function haversineKm(lat1, lon1, lat2, lon2) {
    var dLat = (lat2 - lat1) * DEG;
    var dLon = (lon2 - lon1) * DEG;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function initialBearingDeg(lat1, lon1, lat2, lon2) {
    var dLon = (lon2 - lon1) * DEG;
    var y = Math.sin(dLon) * Math.cos(lat2 * DEG);
    var x = Math.cos(lat1 * DEG) * Math.sin(lat2 * DEG) -
      Math.sin(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.cos(dLon);
    return (Math.atan2(y, x) / DEG + 360) % 360;
  }
  function compassPoint(bearingDeg) {
    var points = ['北', '北北東', '東北', '東北東', '東', '東南東', '東南',
      '南南東', '南', '南南西', '西南', '西南西', '西', '西北西', '西北', '北北西'];
    return points[Math.round(((bearingDeg % 360) + 360) % 360 / 22.5) % 16];
  }
  function destinationPoint(lat, lon, bearingDeg, distanceKm) {
    var angular = distanceKm / EARTH_RADIUS_KM;
    var bearing = bearingDeg * DEG;
    var lat1 = lat * DEG, lon1 = lon * DEG;
    var lat2 = Math.asin(Math.sin(lat1) * Math.cos(angular) +
      Math.cos(lat1) * Math.sin(angular) * Math.cos(bearing));
    var lon2 = lon1 + Math.atan2(
      Math.sin(bearing) * Math.sin(angular) * Math.cos(lat1),
      Math.cos(angular) - Math.sin(lat1) * Math.sin(lat2));
    return {
      lat: Math.round(lat2 / DEG * 100000) / 100000,
      lon: Math.round(((lon2 / DEG + 540) % 360 - 180) * 100000) / 100000
    };
  }
  function midpoint(lat1, lon1, lat2, lon2) {
    var dLon = (lon2 - lon1) * DEG;
    var bx = Math.cos(lat2 * DEG) * Math.cos(dLon);
    var by = Math.cos(lat2 * DEG) * Math.sin(dLon);
    var lat3 = Math.atan2(
      Math.sin(lat1 * DEG) + Math.sin(lat2 * DEG),
      Math.sqrt(Math.pow(Math.cos(lat1 * DEG) + bx, 2) + by * by));
    var lon3 = lon1 * DEG + Math.atan2(by, Math.cos(lat1 * DEG) + bx);
    return {
      lat: Math.round(lat3 / DEG * 100000) / 100000,
      lon: Math.round(((lon3 / DEG + 540) % 360 - 180) * 100000) / 100000
    };
  }
  function formatLatLon(lat, lon) {
    function part(value, positive, negative) {
      var abs = Math.abs(value);
      var degrees = Math.floor(abs);
      var minutes = (abs - degrees) * 60;
      return degrees + '°' + minutes.toFixed(2) + '′' +
        (value >= 0 ? positive : negative);
    }
    return part(lat, 'N', 'S') + ' ' + part(lon, 'E', 'W');
  }
  function flightTimeHours(distanceKm, cruiseKmh) {
    return Math.round((distanceKm / (cruiseKmh || 850) + 0.55) * 100) / 100;
  }

  /* ---------- solar position (simplified NOAA-style) ---------- */
  function solarDeclinationDeg(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((date - start) / 86400000);
    return -23.44 * Math.cos((dayOfYear + 10) / 365.24 * Math.PI * 2);
  }
  function equationOfTimeMinutes(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((date - start) / 86400000);
    var b = (dayOfYear - 81) / 364 * Math.PI * 2;
    return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  }
  function solarPosition(lat, lon, date, utcOffset) {
    var declination = solarDeclinationDeg(date) * DEG;
    var solarNoonMinutes = 720 - 4 * lon - equationOfTimeMinutes(date) +
      (utcOffset || 0) * 60;
    var minutesNow = date.getHours() * 60 + date.getMinutes() +
      date.getSeconds() / 60;
    var hourAngle = (minutesNow - solarNoonMinutes) / 4 * DEG;
    var latRad = lat * DEG;
    var altitude = Math.asin(
      Math.sin(latRad) * Math.sin(declination) +
      Math.cos(latRad) * Math.cos(declination) * Math.cos(hourAngle));
    var azimuth = Math.atan2(
      Math.sin(hourAngle),
      Math.cos(hourAngle) * Math.sin(latRad) -
        Math.tan(declination) * Math.cos(latRad)) / DEG + 180;
    return {
      altitudeDeg: Math.round(altitude / DEG * 10) / 10,
      azimuthDeg: Math.round(((azimuth % 360) + 360) % 360 * 10) / 10,
      declinationDeg: Math.round(declination / DEG * 100) / 100,
      solarNoonMinutes: Math.round(solarNoonMinutes)
    };
  }
  function twilightTimes(lat, lon, date, utcOffset) {
    // Civil twilight: sun 6 degrees below horizon.
    var declination = solarDeclinationDeg(date) * DEG;
    var latRad = lat * DEG;
    var cosHourAngle = (Math.sin(-6 * DEG) -
      Math.sin(latRad) * Math.sin(declination)) /
      (Math.cos(latRad) * Math.cos(declination));
    var solarNoon = 720 - 4 * lon - equationOfTimeMinutes(date) +
      (utcOffset || 0) * 60;
    if (cosHourAngle < -1 || cosHourAngle > 1) {
      return { dawn: null, dusk: null, polar: cosHourAngle < -1 ? 'day' : 'night' };
    }
    var halfDayMinutes = Math.acos(cosHourAngle) / DEG * 4;
    function fmt(minutes) {
      var wrapped = ((minutes % 1440) + 1440) % 1440;
      var h = Math.floor(wrapped / 60);
      var m = Math.floor(wrapped % 60);
      return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
    }
    return {
      dawn: fmt(solarNoon - halfDayMinutes),
      dusk: fmt(solarNoon + halfDayMinutes),
      polar: null
    };
  }
  function goldenHour(lat, lon, date, utcOffset) {
    var twilight = twilightTimes(lat, lon, date, utcOffset);
    return {
      morning: twilight.dawn,
      evening: twilight.dusk,
      note: '黃金時刻約在日出後與日落前一小時（示意）'
    };
  }
  function shadowLength(objectHeightM, altitudeDeg) {
    if (altitudeDeg <= 0) return null;
    return Math.round(objectHeightM / Math.tan(altitudeDeg * DEG) * 100) / 100;
  }

  /* ---------- atmosphere / weather scales ---------- */
  var BEAUFORT = [
    { maxKmh: 1, level: 0, label: '無風', sea: '海面如鏡' },
    { maxKmh: 5, level: 1, label: '軟風', sea: '微波' },
    { maxKmh: 11, level: 2, label: '輕風', sea: '小波' },
    { maxKmh: 19, level: 3, label: '微風', sea: '小浪' },
    { maxKmh: 28, level: 4, label: '和風', sea: '中浪' },
    { maxKmh: 38, level: 5, label: '清風', sea: '大浪' },
    { maxKmh: 49, level: 6, label: '強風', sea: '浪花飛濺' },
    { maxKmh: 61, level: 7, label: '疾風', sea: '白浪滔滔' },
    { maxKmh: 74, level: 8, label: '大風', sea: '巨浪' },
    { maxKmh: 88, level: 9, label: '烈風', sea: '狂浪' },
    { maxKmh: 102, level: 10, label: '狂風', sea: '海面翻騰' },
    { maxKmh: 117, level: 11, label: '暴風', sea: '巨浪滔天' },
    { maxKmh: Infinity, level: 12, label: '颶風', sea: '海浪滔天' }
  ];
  function beaufort(windKmh) {
    for (var i = 0; i < BEAUFORT.length; i++) {
      if (windKmh <= BEAUFORT[i].maxKmh) return BEAUFORT[i];
    }
    return BEAUFORT[BEAUFORT.length - 1];
  }
  function pressureAltitudeM(pressureHpa) {
    return Math.round(44330 * (1 - Math.pow(pressureHpa / 1013.25, 0.1903)));
  }
  function boilingPointC(altitudeM) {
    return Math.round((100 - altitudeM * 0.00335) * 10) / 10;
  }
  function absoluteHumidity(tempC, relativeHumidity) {
    // grams of water vapour per cubic metre
    var saturation = 6.112 * Math.exp(17.67 * tempC / (tempC + 243.5));
    var actual = saturation * relativeHumidity / 100;
    return Math.round(216.7 * actual / (tempC + 273.15) * 10) / 10;
  }
  function humidex(tempC, dewPointCValue) {
    var vapour = 6.11 * Math.exp(5417.753 *
      (1 / 273.16 - 1 / (dewPointCValue + 273.15)));
    return Math.round((tempC + 0.5555 * (vapour - 10)) * 10) / 10;
  }
  function rainRateLabel(mmPerHour) {
    if (mmPerHour <= 0) return '無雨';
    if (mmPerHour < 2.5) return '小雨';
    if (mmPerHour < 7.6) return '中雨';
    if (mmPerHour < 50) return '大雨';
    return '豪雨';
  }

  /* ---------- units ---------- */
  var UNIT_TABLE = {
    km: { base: 'm', factor: 1000 }, m: { base: 'm', factor: 1 },
    cm: { base: 'm', factor: 0.01 }, mm: { base: 'm', factor: 0.001 },
    mi: { base: 'm', factor: 1609.344 }, yd: { base: 'm', factor: 0.9144 },
    ft: { base: 'm', factor: 0.3048 }, inch: { base: 'm', factor: 0.0254 },
    nmi: { base: 'm', factor: 1852 },
    kg: { base: 'g', factor: 1000 }, g: { base: 'g', factor: 1 },
    lb: { base: 'g', factor: 453.592 }, oz: { base: 'g', factor: 28.3495 },
    taijin: { base: 'g', factor: 600 },
    l: { base: 'ml', factor: 1000 }, ml: { base: 'ml', factor: 1 },
    gal: { base: 'ml', factor: 3785.41 }, cup: { base: 'ml', factor: 236.588 },
    kmh: { base: 'ms', factor: 1 / 3.6 }, ms: { base: 'ms', factor: 1 },
    mph: { base: 'ms', factor: 0.44704 }, knot: { base: 'ms', factor: 0.514444 },
    hpa: { base: 'pa', factor: 100 }, pa: { base: 'pa', factor: 1 },
    mmhg: { base: 'pa', factor: 133.322 }, atm: { base: 'pa', factor: 101325 }
  };
  function convertUnit(value, from, to) {
    var a = UNIT_TABLE[from], b = UNIT_TABLE[to];
    if (!a || !b || a.base !== b.base) return null;
    return value * a.factor / b.factor;
  }
  function convertTemperature(value, from, to) {
    var celsius;
    if (from === 'C') celsius = value;
    else if (from === 'F') celsius = (value - 32) * 5 / 9;
    else if (from === 'K') celsius = value - 273.15;
    else return null;
    if (to === 'C') return celsius;
    if (to === 'F') return celsius * 9 / 5 + 32;
    if (to === 'K') return celsius + 273.15;
    return null;
  }
  function formatDistance(km) {
    if (km < 1) return Math.round(km * 1000) + ' m';
    if (km < 100) return (Math.round(km * 10) / 10) + ' km';
    return Math.round(km).toLocaleString() + ' km';
  }

  /* ---------- colour ---------- */
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    s = clamp(s, 0, 1); l = clamp(l, 0, 1);
    if (s === 0) {
      var gray = Math.round(l * 255);
      return { r: gray, g: gray, b: gray };
    }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    function channel(t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    return {
      r: Math.round(channel(h + 1 / 3) * 255),
      g: Math.round(channel(h) * 255),
      b: Math.round(channel(h - 1 / 3) * 255)
    };
  }
  function rgbToHex(r, g, b) {
    function part(v) {
      var text = clamp(Math.round(v), 0, 255).toString(16);
      return text.length === 1 ? '0' + text : text;
    }
    return '#' + part(r) + part(g) + part(b);
  }
  function hexToRgb(hex) {
    var match = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!match) return null;
    var value = parseInt(match[1], 16);
    return { r: value >> 16 & 255, g: value >> 8 & 255, b: value & 255 };
  }
  function relativeLuminance(r, g, b) {
    function channel(v) {
      v = v / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }
  function contrastRatio(hexA, hexB) {
    var a = hexToRgb(hexA), b = hexToRgb(hexB);
    if (!a || !b) return null;
    var la = relativeLuminance(a.r, a.g, a.b);
    var lb = relativeLuminance(b.r, b.g, b.b);
    var lighter = Math.max(la, lb), darker = Math.min(la, lb);
    return Math.round((lighter + 0.05) / (darker + 0.05) * 100) / 100;
  }
  function kelvinToRgb(kelvin) {
    var temp = clamp(kelvin, 1000, 40000) / 100;
    var r = temp <= 66 ? 255 :
      clamp(329.698727446 * Math.pow(temp - 60, -0.1332047592), 0, 255);
    var g = temp <= 66
      ? clamp(99.4708025861 * Math.log(temp) - 161.1195681661, 0, 255)
      : clamp(288.1221695283 * Math.pow(temp - 60, -0.0755148492), 0, 255);
    var b = temp >= 66 ? 255 : temp <= 19 ? 0 :
      clamp(138.5177312231 * Math.log(temp - 10) - 305.0447927307, 0, 255);
    return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
  }
  function whiskyColorScale(srm) {
    // Approximate whisky colour by SRM-like scale (示意).
    var stops = [
      { srm: 2, label: '淡稻草色', hex: '#f6e27a' },
      { srm: 5, label: '金黃色', hex: '#eec25e' },
      { srm: 9, label: '琥珀色', hex: '#d99a35' },
      { srm: 14, label: '深琥珀色', hex: '#b56a1e' },
      { srm: 20, label: '銅褐色', hex: '#8a4a16' },
      { srm: 28, label: '深褐色', hex: '#5c2e0e' },
      { srm: 40, label: '近黑色', hex: '#2e1808' }
    ];
    var chosen = stops[0];
    stops.forEach(function (stop) {
      if (srm >= stop.srm) chosen = stop;
    });
    return chosen;
  }

  function seasonFor(lat, date) {
    var month = date.getMonth();
    var north = ['冬', '冬', '春', '春', '春', '夏',
      '夏', '夏', '秋', '秋', '秋', '冬'][month];
    if (lat >= 0) return north;
    return { '冬': '夏', '夏': '冬', '春': '秋', '秋': '春' }[north];
  }
  function moonDistanceKm(date) {
    // Simplified anomalistic-month approximation (示意).
    var anomalistic = 27.55455;
    var days = date.getTime() / 86400000 - 10957.5;
    var anomaly = (days % anomalistic) / anomalistic * Math.PI * 2;
    return Math.round(384400 - 21000 * Math.cos(anomaly));
  }
  function tidalRangeHint(moonIllumination) {
    if (moonIllumination > 92 || moonIllumination < 8) {
      return '大潮前後（朔望，示意）';
    }
    if (moonIllumination > 38 && moonIllumination < 62) {
      return '小潮前後（上下弦，示意）';
    }
    return '中潮（示意）';
  }
  function coriolisDirection(lat) {
    if (Math.abs(lat) < 5) return '赤道附近，科氏力微弱';
    return lat > 0 ? '北半球，偏向右側' : '南半球，偏向左側';
  }
  function timezoneMeridian(offset) {
    return offset * 15;
  }
  function localSolarTimeOffsetMinutes(lon, utcOffset) {
    return Math.round((lon - utcOffset * 15) * 4);
  }

  WBP.AppsAGeo = {
    EARTH_RADIUS_KM: EARTH_RADIUS_KM,
    haversineKm: haversineKm,
    initialBearingDeg: initialBearingDeg,
    compassPoint: compassPoint,
    destinationPoint: destinationPoint,
    midpoint: midpoint,
    formatLatLon: formatLatLon,
    flightTimeHours: flightTimeHours,
    solarDeclinationDeg: solarDeclinationDeg,
    equationOfTimeMinutes: equationOfTimeMinutes,
    solarPosition: solarPosition,
    twilightTimes: twilightTimes,
    goldenHour: goldenHour,
    shadowLength: shadowLength,
    BEAUFORT: BEAUFORT,
    beaufort: beaufort,
    pressureAltitudeM: pressureAltitudeM,
    boilingPointC: boilingPointC,
    absoluteHumidity: absoluteHumidity,
    humidex: humidex,
    rainRateLabel: rainRateLabel,
    UNIT_TABLE: UNIT_TABLE,
    convertUnit: convertUnit,
    convertTemperature: convertTemperature,
    formatDistance: formatDistance,
    hslToRgb: hslToRgb,
    rgbToHex: rgbToHex,
    hexToRgb: hexToRgb,
    relativeLuminance: relativeLuminance,
    contrastRatio: contrastRatio,
    kelvinToRgb: kelvinToRgb,
    whiskyColorScale: whiskyColorScale,
    seasonFor: seasonFor,
    moonDistanceKm: moonDistanceKm,
    tidalRangeHint: tidalRangeHint,
    coriolisDirection: coriolisDirection,
    timezoneMeridian: timezoneMeridian,
    localSolarTimeOffsetMinutes: localSolarTimeOffsetMinutes
  };
})(typeof window !== 'undefined' ? window : globalThis);

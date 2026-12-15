/* WhiskyBossPad Weather — Copyright (c) WhiskyBoss, All Rights Reserved.
   All data is simulated (模擬資料), generated deterministically per city/day. */
(function (g) {
  'use strict';
  g.WBP = g.WBP || {};
  var WBP = g.WBP;
  function C() { return WBP.AppsACommon; }
  function D() { return WBP.AppsAData || {}; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function randFor(seedText) {
    var c = C();
    return c ? c.rng(c.hashStr(seedText)) : Math.random;
  }

  /* ================= pure logic ================= */
  function seasonalBaseTemp(city, date) {
    var month = date.getMonth();
    var thisMonth = city.monthlyTempC[month];
    var nextMonth = city.monthlyTempC[(month + 1) % 12];
    var frac = date.getDate() / 30;
    return thisMonth + (nextMonth - thisMonth) * frac;
  }
  function diurnalCurve(hour, minTemp, maxTemp) {
    // Coldest ~05:00, warmest ~15:00.
    var phase = Math.cos((hour - 15) / 24 * Math.PI * 2);
    var mid = (minTemp + maxTemp) / 2;
    var amp = (maxTemp - minTemp) / 2;
    return mid + amp * phase;
  }
  var CONDITION_WEIGHTS = {
    trop: { clear: 22, 'mostly-clear': 18, 'partly-cloudy': 18, cloudy: 10, drizzle: 6, 'light-rain': 8, rain: 8, 'heavy-rain': 4, thunderstorm: 6 },
    subtrop: { clear: 26, 'mostly-clear': 20, 'partly-cloudy': 18, cloudy: 12, drizzle: 6, 'light-rain': 8, rain: 6, thunderstorm: 4 },
    temp: { clear: 24, 'mostly-clear': 20, 'partly-cloudy': 20, cloudy: 16, drizzle: 6, 'light-rain': 8, rain: 6 },
    cont: { clear: 26, 'mostly-clear': 18, 'partly-cloudy': 18, cloudy: 16, drizzle: 4, rain: 6, snow: 8, 'heavy-snow': 4 },
    polar: { clear: 20, 'mostly-clear': 16, 'partly-cloudy': 16, cloudy: 18, snow: 18, 'heavy-snow': 8, fog: 4 },
    desert: { clear: 58, 'mostly-clear': 24, 'partly-cloudy': 10, cloudy: 4, haze: 4 },
    med: { clear: 44, 'mostly-clear': 24, 'partly-cloudy': 16, cloudy: 8, drizzle: 4, rain: 4 },
    ocean: { clear: 16, 'mostly-clear': 18, 'partly-cloudy': 22, cloudy: 20, drizzle: 10, 'light-rain': 10, rain: 4 }
  };
  function pickCondition(city, rand, tempC, month) {
    var weights = {};
    var base = CONDITION_WEIGHTS[city.climate] || CONDITION_WEIGHTS.temp;
    Object.keys(base).forEach(function (k) { weights[k] = base[k]; });
    // Winter snow / summer storms adjustments.
    var winter = city.lat >= 0 ? (month === 11 || month <= 1) : (month >= 5 && month <= 7);
    var summer = city.lat >= 0 ? (month >= 5 && month <= 8) : (month === 11 || month <= 1);
    if (tempC <= 1 && winter) {
      weights.snow = (weights.snow || 0) + 22;
      weights['heavy-snow'] = (weights['heavy-snow'] || 0) + 8;
      delete weights.rain; delete weights.thunderstorm;
    }
    if (tempC > 4) { delete weights.snow; delete weights['heavy-snow']; }
    if (summer && (city.climate === 'trop' || city.climate === 'subtrop')) {
      weights.thunderstorm = (weights.thunderstorm || 0) + 8;
      weights['heavy-rain'] = (weights['heavy-rain'] || 0) + 4;
      if (rand() < 0.012) return 'typhoon';
    }
    if (tempC >= 36) weights.heatwave = 14;
    if (tempC <= -12) weights['cold-snap'] = 12;
    var total = 0;
    Object.keys(weights).forEach(function (k) { total += weights[k]; });
    var roll = rand() * total;
    var keys = Object.keys(weights);
    for (var i = 0; i < keys.length; i++) {
      roll -= weights[keys[i]];
      if (roll <= 0) return keys[i];
    }
    return 'partly-cloudy';
  }
  function conditionInfo(id) {
    var found = null;
    (D().weatherConditions || []).forEach(function (cond) {
      if (cond.id === id) found = cond;
    });
    return found || { id: id, labelZh: id, icon: '🌤️', precipMm: 0, precipChance: 10, advice: '' };
  }
  function dewPointC(tempC, humidity) {
    var a = 17.27, b = 237.7;
    var alpha = (a * tempC) / (b + tempC) + Math.log(clamp(humidity, 1, 100) / 100);
    return Math.round((b * alpha) / (a - alpha) * 10) / 10;
  }
  function heatIndexC(tempC, humidity) {
    if (tempC < 27) return tempC;
    var t = tempC * 9 / 5 + 32, r = humidity;
    var hi = -42.379 + 2.04901523 * t + 10.14333127 * r -
      0.22475541 * t * r - 0.00683783 * t * t - 0.05481717 * r * r +
      0.00122874 * t * t * r + 0.00085282 * t * r * r -
      0.00000199 * t * t * r * r;
    return Math.round(((hi - 32) * 5 / 9) * 10) / 10;
  }
  function windChillC(tempC, windKmh) {
    if (tempC > 10 || windKmh < 4.8) return tempC;
    var v = Math.pow(windKmh, 0.16);
    return Math.round((13.12 + 0.6215 * tempC - 11.37 * v + 0.3965 * tempC * v) * 10) / 10;
  }
  function feelsLikeC(tempC, humidity, windKmh) {
    if (tempC >= 27) return heatIndexC(tempC, humidity);
    if (tempC <= 10) return windChillC(tempC, windKmh);
    return tempC;
  }
  function uvIndex(city, date, hour, cloudCover) {
    var month = date.getMonth();
    var summerBoost = city.lat >= 0
      ? Math.cos((month - 6) / 12 * Math.PI * 2)
      : Math.cos((month) / 12 * Math.PI * 2);
    var latFactor = clamp(1 - Math.abs(city.lat) / 90, 0.25, 1);
    var noonPeak = 11 * latFactor * (0.72 + 0.28 * summerBoost);
    var dayCurve = Math.max(0, Math.sin((hour - 6) / 12 * Math.PI));
    var uv = noonPeak * dayCurve * (1 - clamp(cloudCover, 0, 1) * 0.72);
    return Math.round(clamp(uv, 0, 13) * 10) / 10;
  }
  function uvLabel(uv) {
    if (uv < 3) return '低';
    if (uv < 6) return '中等';
    if (uv < 8) return '高';
    if (uv < 11) return '很高';
    return '極高';
  }
  function aqiEstimate(city, rand, windKmh, precipMm) {
    var base = 28 + (city.populationK > 5000 ? 42 : city.populationK > 1000 ? 24 : 10);
    var value = base + rand() * 55 - windKmh * 0.9 - precipMm * 2.2;
    return Math.round(clamp(value, 8, 320));
  }
  function aqiLabel(aqi) {
    if (aqi <= 50) return { label: '良好', color: '#4caf50' };
    if (aqi <= 100) return { label: '普通', color: '#c9a227' };
    if (aqi <= 150) return { label: '對敏感族群不健康', color: '#e07b39' };
    if (aqi <= 200) return { label: '不健康', color: '#d64545' };
    if (aqi <= 300) return { label: '非常不健康', color: '#8e44ad' };
    return { label: '危害', color: '#7b241c' };
  }
  function sunriseSunset(city, date) {
    // Simplified solar approximation (示意).
    var dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
    var declination = -23.44 * Math.cos((dayOfYear + 10) / 365 * Math.PI * 2);
    var latRad = city.lat * Math.PI / 180;
    var decRad = declination * Math.PI / 180;
    var cosHourAngle = clamp(-Math.tan(latRad) * Math.tan(decRad), -1, 1);
    var hourAngle = Math.acos(cosHourAngle) * 180 / Math.PI;
    var dayLength = 2 * hourAngle / 15;
    var solarNoon = 12 - (city.lon - city.utcOffset * 15) / 15;
    var sunrise = solarNoon - dayLength / 2;
    var sunset = solarNoon + dayLength / 2;
    function fmt(hours) {
      var h = Math.floor(((hours % 24) + 24) % 24);
      var m = Math.floor((((hours % 24) + 24) % 24 - h) * 60);
      return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
    }
    return {
      sunrise: fmt(sunrise), sunset: fmt(sunset),
      sunriseHour: sunrise, sunsetHour: sunset,
      dayLengthHours: Math.round(dayLength * 100) / 100
    };
  }
  function moonPhase(date) {
    var synodic = 29.53058867;
    var knownNewMoon = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
    var days = date.getTime() / 86400000 - knownNewMoon;
    var age = ((days % synodic) + synodic) % synodic;
    var illumination = (1 - Math.cos(age / synodic * Math.PI * 2)) / 2;
    var names = ['新月', '眉月', '上弦月', '盈凸月', '滿月', '虧凸月', '下弦月', '殘月'];
    var icons = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
    var idx = Math.floor(age / synodic * 8) % 8;
    return {
      ageDays: Math.round(age * 10) / 10,
      illumination: Math.round(illumination * 100),
      name: names[idx], icon: icons[idx]
    };
  }
  function generateDay(city, date) {
    var dateKey = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
    var rand = randFor(city.id + '|' + dateKey);
    var base = seasonalBaseTemp(city, date);
    var swing = city.climate === 'desert' ? 13 :
      city.climate === 'cont' ? 9 :
      city.climate === 'trop' ? 5.5 : 7.5;
    var anomaly = (rand() - 0.5) * 7;
    var maxTemp = base + swing / 2 + anomaly + rand() * 2;
    var minTemp = base - swing / 2 + anomaly - rand() * 1.5;
    maxTemp -= city.elevationM / 1000 * 5.5;
    minTemp -= city.elevationM / 1000 * 5.5;
    var condition = pickCondition(city, rand, maxTemp, date.getMonth());
    var info = conditionInfo(condition);
    var precipChance = clamp(info.precipChance + Math.round((rand() - 0.5) * 24), 0, 100);
    var precipMm = precipChance > 25
      ? Math.round(info.precipMm * (0.4 + rand() * 1.5) * 10) / 10 : 0;
    if (condition === 'typhoon') precipMm = Math.round(60 + rand() * 140);
    var humidity = clamp(Math.round(city.avgHumidity + (rand() - 0.5) * 26 +
      (precipMm > 0 ? 14 : 0)), 12, 100);
    var windKmh = Math.round(clamp(
      6 + rand() * 22 + (condition === 'typhoon' ? 85 : 0) +
      (condition === 'thunderstorm' ? 18 : 0), 1, 180));
    var windDir = Math.floor(rand() * 360);
    var cloudCover = clamp(info.precipChance / 110 + rand() * 0.25, 0.02, 1);
    if (condition === 'clear') cloudCover = rand() * 0.12;
    var pressure = Math.round(1013 + (rand() - 0.5) * 26 -
      (condition === 'typhoon' ? 45 : 0) - precipMm * 0.3);
    var visibility = Math.round(clamp(28 - precipMm * 1.1 -
      (condition === 'fog' ? 24 : 0) - (humidity > 92 ? 7 : 0), 0.2, 30) * 10) / 10;
    return {
      date: dateKey,
      weekday: date.getDay(),
      condition: condition,
      conditionZh: info.labelZh,
      icon: info.icon,
      advice: info.advice,
      minTemp: Math.round(minTemp * 10) / 10,
      maxTemp: Math.round(maxTemp * 10) / 10,
      precipChance: precipChance,
      precipMm: precipMm,
      humidity: humidity,
      windKmh: windKmh,
      windDir: windDir,
      windDirZh: ['北', '東北', '東', '東南', '南', '西南', '西', '西北']
        [Math.round(windDir / 45) % 8],
      cloudCover: Math.round(cloudCover * 100) / 100,
      pressure: pressure,
      visibilityKm: visibility,
      uvMax: uvIndex(city, date, 12.5, cloudCover),
      aqi: aqiEstimate(city, rand, windKmh, precipMm),
      sunriseSunset: sunriseSunset(city, date)
    };
  }
  function generateHourly(city, date, day) {
    var hours = [];
    var rand = randFor(city.id + '|hourly|' + day.date);
    for (var hour = 0; hour < 24; hour++) {
      var temp = diurnalCurve(hour, day.minTemp, day.maxTemp) + (rand() - 0.5) * 0.9;
      var afternoonStorm = day.condition === 'thunderstorm' && hour >= 14 && hour <= 18;
      var precipChance = clamp(day.precipChance +
        (afternoonStorm ? 28 : 0) + Math.round((rand() - 0.5) * 18), 0, 100);
      var condition = day.condition;
      if (precipChance < 18 && ['rain', 'drizzle', 'light-rain'].indexOf(condition) >= 0) {
        condition = 'cloudy';
      }
      if (afternoonStorm) condition = 'thunderstorm';
      var info = conditionInfo(condition);
      var humidity = clamp(day.humidity + Math.round((15 - hour) * 0.7) +
        Math.round((rand() - 0.5) * 8), 10, 100);
      var wind = Math.max(1, Math.round(day.windKmh * (0.7 + rand() * 0.7)));
      hours.push({
        hour: hour,
        label: (hour < 10 ? '0' : '') + hour + ':00',
        temp: Math.round(temp * 10) / 10,
        feelsLike: feelsLikeC(Math.round(temp * 10) / 10, humidity, wind),
        condition: condition,
        icon: info.icon,
        precipChance: precipChance,
        humidity: humidity,
        windKmh: wind,
        uv: uvIndex(city, date, hour, day.cloudCover)
      });
    }
    return hours;
  }
  function generateForecast(city, startDate, days) {
    var out = [];
    for (var i = 0; i < (days || 10); i++) {
      var date = new Date(startDate.getFullYear(), startDate.getMonth(),
        startDate.getDate() + i);
      out.push(generateDay(city, date));
    }
    return out;
  }
  function currentConditions(city, now) {
    now = now || new Date();
    var day = generateDay(city, now);
    var hourly = generateHourly(city, now, day);
    var hour = hourly[now.getHours()];
    return { day: day, hourly: hourly, hour: hour, moon: moonPhase(now) };
  }
  function weatherAlerts(city, forecast) {
    var alerts = [];
    forecast.forEach(function (day, i) {
      var when = i === 0 ? '今天' : i === 1 ? '明天' : day.date;
      if (day.condition === 'typhoon') {
        alerts.push({ level: 'danger', text: when + ' 模擬颱風接近，強風豪雨（模擬資料，請以官方警報為準）' });
      }
      if (day.maxTemp >= 36) {
        alerts.push({ level: 'warning', text: when + ' 高溫 ' + day.maxTemp + '°C，注意防曬與補水' });
      }
      if (day.minTemp <= 0) {
        alerts.push({ level: 'warning', text: when + ' 低溫 ' + day.minTemp + '°C，注意保暖與路面結冰' });
      }
      if (day.precipMm >= 50) {
        alerts.push({ level: 'warning', text: when + ' 預估雨量 ' + day.precipMm + ' mm（模擬）' });
      }
      if (day.windKmh >= 60 && day.condition !== 'typhoon') {
        alerts.push({ level: 'warning', text: when + ' 強風 ' + day.windKmh + ' km/h（模擬）' });
      }
      if (day.aqi > 150) {
        alerts.push({ level: 'info', text: when + ' AQI ' + day.aqi + '（模擬），敏感族群減少戶外活動' });
      }
      if (day.uvMax >= 10) {
        alerts.push({ level: 'info', text: when + ' 紫外線極高（UV ' + day.uvMax + '），請防曬' });
      }
    });
    return alerts.slice(0, 6);
  }
  function clothingAdvice(tempC, precipChance, windKmh) {
    var items = [];
    if (tempC >= 30) items.push('短袖、透氣衣物', '帽子與防曬');
    else if (tempC >= 24) items.push('短袖或薄長袖');
    else if (tempC >= 18) items.push('薄外套');
    else if (tempC >= 12) items.push('外套、長褲');
    else if (tempC >= 5) items.push('厚外套、圍巾');
    else items.push('羽絨衣、手套、毛帽');
    if (precipChance >= 50) items.push('雨傘或雨衣');
    else if (precipChance >= 30) items.push('折疊傘備用');
    if (windKmh >= 35) items.push('防風外套');
    return items;
  }
  function convertTemp(celsius, unit) {
    if (unit === 'F') return Math.round(celsius * 9 / 5 + 32);
    return Math.round(celsius);
  }
  function radarCells(city, date, frame) {
    var rand = randFor(city.id + '|radar|' + date.toDateString());
    var cells = [];
    var day = generateDay(city, date);
    var intensity = day.precipMm > 0 ? clamp(day.precipMm / 45, 0.18, 1) : 0.06;
    var count = Math.round(4 + intensity * 15);
    for (var i = 0; i < count; i++) {
      var baseX = rand() * 2 - 1;
      var baseY = rand() * 2 - 1;
      var drift = frame * 0.035;
      cells.push({
        x: ((baseX + drift + 1.4) % 2.8) - 1.4,
        y: baseY + Math.sin(frame * 0.22 + i) * 0.05,
        r: 0.13 + rand() * 0.3,
        strength: clamp(intensity * (0.45 + rand() * 0.8), 0.05, 1)
      });
    }
    return cells;
  }
  function compareCities(cities, date) {
    return cities.map(function (city) {
      var day = generateDay(city, date);
      return { city: city, day: day };
    }).sort(function (a, b) { return b.day.maxTemp - a.day.maxTemp; });
  }

  WBP.AppsAWeather = {
    seasonalBaseTemp: seasonalBaseTemp, diurnalCurve: diurnalCurve,
    pickCondition: pickCondition, conditionInfo: conditionInfo,
    dewPointC: dewPointC, heatIndexC: heatIndexC, windChillC: windChillC,
    feelsLikeC: feelsLikeC, uvIndex: uvIndex, uvLabel: uvLabel,
    aqiEstimate: aqiEstimate, aqiLabel: aqiLabel,
    sunriseSunset: sunriseSunset, moonPhase: moonPhase,
    generateDay: generateDay, generateHourly: generateHourly,
    generateForecast: generateForecast, currentConditions: currentConditions,
    weatherAlerts: weatherAlerts, clothingAdvice: clothingAdvice,
    convertTemp: convertTemp, radarCells: radarCells,
    compareCities: compareCities
  };

  /* ================= UI ================= */
  function open(el, ctx) {
    var c = C(), store = c.store(ctx);
    var cities = D().cities || [];
    var prefs = store.get('weather:prefs', {
      unit: 'C', favorites: ['city-1', 'city-25', 'city-105'],
      selectedId: 'city-1'
    });
    var state = { query: '', selectedId: prefs.selectedId || 'city-1' };
    var shell = c.appShell(el, 'wbp-a-weather', '🌤️ 天氣 Weather',
      '模擬資料（依城市氣候與日期確定性生成），非真實預報');
    var layout = c.el('div', 'wbp-a-weather-layout');
    var side = c.el('div', 'wbp-a-weather-side');
    var main = c.el('div', 'wbp-a-weather-main');
    layout.appendChild(side);
    layout.appendChild(main);
    shell.body.appendChild(layout);
    var radarTimer = null, destroyed = false, radarFrame = 0;

    function savePrefs() {
      prefs.selectedId = state.selectedId;
      store.set('weather:prefs', prefs);
    }
    function selectedCity() {
      var found = cities[0];
      cities.forEach(function (city) {
        if (city.id === state.selectedId) found = city;
      });
      return found;
    }
    function tempText(celsius) {
      return convertTemp(celsius, prefs.unit) + '°' + prefs.unit;
    }
    function tempRangeColor(min, max) {
      var mid = (min + max) / 2;
      var hue = clamp(220 - (mid + 10) * 5.2, 0, 230);
      return 'hsl(' + hue + ',78%,55%)';
    }

    function renderSide() {
      c.clear(side);
      side.appendChild(c.searchBox('搜尋城市（模擬資料）…', function (q) {
        state.query = q;
        renderCityList();
      }));
      var unitRow = c.el('div', 'wbp-a-weather-unitrow');
      unitRow.appendChild(c.segmented([
        { value: 'C', label: '°C' }, { value: 'F', label: '°F' }
      ], prefs.unit, function (v) {
        prefs.unit = v; savePrefs(); render();
      }));
      side.appendChild(unitRow);
      var list = c.el('div', 'wbp-a-city-list');
      side.appendChild(list);
      side._list = list;
      renderCityList();
    }
    function cityRow(city) {
      var now = new Date();
      var current = currentConditions(city, now);
      var row = c.el('div', 'wbp-a-city-row' +
        (city.id === state.selectedId ? ' active' : ''));
      var info = c.el('div', 'wbp-a-city-info');
      info.appendChild(c.el('div', 'wbp-a-city-name',
        city.name + (prefs.favorites.indexOf(city.id) >= 0 ? ' ⭐' : '')));
      info.appendChild(c.el('div', 'wbp-a-city-sub',
        city.country + ' · ' + current.day.conditionZh));
      row.appendChild(info);
      row.appendChild(c.el('span', 'wbp-a-city-icon', current.day.icon));
      row.appendChild(c.el('span', 'wbp-a-city-temp', tempText(current.hour.temp)));
      row.addEventListener('click', function () {
        state.selectedId = city.id;
        savePrefs();
        render();
      });
      return row;
    }
    function renderCityList() {
      var list = side._list;
      if (!list) return;
      c.clear(list);
      var q = state.query.toLowerCase();
      if (!q) {
        list.appendChild(c.el('div', 'wbp-a-section-title', '⭐ 我的城市'));
        prefs.favorites.forEach(function (id) {
          var city = cities.filter(function (x) { return x.id === id; })[0];
          if (city) list.appendChild(cityRow(city));
        });
        list.appendChild(c.el('div', 'wbp-a-section-title', '台灣'));
        cities.filter(function (city) { return city.country === 'Taiwan'; })
          .slice(0, 14).forEach(function (city) { list.appendChild(cityRow(city)); });
        list.appendChild(c.el('div', 'wbp-a-section-title', '世界城市'));
        cities.filter(function (city) { return city.populationK > 7000; })
          .slice(0, 16).forEach(function (city) { list.appendChild(cityRow(city)); });
        return;
      }
      var found = cities.filter(function (city) {
        return (city.name + ' ' + city.country).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 40);
      list.appendChild(c.el('div', 'wbp-a-section-title',
        '搜尋結果 · ' + found.length));
      if (!found.length) {
        list.appendChild(c.emptyState('🌤️', '找不到城市', '試試 Taipei、Tokyo、London'));
      }
      found.forEach(function (city) { list.appendChild(cityRow(city)); });
    }

    function detailCard(title, icon, value, sub) {
      var card = c.el('div', 'wbp-a-weather-card');
      card.appendChild(c.el('div', 'wbp-a-weather-card-title', icon + ' ' + title));
      card.appendChild(c.el('div', 'wbp-a-weather-card-value', value));
      if (sub) card.appendChild(c.el('div', 'wbp-a-weather-card-sub', sub));
      return card;
    }
    function renderMain() {
      c.clear(main);
      clearInterval(radarTimer);
      var city = selectedCity();
      if (!city) {
        main.appendChild(c.emptyState('🌤️', '沒有城市資料', ''));
        return;
      }
      var now = new Date();
      var current = currentConditions(city, now);
      var forecast = generateForecast(city, now, 10);
      var alerts = weatherAlerts(city, forecast);

      var hero = c.el('div', 'wbp-a-weather-hero');
      var heroTop = c.el('div', 'wbp-a-weather-herotop');
      var heroInfo = c.el('div', '');
      heroInfo.appendChild(c.el('div', 'wbp-a-weather-city',
        city.name + ' · ' + city.country));
      heroInfo.appendChild(c.el('div', 'wbp-a-weather-cond',
        current.day.icon + ' ' + current.day.conditionZh + '（模擬資料）'));
      heroInfo.appendChild(c.el('div', 'wbp-a-weather-hilo',
        '最高 ' + tempText(current.day.maxTemp) + ' · 最低 ' +
        tempText(current.day.minTemp) + ' · 體感 ' + tempText(current.hour.feelsLike)));
      heroTop.appendChild(heroInfo);
      heroTop.appendChild(c.el('div', 'wbp-a-weather-bigtemp',
        tempText(current.hour.temp)));
      hero.appendChild(heroTop);
      var heroActions = c.el('div', 'wbp-a-btnrow');
      var isFav = prefs.favorites.indexOf(city.id) >= 0;
      heroActions.appendChild(c.btn(isFav ? '⭐ 已收藏' : '☆ 收藏城市', '', function () {
        if (isFav) {
          prefs.favorites = prefs.favorites.filter(function (id) { return id !== city.id; });
        } else {
          prefs.favorites.push(city.id);
        }
        savePrefs(); render();
      }));
      heroActions.appendChild(c.btn('🕐 世界時鐘', '', function () {
        if (ctx && ctx.openApp) ctx.openApp('clock', { cityId: city.id });
      }));
      heroActions.appendChild(c.btn('🗺️ 地圖', '', function () {
        if (ctx && ctx.openApp) ctx.openApp('maps', { query: city.name });
      }));
      hero.appendChild(heroActions);
      main.appendChild(hero);

      alerts.forEach(function (alert) {
        main.appendChild(c.el('div', 'wbp-a-weather-alert ' + alert.level,
          '⚠️ ' + alert.text));
      });
      main.appendChild(c.el('div', 'wbp-a-note',
        '💡 ' + current.day.advice + ' 穿著建議：' +
        clothingAdvice(current.hour.temp, current.day.precipChance,
          current.day.windKmh).join('、') + '。'));

      /* hourly */
      main.appendChild(c.el('div', 'wbp-a-section-title', '逐小時預報（模擬）'));
      var hourlyStrip = c.el('div', 'wbp-a-hourly-strip');
      current.hourly.forEach(function (hour) {
        var item = c.el('div', 'wbp-a-hourly-item' +
          (hour.hour === now.getHours() ? ' now' : ''));
        item.appendChild(c.el('div', 'wbp-a-hourly-time',
          hour.hour === now.getHours() ? '現在' : hour.label));
        item.appendChild(c.el('div', 'wbp-a-hourly-icon', hour.icon));
        item.appendChild(c.el('div', 'wbp-a-hourly-temp', tempText(hour.temp)));
        item.appendChild(c.el('div', 'wbp-a-hourly-precip',
          '💧' + hour.precipChance + '%'));
        hourlyStrip.appendChild(item);
      });
      main.appendChild(hourlyStrip);
      var hourlyChart = c.el('canvas', 'wbp-a-chart');
      main.appendChild(hourlyChart);
      c.lineChart(hourlyChart, [
        {
          values: current.hourly.map(function (h) {
            return convertTemp(h.temp, prefs.unit);
          }),
          color: '#e07b39', fill: 'rgba(224,123,57,0.16)', dots: true
        },
        {
          values: current.hourly.map(function (h) { return h.precipChance; }),
          color: '#4a90d9', fill: 'rgba(74,144,217,0.12)'
        }
      ], {
        width: 720, height: 190,
        labels: current.hourly.map(function (h) { return h.hour + '時'; })
      });
      main.appendChild(c.el('div', 'wbp-a-note',
        '橘線：氣溫（°' + prefs.unit + '）· 藍線：降雨機率 %（模擬資料）'));

      /* daily */
      main.appendChild(c.el('div', 'wbp-a-section-title', '10 天預報（模擬）'));
      var allMin = Math.min.apply(null, forecast.map(function (d) { return d.minTemp; }));
      var allMax = Math.max.apply(null, forecast.map(function (d) { return d.maxTemp; }));
      var dailyList = c.el('div', 'wbp-a-daily-list');
      forecast.forEach(function (day, i) {
        var date = c.addDays(now, i);
        var row = c.el('div', 'wbp-a-daily-row');
        row.appendChild(c.el('span', 'wbp-a-daily-day',
          i === 0 ? '今天' : '週' + c.WEEKDAYS_ZH[date.getDay()]));
        row.appendChild(c.el('span', 'wbp-a-daily-icon', day.icon));
        row.appendChild(c.el('span', 'wbp-a-daily-cond', day.conditionZh));
        row.appendChild(c.el('span', 'wbp-a-daily-precip', '💧' + day.precipChance + '%'));
        row.appendChild(c.el('span', 'wbp-a-daily-min', tempText(day.minTemp)));
        var barWrap = c.el('div', 'wbp-a-tempbar-wrap');
        var bar = c.el('div', 'wbp-a-tempbar');
        var left = (day.minTemp - allMin) / Math.max(1, allMax - allMin) * 100;
        var width = Math.max(6, (day.maxTemp - day.minTemp) /
          Math.max(1, allMax - allMin) * 100);
        bar.style.left = left + '%';
        bar.style.width = width + '%';
        bar.style.background = tempRangeColor(day.minTemp, day.maxTemp);
        barWrap.appendChild(bar);
        row.appendChild(barWrap);
        row.appendChild(c.el('span', 'wbp-a-daily-max', tempText(day.maxTemp)));
        dailyList.appendChild(row);
      });
      main.appendChild(dailyList);
      var dailyChart = c.el('canvas', 'wbp-a-chart');
      main.appendChild(dailyChart);
      c.lineChart(dailyChart, [
        {
          values: forecast.map(function (d) { return convertTemp(d.maxTemp, prefs.unit); }),
          color: '#d64545', dots: true
        },
        {
          values: forecast.map(function (d) { return convertTemp(d.minTemp, prefs.unit); }),
          color: '#4a90d9', dots: true
        }
      ], {
        width: 720, height: 170,
        labels: forecast.map(function (d, i) {
          return i === 0 ? '今天' : '週' + c.WEEKDAYS_ZH[c.addDays(now, i).getDay()];
        })
      });

      /* detail cards */
      main.appendChild(c.el('div', 'wbp-a-section-title', '詳細資訊（模擬）'));
      var cards = c.el('div', 'wbp-a-weather-cards');
      var aqi = aqiLabel(current.day.aqi);
      cards.appendChild(detailCard('體感溫度', '🌡️', tempText(current.hour.feelsLike),
        '實際 ' + tempText(current.hour.temp)));
      cards.appendChild(detailCard('濕度', '💧', current.hour.humidity + '%',
        '露點 ' + tempText(dewPointC(current.hour.temp, current.hour.humidity))));
      cards.appendChild(detailCard('風', '💨', current.day.windKmh + ' km/h',
        current.day.windDirZh + '風 ' + current.day.windDir + '°'));
      cards.appendChild(detailCard('紫外線', '☀️',
        String(current.hour.uv) + ' ' + uvLabel(current.hour.uv),
        '今日最高 ' + current.day.uvMax));
      cards.appendChild(detailCard('空氣品質 AQI', '🍃', String(current.day.aqi),
        aqi.label + '（模擬）'));
      cards.appendChild(detailCard('氣壓', '🧭', current.day.pressure + ' hPa',
        current.day.pressure > 1018 ? '高壓，晴朗穩定' :
          current.day.pressure < 1005 ? '低壓，天氣不穩定' : '接近平均'));
      cards.appendChild(detailCard('能見度', '👀', current.day.visibilityKm + ' km',
        current.day.visibilityKm < 2 ? '能見度差，駕駛小心' : '視野良好'));
      cards.appendChild(detailCard('降雨量', '🌧️', current.day.precipMm + ' mm',
        '降雨機率 ' + current.day.precipChance + '%'));
      cards.appendChild(detailCard('日出 / 日落', '🌅',
        current.day.sunriseSunset.sunrise + ' / ' + current.day.sunriseSunset.sunset,
        '日照 ' + current.day.sunriseSunset.dayLengthHours + ' 小時（示意）'));
      cards.appendChild(detailCard('月相', current.moon.icon, current.moon.name,
        '月齡 ' + current.moon.ageDays + ' 天 · 照亮 ' +
        current.moon.illumination + '%' +
        (WBP.AppsAGeo
          ? ' · ' + WBP.AppsAGeo.tidalRangeHint(current.moon.illumination) +
            ' · 地月距離約 ' +
            WBP.AppsAGeo.moonDistanceKm(now).toLocaleString() + ' km（示意）'
          : '')));
      cards.appendChild(detailCard('雲量', '☁️',
        Math.round(current.day.cloudCover * 100) + '%', city.climate + ' 氣候型態'));
      cards.appendChild(detailCard('海拔', '⛰️', city.elevationM + ' m',
        '人口約 ' + city.populationK + 'k（示意）'));
      main.appendChild(cards);

      /* geo/science extras */
      if (WBP.AppsAGeo) {
        var geo = WBP.AppsAGeo;
        var solar = geo.solarPosition(city.lat, city.lon, now, city.utcOffset);
        var twilight = geo.twilightTimes(city.lat, city.lon, now, city.utcOffset);
        var windScale = geo.beaufort(current.day.windKmh);
        var geoCards = c.el('div', 'wbp-a-weather-cards');
        geoCards.appendChild(detailCard('太陽高度角', '☀️',
          solar.altitudeDeg + '°',
          '方位角 ' + solar.azimuthDeg + '°（' +
          geo.compassPoint(solar.azimuthDeg) + '）'));
        geoCards.appendChild(detailCard('民用曙暮光', '🌆',
          (twilight.dawn || '—') + ' / ' + (twilight.dusk || '—'),
          '日出前與日落後的天光（示意）'));
        geoCards.appendChild(detailCard('蒲福風級', '🌬️',
          windScale.level + ' 級 ' + windScale.label, windScale.sea));
        geoCards.appendChild(detailCard('絕對濕度', '💦',
          geo.absoluteHumidity(current.hour.temp, current.hour.humidity) + ' g/m³',
          '相對濕度 ' + current.hour.humidity + '%'));
        geoCards.appendChild(detailCard('沸點（海拔）', '♨️',
          geo.boilingPointC(city.elevationM) + '°C',
          '海拔 ' + city.elevationM + ' m 處的估計沸點'));
        geoCards.appendChild(detailCard('座標', '📍',
          geo.formatLatLon(city.lat, city.lon),
          '距台北約 ' + geo.formatDistance(
            geo.haversineKm(25.03, 121.56, city.lat, city.lon))));
        main.appendChild(c.el('div', 'wbp-a-section-title', '天文與地理（示意計算）'));
        main.appendChild(geoCards);
      }
      main.appendChild(c.el('div', 'wbp-a-section-title',
        '全年氣候常態（月均溫，模擬）'));
      var climateChart = c.el('canvas', 'wbp-a-chart');
      main.appendChild(climateChart);
      c.lineChart(climateChart, [{
        values: city.monthlyTempC.map(function (t) {
          return convertTemp(t, prefs.unit);
        }),
        color: '#38b2ac', fill: 'rgba(56,178,172,0.16)', dots: true
      }], {
        width: 720, height: 170,
        labels: ['1月', '2月', '3月', '4月', '5月', '6月',
          '7月', '8月', '9月', '10月', '11月', '12月']
      });
      main.appendChild(c.el('div', 'wbp-a-note',
        city.name + ' 氣候型態：' + city.climate + '，年雨量約 ' +
        city.annualRainMm + ' mm，平均濕度 ' + city.avgHumidity +
        '%（模擬常態值）。'));

      /* radar */
      main.appendChild(c.el('div', 'wbp-a-section-title', '降雨雷達（模擬動畫）'));
      var radarCanvas = c.el('canvas', 'wbp-a-radar');
      main.appendChild(radarCanvas);
      var radarControls = c.el('div', 'wbp-a-btnrow');
      var radarPlaying = true;
      var radarBtn = c.btn('⏸ 暫停雷達', '', function () {
        radarPlaying = !radarPlaying;
        radarBtn.textContent = radarPlaying ? '⏸ 暫停雷達' : '▶ 播放雷達';
      });
      radarControls.appendChild(radarBtn);
      radarControls.appendChild(c.el('span', 'wbp-a-note',
        '綠→黃→紅為降雨強度（模擬），中心為 ' + city.name));
      main.appendChild(radarControls);
      function drawRadar() {
        var size = 420;
        var ctx2 = c.fitCanvas(radarCanvas, size, size);
        ctx2.fillStyle = '#16202e';
        ctx2.fillRect(0, 0, size, size);
        ctx2.strokeStyle = 'rgba(140,170,210,0.35)';
        for (var ring = 1; ring <= 4; ring++) {
          ctx2.beginPath();
          ctx2.arc(size / 2, size / 2, ring * size / 10, 0, Math.PI * 2);
          ctx2.stroke();
        }
        ctx2.beginPath();
        ctx2.moveTo(size / 2, 0); ctx2.lineTo(size / 2, size);
        ctx2.moveTo(0, size / 2); ctx2.lineTo(size, size / 2);
        ctx2.stroke();
        radarCells(city, now, radarFrame).forEach(function (cell) {
          var x = size / 2 + cell.x * size / 2.8;
          var y = size / 2 + cell.y * size / 2.8;
          var r = cell.r * size / 2.8;
          var grad = ctx2.createRadialGradient(x, y, 0, x, y, r);
          var hue = 130 - cell.strength * 130;
          grad.addColorStop(0, 'hsla(' + hue + ',90%,55%,' +
            (0.25 + cell.strength * 0.55) + ')');
          grad.addColorStop(1, 'hsla(' + hue + ',90%,55%,0)');
          ctx2.fillStyle = grad;
          ctx2.beginPath();
          ctx2.arc(x, y, r, 0, Math.PI * 2);
          ctx2.fill();
        });
        var sweep = (radarFrame % 40) / 40 * Math.PI * 2;
        ctx2.strokeStyle = 'rgba(120,255,170,0.8)';
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(size / 2, size / 2);
        ctx2.lineTo(size / 2 + Math.cos(sweep) * size / 2,
          size / 2 + Math.sin(sweep) * size / 2);
        ctx2.stroke();
        ctx2.fillStyle = '#fff';
        ctx2.beginPath();
        ctx2.arc(size / 2, size / 2, 4, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.font = 'bold 13px system-ui, sans-serif';
        ctx2.textAlign = 'center';
        ctx2.fillText(city.name, size / 2, size / 2 - 12);
        ctx2.fillStyle = 'rgba(200,220,245,0.9)';
        ctx2.font = '11px system-ui, sans-serif';
        ctx2.fillText('模擬雷達 · frame ' + radarFrame, size / 2, size - 12);
      }
      drawRadar();
      radarTimer = setInterval(function () {
        if (destroyed || !radarPlaying) return;
        radarFrame++;
        drawRadar();
      }, 160);

      /* compare favorites */
      var favCities = prefs.favorites.map(function (id) {
        return cities.filter(function (x) { return x.id === id; })[0];
      }).filter(Boolean);
      if (favCities.length > 1) {
        main.appendChild(c.el('div', 'wbp-a-section-title', '收藏城市比較（模擬）'));
        var compare = compareCities(favCities, now);
        var compareChart = c.el('canvas', 'wbp-a-chart');
        main.appendChild(compareChart);
        c.barChart(compareChart,
          compare.map(function (entry) { return convertTemp(entry.day.maxTemp, prefs.unit); }),
          compare.map(function (entry) { return entry.city.name; }),
          { width: 720, height: 180, valueLabels: true, color: '#e07b39' });
      }
      main.appendChild(c.el('div', 'wbp-a-note',
        '⚠️ 本頁所有天氣數字均為模擬資料，依城市氣候常態與日期確定性生成，' +
        '不是真實氣象預報。颱風、豪雨等請以中央氣象署等官方資訊為準。'));
    }
    function render() { renderSide(); renderMain(); }

    shell.tools.appendChild(c.segmented([
      { value: 'C', label: '°C' }, { value: 'F', label: '°F' }
    ], prefs.unit, function (v) {
      prefs.unit = v; savePrefs(); render();
    }));
    shell.tools.appendChild(c.btn('🎲 隨機城市', '', function () {
      var city = cities[Math.floor(Math.random() * cities.length)];
      if (city) { state.selectedId = city.id; savePrefs(); render(); }
    }));
    render();
    return function destroy() {
      destroyed = true;
      clearInterval(radarTimer);
    };
  }

  if (typeof WBP.registerApp === 'function') {
    WBP.registerApp({
      id: 'weather', name: '天氣', icon: '🌤️', category: 'Utilities', open: open
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);

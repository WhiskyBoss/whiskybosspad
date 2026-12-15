/* WhiskyBossPad Compass — heading, coordinates, sun/moon, level.
   Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rad(d) { return d * Math.PI / 180; }
  function deg(r) { return r * 180 / Math.PI; }
  function norm360(d) { d = d % 360; return d < 0 ? d + 360 : d; }
  function norm180(d) { d = norm360(d); return d > 180 ? d - 360 : d; }
    var PLACES = [
    {"name": "Taipei", "zh": "台北", "lat": 25.033, "lon": 121.565, "country": "台灣", "kind": "城市/地標"},
    {"name": "New Taipei", "zh": "新北", "lat": 25.016, "lon": 121.462, "country": "台灣", "kind": "城市/地標"},
    {"name": "Taoyuan", "zh": "桃園", "lat": 24.993, "lon": 121.301, "country": "台灣", "kind": "城市/地標"},
    {"name": "Taichung", "zh": "台中", "lat": 24.137, "lon": 120.686, "country": "台灣", "kind": "城市/地標"},
    {"name": "Tainan", "zh": "台南", "lat": 22.999, "lon": 120.227, "country": "台灣", "kind": "城市/地標"},
    {"name": "Kaohsiung", "zh": "高雄", "lat": 22.62, "lon": 120.312, "country": "台灣", "kind": "城市/地標"},
    {"name": "Keelung", "zh": "基隆", "lat": 25.128, "lon": 121.742, "country": "台灣", "kind": "城市/地標"},
    {"name": "Hsinchu", "zh": "新竹", "lat": 24.803, "lon": 120.969, "country": "台灣", "kind": "城市/地標"},
    {"name": "Chiayi", "zh": "嘉義", "lat": 23.48, "lon": 120.449, "country": "台灣", "kind": "城市/地標"},
    {"name": "Hualien", "zh": "花蓮", "lat": 23.977, "lon": 121.605, "country": "台灣", "kind": "城市/地標"},
    {"name": "Taitung", "zh": "台東", "lat": 22.755, "lon": 121.144, "country": "台灣", "kind": "城市/地標"},
    {"name": "Yilan", "zh": "宜蘭", "lat": 24.702, "lon": 121.738, "country": "台灣", "kind": "城市/地標"},
    {"name": "Nantou", "zh": "南投", "lat": 23.961, "lon": 120.972, "country": "台灣", "kind": "城市/地標"},
    {"name": "Changhua", "zh": "彰化", "lat": 24.051, "lon": 120.516, "country": "台灣", "kind": "城市/地標"},
    {"name": "Yunlin", "zh": "雲林", "lat": 23.709, "lon": 120.431, "country": "台灣", "kind": "城市/地標"},
    {"name": "Pingtung", "zh": "屏東", "lat": 22.551, "lon": 120.549, "country": "台灣", "kind": "城市/地標"},
    {"name": "Miaoli", "zh": "苗栗", "lat": 24.56, "lon": 120.821, "country": "台灣", "kind": "城市/地標"},
    {"name": "Penghu", "zh": "澎湖", "lat": 23.571, "lon": 119.579, "country": "台灣", "kind": "城市/地標"},
    {"name": "Kinmen", "zh": "金門", "lat": 24.437, "lon": 118.318, "country": "台灣", "kind": "城市/地標"},
    {"name": "Matsu", "zh": "馬祖", "lat": 26.16, "lon": 119.949, "country": "台灣", "kind": "城市/地標"},
    {"name": "Alishan", "zh": "阿里山", "lat": 23.51, "lon": 120.805, "country": "台灣", "kind": "城市/地標"},
    {"name": "Sun Moon Lake", "zh": "日月潭", "lat": 23.865, "lon": 120.916, "country": "台灣", "kind": "城市/地標"},
    {"name": "Taroko", "zh": "太魯閣", "lat": 24.158, "lon": 121.622, "country": "台灣", "kind": "城市/地標"},
    {"name": "Kenting", "zh": "墾丁", "lat": 21.945, "lon": 120.78, "country": "台灣", "kind": "城市/地標"},
    {"name": "Yangmingshan", "zh": "陽明山", "lat": 25.194, "lon": 121.559, "country": "台灣", "kind": "城市/地標"},
    {"name": "Jiufen", "zh": "九份", "lat": 25.109, "lon": 121.845, "country": "台灣", "kind": "城市/地標"},
    {"name": "Danshui", "zh": "淡水", "lat": 25.168, "lon": 121.445, "country": "台灣", "kind": "城市/地標"},
    {"name": "Ximending", "zh": "西門町", "lat": 25.042, "lon": 121.507, "country": "台灣", "kind": "城市/地標"},
    {"name": "Taipei 101", "zh": "台北101", "lat": 25.034, "lon": 121.564, "country": "台灣", "kind": "城市/地標"},
    {"name": "Yushan", "zh": "玉山", "lat": 23.47, "lon": 120.957, "country": "台灣", "kind": "城市/地標"},
    {"name": "Tokyo", "zh": "東京", "lat": 35.676, "lon": 139.65, "country": "日本", "kind": "城市/地標"},
    {"name": "Osaka", "zh": "大阪", "lat": 34.693, "lon": 135.502, "country": "日本", "kind": "城市/地標"},
    {"name": "Kyoto", "zh": "京都", "lat": 35.011, "lon": 135.768, "country": "日本", "kind": "城市/地標"},
    {"name": "Nagoya", "zh": "名古屋", "lat": 35.181, "lon": 136.906, "country": "日本", "kind": "城市/地標"},
    {"name": "Sapporo", "zh": "札幌", "lat": 43.062, "lon": 141.354, "country": "日本", "kind": "城市/地標"},
    {"name": "Fukuoka", "zh": "福岡", "lat": 33.59, "lon": 130.401, "country": "日本", "kind": "城市/地標"},
    {"name": "Okinawa", "zh": "沖繩", "lat": 26.212, "lon": 127.68, "country": "日本", "kind": "城市/地標"},
    {"name": "Seoul", "zh": "首爾", "lat": 37.566, "lon": 126.977, "country": "韓國", "kind": "城市/地標"},
    {"name": "Busan", "zh": "釜山", "lat": 35.179, "lon": 129.075, "country": "韓國", "kind": "城市/地標"},
    {"name": "Beijing", "zh": "北京", "lat": 39.904, "lon": 116.407, "country": "中國", "kind": "城市/地標"},
    {"name": "Shanghai", "zh": "上海", "lat": 31.23, "lon": 121.473, "country": "中國", "kind": "城市/地標"},
    {"name": "Hong Kong", "zh": "香港", "lat": 22.319, "lon": 114.169, "country": "中國", "kind": "城市/地標"},
    {"name": "Macau", "zh": "澳門", "lat": 22.198, "lon": 113.543, "country": "中國", "kind": "城市/地標"},
    {"name": "Guangzhou", "zh": "廣州", "lat": 23.129, "lon": 113.264, "country": "中國", "kind": "城市/地標"},
    {"name": "Shenzhen", "zh": "深圳", "lat": 22.543, "lon": 114.057, "country": "中國", "kind": "城市/地標"},
    {"name": "Xiamen", "zh": "廈門", "lat": 24.479, "lon": 118.089, "country": "中國", "kind": "城市/地標"},
    {"name": "Chengdu", "zh": "成都", "lat": 30.572, "lon": 104.066, "country": "中國", "kind": "城市/地標"},
    {"name": "Xian", "zh": "西安", "lat": 34.341, "lon": 108.939, "country": "中國", "kind": "城市/地標"},
    {"name": "Hangzhou", "zh": "杭州", "lat": 30.274, "lon": 120.155, "country": "中國", "kind": "城市/地標"},
    {"name": "Nanjing", "zh": "南京", "lat": 32.06, "lon": 118.796, "country": "中國", "kind": "城市/地標"},
    {"name": "Wuhan", "zh": "武漢", "lat": 30.592, "lon": 114.305, "country": "中國", "kind": "城市/地標"},
    {"name": "Chongqing", "zh": "重慶", "lat": 29.563, "lon": 106.551, "country": "中國", "kind": "城市/地標"},
    {"name": "Kunming", "zh": "昆明", "lat": 25.038, "lon": 102.718, "country": "中國", "kind": "城市/地標"},
    {"name": "Lhasa", "zh": "拉薩", "lat": 29.652, "lon": 91.172, "country": "中國", "kind": "城市/地標"},
    {"name": "Urumqi", "zh": "烏魯木齊", "lat": 43.825, "lon": 87.616, "country": "中國", "kind": "城市/地標"},
    {"name": "Harbin", "zh": "哈爾濱", "lat": 45.803, "lon": 126.535, "country": "中國", "kind": "城市/地標"},
    {"name": "Bangkok", "zh": "曼谷", "lat": 13.756, "lon": 100.501, "country": "泰國", "kind": "城市/地標"},
    {"name": "Chiang Mai", "zh": "清邁", "lat": 18.788, "lon": 98.985, "country": "泰國", "kind": "城市/地標"},
    {"name": "Phuket", "zh": "普吉島", "lat": 7.88, "lon": 98.392, "country": "泰國", "kind": "城市/地標"},
    {"name": "Singapore", "zh": "新加坡", "lat": 1.352, "lon": 103.819, "country": "新加坡", "kind": "城市/地標"},
    {"name": "Kuala Lumpur", "zh": "吉隆坡", "lat": 3.139, "lon": 101.686, "country": "馬來西亞", "kind": "城市/地標"},
    {"name": "Penang", "zh": "檳城", "lat": 5.414, "lon": 100.329, "country": "馬來西亞", "kind": "城市/地標"},
    {"name": "Jakarta", "zh": "雅加達", "lat": -6.208, "lon": 106.845, "country": "印尼", "kind": "城市/地標"},
    {"name": "Bali", "zh": "峇里島", "lat": -8.409, "lon": 115.188, "country": "印尼", "kind": "城市/地標"},
    {"name": "Manila", "zh": "馬尼拉", "lat": 14.599, "lon": 120.984, "country": "菲律賓", "kind": "城市/地標"},
    {"name": "Cebu", "zh": "宿霧", "lat": 10.315, "lon": 123.885, "country": "菲律賓", "kind": "城市/地標"},
    {"name": "Hanoi", "zh": "河內", "lat": 21.027, "lon": 105.834, "country": "越南", "kind": "城市/地標"},
    {"name": "Ho Chi Minh", "zh": "胡志明市", "lat": 10.823, "lon": 106.629, "country": "越南", "kind": "城市/地標"},
    {"name": "Da Nang", "zh": "峴港", "lat": 16.054, "lon": 108.202, "country": "越南", "kind": "城市/地標"},
    {"name": "Yangon", "zh": "仰光", "lat": 16.84, "lon": 96.173, "country": "緬甸", "kind": "城市/地標"},
    {"name": "Phnom Penh", "zh": "金邊", "lat": 11.544, "lon": 104.916, "country": "柬埔寨", "kind": "城市/地標"},
    {"name": "Siem Reap", "zh": "暹粒", "lat": 13.367, "lon": 103.844, "country": "柬埔寨", "kind": "城市/地標"},
    {"name": "Vientiane", "zh": "永珍", "lat": 17.975, "lon": 102.633, "country": "寮國", "kind": "城市/地標"},
    {"name": "Delhi", "zh": "德里", "lat": 28.704, "lon": 77.102, "country": "印度", "kind": "城市/地標"},
    {"name": "Mumbai", "zh": "孟買", "lat": 19.076, "lon": 72.877, "country": "印度", "kind": "城市/地標"},
    {"name": "Bangalore", "zh": "班加羅爾", "lat": 12.971, "lon": 77.594, "country": "印度", "kind": "城市/地標"},
    {"name": "Chennai", "zh": "清奈", "lat": 13.082, "lon": 80.27, "country": "印度", "kind": "城市/地標"},
    {"name": "Kolkata", "zh": "加爾各答", "lat": 22.572, "lon": 88.363, "country": "印度", "kind": "城市/地標"},
    {"name": "Kathmandu", "zh": "加德滿都", "lat": 27.71, "lon": 85.324, "country": "尼泊爾", "kind": "城市/地標"},
    {"name": "Colombo", "zh": "可倫坡", "lat": 6.927, "lon": 79.861, "country": "斯里蘭卡", "kind": "城市/地標"},
    {"name": "Dhaka", "zh": "達卡", "lat": 23.81, "lon": 90.412, "country": "孟加拉", "kind": "城市/地標"},
    {"name": "Karachi", "zh": "喀拉蚩", "lat": 24.86, "lon": 67.001, "country": "巴基斯坦", "kind": "城市/地標"},
    {"name": "Dubai", "zh": "杜拜", "lat": 25.204, "lon": 55.27, "country": "阿聯", "kind": "城市/地標"},
    {"name": "Abu Dhabi", "zh": "阿布達比", "lat": 24.453, "lon": 54.377, "country": "阿聯", "kind": "城市/地標"},
    {"name": "Doha", "zh": "杜哈", "lat": 25.285, "lon": 51.531, "country": "卡達", "kind": "城市/地標"},
    {"name": "Riyadh", "zh": "利雅德", "lat": 24.713, "lon": 46.675, "country": "沙烏地阿拉伯", "kind": "城市/地標"},
    {"name": "Jerusalem", "zh": "耶路撒冷", "lat": 31.768, "lon": 35.213, "country": "以色列", "kind": "城市/地標"},
    {"name": "Istanbul", "zh": "伊斯坦堡", "lat": 41.008, "lon": 28.978, "country": "土耳其", "kind": "城市/地標"},
    {"name": "Ankara", "zh": "安卡拉", "lat": 39.933, "lon": 32.859, "country": "土耳其", "kind": "城市/地標"},
    {"name": "Tehran", "zh": "德黑蘭", "lat": 35.689, "lon": 51.389, "country": "伊朗", "kind": "城市/地標"},
    {"name": "Baghdad", "zh": "巴格達", "lat": 33.315, "lon": 44.366, "country": "伊拉克", "kind": "城市/地標"},
    {"name": "Cairo", "zh": "開羅", "lat": 30.044, "lon": 31.235, "country": "埃及", "kind": "城市/地標"},
    {"name": "Alexandria", "zh": "亞歷山卓", "lat": 31.2, "lon": 29.918, "country": "埃及", "kind": "城市/地標"},
    {"name": "Nairobi", "zh": "奈洛比", "lat": -1.292, "lon": 36.821, "country": "肯亞", "kind": "城市/地標"},
    {"name": "Johannesburg", "zh": "約翰尼斯堡", "lat": -26.204, "lon": 28.047, "country": "南非", "kind": "城市/地標"},
    {"name": "Cape Town", "zh": "開普敦", "lat": -33.924, "lon": 18.424, "country": "南非", "kind": "城市/地標"},
    {"name": "Lagos", "zh": "拉哥斯", "lat": 6.524, "lon": 3.379, "country": "奈及利亞", "kind": "城市/地標"},
    {"name": "Accra", "zh": "阿克拉", "lat": 5.603, "lon": -0.187, "country": "迦納", "kind": "城市/地標"},
    {"name": "Casablanca", "zh": "卡薩布蘭卡", "lat": 33.573, "lon": -7.589, "country": "摩洛哥", "kind": "城市/地標"},
    {"name": "Tunis", "zh": "突尼斯", "lat": 36.806, "lon": 10.181, "country": "突尼西亞", "kind": "城市/地標"},
    {"name": "Algiers", "zh": "阿爾及爾", "lat": 36.753, "lon": 3.058, "country": "阿爾及利亞", "kind": "城市/地標"},
    {"name": "London", "zh": "倫敦", "lat": 51.507, "lon": -0.127, "country": "英國", "kind": "城市/地標"},
    {"name": "Paris", "zh": "巴黎", "lat": 48.856, "lon": 2.352, "country": "法國", "kind": "城市/地標"},
    {"name": "Berlin", "zh": "柏林", "lat": 52.52, "lon": 13.405, "country": "德國", "kind": "城市/地標"},
    {"name": "Munich", "zh": "慕尼黑", "lat": 48.137, "lon": 11.575, "country": "德國", "kind": "城市/地標"},
    {"name": "Hamburg", "zh": "漢堡", "lat": 53.551, "lon": 9.993, "country": "德國", "kind": "城市/地標"},
    {"name": "Rome", "zh": "羅馬", "lat": 41.902, "lon": 12.496, "country": "義大利", "kind": "城市/地標"},
    {"name": "Milan", "zh": "米蘭", "lat": 45.464, "lon": 9.19, "country": "義大利", "kind": "城市/地標"},
    {"name": "Venice", "zh": "威尼斯", "lat": 45.44, "lon": 12.315, "country": "義大利", "kind": "城市/地標"},
    {"name": "Madrid", "zh": "馬德里", "lat": 40.416, "lon": -3.703, "country": "西班牙", "kind": "城市/地標"},
    {"name": "Barcelona", "zh": "巴塞隆納", "lat": 41.387, "lon": 2.173, "country": "西班牙", "kind": "城市/地標"},
    {"name": "Lisbon", "zh": "里斯本", "lat": 38.722, "lon": -9.139, "country": "葡萄牙", "kind": "城市/地標"},
    {"name": "Amsterdam", "zh": "阿姆斯特丹", "lat": 52.367, "lon": 4.904, "country": "荷蘭", "kind": "城市/地標"},
    {"name": "Brussels", "zh": "布魯塞爾", "lat": 50.85, "lon": 4.351, "country": "比利時", "kind": "城市/地標"},
    {"name": "Zurich", "zh": "蘇黎世", "lat": 47.376, "lon": 8.541, "country": "瑞士", "kind": "城市/地標"},
    {"name": "Geneva", "zh": "日內瓦", "lat": 46.204, "lon": 6.143, "country": "瑞士", "kind": "城市/地標"},
    {"name": "Vienna", "zh": "維也納", "lat": 48.208, "lon": 16.373, "country": "奧地利", "kind": "城市/地標"},
    {"name": "Prague", "zh": "布拉格", "lat": 50.075, "lon": 14.437, "country": "捷克", "kind": "城市/地標"},
    {"name": "Warsaw", "zh": "華沙", "lat": 52.229, "lon": 21.012, "country": "波蘭", "kind": "城市/地標"},
    {"name": "Budapest", "zh": "布達佩斯", "lat": 47.497, "lon": 19.04, "country": "匈牙利", "kind": "城市/地標"},
    {"name": "Athens", "zh": "雅典", "lat": 37.983, "lon": 23.727, "country": "希臘", "kind": "城市/地標"},
    {"name": "Stockholm", "zh": "斯德哥爾摩", "lat": 59.329, "lon": 18.068, "country": "瑞典", "kind": "城市/地標"},
    {"name": "Oslo", "zh": "奧斯陸", "lat": 59.913, "lon": 10.752, "country": "挪威", "kind": "城市/地標"},
    {"name": "Copenhagen", "zh": "哥本哈根", "lat": 55.676, "lon": 12.568, "country": "丹麥", "kind": "城市/地標"},
    {"name": "Helsinki", "zh": "赫爾辛基", "lat": 60.169, "lon": 24.938, "country": "芬蘭", "kind": "城市/地標"},
    {"name": "Reykjavik", "zh": "雷克雅維克", "lat": 64.146, "lon": -21.942, "country": "冰島", "kind": "城市/地標"},
    {"name": "Dublin", "zh": "都柏林", "lat": 53.349, "lon": -6.26, "country": "愛爾蘭", "kind": "城市/地標"},
    {"name": "Edinburgh", "zh": "愛丁堡", "lat": 55.953, "lon": -3.188, "country": "英國", "kind": "城市/地標"},
    {"name": "Moscow", "zh": "莫斯科", "lat": 55.755, "lon": 37.617, "country": "俄羅斯", "kind": "城市/地標"},
    {"name": "St Petersburg", "zh": "聖彼得堡", "lat": 59.931, "lon": 30.36, "country": "俄羅斯", "kind": "城市/地標"},
    {"name": "Kyiv", "zh": "基輔", "lat": 50.45, "lon": 30.523, "country": "烏克蘭", "kind": "城市/地標"},
    {"name": "New York", "zh": "紐約", "lat": 40.712, "lon": -74.005, "country": "美國", "kind": "城市/地標"},
    {"name": "Los Angeles", "zh": "洛杉磯", "lat": 34.052, "lon": -118.243, "country": "美國", "kind": "城市/地標"},
    {"name": "San Francisco", "zh": "舊金山", "lat": 37.774, "lon": -122.419, "country": "美國", "kind": "城市/地標"},
    {"name": "Seattle", "zh": "西雅圖", "lat": 47.606, "lon": -122.332, "country": "美國", "kind": "城市/地標"},
    {"name": "Chicago", "zh": "芝加哥", "lat": 41.878, "lon": -87.629, "country": "美國", "kind": "城市/地標"},
    {"name": "Houston", "zh": "休士頓", "lat": 29.76, "lon": -95.369, "country": "美國", "kind": "城市/地標"},
    {"name": "Dallas", "zh": "達拉斯", "lat": 32.776, "lon": -96.796, "country": "美國", "kind": "城市/地標"},
    {"name": "Miami", "zh": "邁阿密", "lat": 25.761, "lon": -80.191, "country": "美國", "kind": "城市/地標"},
    {"name": "Boston", "zh": "波士頓", "lat": 42.36, "lon": -71.058, "country": "美國", "kind": "城市/地標"},
    {"name": "Washington DC", "zh": "華盛頓特區", "lat": 38.907, "lon": -77.036, "country": "美國", "kind": "城市/地標"},
    {"name": "Las Vegas", "zh": "拉斯維加斯", "lat": 36.169, "lon": -115.139, "country": "美國", "kind": "城市/地標"},
    {"name": "Denver", "zh": "丹佛", "lat": 39.739, "lon": -104.99, "country": "美國", "kind": "城市/地標"},
    {"name": "Phoenix", "zh": "鳳凰城", "lat": 33.448, "lon": -112.074, "country": "美國", "kind": "城市/地標"},
    {"name": "Atlanta", "zh": "亞特蘭大", "lat": 33.749, "lon": -84.388, "country": "美國", "kind": "城市/地標"},
    {"name": "Honolulu", "zh": "檀香山", "lat": 21.309, "lon": -157.858, "country": "美國", "kind": "城市/地標"},
    {"name": "Anchorage", "zh": "安克拉治", "lat": 61.218, "lon": -149.9, "country": "美國", "kind": "城市/地標"},
    {"name": "Toronto", "zh": "多倫多", "lat": 43.653, "lon": -79.383, "country": "加拿大", "kind": "城市/地標"},
    {"name": "Vancouver", "zh": "溫哥華", "lat": 49.282, "lon": -123.12, "country": "加拿大", "kind": "城市/地標"},
    {"name": "Montreal", "zh": "蒙特婁", "lat": 45.501, "lon": -73.567, "country": "加拿大", "kind": "城市/地標"},
    {"name": "Calgary", "zh": "卡加利", "lat": 51.044, "lon": -114.071, "country": "加拿大", "kind": "城市/地標"},
    {"name": "Mexico City", "zh": "墨西哥城", "lat": 19.432, "lon": -99.133, "country": "墨西哥", "kind": "城市/地標"},
    {"name": "Cancun", "zh": "坎昆", "lat": 21.161, "lon": -86.851, "country": "墨西哥", "kind": "城市/地標"},
    {"name": "Sao Paulo", "zh": "聖保羅", "lat": -23.55, "lon": -46.633, "country": "巴西", "kind": "城市/地標"},
    {"name": "Rio de Janeiro", "zh": "里約熱內盧", "lat": -22.906, "lon": -43.172, "country": "巴西", "kind": "城市/地標"},
    {"name": "Buenos Aires", "zh": "布宜諾斯艾利斯", "lat": -34.603, "lon": -58.381, "country": "阿根廷", "kind": "城市/地標"},
    {"name": "Santiago", "zh": "聖地牙哥", "lat": -33.448, "lon": -70.669, "country": "智利", "kind": "城市/地標"},
    {"name": "Lima", "zh": "利馬", "lat": -12.046, "lon": -77.042, "country": "秘魯", "kind": "城市/地標"},
    {"name": "Bogota", "zh": "波哥大", "lat": 4.71, "lon": -74.072, "country": "哥倫比亞", "kind": "城市/地標"},
    {"name": "Quito", "zh": "基多", "lat": -0.18, "lon": -78.467, "country": "厄瓜多", "kind": "城市/地標"},
    {"name": "La Paz", "zh": "拉巴斯", "lat": -16.489, "lon": -68.119, "country": "玻利維亞", "kind": "城市/地標"},
    {"name": "Sydney", "zh": "雪梨", "lat": -33.868, "lon": 151.209, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Melbourne", "zh": "墨爾本", "lat": -37.813, "lon": 144.963, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Brisbane", "zh": "布里斯本", "lat": -27.469, "lon": 153.025, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Perth", "zh": "伯斯", "lat": -31.95, "lon": 115.857, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Adelaide", "zh": "阿德萊德", "lat": -34.928, "lon": 138.6, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Canberra", "zh": "坎培拉", "lat": -35.28, "lon": 149.13, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Auckland", "zh": "奧克蘭", "lat": -36.848, "lon": 174.763, "country": "紐西蘭", "kind": "城市/地標"},
    {"name": "Wellington", "zh": "威靈頓", "lat": -41.286, "lon": 174.775, "country": "紐西蘭", "kind": "城市/地標"},
    {"name": "Christchurch", "zh": "基督城", "lat": -43.532, "lon": 172.636, "country": "紐西蘭", "kind": "城市/地標"},
    {"name": "Fiji", "zh": "斐濟", "lat": -17.713, "lon": 178.065, "country": "斐濟", "kind": "城市/地標"},
    {"name": "Tahiti", "zh": "大溪地", "lat": -17.65, "lon": -149.426, "country": "法屬玻里尼西亞", "kind": "城市/地標"},
    {"name": "Guam", "zh": "關島", "lat": 13.444, "lon": 144.793, "country": "關島", "kind": "城市/地標"},
    {"name": "North Pole", "zh": "北極點", "lat": 90.0, "lon": 0.0, "country": "北極", "kind": "城市/地標"},
    {"name": "South Pole", "zh": "南極點", "lat": -90.0, "lon": 0.0, "country": "南極", "kind": "城市/地標"},
    {"name": "Equator Prime", "zh": "赤道本初子午線", "lat": 0.0, "lon": 0.0, "country": "大西洋", "kind": "城市/地標"},
    {"name": "Mount Everest", "zh": "聖母峰", "lat": 27.988, "lon": 86.925, "country": "尼泊爾", "kind": "城市/地標"},
    {"name": "Mount Fuji", "zh": "富士山", "lat": 35.36, "lon": 138.727, "country": "日本", "kind": "城市/地標"},
    {"name": "Grand Canyon", "zh": "大峽谷", "lat": 36.106, "lon": -112.112, "country": "美國", "kind": "城市/地標"},
    {"name": "Niagara Falls", "zh": "尼加拉瀑布", "lat": 43.096, "lon": -79.037, "country": "加拿大", "kind": "城市/地標"},
    {"name": "Sahara", "zh": "撒哈拉沙漠", "lat": 23.416, "lon": 25.662, "country": "非洲", "kind": "城市/地標"},
    {"name": "Amazon", "zh": "亞馬遜雨林", "lat": -3.465, "lon": -62.215, "country": "巴西", "kind": "城市/地標"},
    {"name": "Great Barrier Reef", "zh": "大堡礁", "lat": -18.287, "lon": 147.699, "country": "澳洲", "kind": "城市/地標"},
    {"name": "Dead Sea", "zh": "死海", "lat": 31.559, "lon": 35.473, "country": "以色列", "kind": "城市/地標"},
    {"name": "Mecca", "zh": "麥加", "lat": 21.422, "lon": 39.826, "country": "沙烏地阿拉伯", "kind": "城市/地標"},
    {"name": "Vatican", "zh": "梵蒂岡", "lat": 41.902, "lon": 12.453, "country": "梵蒂岡", "kind": "城市/地標"},
    {"name": "Monaco", "zh": "摩納哥", "lat": 43.738, "lon": 7.424, "country": "摩納哥", "kind": "城市/地標"},
    {"name": "Andorra", "zh": "安道爾", "lat": 42.546, "lon": 1.601, "country": "安道爾", "kind": "城市/地標"},
    {"name": "Liechtenstein", "zh": "列支敦斯登", "lat": 47.166, "lon": 9.555, "country": "列支敦斯登", "kind": "城市/地標"},
    {"name": "San Marino", "zh": "聖馬利諾", "lat": 43.942, "lon": 12.457, "country": "聖馬利諾", "kind": "城市/地標"},
    {"name": "Luxembourg", "zh": "盧森堡", "lat": 49.815, "lon": 6.129, "country": "盧森堡", "kind": "城市/地標"},
    {"name": "Malta", "zh": "馬爾他", "lat": 35.937, "lon": 14.375, "country": "馬爾他", "kind": "城市/地標"},
    {"name": "Cyprus", "zh": "賽普勒斯", "lat": 35.126, "lon": 33.429, "country": "賽普勒斯", "kind": "城市/地標"},
    {"name": "Iceland South", "zh": "冰島南岸", "lat": 63.531, "lon": -19.511, "country": "冰島", "kind": "城市/地標"},
  ];
  var WAYPOINTS = [
    {"name": "Taipei 北 觀景台", "zh": "台北北方觀景台（示意）", "lat": 25.078, "lon": 121.565, "country": "台灣", "kind": "觀景台"},
    {"name": "Taipei 南 步道入口", "zh": "台北南方步道入口（示意）", "lat": 24.988, "lon": 121.565, "country": "台灣", "kind": "步道入口"},
    {"name": "Taipei 東 燈塔", "zh": "台北東方燈塔（示意）", "lat": 25.033, "lon": 121.61, "country": "台灣", "kind": "燈塔"},
    {"name": "Taipei 西 漁港", "zh": "台北西方漁港（示意）", "lat": 25.033, "lon": 121.52, "country": "台灣", "kind": "漁港"},
    {"name": "Taipei 東北 老街", "zh": "台北東北方老街（示意）", "lat": 25.065, "lon": 121.597, "country": "台灣", "kind": "老街"},
    {"name": "Taipei 西南 瀑布", "zh": "台北西南方瀑布（示意）", "lat": 25.001, "lon": 121.533, "country": "台灣", "kind": "瀑布"},
    {"name": "Taipei 東南 溫泉", "zh": "台北東南方溫泉（示意）", "lat": 25.001, "lon": 121.597, "country": "台灣", "kind": "溫泉"},
    {"name": "Taipei 西北 海灘", "zh": "台北西北方海灘（示意）", "lat": 25.065, "lon": 121.533, "country": "台灣", "kind": "海灘"},
    {"name": "New Taipei 北 步道入口", "zh": "新北北方步道入口（示意）", "lat": 25.061, "lon": 121.462, "country": "台灣", "kind": "步道入口"},
    {"name": "New Taipei 南 燈塔", "zh": "新北南方燈塔（示意）", "lat": 24.971, "lon": 121.462, "country": "台灣", "kind": "燈塔"},
    {"name": "New Taipei 東 漁港", "zh": "新北東方漁港（示意）", "lat": 25.016, "lon": 121.507, "country": "台灣", "kind": "漁港"},
    {"name": "New Taipei 西 老街", "zh": "新北西方老街（示意）", "lat": 25.016, "lon": 121.417, "country": "台灣", "kind": "老街"},
    {"name": "New Taipei 東北 瀑布", "zh": "新北東北方瀑布（示意）", "lat": 25.048, "lon": 121.494, "country": "台灣", "kind": "瀑布"},
    {"name": "New Taipei 西南 溫泉", "zh": "新北西南方溫泉（示意）", "lat": 24.984, "lon": 121.43, "country": "台灣", "kind": "溫泉"},
    {"name": "New Taipei 東南 海灘", "zh": "新北東南方海灘（示意）", "lat": 24.984, "lon": 121.494, "country": "台灣", "kind": "海灘"},
    {"name": "New Taipei 西北 山頂", "zh": "新北西北方山頂（示意）", "lat": 25.048, "lon": 121.43, "country": "台灣", "kind": "山頂"},
    {"name": "Taoyuan 北 燈塔", "zh": "桃園北方燈塔（示意）", "lat": 25.038, "lon": 121.301, "country": "台灣", "kind": "燈塔"},
    {"name": "Taoyuan 南 漁港", "zh": "桃園南方漁港（示意）", "lat": 24.948, "lon": 121.301, "country": "台灣", "kind": "漁港"},
    {"name": "Taoyuan 東 老街", "zh": "桃園東方老街（示意）", "lat": 24.993, "lon": 121.346, "country": "台灣", "kind": "老街"},
    {"name": "Taoyuan 西 瀑布", "zh": "桃園西方瀑布（示意）", "lat": 24.993, "lon": 121.256, "country": "台灣", "kind": "瀑布"},
    {"name": "Taoyuan 東北 溫泉", "zh": "桃園東北方溫泉（示意）", "lat": 25.025, "lon": 121.333, "country": "台灣", "kind": "溫泉"},
    {"name": "Taoyuan 西南 海灘", "zh": "桃園西南方海灘（示意）", "lat": 24.961, "lon": 121.269, "country": "台灣", "kind": "海灘"},
    {"name": "Taoyuan 東南 山頂", "zh": "桃園東南方山頂（示意）", "lat": 24.961, "lon": 121.333, "country": "台灣", "kind": "山頂"},
    {"name": "Taoyuan 西北 湖畔", "zh": "桃園西北方湖畔（示意）", "lat": 25.025, "lon": 121.269, "country": "台灣", "kind": "湖畔"},
    {"name": "Taichung 北 漁港", "zh": "台中北方漁港（示意）", "lat": 24.182, "lon": 120.686, "country": "台灣", "kind": "漁港"},
    {"name": "Taichung 南 老街", "zh": "台中南方老街（示意）", "lat": 24.092, "lon": 120.686, "country": "台灣", "kind": "老街"},
    {"name": "Taichung 東 瀑布", "zh": "台中東方瀑布（示意）", "lat": 24.137, "lon": 120.731, "country": "台灣", "kind": "瀑布"},
    {"name": "Taichung 西 溫泉", "zh": "台中西方溫泉（示意）", "lat": 24.137, "lon": 120.641, "country": "台灣", "kind": "溫泉"},
    {"name": "Taichung 東北 海灘", "zh": "台中東北方海灘（示意）", "lat": 24.169, "lon": 120.718, "country": "台灣", "kind": "海灘"},
    {"name": "Taichung 西南 山頂", "zh": "台中西南方山頂（示意）", "lat": 24.105, "lon": 120.654, "country": "台灣", "kind": "山頂"},
    {"name": "Taichung 東南 湖畔", "zh": "台中東南方湖畔（示意）", "lat": 24.105, "lon": 120.718, "country": "台灣", "kind": "湖畔"},
    {"name": "Taichung 西北 橋頭", "zh": "台中西北方橋頭（示意）", "lat": 24.169, "lon": 120.654, "country": "台灣", "kind": "橋頭"},
    {"name": "Tainan 北 老街", "zh": "台南北方老街（示意）", "lat": 23.044, "lon": 120.227, "country": "台灣", "kind": "老街"},
    {"name": "Tainan 南 瀑布", "zh": "台南南方瀑布（示意）", "lat": 22.954, "lon": 120.227, "country": "台灣", "kind": "瀑布"},
    {"name": "Tainan 東 溫泉", "zh": "台南東方溫泉（示意）", "lat": 22.999, "lon": 120.272, "country": "台灣", "kind": "溫泉"},
    {"name": "Tainan 西 海灘", "zh": "台南西方海灘（示意）", "lat": 22.999, "lon": 120.182, "country": "台灣", "kind": "海灘"},
    {"name": "Tainan 東北 山頂", "zh": "台南東北方山頂（示意）", "lat": 23.031, "lon": 120.259, "country": "台灣", "kind": "山頂"},
    {"name": "Tainan 西南 湖畔", "zh": "台南西南方湖畔（示意）", "lat": 22.967, "lon": 120.195, "country": "台灣", "kind": "湖畔"},
    {"name": "Tainan 東南 橋頭", "zh": "台南東南方橋頭（示意）", "lat": 22.967, "lon": 120.259, "country": "台灣", "kind": "橋頭"},
    {"name": "Tainan 西北 車站前", "zh": "台南西北方車站前（示意）", "lat": 23.031, "lon": 120.195, "country": "台灣", "kind": "車站前"},
    {"name": "Kaohsiung 北 瀑布", "zh": "高雄北方瀑布（示意）", "lat": 22.665, "lon": 120.312, "country": "台灣", "kind": "瀑布"},
    {"name": "Kaohsiung 南 溫泉", "zh": "高雄南方溫泉（示意）", "lat": 22.575, "lon": 120.312, "country": "台灣", "kind": "溫泉"},
    {"name": "Kaohsiung 東 海灘", "zh": "高雄東方海灘（示意）", "lat": 22.62, "lon": 120.357, "country": "台灣", "kind": "海灘"},
    {"name": "Kaohsiung 西 山頂", "zh": "高雄西方山頂（示意）", "lat": 22.62, "lon": 120.267, "country": "台灣", "kind": "山頂"},
    {"name": "Kaohsiung 東北 湖畔", "zh": "高雄東北方湖畔（示意）", "lat": 22.652, "lon": 120.344, "country": "台灣", "kind": "湖畔"},
    {"name": "Kaohsiung 西南 橋頭", "zh": "高雄西南方橋頭（示意）", "lat": 22.588, "lon": 120.28, "country": "台灣", "kind": "橋頭"},
    {"name": "Kaohsiung 東南 車站前", "zh": "高雄東南方車站前（示意）", "lat": 22.588, "lon": 120.344, "country": "台灣", "kind": "車站前"},
    {"name": "Kaohsiung 西北 夜市口", "zh": "高雄西北方夜市口（示意）", "lat": 22.652, "lon": 120.28, "country": "台灣", "kind": "夜市口"},
    {"name": "Keelung 北 溫泉", "zh": "基隆北方溫泉（示意）", "lat": 25.173, "lon": 121.742, "country": "台灣", "kind": "溫泉"},
    {"name": "Keelung 南 海灘", "zh": "基隆南方海灘（示意）", "lat": 25.083, "lon": 121.742, "country": "台灣", "kind": "海灘"},
    {"name": "Keelung 東 山頂", "zh": "基隆東方山頂（示意）", "lat": 25.128, "lon": 121.787, "country": "台灣", "kind": "山頂"},
    {"name": "Keelung 西 湖畔", "zh": "基隆西方湖畔（示意）", "lat": 25.128, "lon": 121.697, "country": "台灣", "kind": "湖畔"},
    {"name": "Keelung 東北 橋頭", "zh": "基隆東北方橋頭（示意）", "lat": 25.16, "lon": 121.774, "country": "台灣", "kind": "橋頭"},
    {"name": "Keelung 西南 車站前", "zh": "基隆西南方車站前（示意）", "lat": 25.096, "lon": 121.71, "country": "台灣", "kind": "車站前"},
    {"name": "Keelung 東南 夜市口", "zh": "基隆東南方夜市口（示意）", "lat": 25.096, "lon": 121.774, "country": "台灣", "kind": "夜市口"},
    {"name": "Keelung 西北 神社/廟宇", "zh": "基隆西北方神社/廟宇（示意）", "lat": 25.16, "lon": 121.71, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Hsinchu 北 海灘", "zh": "新竹北方海灘（示意）", "lat": 24.848, "lon": 120.969, "country": "台灣", "kind": "海灘"},
    {"name": "Hsinchu 南 山頂", "zh": "新竹南方山頂（示意）", "lat": 24.758, "lon": 120.969, "country": "台灣", "kind": "山頂"},
    {"name": "Hsinchu 東 湖畔", "zh": "新竹東方湖畔（示意）", "lat": 24.803, "lon": 121.014, "country": "台灣", "kind": "湖畔"},
    {"name": "Hsinchu 西 橋頭", "zh": "新竹西方橋頭（示意）", "lat": 24.803, "lon": 120.924, "country": "台灣", "kind": "橋頭"},
    {"name": "Hsinchu 東北 車站前", "zh": "新竹東北方車站前（示意）", "lat": 24.835, "lon": 121.001, "country": "台灣", "kind": "車站前"},
    {"name": "Hsinchu 西南 夜市口", "zh": "新竹西南方夜市口（示意）", "lat": 24.771, "lon": 120.937, "country": "台灣", "kind": "夜市口"},
    {"name": "Hsinchu 東南 神社/廟宇", "zh": "新竹東南方神社/廟宇（示意）", "lat": 24.771, "lon": 121.001, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Hsinchu 西北 公園", "zh": "新竹西北方公園（示意）", "lat": 24.835, "lon": 120.937, "country": "台灣", "kind": "公園"},
    {"name": "Chiayi 北 山頂", "zh": "嘉義北方山頂（示意）", "lat": 23.525, "lon": 120.449, "country": "台灣", "kind": "山頂"},
    {"name": "Chiayi 南 湖畔", "zh": "嘉義南方湖畔（示意）", "lat": 23.435, "lon": 120.449, "country": "台灣", "kind": "湖畔"},
    {"name": "Chiayi 東 橋頭", "zh": "嘉義東方橋頭（示意）", "lat": 23.48, "lon": 120.494, "country": "台灣", "kind": "橋頭"},
    {"name": "Chiayi 西 車站前", "zh": "嘉義西方車站前（示意）", "lat": 23.48, "lon": 120.404, "country": "台灣", "kind": "車站前"},
    {"name": "Chiayi 東北 夜市口", "zh": "嘉義東北方夜市口（示意）", "lat": 23.512, "lon": 120.481, "country": "台灣", "kind": "夜市口"},
    {"name": "Chiayi 西南 神社/廟宇", "zh": "嘉義西南方神社/廟宇（示意）", "lat": 23.448, "lon": 120.417, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Chiayi 東南 公園", "zh": "嘉義東南方公園（示意）", "lat": 23.448, "lon": 120.481, "country": "台灣", "kind": "公園"},
    {"name": "Chiayi 西北 港灣", "zh": "嘉義西北方港灣（示意）", "lat": 23.512, "lon": 120.417, "country": "台灣", "kind": "港灣"},
    {"name": "Hualien 北 湖畔", "zh": "花蓮北方湖畔（示意）", "lat": 24.022, "lon": 121.605, "country": "台灣", "kind": "湖畔"},
    {"name": "Hualien 南 橋頭", "zh": "花蓮南方橋頭（示意）", "lat": 23.932, "lon": 121.605, "country": "台灣", "kind": "橋頭"},
    {"name": "Hualien 東 車站前", "zh": "花蓮東方車站前（示意）", "lat": 23.977, "lon": 121.65, "country": "台灣", "kind": "車站前"},
    {"name": "Hualien 西 夜市口", "zh": "花蓮西方夜市口（示意）", "lat": 23.977, "lon": 121.56, "country": "台灣", "kind": "夜市口"},
    {"name": "Hualien 東北 神社/廟宇", "zh": "花蓮東北方神社/廟宇（示意）", "lat": 24.009, "lon": 121.637, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Hualien 西南 公園", "zh": "花蓮西南方公園（示意）", "lat": 23.945, "lon": 121.573, "country": "台灣", "kind": "公園"},
    {"name": "Hualien 東南 港灣", "zh": "花蓮東南方港灣（示意）", "lat": 23.945, "lon": 121.637, "country": "台灣", "kind": "港灣"},
    {"name": "Hualien 西北 觀景台", "zh": "花蓮西北方觀景台（示意）", "lat": 24.009, "lon": 121.573, "country": "台灣", "kind": "觀景台"},
    {"name": "Taitung 北 橋頭", "zh": "台東北方橋頭（示意）", "lat": 22.8, "lon": 121.144, "country": "台灣", "kind": "橋頭"},
    {"name": "Taitung 南 車站前", "zh": "台東南方車站前（示意）", "lat": 22.71, "lon": 121.144, "country": "台灣", "kind": "車站前"},
    {"name": "Taitung 東 夜市口", "zh": "台東東方夜市口（示意）", "lat": 22.755, "lon": 121.189, "country": "台灣", "kind": "夜市口"},
    {"name": "Taitung 西 神社/廟宇", "zh": "台東西方神社/廟宇（示意）", "lat": 22.755, "lon": 121.099, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Taitung 東北 公園", "zh": "台東東北方公園（示意）", "lat": 22.787, "lon": 121.176, "country": "台灣", "kind": "公園"},
    {"name": "Taitung 西南 港灣", "zh": "台東西南方港灣（示意）", "lat": 22.723, "lon": 121.112, "country": "台灣", "kind": "港灣"},
    {"name": "Taitung 東南 觀景台", "zh": "台東東南方觀景台（示意）", "lat": 22.723, "lon": 121.176, "country": "台灣", "kind": "觀景台"},
    {"name": "Taitung 西北 步道入口", "zh": "台東西北方步道入口（示意）", "lat": 22.787, "lon": 121.112, "country": "台灣", "kind": "步道入口"},
    {"name": "Yilan 北 車站前", "zh": "宜蘭北方車站前（示意）", "lat": 24.747, "lon": 121.738, "country": "台灣", "kind": "車站前"},
    {"name": "Yilan 南 夜市口", "zh": "宜蘭南方夜市口（示意）", "lat": 24.657, "lon": 121.738, "country": "台灣", "kind": "夜市口"},
    {"name": "Yilan 東 神社/廟宇", "zh": "宜蘭東方神社/廟宇（示意）", "lat": 24.702, "lon": 121.783, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Yilan 西 公園", "zh": "宜蘭西方公園（示意）", "lat": 24.702, "lon": 121.693, "country": "台灣", "kind": "公園"},
    {"name": "Yilan 東北 港灣", "zh": "宜蘭東北方港灣（示意）", "lat": 24.734, "lon": 121.77, "country": "台灣", "kind": "港灣"},
    {"name": "Yilan 西南 觀景台", "zh": "宜蘭西南方觀景台（示意）", "lat": 24.67, "lon": 121.706, "country": "台灣", "kind": "觀景台"},
    {"name": "Yilan 東南 步道入口", "zh": "宜蘭東南方步道入口（示意）", "lat": 24.67, "lon": 121.77, "country": "台灣", "kind": "步道入口"},
    {"name": "Yilan 西北 燈塔", "zh": "宜蘭西北方燈塔（示意）", "lat": 24.734, "lon": 121.706, "country": "台灣", "kind": "燈塔"},
    {"name": "Nantou 北 夜市口", "zh": "南投北方夜市口（示意）", "lat": 24.006, "lon": 120.972, "country": "台灣", "kind": "夜市口"},
    {"name": "Nantou 南 神社/廟宇", "zh": "南投南方神社/廟宇（示意）", "lat": 23.916, "lon": 120.972, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Nantou 東 公園", "zh": "南投東方公園（示意）", "lat": 23.961, "lon": 121.017, "country": "台灣", "kind": "公園"},
    {"name": "Nantou 西 港灣", "zh": "南投西方港灣（示意）", "lat": 23.961, "lon": 120.927, "country": "台灣", "kind": "港灣"},
    {"name": "Nantou 東北 觀景台", "zh": "南投東北方觀景台（示意）", "lat": 23.993, "lon": 121.004, "country": "台灣", "kind": "觀景台"},
    {"name": "Nantou 西南 步道入口", "zh": "南投西南方步道入口（示意）", "lat": 23.929, "lon": 120.94, "country": "台灣", "kind": "步道入口"},
    {"name": "Nantou 東南 燈塔", "zh": "南投東南方燈塔（示意）", "lat": 23.929, "lon": 121.004, "country": "台灣", "kind": "燈塔"},
    {"name": "Nantou 西北 漁港", "zh": "南投西北方漁港（示意）", "lat": 23.993, "lon": 120.94, "country": "台灣", "kind": "漁港"},
    {"name": "Changhua 北 神社/廟宇", "zh": "彰化北方神社/廟宇（示意）", "lat": 24.096, "lon": 120.516, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Changhua 南 公園", "zh": "彰化南方公園（示意）", "lat": 24.006, "lon": 120.516, "country": "台灣", "kind": "公園"},
    {"name": "Changhua 東 港灣", "zh": "彰化東方港灣（示意）", "lat": 24.051, "lon": 120.561, "country": "台灣", "kind": "港灣"},
    {"name": "Changhua 西 觀景台", "zh": "彰化西方觀景台（示意）", "lat": 24.051, "lon": 120.471, "country": "台灣", "kind": "觀景台"},
    {"name": "Changhua 東北 步道入口", "zh": "彰化東北方步道入口（示意）", "lat": 24.083, "lon": 120.548, "country": "台灣", "kind": "步道入口"},
    {"name": "Changhua 西南 燈塔", "zh": "彰化西南方燈塔（示意）", "lat": 24.019, "lon": 120.484, "country": "台灣", "kind": "燈塔"},
    {"name": "Changhua 東南 漁港", "zh": "彰化東南方漁港（示意）", "lat": 24.019, "lon": 120.548, "country": "台灣", "kind": "漁港"},
    {"name": "Changhua 西北 老街", "zh": "彰化西北方老街（示意）", "lat": 24.083, "lon": 120.484, "country": "台灣", "kind": "老街"},
    {"name": "Yunlin 北 公園", "zh": "雲林北方公園（示意）", "lat": 23.754, "lon": 120.431, "country": "台灣", "kind": "公園"},
    {"name": "Yunlin 南 港灣", "zh": "雲林南方港灣（示意）", "lat": 23.664, "lon": 120.431, "country": "台灣", "kind": "港灣"},
    {"name": "Yunlin 東 觀景台", "zh": "雲林東方觀景台（示意）", "lat": 23.709, "lon": 120.476, "country": "台灣", "kind": "觀景台"},
    {"name": "Yunlin 西 步道入口", "zh": "雲林西方步道入口（示意）", "lat": 23.709, "lon": 120.386, "country": "台灣", "kind": "步道入口"},
    {"name": "Yunlin 東北 燈塔", "zh": "雲林東北方燈塔（示意）", "lat": 23.741, "lon": 120.463, "country": "台灣", "kind": "燈塔"},
    {"name": "Yunlin 西南 漁港", "zh": "雲林西南方漁港（示意）", "lat": 23.677, "lon": 120.399, "country": "台灣", "kind": "漁港"},
    {"name": "Yunlin 東南 老街", "zh": "雲林東南方老街（示意）", "lat": 23.677, "lon": 120.463, "country": "台灣", "kind": "老街"},
    {"name": "Yunlin 西北 瀑布", "zh": "雲林西北方瀑布（示意）", "lat": 23.741, "lon": 120.399, "country": "台灣", "kind": "瀑布"},
    {"name": "Pingtung 北 港灣", "zh": "屏東北方港灣（示意）", "lat": 22.596, "lon": 120.549, "country": "台灣", "kind": "港灣"},
    {"name": "Pingtung 南 觀景台", "zh": "屏東南方觀景台（示意）", "lat": 22.506, "lon": 120.549, "country": "台灣", "kind": "觀景台"},
    {"name": "Pingtung 東 步道入口", "zh": "屏東東方步道入口（示意）", "lat": 22.551, "lon": 120.594, "country": "台灣", "kind": "步道入口"},
    {"name": "Pingtung 西 燈塔", "zh": "屏東西方燈塔（示意）", "lat": 22.551, "lon": 120.504, "country": "台灣", "kind": "燈塔"},
    {"name": "Pingtung 東北 漁港", "zh": "屏東東北方漁港（示意）", "lat": 22.583, "lon": 120.581, "country": "台灣", "kind": "漁港"},
    {"name": "Pingtung 西南 老街", "zh": "屏東西南方老街（示意）", "lat": 22.519, "lon": 120.517, "country": "台灣", "kind": "老街"},
    {"name": "Pingtung 東南 瀑布", "zh": "屏東東南方瀑布（示意）", "lat": 22.519, "lon": 120.581, "country": "台灣", "kind": "瀑布"},
    {"name": "Pingtung 西北 溫泉", "zh": "屏東西北方溫泉（示意）", "lat": 22.583, "lon": 120.517, "country": "台灣", "kind": "溫泉"},
    {"name": "Miaoli 北 觀景台", "zh": "苗栗北方觀景台（示意）", "lat": 24.605, "lon": 120.821, "country": "台灣", "kind": "觀景台"},
    {"name": "Miaoli 南 步道入口", "zh": "苗栗南方步道入口（示意）", "lat": 24.515, "lon": 120.821, "country": "台灣", "kind": "步道入口"},
    {"name": "Miaoli 東 燈塔", "zh": "苗栗東方燈塔（示意）", "lat": 24.56, "lon": 120.866, "country": "台灣", "kind": "燈塔"},
    {"name": "Miaoli 西 漁港", "zh": "苗栗西方漁港（示意）", "lat": 24.56, "lon": 120.776, "country": "台灣", "kind": "漁港"},
    {"name": "Miaoli 東北 老街", "zh": "苗栗東北方老街（示意）", "lat": 24.592, "lon": 120.853, "country": "台灣", "kind": "老街"},
    {"name": "Miaoli 西南 瀑布", "zh": "苗栗西南方瀑布（示意）", "lat": 24.528, "lon": 120.789, "country": "台灣", "kind": "瀑布"},
    {"name": "Miaoli 東南 溫泉", "zh": "苗栗東南方溫泉（示意）", "lat": 24.528, "lon": 120.853, "country": "台灣", "kind": "溫泉"},
    {"name": "Miaoli 西北 海灘", "zh": "苗栗西北方海灘（示意）", "lat": 24.592, "lon": 120.789, "country": "台灣", "kind": "海灘"},
    {"name": "Penghu 北 步道入口", "zh": "澎湖北方步道入口（示意）", "lat": 23.616, "lon": 119.579, "country": "台灣", "kind": "步道入口"},
    {"name": "Penghu 南 燈塔", "zh": "澎湖南方燈塔（示意）", "lat": 23.526, "lon": 119.579, "country": "台灣", "kind": "燈塔"},
    {"name": "Penghu 東 漁港", "zh": "澎湖東方漁港（示意）", "lat": 23.571, "lon": 119.624, "country": "台灣", "kind": "漁港"},
    {"name": "Penghu 西 老街", "zh": "澎湖西方老街（示意）", "lat": 23.571, "lon": 119.534, "country": "台灣", "kind": "老街"},
    {"name": "Penghu 東北 瀑布", "zh": "澎湖東北方瀑布（示意）", "lat": 23.603, "lon": 119.611, "country": "台灣", "kind": "瀑布"},
    {"name": "Penghu 西南 溫泉", "zh": "澎湖西南方溫泉（示意）", "lat": 23.539, "lon": 119.547, "country": "台灣", "kind": "溫泉"},
    {"name": "Penghu 東南 海灘", "zh": "澎湖東南方海灘（示意）", "lat": 23.539, "lon": 119.611, "country": "台灣", "kind": "海灘"},
    {"name": "Penghu 西北 山頂", "zh": "澎湖西北方山頂（示意）", "lat": 23.603, "lon": 119.547, "country": "台灣", "kind": "山頂"},
    {"name": "Kinmen 北 燈塔", "zh": "金門北方燈塔（示意）", "lat": 24.482, "lon": 118.318, "country": "台灣", "kind": "燈塔"},
    {"name": "Kinmen 南 漁港", "zh": "金門南方漁港（示意）", "lat": 24.392, "lon": 118.318, "country": "台灣", "kind": "漁港"},
    {"name": "Kinmen 東 老街", "zh": "金門東方老街（示意）", "lat": 24.437, "lon": 118.363, "country": "台灣", "kind": "老街"},
    {"name": "Kinmen 西 瀑布", "zh": "金門西方瀑布（示意）", "lat": 24.437, "lon": 118.273, "country": "台灣", "kind": "瀑布"},
    {"name": "Kinmen 東北 溫泉", "zh": "金門東北方溫泉（示意）", "lat": 24.469, "lon": 118.35, "country": "台灣", "kind": "溫泉"},
    {"name": "Kinmen 西南 海灘", "zh": "金門西南方海灘（示意）", "lat": 24.405, "lon": 118.286, "country": "台灣", "kind": "海灘"},
    {"name": "Kinmen 東南 山頂", "zh": "金門東南方山頂（示意）", "lat": 24.405, "lon": 118.35, "country": "台灣", "kind": "山頂"},
    {"name": "Kinmen 西北 湖畔", "zh": "金門西北方湖畔（示意）", "lat": 24.469, "lon": 118.286, "country": "台灣", "kind": "湖畔"},
    {"name": "Matsu 北 漁港", "zh": "馬祖北方漁港（示意）", "lat": 26.205, "lon": 119.949, "country": "台灣", "kind": "漁港"},
    {"name": "Matsu 南 老街", "zh": "馬祖南方老街（示意）", "lat": 26.115, "lon": 119.949, "country": "台灣", "kind": "老街"},
    {"name": "Matsu 東 瀑布", "zh": "馬祖東方瀑布（示意）", "lat": 26.16, "lon": 119.994, "country": "台灣", "kind": "瀑布"},
    {"name": "Matsu 西 溫泉", "zh": "馬祖西方溫泉（示意）", "lat": 26.16, "lon": 119.904, "country": "台灣", "kind": "溫泉"},
    {"name": "Matsu 東北 海灘", "zh": "馬祖東北方海灘（示意）", "lat": 26.192, "lon": 119.981, "country": "台灣", "kind": "海灘"},
    {"name": "Matsu 西南 山頂", "zh": "馬祖西南方山頂（示意）", "lat": 26.128, "lon": 119.917, "country": "台灣", "kind": "山頂"},
    {"name": "Matsu 東南 湖畔", "zh": "馬祖東南方湖畔（示意）", "lat": 26.128, "lon": 119.981, "country": "台灣", "kind": "湖畔"},
    {"name": "Matsu 西北 橋頭", "zh": "馬祖西北方橋頭（示意）", "lat": 26.192, "lon": 119.917, "country": "台灣", "kind": "橋頭"},
    {"name": "Alishan 北 老街", "zh": "阿里山北方老街（示意）", "lat": 23.555, "lon": 120.805, "country": "台灣", "kind": "老街"},
    {"name": "Alishan 南 瀑布", "zh": "阿里山南方瀑布（示意）", "lat": 23.465, "lon": 120.805, "country": "台灣", "kind": "瀑布"},
    {"name": "Alishan 東 溫泉", "zh": "阿里山東方溫泉（示意）", "lat": 23.51, "lon": 120.85, "country": "台灣", "kind": "溫泉"},
    {"name": "Alishan 西 海灘", "zh": "阿里山西方海灘（示意）", "lat": 23.51, "lon": 120.76, "country": "台灣", "kind": "海灘"},
    {"name": "Alishan 東北 山頂", "zh": "阿里山東北方山頂（示意）", "lat": 23.542, "lon": 120.837, "country": "台灣", "kind": "山頂"},
    {"name": "Alishan 西南 湖畔", "zh": "阿里山西南方湖畔（示意）", "lat": 23.478, "lon": 120.773, "country": "台灣", "kind": "湖畔"},
    {"name": "Alishan 東南 橋頭", "zh": "阿里山東南方橋頭（示意）", "lat": 23.478, "lon": 120.837, "country": "台灣", "kind": "橋頭"},
    {"name": "Alishan 西北 車站前", "zh": "阿里山西北方車站前（示意）", "lat": 23.542, "lon": 120.773, "country": "台灣", "kind": "車站前"},
    {"name": "Sun Moon Lake 北 瀑布", "zh": "日月潭北方瀑布（示意）", "lat": 23.91, "lon": 120.916, "country": "台灣", "kind": "瀑布"},
    {"name": "Sun Moon Lake 南 溫泉", "zh": "日月潭南方溫泉（示意）", "lat": 23.82, "lon": 120.916, "country": "台灣", "kind": "溫泉"},
    {"name": "Sun Moon Lake 東 海灘", "zh": "日月潭東方海灘（示意）", "lat": 23.865, "lon": 120.961, "country": "台灣", "kind": "海灘"},
    {"name": "Sun Moon Lake 西 山頂", "zh": "日月潭西方山頂（示意）", "lat": 23.865, "lon": 120.871, "country": "台灣", "kind": "山頂"},
    {"name": "Sun Moon Lake 東北 湖畔", "zh": "日月潭東北方湖畔（示意）", "lat": 23.897, "lon": 120.948, "country": "台灣", "kind": "湖畔"},
    {"name": "Sun Moon Lake 西南 橋頭", "zh": "日月潭西南方橋頭（示意）", "lat": 23.833, "lon": 120.884, "country": "台灣", "kind": "橋頭"},
    {"name": "Sun Moon Lake 東南 車站前", "zh": "日月潭東南方車站前（示意）", "lat": 23.833, "lon": 120.948, "country": "台灣", "kind": "車站前"},
    {"name": "Sun Moon Lake 西北 夜市口", "zh": "日月潭西北方夜市口（示意）", "lat": 23.897, "lon": 120.884, "country": "台灣", "kind": "夜市口"},
    {"name": "Taroko 北 溫泉", "zh": "太魯閣北方溫泉（示意）", "lat": 24.203, "lon": 121.622, "country": "台灣", "kind": "溫泉"},
    {"name": "Taroko 南 海灘", "zh": "太魯閣南方海灘（示意）", "lat": 24.113, "lon": 121.622, "country": "台灣", "kind": "海灘"},
    {"name": "Taroko 東 山頂", "zh": "太魯閣東方山頂（示意）", "lat": 24.158, "lon": 121.667, "country": "台灣", "kind": "山頂"},
    {"name": "Taroko 西 湖畔", "zh": "太魯閣西方湖畔（示意）", "lat": 24.158, "lon": 121.577, "country": "台灣", "kind": "湖畔"},
    {"name": "Taroko 東北 橋頭", "zh": "太魯閣東北方橋頭（示意）", "lat": 24.19, "lon": 121.654, "country": "台灣", "kind": "橋頭"},
    {"name": "Taroko 西南 車站前", "zh": "太魯閣西南方車站前（示意）", "lat": 24.126, "lon": 121.59, "country": "台灣", "kind": "車站前"},
    {"name": "Taroko 東南 夜市口", "zh": "太魯閣東南方夜市口（示意）", "lat": 24.126, "lon": 121.654, "country": "台灣", "kind": "夜市口"},
    {"name": "Taroko 西北 神社/廟宇", "zh": "太魯閣西北方神社/廟宇（示意）", "lat": 24.19, "lon": 121.59, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Kenting 北 海灘", "zh": "墾丁北方海灘（示意）", "lat": 21.99, "lon": 120.78, "country": "台灣", "kind": "海灘"},
    {"name": "Kenting 南 山頂", "zh": "墾丁南方山頂（示意）", "lat": 21.9, "lon": 120.78, "country": "台灣", "kind": "山頂"},
    {"name": "Kenting 東 湖畔", "zh": "墾丁東方湖畔（示意）", "lat": 21.945, "lon": 120.825, "country": "台灣", "kind": "湖畔"},
    {"name": "Kenting 西 橋頭", "zh": "墾丁西方橋頭（示意）", "lat": 21.945, "lon": 120.735, "country": "台灣", "kind": "橋頭"},
    {"name": "Kenting 東北 車站前", "zh": "墾丁東北方車站前（示意）", "lat": 21.977, "lon": 120.812, "country": "台灣", "kind": "車站前"},
    {"name": "Kenting 西南 夜市口", "zh": "墾丁西南方夜市口（示意）", "lat": 21.913, "lon": 120.748, "country": "台灣", "kind": "夜市口"},
    {"name": "Kenting 東南 神社/廟宇", "zh": "墾丁東南方神社/廟宇（示意）", "lat": 21.913, "lon": 120.812, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Kenting 西北 公園", "zh": "墾丁西北方公園（示意）", "lat": 21.977, "lon": 120.748, "country": "台灣", "kind": "公園"},
    {"name": "Yangmingshan 北 山頂", "zh": "陽明山北方山頂（示意）", "lat": 25.239, "lon": 121.559, "country": "台灣", "kind": "山頂"},
    {"name": "Yangmingshan 南 湖畔", "zh": "陽明山南方湖畔（示意）", "lat": 25.149, "lon": 121.559, "country": "台灣", "kind": "湖畔"},
    {"name": "Yangmingshan 東 橋頭", "zh": "陽明山東方橋頭（示意）", "lat": 25.194, "lon": 121.604, "country": "台灣", "kind": "橋頭"},
    {"name": "Yangmingshan 西 車站前", "zh": "陽明山西方車站前（示意）", "lat": 25.194, "lon": 121.514, "country": "台灣", "kind": "車站前"},
    {"name": "Yangmingshan 東北 夜市口", "zh": "陽明山東北方夜市口（示意）", "lat": 25.226, "lon": 121.591, "country": "台灣", "kind": "夜市口"},
    {"name": "Yangmingshan 西南 神社/廟宇", "zh": "陽明山西南方神社/廟宇（示意）", "lat": 25.162, "lon": 121.527, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Yangmingshan 東南 公園", "zh": "陽明山東南方公園（示意）", "lat": 25.162, "lon": 121.591, "country": "台灣", "kind": "公園"},
    {"name": "Yangmingshan 西北 港灣", "zh": "陽明山西北方港灣（示意）", "lat": 25.226, "lon": 121.527, "country": "台灣", "kind": "港灣"},
    {"name": "Jiufen 北 湖畔", "zh": "九份北方湖畔（示意）", "lat": 25.154, "lon": 121.845, "country": "台灣", "kind": "湖畔"},
    {"name": "Jiufen 南 橋頭", "zh": "九份南方橋頭（示意）", "lat": 25.064, "lon": 121.845, "country": "台灣", "kind": "橋頭"},
    {"name": "Jiufen 東 車站前", "zh": "九份東方車站前（示意）", "lat": 25.109, "lon": 121.89, "country": "台灣", "kind": "車站前"},
    {"name": "Jiufen 西 夜市口", "zh": "九份西方夜市口（示意）", "lat": 25.109, "lon": 121.8, "country": "台灣", "kind": "夜市口"},
    {"name": "Jiufen 東北 神社/廟宇", "zh": "九份東北方神社/廟宇（示意）", "lat": 25.141, "lon": 121.877, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Jiufen 西南 公園", "zh": "九份西南方公園（示意）", "lat": 25.077, "lon": 121.813, "country": "台灣", "kind": "公園"},
    {"name": "Jiufen 東南 港灣", "zh": "九份東南方港灣（示意）", "lat": 25.077, "lon": 121.877, "country": "台灣", "kind": "港灣"},
    {"name": "Jiufen 西北 觀景台", "zh": "九份西北方觀景台（示意）", "lat": 25.141, "lon": 121.813, "country": "台灣", "kind": "觀景台"},
    {"name": "Danshui 北 橋頭", "zh": "淡水北方橋頭（示意）", "lat": 25.213, "lon": 121.445, "country": "台灣", "kind": "橋頭"},
    {"name": "Danshui 南 車站前", "zh": "淡水南方車站前（示意）", "lat": 25.123, "lon": 121.445, "country": "台灣", "kind": "車站前"},
    {"name": "Danshui 東 夜市口", "zh": "淡水東方夜市口（示意）", "lat": 25.168, "lon": 121.49, "country": "台灣", "kind": "夜市口"},
    {"name": "Danshui 西 神社/廟宇", "zh": "淡水西方神社/廟宇（示意）", "lat": 25.168, "lon": 121.4, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Danshui 東北 公園", "zh": "淡水東北方公園（示意）", "lat": 25.2, "lon": 121.477, "country": "台灣", "kind": "公園"},
    {"name": "Danshui 西南 港灣", "zh": "淡水西南方港灣（示意）", "lat": 25.136, "lon": 121.413, "country": "台灣", "kind": "港灣"},
    {"name": "Danshui 東南 觀景台", "zh": "淡水東南方觀景台（示意）", "lat": 25.136, "lon": 121.477, "country": "台灣", "kind": "觀景台"},
    {"name": "Danshui 西北 步道入口", "zh": "淡水西北方步道入口（示意）", "lat": 25.2, "lon": 121.413, "country": "台灣", "kind": "步道入口"},
    {"name": "Ximending 北 車站前", "zh": "西門町北方車站前（示意）", "lat": 25.087, "lon": 121.507, "country": "台灣", "kind": "車站前"},
    {"name": "Ximending 南 夜市口", "zh": "西門町南方夜市口（示意）", "lat": 24.997, "lon": 121.507, "country": "台灣", "kind": "夜市口"},
    {"name": "Ximending 東 神社/廟宇", "zh": "西門町東方神社/廟宇（示意）", "lat": 25.042, "lon": 121.552, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Ximending 西 公園", "zh": "西門町西方公園（示意）", "lat": 25.042, "lon": 121.462, "country": "台灣", "kind": "公園"},
    {"name": "Ximending 東北 港灣", "zh": "西門町東北方港灣（示意）", "lat": 25.074, "lon": 121.539, "country": "台灣", "kind": "港灣"},
    {"name": "Ximending 西南 觀景台", "zh": "西門町西南方觀景台（示意）", "lat": 25.01, "lon": 121.475, "country": "台灣", "kind": "觀景台"},
    {"name": "Ximending 東南 步道入口", "zh": "西門町東南方步道入口（示意）", "lat": 25.01, "lon": 121.539, "country": "台灣", "kind": "步道入口"},
    {"name": "Ximending 西北 燈塔", "zh": "西門町西北方燈塔（示意）", "lat": 25.074, "lon": 121.475, "country": "台灣", "kind": "燈塔"},
    {"name": "Taipei 101 北 夜市口", "zh": "台北101北方夜市口（示意）", "lat": 25.079, "lon": 121.564, "country": "台灣", "kind": "夜市口"},
    {"name": "Taipei 101 南 神社/廟宇", "zh": "台北101南方神社/廟宇（示意）", "lat": 24.989, "lon": 121.564, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Taipei 101 東 公園", "zh": "台北101東方公園（示意）", "lat": 25.034, "lon": 121.609, "country": "台灣", "kind": "公園"},
    {"name": "Taipei 101 西 港灣", "zh": "台北101西方港灣（示意）", "lat": 25.034, "lon": 121.519, "country": "台灣", "kind": "港灣"},
    {"name": "Taipei 101 東北 觀景台", "zh": "台北101東北方觀景台（示意）", "lat": 25.066, "lon": 121.596, "country": "台灣", "kind": "觀景台"},
    {"name": "Taipei 101 西南 步道入口", "zh": "台北101西南方步道入口（示意）", "lat": 25.002, "lon": 121.532, "country": "台灣", "kind": "步道入口"},
    {"name": "Taipei 101 東南 燈塔", "zh": "台北101東南方燈塔（示意）", "lat": 25.002, "lon": 121.596, "country": "台灣", "kind": "燈塔"},
    {"name": "Taipei 101 西北 漁港", "zh": "台北101西北方漁港（示意）", "lat": 25.066, "lon": 121.532, "country": "台灣", "kind": "漁港"},
    {"name": "Yushan 北 神社/廟宇", "zh": "玉山北方神社/廟宇（示意）", "lat": 23.515, "lon": 120.957, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Yushan 南 公園", "zh": "玉山南方公園（示意）", "lat": 23.425, "lon": 120.957, "country": "台灣", "kind": "公園"},
    {"name": "Yushan 東 港灣", "zh": "玉山東方港灣（示意）", "lat": 23.47, "lon": 121.002, "country": "台灣", "kind": "港灣"},
    {"name": "Yushan 西 觀景台", "zh": "玉山西方觀景台（示意）", "lat": 23.47, "lon": 120.912, "country": "台灣", "kind": "觀景台"},
    {"name": "Yushan 東北 步道入口", "zh": "玉山東北方步道入口（示意）", "lat": 23.502, "lon": 120.989, "country": "台灣", "kind": "步道入口"},
    {"name": "Yushan 西南 燈塔", "zh": "玉山西南方燈塔（示意）", "lat": 23.438, "lon": 120.925, "country": "台灣", "kind": "燈塔"},
    {"name": "Yushan 東南 漁港", "zh": "玉山東南方漁港（示意）", "lat": 23.438, "lon": 120.989, "country": "台灣", "kind": "漁港"},
    {"name": "Yushan 西北 老街", "zh": "玉山西北方老街（示意）", "lat": 23.502, "lon": 120.925, "country": "台灣", "kind": "老街"},
    {"name": "Tokyo 北 公園", "zh": "東京北方公園（示意）", "lat": 35.721, "lon": 139.65, "country": "台灣", "kind": "公園"},
    {"name": "Tokyo 南 港灣", "zh": "東京南方港灣（示意）", "lat": 35.631, "lon": 139.65, "country": "台灣", "kind": "港灣"},
    {"name": "Tokyo 東 觀景台", "zh": "東京東方觀景台（示意）", "lat": 35.676, "lon": 139.695, "country": "台灣", "kind": "觀景台"},
    {"name": "Tokyo 西 步道入口", "zh": "東京西方步道入口（示意）", "lat": 35.676, "lon": 139.605, "country": "台灣", "kind": "步道入口"},
    {"name": "Tokyo 東北 燈塔", "zh": "東京東北方燈塔（示意）", "lat": 35.708, "lon": 139.682, "country": "台灣", "kind": "燈塔"},
    {"name": "Tokyo 西南 漁港", "zh": "東京西南方漁港（示意）", "lat": 35.644, "lon": 139.618, "country": "台灣", "kind": "漁港"},
    {"name": "Tokyo 東南 老街", "zh": "東京東南方老街（示意）", "lat": 35.644, "lon": 139.682, "country": "台灣", "kind": "老街"},
    {"name": "Tokyo 西北 瀑布", "zh": "東京西北方瀑布（示意）", "lat": 35.708, "lon": 139.618, "country": "台灣", "kind": "瀑布"},
    {"name": "Osaka 北 港灣", "zh": "大阪北方港灣（示意）", "lat": 34.738, "lon": 135.502, "country": "台灣", "kind": "港灣"},
    {"name": "Osaka 南 觀景台", "zh": "大阪南方觀景台（示意）", "lat": 34.648, "lon": 135.502, "country": "台灣", "kind": "觀景台"},
    {"name": "Osaka 東 步道入口", "zh": "大阪東方步道入口（示意）", "lat": 34.693, "lon": 135.547, "country": "台灣", "kind": "步道入口"},
    {"name": "Osaka 西 燈塔", "zh": "大阪西方燈塔（示意）", "lat": 34.693, "lon": 135.457, "country": "台灣", "kind": "燈塔"},
    {"name": "Osaka 東北 漁港", "zh": "大阪東北方漁港（示意）", "lat": 34.725, "lon": 135.534, "country": "台灣", "kind": "漁港"},
    {"name": "Osaka 西南 老街", "zh": "大阪西南方老街（示意）", "lat": 34.661, "lon": 135.47, "country": "台灣", "kind": "老街"},
    {"name": "Osaka 東南 瀑布", "zh": "大阪東南方瀑布（示意）", "lat": 34.661, "lon": 135.534, "country": "台灣", "kind": "瀑布"},
    {"name": "Osaka 西北 溫泉", "zh": "大阪西北方溫泉（示意）", "lat": 34.725, "lon": 135.47, "country": "台灣", "kind": "溫泉"},
    {"name": "Kyoto 北 觀景台", "zh": "京都北方觀景台（示意）", "lat": 35.056, "lon": 135.768, "country": "台灣", "kind": "觀景台"},
    {"name": "Kyoto 南 步道入口", "zh": "京都南方步道入口（示意）", "lat": 34.966, "lon": 135.768, "country": "台灣", "kind": "步道入口"},
    {"name": "Kyoto 東 燈塔", "zh": "京都東方燈塔（示意）", "lat": 35.011, "lon": 135.813, "country": "台灣", "kind": "燈塔"},
    {"name": "Kyoto 西 漁港", "zh": "京都西方漁港（示意）", "lat": 35.011, "lon": 135.723, "country": "台灣", "kind": "漁港"},
    {"name": "Kyoto 東北 老街", "zh": "京都東北方老街（示意）", "lat": 35.043, "lon": 135.8, "country": "台灣", "kind": "老街"},
    {"name": "Kyoto 西南 瀑布", "zh": "京都西南方瀑布（示意）", "lat": 34.979, "lon": 135.736, "country": "台灣", "kind": "瀑布"},
    {"name": "Kyoto 東南 溫泉", "zh": "京都東南方溫泉（示意）", "lat": 34.979, "lon": 135.8, "country": "台灣", "kind": "溫泉"},
    {"name": "Kyoto 西北 海灘", "zh": "京都西北方海灘（示意）", "lat": 35.043, "lon": 135.736, "country": "台灣", "kind": "海灘"},
    {"name": "Nagoya 北 步道入口", "zh": "名古屋北方步道入口（示意）", "lat": 35.226, "lon": 136.906, "country": "台灣", "kind": "步道入口"},
    {"name": "Nagoya 南 燈塔", "zh": "名古屋南方燈塔（示意）", "lat": 35.136, "lon": 136.906, "country": "台灣", "kind": "燈塔"},
    {"name": "Nagoya 東 漁港", "zh": "名古屋東方漁港（示意）", "lat": 35.181, "lon": 136.951, "country": "台灣", "kind": "漁港"},
    {"name": "Nagoya 西 老街", "zh": "名古屋西方老街（示意）", "lat": 35.181, "lon": 136.861, "country": "台灣", "kind": "老街"},
    {"name": "Nagoya 東北 瀑布", "zh": "名古屋東北方瀑布（示意）", "lat": 35.213, "lon": 136.938, "country": "台灣", "kind": "瀑布"},
    {"name": "Nagoya 西南 溫泉", "zh": "名古屋西南方溫泉（示意）", "lat": 35.149, "lon": 136.874, "country": "台灣", "kind": "溫泉"},
    {"name": "Nagoya 東南 海灘", "zh": "名古屋東南方海灘（示意）", "lat": 35.149, "lon": 136.938, "country": "台灣", "kind": "海灘"},
    {"name": "Nagoya 西北 山頂", "zh": "名古屋西北方山頂（示意）", "lat": 35.213, "lon": 136.874, "country": "台灣", "kind": "山頂"},
    {"name": "Sapporo 北 燈塔", "zh": "札幌北方燈塔（示意）", "lat": 43.107, "lon": 141.354, "country": "台灣", "kind": "燈塔"},
    {"name": "Sapporo 南 漁港", "zh": "札幌南方漁港（示意）", "lat": 43.017, "lon": 141.354, "country": "台灣", "kind": "漁港"},
    {"name": "Sapporo 東 老街", "zh": "札幌東方老街（示意）", "lat": 43.062, "lon": 141.399, "country": "台灣", "kind": "老街"},
    {"name": "Sapporo 西 瀑布", "zh": "札幌西方瀑布（示意）", "lat": 43.062, "lon": 141.309, "country": "台灣", "kind": "瀑布"},
    {"name": "Sapporo 東北 溫泉", "zh": "札幌東北方溫泉（示意）", "lat": 43.094, "lon": 141.386, "country": "台灣", "kind": "溫泉"},
    {"name": "Sapporo 西南 海灘", "zh": "札幌西南方海灘（示意）", "lat": 43.03, "lon": 141.322, "country": "台灣", "kind": "海灘"},
    {"name": "Sapporo 東南 山頂", "zh": "札幌東南方山頂（示意）", "lat": 43.03, "lon": 141.386, "country": "台灣", "kind": "山頂"},
    {"name": "Sapporo 西北 湖畔", "zh": "札幌西北方湖畔（示意）", "lat": 43.094, "lon": 141.322, "country": "台灣", "kind": "湖畔"},
    {"name": "Fukuoka 北 漁港", "zh": "福岡北方漁港（示意）", "lat": 33.635, "lon": 130.401, "country": "台灣", "kind": "漁港"},
    {"name": "Fukuoka 南 老街", "zh": "福岡南方老街（示意）", "lat": 33.545, "lon": 130.401, "country": "台灣", "kind": "老街"},
    {"name": "Fukuoka 東 瀑布", "zh": "福岡東方瀑布（示意）", "lat": 33.59, "lon": 130.446, "country": "台灣", "kind": "瀑布"},
    {"name": "Fukuoka 西 溫泉", "zh": "福岡西方溫泉（示意）", "lat": 33.59, "lon": 130.356, "country": "台灣", "kind": "溫泉"},
    {"name": "Fukuoka 東北 海灘", "zh": "福岡東北方海灘（示意）", "lat": 33.622, "lon": 130.433, "country": "台灣", "kind": "海灘"},
    {"name": "Fukuoka 西南 山頂", "zh": "福岡西南方山頂（示意）", "lat": 33.558, "lon": 130.369, "country": "台灣", "kind": "山頂"},
    {"name": "Fukuoka 東南 湖畔", "zh": "福岡東南方湖畔（示意）", "lat": 33.558, "lon": 130.433, "country": "台灣", "kind": "湖畔"},
    {"name": "Fukuoka 西北 橋頭", "zh": "福岡西北方橋頭（示意）", "lat": 33.622, "lon": 130.369, "country": "台灣", "kind": "橋頭"},
    {"name": "Okinawa 北 老街", "zh": "沖繩北方老街（示意）", "lat": 26.257, "lon": 127.68, "country": "台灣", "kind": "老街"},
    {"name": "Okinawa 南 瀑布", "zh": "沖繩南方瀑布（示意）", "lat": 26.167, "lon": 127.68, "country": "台灣", "kind": "瀑布"},
    {"name": "Okinawa 東 溫泉", "zh": "沖繩東方溫泉（示意）", "lat": 26.212, "lon": 127.725, "country": "台灣", "kind": "溫泉"},
    {"name": "Okinawa 西 海灘", "zh": "沖繩西方海灘（示意）", "lat": 26.212, "lon": 127.635, "country": "台灣", "kind": "海灘"},
    {"name": "Okinawa 東北 山頂", "zh": "沖繩東北方山頂（示意）", "lat": 26.244, "lon": 127.712, "country": "台灣", "kind": "山頂"},
    {"name": "Okinawa 西南 湖畔", "zh": "沖繩西南方湖畔（示意）", "lat": 26.18, "lon": 127.648, "country": "台灣", "kind": "湖畔"},
    {"name": "Okinawa 東南 橋頭", "zh": "沖繩東南方橋頭（示意）", "lat": 26.18, "lon": 127.712, "country": "台灣", "kind": "橋頭"},
    {"name": "Okinawa 西北 車站前", "zh": "沖繩西北方車站前（示意）", "lat": 26.244, "lon": 127.648, "country": "台灣", "kind": "車站前"},
    {"name": "Seoul 北 瀑布", "zh": "首爾北方瀑布（示意）", "lat": 37.611, "lon": 126.977, "country": "台灣", "kind": "瀑布"},
    {"name": "Seoul 南 溫泉", "zh": "首爾南方溫泉（示意）", "lat": 37.521, "lon": 126.977, "country": "台灣", "kind": "溫泉"},
    {"name": "Seoul 東 海灘", "zh": "首爾東方海灘（示意）", "lat": 37.566, "lon": 127.022, "country": "台灣", "kind": "海灘"},
    {"name": "Seoul 西 山頂", "zh": "首爾西方山頂（示意）", "lat": 37.566, "lon": 126.932, "country": "台灣", "kind": "山頂"},
    {"name": "Seoul 東北 湖畔", "zh": "首爾東北方湖畔（示意）", "lat": 37.598, "lon": 127.009, "country": "台灣", "kind": "湖畔"},
    {"name": "Seoul 西南 橋頭", "zh": "首爾西南方橋頭（示意）", "lat": 37.534, "lon": 126.945, "country": "台灣", "kind": "橋頭"},
    {"name": "Seoul 東南 車站前", "zh": "首爾東南方車站前（示意）", "lat": 37.534, "lon": 127.009, "country": "台灣", "kind": "車站前"},
    {"name": "Seoul 西北 夜市口", "zh": "首爾西北方夜市口（示意）", "lat": 37.598, "lon": 126.945, "country": "台灣", "kind": "夜市口"},
    {"name": "Busan 北 溫泉", "zh": "釜山北方溫泉（示意）", "lat": 35.224, "lon": 129.075, "country": "台灣", "kind": "溫泉"},
    {"name": "Busan 南 海灘", "zh": "釜山南方海灘（示意）", "lat": 35.134, "lon": 129.075, "country": "台灣", "kind": "海灘"},
    {"name": "Busan 東 山頂", "zh": "釜山東方山頂（示意）", "lat": 35.179, "lon": 129.12, "country": "台灣", "kind": "山頂"},
    {"name": "Busan 西 湖畔", "zh": "釜山西方湖畔（示意）", "lat": 35.179, "lon": 129.03, "country": "台灣", "kind": "湖畔"},
    {"name": "Busan 東北 橋頭", "zh": "釜山東北方橋頭（示意）", "lat": 35.211, "lon": 129.107, "country": "台灣", "kind": "橋頭"},
    {"name": "Busan 西南 車站前", "zh": "釜山西南方車站前（示意）", "lat": 35.147, "lon": 129.043, "country": "台灣", "kind": "車站前"},
    {"name": "Busan 東南 夜市口", "zh": "釜山東南方夜市口（示意）", "lat": 35.147, "lon": 129.107, "country": "台灣", "kind": "夜市口"},
    {"name": "Busan 西北 神社/廟宇", "zh": "釜山西北方神社/廟宇（示意）", "lat": 35.211, "lon": 129.043, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Beijing 北 海灘", "zh": "北京北方海灘（示意）", "lat": 39.949, "lon": 116.407, "country": "台灣", "kind": "海灘"},
    {"name": "Beijing 南 山頂", "zh": "北京南方山頂（示意）", "lat": 39.859, "lon": 116.407, "country": "台灣", "kind": "山頂"},
    {"name": "Beijing 東 湖畔", "zh": "北京東方湖畔（示意）", "lat": 39.904, "lon": 116.452, "country": "台灣", "kind": "湖畔"},
    {"name": "Beijing 西 橋頭", "zh": "北京西方橋頭（示意）", "lat": 39.904, "lon": 116.362, "country": "台灣", "kind": "橋頭"},
    {"name": "Beijing 東北 車站前", "zh": "北京東北方車站前（示意）", "lat": 39.936, "lon": 116.439, "country": "台灣", "kind": "車站前"},
    {"name": "Beijing 西南 夜市口", "zh": "北京西南方夜市口（示意）", "lat": 39.872, "lon": 116.375, "country": "台灣", "kind": "夜市口"},
    {"name": "Beijing 東南 神社/廟宇", "zh": "北京東南方神社/廟宇（示意）", "lat": 39.872, "lon": 116.439, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Beijing 西北 公園", "zh": "北京西北方公園（示意）", "lat": 39.936, "lon": 116.375, "country": "台灣", "kind": "公園"},
    {"name": "Shanghai 北 山頂", "zh": "上海北方山頂（示意）", "lat": 31.275, "lon": 121.473, "country": "台灣", "kind": "山頂"},
    {"name": "Shanghai 南 湖畔", "zh": "上海南方湖畔（示意）", "lat": 31.185, "lon": 121.473, "country": "台灣", "kind": "湖畔"},
    {"name": "Shanghai 東 橋頭", "zh": "上海東方橋頭（示意）", "lat": 31.23, "lon": 121.518, "country": "台灣", "kind": "橋頭"},
    {"name": "Shanghai 西 車站前", "zh": "上海西方車站前（示意）", "lat": 31.23, "lon": 121.428, "country": "台灣", "kind": "車站前"},
    {"name": "Shanghai 東北 夜市口", "zh": "上海東北方夜市口（示意）", "lat": 31.262, "lon": 121.505, "country": "台灣", "kind": "夜市口"},
    {"name": "Shanghai 西南 神社/廟宇", "zh": "上海西南方神社/廟宇（示意）", "lat": 31.198, "lon": 121.441, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Shanghai 東南 公園", "zh": "上海東南方公園（示意）", "lat": 31.198, "lon": 121.505, "country": "台灣", "kind": "公園"},
    {"name": "Shanghai 西北 港灣", "zh": "上海西北方港灣（示意）", "lat": 31.262, "lon": 121.441, "country": "台灣", "kind": "港灣"},
    {"name": "Hong Kong 北 湖畔", "zh": "香港北方湖畔（示意）", "lat": 22.364, "lon": 114.169, "country": "台灣", "kind": "湖畔"},
    {"name": "Hong Kong 南 橋頭", "zh": "香港南方橋頭（示意）", "lat": 22.274, "lon": 114.169, "country": "台灣", "kind": "橋頭"},
    {"name": "Hong Kong 東 車站前", "zh": "香港東方車站前（示意）", "lat": 22.319, "lon": 114.214, "country": "台灣", "kind": "車站前"},
    {"name": "Hong Kong 西 夜市口", "zh": "香港西方夜市口（示意）", "lat": 22.319, "lon": 114.124, "country": "台灣", "kind": "夜市口"},
    {"name": "Hong Kong 東北 神社/廟宇", "zh": "香港東北方神社/廟宇（示意）", "lat": 22.351, "lon": 114.201, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Hong Kong 西南 公園", "zh": "香港西南方公園（示意）", "lat": 22.287, "lon": 114.137, "country": "台灣", "kind": "公園"},
    {"name": "Hong Kong 東南 港灣", "zh": "香港東南方港灣（示意）", "lat": 22.287, "lon": 114.201, "country": "台灣", "kind": "港灣"},
    {"name": "Hong Kong 西北 觀景台", "zh": "香港西北方觀景台（示意）", "lat": 22.351, "lon": 114.137, "country": "台灣", "kind": "觀景台"},
    {"name": "Macau 北 橋頭", "zh": "澳門北方橋頭（示意）", "lat": 22.243, "lon": 113.543, "country": "台灣", "kind": "橋頭"},
    {"name": "Macau 南 車站前", "zh": "澳門南方車站前（示意）", "lat": 22.153, "lon": 113.543, "country": "台灣", "kind": "車站前"},
    {"name": "Macau 東 夜市口", "zh": "澳門東方夜市口（示意）", "lat": 22.198, "lon": 113.588, "country": "台灣", "kind": "夜市口"},
    {"name": "Macau 西 神社/廟宇", "zh": "澳門西方神社/廟宇（示意）", "lat": 22.198, "lon": 113.498, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Macau 東北 公園", "zh": "澳門東北方公園（示意）", "lat": 22.23, "lon": 113.575, "country": "台灣", "kind": "公園"},
    {"name": "Macau 西南 港灣", "zh": "澳門西南方港灣（示意）", "lat": 22.166, "lon": 113.511, "country": "台灣", "kind": "港灣"},
    {"name": "Macau 東南 觀景台", "zh": "澳門東南方觀景台（示意）", "lat": 22.166, "lon": 113.575, "country": "台灣", "kind": "觀景台"},
    {"name": "Macau 西北 步道入口", "zh": "澳門西北方步道入口（示意）", "lat": 22.23, "lon": 113.511, "country": "台灣", "kind": "步道入口"},
    {"name": "Guangzhou 北 車站前", "zh": "廣州北方車站前（示意）", "lat": 23.174, "lon": 113.264, "country": "台灣", "kind": "車站前"},
    {"name": "Guangzhou 南 夜市口", "zh": "廣州南方夜市口（示意）", "lat": 23.084, "lon": 113.264, "country": "台灣", "kind": "夜市口"},
    {"name": "Guangzhou 東 神社/廟宇", "zh": "廣州東方神社/廟宇（示意）", "lat": 23.129, "lon": 113.309, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Guangzhou 西 公園", "zh": "廣州西方公園（示意）", "lat": 23.129, "lon": 113.219, "country": "台灣", "kind": "公園"},
    {"name": "Guangzhou 東北 港灣", "zh": "廣州東北方港灣（示意）", "lat": 23.161, "lon": 113.296, "country": "台灣", "kind": "港灣"},
    {"name": "Guangzhou 西南 觀景台", "zh": "廣州西南方觀景台（示意）", "lat": 23.097, "lon": 113.232, "country": "台灣", "kind": "觀景台"},
    {"name": "Guangzhou 東南 步道入口", "zh": "廣州東南方步道入口（示意）", "lat": 23.097, "lon": 113.296, "country": "台灣", "kind": "步道入口"},
    {"name": "Guangzhou 西北 燈塔", "zh": "廣州西北方燈塔（示意）", "lat": 23.161, "lon": 113.232, "country": "台灣", "kind": "燈塔"},
    {"name": "Shenzhen 北 夜市口", "zh": "深圳北方夜市口（示意）", "lat": 22.588, "lon": 114.057, "country": "台灣", "kind": "夜市口"},
    {"name": "Shenzhen 南 神社/廟宇", "zh": "深圳南方神社/廟宇（示意）", "lat": 22.498, "lon": 114.057, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Shenzhen 東 公園", "zh": "深圳東方公園（示意）", "lat": 22.543, "lon": 114.102, "country": "台灣", "kind": "公園"},
    {"name": "Shenzhen 西 港灣", "zh": "深圳西方港灣（示意）", "lat": 22.543, "lon": 114.012, "country": "台灣", "kind": "港灣"},
    {"name": "Shenzhen 東北 觀景台", "zh": "深圳東北方觀景台（示意）", "lat": 22.575, "lon": 114.089, "country": "台灣", "kind": "觀景台"},
    {"name": "Shenzhen 西南 步道入口", "zh": "深圳西南方步道入口（示意）", "lat": 22.511, "lon": 114.025, "country": "台灣", "kind": "步道入口"},
    {"name": "Shenzhen 東南 燈塔", "zh": "深圳東南方燈塔（示意）", "lat": 22.511, "lon": 114.089, "country": "台灣", "kind": "燈塔"},
    {"name": "Shenzhen 西北 漁港", "zh": "深圳西北方漁港（示意）", "lat": 22.575, "lon": 114.025, "country": "台灣", "kind": "漁港"},
    {"name": "Xiamen 北 神社/廟宇", "zh": "廈門北方神社/廟宇（示意）", "lat": 24.524, "lon": 118.089, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Xiamen 南 公園", "zh": "廈門南方公園（示意）", "lat": 24.434, "lon": 118.089, "country": "台灣", "kind": "公園"},
    {"name": "Xiamen 東 港灣", "zh": "廈門東方港灣（示意）", "lat": 24.479, "lon": 118.134, "country": "台灣", "kind": "港灣"},
    {"name": "Xiamen 西 觀景台", "zh": "廈門西方觀景台（示意）", "lat": 24.479, "lon": 118.044, "country": "台灣", "kind": "觀景台"},
    {"name": "Xiamen 東北 步道入口", "zh": "廈門東北方步道入口（示意）", "lat": 24.511, "lon": 118.121, "country": "台灣", "kind": "步道入口"},
    {"name": "Xiamen 西南 燈塔", "zh": "廈門西南方燈塔（示意）", "lat": 24.447, "lon": 118.057, "country": "台灣", "kind": "燈塔"},
    {"name": "Xiamen 東南 漁港", "zh": "廈門東南方漁港（示意）", "lat": 24.447, "lon": 118.121, "country": "台灣", "kind": "漁港"},
    {"name": "Xiamen 西北 老街", "zh": "廈門西北方老街（示意）", "lat": 24.511, "lon": 118.057, "country": "台灣", "kind": "老街"},
    {"name": "Chengdu 北 公園", "zh": "成都北方公園（示意）", "lat": 30.617, "lon": 104.066, "country": "台灣", "kind": "公園"},
    {"name": "Chengdu 南 港灣", "zh": "成都南方港灣（示意）", "lat": 30.527, "lon": 104.066, "country": "台灣", "kind": "港灣"},
    {"name": "Chengdu 東 觀景台", "zh": "成都東方觀景台（示意）", "lat": 30.572, "lon": 104.111, "country": "台灣", "kind": "觀景台"},
    {"name": "Chengdu 西 步道入口", "zh": "成都西方步道入口（示意）", "lat": 30.572, "lon": 104.021, "country": "台灣", "kind": "步道入口"},
    {"name": "Chengdu 東北 燈塔", "zh": "成都東北方燈塔（示意）", "lat": 30.604, "lon": 104.098, "country": "台灣", "kind": "燈塔"},
    {"name": "Chengdu 西南 漁港", "zh": "成都西南方漁港（示意）", "lat": 30.54, "lon": 104.034, "country": "台灣", "kind": "漁港"},
    {"name": "Chengdu 東南 老街", "zh": "成都東南方老街（示意）", "lat": 30.54, "lon": 104.098, "country": "台灣", "kind": "老街"},
    {"name": "Chengdu 西北 瀑布", "zh": "成都西北方瀑布（示意）", "lat": 30.604, "lon": 104.034, "country": "台灣", "kind": "瀑布"},
    {"name": "Xian 北 港灣", "zh": "西安北方港灣（示意）", "lat": 34.386, "lon": 108.939, "country": "台灣", "kind": "港灣"},
    {"name": "Xian 南 觀景台", "zh": "西安南方觀景台（示意）", "lat": 34.296, "lon": 108.939, "country": "台灣", "kind": "觀景台"},
    {"name": "Xian 東 步道入口", "zh": "西安東方步道入口（示意）", "lat": 34.341, "lon": 108.984, "country": "台灣", "kind": "步道入口"},
    {"name": "Xian 西 燈塔", "zh": "西安西方燈塔（示意）", "lat": 34.341, "lon": 108.894, "country": "台灣", "kind": "燈塔"},
    {"name": "Xian 東北 漁港", "zh": "西安東北方漁港（示意）", "lat": 34.373, "lon": 108.971, "country": "台灣", "kind": "漁港"},
    {"name": "Xian 西南 老街", "zh": "西安西南方老街（示意）", "lat": 34.309, "lon": 108.907, "country": "台灣", "kind": "老街"},
    {"name": "Xian 東南 瀑布", "zh": "西安東南方瀑布（示意）", "lat": 34.309, "lon": 108.971, "country": "台灣", "kind": "瀑布"},
    {"name": "Xian 西北 溫泉", "zh": "西安西北方溫泉（示意）", "lat": 34.373, "lon": 108.907, "country": "台灣", "kind": "溫泉"},
    {"name": "Hangzhou 北 觀景台", "zh": "杭州北方觀景台（示意）", "lat": 30.319, "lon": 120.155, "country": "台灣", "kind": "觀景台"},
    {"name": "Hangzhou 南 步道入口", "zh": "杭州南方步道入口（示意）", "lat": 30.229, "lon": 120.155, "country": "台灣", "kind": "步道入口"},
    {"name": "Hangzhou 東 燈塔", "zh": "杭州東方燈塔（示意）", "lat": 30.274, "lon": 120.2, "country": "台灣", "kind": "燈塔"},
    {"name": "Hangzhou 西 漁港", "zh": "杭州西方漁港（示意）", "lat": 30.274, "lon": 120.11, "country": "台灣", "kind": "漁港"},
    {"name": "Hangzhou 東北 老街", "zh": "杭州東北方老街（示意）", "lat": 30.306, "lon": 120.187, "country": "台灣", "kind": "老街"},
    {"name": "Hangzhou 西南 瀑布", "zh": "杭州西南方瀑布（示意）", "lat": 30.242, "lon": 120.123, "country": "台灣", "kind": "瀑布"},
    {"name": "Hangzhou 東南 溫泉", "zh": "杭州東南方溫泉（示意）", "lat": 30.242, "lon": 120.187, "country": "台灣", "kind": "溫泉"},
    {"name": "Hangzhou 西北 海灘", "zh": "杭州西北方海灘（示意）", "lat": 30.306, "lon": 120.123, "country": "台灣", "kind": "海灘"},
    {"name": "Nanjing 北 步道入口", "zh": "南京北方步道入口（示意）", "lat": 32.105, "lon": 118.796, "country": "台灣", "kind": "步道入口"},
    {"name": "Nanjing 南 燈塔", "zh": "南京南方燈塔（示意）", "lat": 32.015, "lon": 118.796, "country": "台灣", "kind": "燈塔"},
    {"name": "Nanjing 東 漁港", "zh": "南京東方漁港（示意）", "lat": 32.06, "lon": 118.841, "country": "台灣", "kind": "漁港"},
    {"name": "Nanjing 西 老街", "zh": "南京西方老街（示意）", "lat": 32.06, "lon": 118.751, "country": "台灣", "kind": "老街"},
    {"name": "Nanjing 東北 瀑布", "zh": "南京東北方瀑布（示意）", "lat": 32.092, "lon": 118.828, "country": "台灣", "kind": "瀑布"},
    {"name": "Nanjing 西南 溫泉", "zh": "南京西南方溫泉（示意）", "lat": 32.028, "lon": 118.764, "country": "台灣", "kind": "溫泉"},
    {"name": "Nanjing 東南 海灘", "zh": "南京東南方海灘（示意）", "lat": 32.028, "lon": 118.828, "country": "台灣", "kind": "海灘"},
    {"name": "Nanjing 西北 山頂", "zh": "南京西北方山頂（示意）", "lat": 32.092, "lon": 118.764, "country": "台灣", "kind": "山頂"},
    {"name": "Wuhan 北 燈塔", "zh": "武漢北方燈塔（示意）", "lat": 30.637, "lon": 114.305, "country": "台灣", "kind": "燈塔"},
    {"name": "Wuhan 南 漁港", "zh": "武漢南方漁港（示意）", "lat": 30.547, "lon": 114.305, "country": "台灣", "kind": "漁港"},
    {"name": "Wuhan 東 老街", "zh": "武漢東方老街（示意）", "lat": 30.592, "lon": 114.35, "country": "台灣", "kind": "老街"},
    {"name": "Wuhan 西 瀑布", "zh": "武漢西方瀑布（示意）", "lat": 30.592, "lon": 114.26, "country": "台灣", "kind": "瀑布"},
    {"name": "Wuhan 東北 溫泉", "zh": "武漢東北方溫泉（示意）", "lat": 30.624, "lon": 114.337, "country": "台灣", "kind": "溫泉"},
    {"name": "Wuhan 西南 海灘", "zh": "武漢西南方海灘（示意）", "lat": 30.56, "lon": 114.273, "country": "台灣", "kind": "海灘"},
    {"name": "Wuhan 東南 山頂", "zh": "武漢東南方山頂（示意）", "lat": 30.56, "lon": 114.337, "country": "台灣", "kind": "山頂"},
    {"name": "Wuhan 西北 湖畔", "zh": "武漢西北方湖畔（示意）", "lat": 30.624, "lon": 114.273, "country": "台灣", "kind": "湖畔"},
    {"name": "Chongqing 北 漁港", "zh": "重慶北方漁港（示意）", "lat": 29.608, "lon": 106.551, "country": "台灣", "kind": "漁港"},
    {"name": "Chongqing 南 老街", "zh": "重慶南方老街（示意）", "lat": 29.518, "lon": 106.551, "country": "台灣", "kind": "老街"},
    {"name": "Chongqing 東 瀑布", "zh": "重慶東方瀑布（示意）", "lat": 29.563, "lon": 106.596, "country": "台灣", "kind": "瀑布"},
    {"name": "Chongqing 西 溫泉", "zh": "重慶西方溫泉（示意）", "lat": 29.563, "lon": 106.506, "country": "台灣", "kind": "溫泉"},
    {"name": "Chongqing 東北 海灘", "zh": "重慶東北方海灘（示意）", "lat": 29.595, "lon": 106.583, "country": "台灣", "kind": "海灘"},
    {"name": "Chongqing 西南 山頂", "zh": "重慶西南方山頂（示意）", "lat": 29.531, "lon": 106.519, "country": "台灣", "kind": "山頂"},
    {"name": "Chongqing 東南 湖畔", "zh": "重慶東南方湖畔（示意）", "lat": 29.531, "lon": 106.583, "country": "台灣", "kind": "湖畔"},
    {"name": "Chongqing 西北 橋頭", "zh": "重慶西北方橋頭（示意）", "lat": 29.595, "lon": 106.519, "country": "台灣", "kind": "橋頭"},
    {"name": "Kunming 北 老街", "zh": "昆明北方老街（示意）", "lat": 25.083, "lon": 102.718, "country": "台灣", "kind": "老街"},
    {"name": "Kunming 南 瀑布", "zh": "昆明南方瀑布（示意）", "lat": 24.993, "lon": 102.718, "country": "台灣", "kind": "瀑布"},
    {"name": "Kunming 東 溫泉", "zh": "昆明東方溫泉（示意）", "lat": 25.038, "lon": 102.763, "country": "台灣", "kind": "溫泉"},
    {"name": "Kunming 西 海灘", "zh": "昆明西方海灘（示意）", "lat": 25.038, "lon": 102.673, "country": "台灣", "kind": "海灘"},
    {"name": "Kunming 東北 山頂", "zh": "昆明東北方山頂（示意）", "lat": 25.07, "lon": 102.75, "country": "台灣", "kind": "山頂"},
    {"name": "Kunming 西南 湖畔", "zh": "昆明西南方湖畔（示意）", "lat": 25.006, "lon": 102.686, "country": "台灣", "kind": "湖畔"},
    {"name": "Kunming 東南 橋頭", "zh": "昆明東南方橋頭（示意）", "lat": 25.006, "lon": 102.75, "country": "台灣", "kind": "橋頭"},
    {"name": "Kunming 西北 車站前", "zh": "昆明西北方車站前（示意）", "lat": 25.07, "lon": 102.686, "country": "台灣", "kind": "車站前"},
    {"name": "Lhasa 北 瀑布", "zh": "拉薩北方瀑布（示意）", "lat": 29.697, "lon": 91.172, "country": "台灣", "kind": "瀑布"},
    {"name": "Lhasa 南 溫泉", "zh": "拉薩南方溫泉（示意）", "lat": 29.607, "lon": 91.172, "country": "台灣", "kind": "溫泉"},
    {"name": "Lhasa 東 海灘", "zh": "拉薩東方海灘（示意）", "lat": 29.652, "lon": 91.217, "country": "台灣", "kind": "海灘"},
    {"name": "Lhasa 西 山頂", "zh": "拉薩西方山頂（示意）", "lat": 29.652, "lon": 91.127, "country": "台灣", "kind": "山頂"},
    {"name": "Lhasa 東北 湖畔", "zh": "拉薩東北方湖畔（示意）", "lat": 29.684, "lon": 91.204, "country": "台灣", "kind": "湖畔"},
    {"name": "Lhasa 西南 橋頭", "zh": "拉薩西南方橋頭（示意）", "lat": 29.62, "lon": 91.14, "country": "台灣", "kind": "橋頭"},
    {"name": "Lhasa 東南 車站前", "zh": "拉薩東南方車站前（示意）", "lat": 29.62, "lon": 91.204, "country": "台灣", "kind": "車站前"},
    {"name": "Lhasa 西北 夜市口", "zh": "拉薩西北方夜市口（示意）", "lat": 29.684, "lon": 91.14, "country": "台灣", "kind": "夜市口"},
    {"name": "Urumqi 北 溫泉", "zh": "烏魯木齊北方溫泉（示意）", "lat": 43.87, "lon": 87.616, "country": "台灣", "kind": "溫泉"},
    {"name": "Urumqi 南 海灘", "zh": "烏魯木齊南方海灘（示意）", "lat": 43.78, "lon": 87.616, "country": "台灣", "kind": "海灘"},
    {"name": "Urumqi 東 山頂", "zh": "烏魯木齊東方山頂（示意）", "lat": 43.825, "lon": 87.661, "country": "台灣", "kind": "山頂"},
    {"name": "Urumqi 西 湖畔", "zh": "烏魯木齊西方湖畔（示意）", "lat": 43.825, "lon": 87.571, "country": "台灣", "kind": "湖畔"},
    {"name": "Urumqi 東北 橋頭", "zh": "烏魯木齊東北方橋頭（示意）", "lat": 43.857, "lon": 87.648, "country": "台灣", "kind": "橋頭"},
    {"name": "Urumqi 西南 車站前", "zh": "烏魯木齊西南方車站前（示意）", "lat": 43.793, "lon": 87.584, "country": "台灣", "kind": "車站前"},
    {"name": "Urumqi 東南 夜市口", "zh": "烏魯木齊東南方夜市口（示意）", "lat": 43.793, "lon": 87.648, "country": "台灣", "kind": "夜市口"},
    {"name": "Urumqi 西北 神社/廟宇", "zh": "烏魯木齊西北方神社/廟宇（示意）", "lat": 43.857, "lon": 87.584, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Harbin 北 海灘", "zh": "哈爾濱北方海灘（示意）", "lat": 45.848, "lon": 126.535, "country": "台灣", "kind": "海灘"},
    {"name": "Harbin 南 山頂", "zh": "哈爾濱南方山頂（示意）", "lat": 45.758, "lon": 126.535, "country": "台灣", "kind": "山頂"},
    {"name": "Harbin 東 湖畔", "zh": "哈爾濱東方湖畔（示意）", "lat": 45.803, "lon": 126.58, "country": "台灣", "kind": "湖畔"},
    {"name": "Harbin 西 橋頭", "zh": "哈爾濱西方橋頭（示意）", "lat": 45.803, "lon": 126.49, "country": "台灣", "kind": "橋頭"},
    {"name": "Harbin 東北 車站前", "zh": "哈爾濱東北方車站前（示意）", "lat": 45.835, "lon": 126.567, "country": "台灣", "kind": "車站前"},
    {"name": "Harbin 西南 夜市口", "zh": "哈爾濱西南方夜市口（示意）", "lat": 45.771, "lon": 126.503, "country": "台灣", "kind": "夜市口"},
    {"name": "Harbin 東南 神社/廟宇", "zh": "哈爾濱東南方神社/廟宇（示意）", "lat": 45.771, "lon": 126.567, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Harbin 西北 公園", "zh": "哈爾濱西北方公園（示意）", "lat": 45.835, "lon": 126.503, "country": "台灣", "kind": "公園"},
    {"name": "Bangkok 北 山頂", "zh": "曼谷北方山頂（示意）", "lat": 13.801, "lon": 100.501, "country": "台灣", "kind": "山頂"},
    {"name": "Bangkok 南 湖畔", "zh": "曼谷南方湖畔（示意）", "lat": 13.711, "lon": 100.501, "country": "台灣", "kind": "湖畔"},
    {"name": "Bangkok 東 橋頭", "zh": "曼谷東方橋頭（示意）", "lat": 13.756, "lon": 100.546, "country": "台灣", "kind": "橋頭"},
    {"name": "Bangkok 西 車站前", "zh": "曼谷西方車站前（示意）", "lat": 13.756, "lon": 100.456, "country": "台灣", "kind": "車站前"},
    {"name": "Bangkok 東北 夜市口", "zh": "曼谷東北方夜市口（示意）", "lat": 13.788, "lon": 100.533, "country": "台灣", "kind": "夜市口"},
    {"name": "Bangkok 西南 神社/廟宇", "zh": "曼谷西南方神社/廟宇（示意）", "lat": 13.724, "lon": 100.469, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Bangkok 東南 公園", "zh": "曼谷東南方公園（示意）", "lat": 13.724, "lon": 100.533, "country": "台灣", "kind": "公園"},
    {"name": "Bangkok 西北 港灣", "zh": "曼谷西北方港灣（示意）", "lat": 13.788, "lon": 100.469, "country": "台灣", "kind": "港灣"},
    {"name": "Chiang Mai 北 湖畔", "zh": "清邁北方湖畔（示意）", "lat": 18.833, "lon": 98.985, "country": "台灣", "kind": "湖畔"},
    {"name": "Chiang Mai 南 橋頭", "zh": "清邁南方橋頭（示意）", "lat": 18.743, "lon": 98.985, "country": "台灣", "kind": "橋頭"},
    {"name": "Chiang Mai 東 車站前", "zh": "清邁東方車站前（示意）", "lat": 18.788, "lon": 99.03, "country": "台灣", "kind": "車站前"},
    {"name": "Chiang Mai 西 夜市口", "zh": "清邁西方夜市口（示意）", "lat": 18.788, "lon": 98.94, "country": "台灣", "kind": "夜市口"},
    {"name": "Chiang Mai 東北 神社/廟宇", "zh": "清邁東北方神社/廟宇（示意）", "lat": 18.82, "lon": 99.017, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Chiang Mai 西南 公園", "zh": "清邁西南方公園（示意）", "lat": 18.756, "lon": 98.953, "country": "台灣", "kind": "公園"},
    {"name": "Chiang Mai 東南 港灣", "zh": "清邁東南方港灣（示意）", "lat": 18.756, "lon": 99.017, "country": "台灣", "kind": "港灣"},
    {"name": "Chiang Mai 西北 觀景台", "zh": "清邁西北方觀景台（示意）", "lat": 18.82, "lon": 98.953, "country": "台灣", "kind": "觀景台"},
    {"name": "Phuket 北 橋頭", "zh": "普吉島北方橋頭（示意）", "lat": 7.925, "lon": 98.392, "country": "台灣", "kind": "橋頭"},
    {"name": "Phuket 南 車站前", "zh": "普吉島南方車站前（示意）", "lat": 7.835, "lon": 98.392, "country": "台灣", "kind": "車站前"},
    {"name": "Phuket 東 夜市口", "zh": "普吉島東方夜市口（示意）", "lat": 7.88, "lon": 98.437, "country": "台灣", "kind": "夜市口"},
    {"name": "Phuket 西 神社/廟宇", "zh": "普吉島西方神社/廟宇（示意）", "lat": 7.88, "lon": 98.347, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Phuket 東北 公園", "zh": "普吉島東北方公園（示意）", "lat": 7.912, "lon": 98.424, "country": "台灣", "kind": "公園"},
    {"name": "Phuket 西南 港灣", "zh": "普吉島西南方港灣（示意）", "lat": 7.848, "lon": 98.36, "country": "台灣", "kind": "港灣"},
    {"name": "Phuket 東南 觀景台", "zh": "普吉島東南方觀景台（示意）", "lat": 7.848, "lon": 98.424, "country": "台灣", "kind": "觀景台"},
    {"name": "Phuket 西北 步道入口", "zh": "普吉島西北方步道入口（示意）", "lat": 7.912, "lon": 98.36, "country": "台灣", "kind": "步道入口"},
    {"name": "Singapore 北 車站前", "zh": "新加坡北方車站前（示意）", "lat": 1.397, "lon": 103.819, "country": "台灣", "kind": "車站前"},
    {"name": "Singapore 南 夜市口", "zh": "新加坡南方夜市口（示意）", "lat": 1.307, "lon": 103.819, "country": "台灣", "kind": "夜市口"},
    {"name": "Singapore 東 神社/廟宇", "zh": "新加坡東方神社/廟宇（示意）", "lat": 1.352, "lon": 103.864, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Singapore 西 公園", "zh": "新加坡西方公園（示意）", "lat": 1.352, "lon": 103.774, "country": "台灣", "kind": "公園"},
    {"name": "Singapore 東北 港灣", "zh": "新加坡東北方港灣（示意）", "lat": 1.384, "lon": 103.851, "country": "台灣", "kind": "港灣"},
    {"name": "Singapore 西南 觀景台", "zh": "新加坡西南方觀景台（示意）", "lat": 1.32, "lon": 103.787, "country": "台灣", "kind": "觀景台"},
    {"name": "Singapore 東南 步道入口", "zh": "新加坡東南方步道入口（示意）", "lat": 1.32, "lon": 103.851, "country": "台灣", "kind": "步道入口"},
    {"name": "Singapore 西北 燈塔", "zh": "新加坡西北方燈塔（示意）", "lat": 1.384, "lon": 103.787, "country": "台灣", "kind": "燈塔"},
    {"name": "Kuala Lumpur 北 夜市口", "zh": "吉隆坡北方夜市口（示意）", "lat": 3.184, "lon": 101.686, "country": "台灣", "kind": "夜市口"},
    {"name": "Kuala Lumpur 南 神社/廟宇", "zh": "吉隆坡南方神社/廟宇（示意）", "lat": 3.094, "lon": 101.686, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Kuala Lumpur 東 公園", "zh": "吉隆坡東方公園（示意）", "lat": 3.139, "lon": 101.731, "country": "台灣", "kind": "公園"},
    {"name": "Kuala Lumpur 西 港灣", "zh": "吉隆坡西方港灣（示意）", "lat": 3.139, "lon": 101.641, "country": "台灣", "kind": "港灣"},
    {"name": "Kuala Lumpur 東北 觀景台", "zh": "吉隆坡東北方觀景台（示意）", "lat": 3.171, "lon": 101.718, "country": "台灣", "kind": "觀景台"},
    {"name": "Kuala Lumpur 西南 步道入口", "zh": "吉隆坡西南方步道入口（示意）", "lat": 3.107, "lon": 101.654, "country": "台灣", "kind": "步道入口"},
    {"name": "Kuala Lumpur 東南 燈塔", "zh": "吉隆坡東南方燈塔（示意）", "lat": 3.107, "lon": 101.718, "country": "台灣", "kind": "燈塔"},
    {"name": "Kuala Lumpur 西北 漁港", "zh": "吉隆坡西北方漁港（示意）", "lat": 3.171, "lon": 101.654, "country": "台灣", "kind": "漁港"},
    {"name": "Penang 北 神社/廟宇", "zh": "檳城北方神社/廟宇（示意）", "lat": 5.459, "lon": 100.329, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Penang 南 公園", "zh": "檳城南方公園（示意）", "lat": 5.369, "lon": 100.329, "country": "台灣", "kind": "公園"},
    {"name": "Penang 東 港灣", "zh": "檳城東方港灣（示意）", "lat": 5.414, "lon": 100.374, "country": "台灣", "kind": "港灣"},
    {"name": "Penang 西 觀景台", "zh": "檳城西方觀景台（示意）", "lat": 5.414, "lon": 100.284, "country": "台灣", "kind": "觀景台"},
    {"name": "Penang 東北 步道入口", "zh": "檳城東北方步道入口（示意）", "lat": 5.446, "lon": 100.361, "country": "台灣", "kind": "步道入口"},
    {"name": "Penang 西南 燈塔", "zh": "檳城西南方燈塔（示意）", "lat": 5.382, "lon": 100.297, "country": "台灣", "kind": "燈塔"},
    {"name": "Penang 東南 漁港", "zh": "檳城東南方漁港（示意）", "lat": 5.382, "lon": 100.361, "country": "台灣", "kind": "漁港"},
    {"name": "Penang 西北 老街", "zh": "檳城西北方老街（示意）", "lat": 5.446, "lon": 100.297, "country": "台灣", "kind": "老街"},
    {"name": "Jakarta 北 公園", "zh": "雅加達北方公園（示意）", "lat": -6.163, "lon": 106.845, "country": "台灣", "kind": "公園"},
    {"name": "Jakarta 南 港灣", "zh": "雅加達南方港灣（示意）", "lat": -6.253, "lon": 106.845, "country": "台灣", "kind": "港灣"},
    {"name": "Jakarta 東 觀景台", "zh": "雅加達東方觀景台（示意）", "lat": -6.208, "lon": 106.89, "country": "台灣", "kind": "觀景台"},
    {"name": "Jakarta 西 步道入口", "zh": "雅加達西方步道入口（示意）", "lat": -6.208, "lon": 106.8, "country": "台灣", "kind": "步道入口"},
    {"name": "Jakarta 東北 燈塔", "zh": "雅加達東北方燈塔（示意）", "lat": -6.176, "lon": 106.877, "country": "台灣", "kind": "燈塔"},
    {"name": "Jakarta 西南 漁港", "zh": "雅加達西南方漁港（示意）", "lat": -6.24, "lon": 106.813, "country": "台灣", "kind": "漁港"},
    {"name": "Jakarta 東南 老街", "zh": "雅加達東南方老街（示意）", "lat": -6.24, "lon": 106.877, "country": "台灣", "kind": "老街"},
    {"name": "Jakarta 西北 瀑布", "zh": "雅加達西北方瀑布（示意）", "lat": -6.176, "lon": 106.813, "country": "台灣", "kind": "瀑布"},
    {"name": "Bali 北 港灣", "zh": "峇里島北方港灣（示意）", "lat": -8.364, "lon": 115.188, "country": "台灣", "kind": "港灣"},
    {"name": "Bali 南 觀景台", "zh": "峇里島南方觀景台（示意）", "lat": -8.454, "lon": 115.188, "country": "台灣", "kind": "觀景台"},
    {"name": "Bali 東 步道入口", "zh": "峇里島東方步道入口（示意）", "lat": -8.409, "lon": 115.233, "country": "台灣", "kind": "步道入口"},
    {"name": "Bali 西 燈塔", "zh": "峇里島西方燈塔（示意）", "lat": -8.409, "lon": 115.143, "country": "台灣", "kind": "燈塔"},
    {"name": "Bali 東北 漁港", "zh": "峇里島東北方漁港（示意）", "lat": -8.377, "lon": 115.22, "country": "台灣", "kind": "漁港"},
    {"name": "Bali 西南 老街", "zh": "峇里島西南方老街（示意）", "lat": -8.441, "lon": 115.156, "country": "台灣", "kind": "老街"},
    {"name": "Bali 東南 瀑布", "zh": "峇里島東南方瀑布（示意）", "lat": -8.441, "lon": 115.22, "country": "台灣", "kind": "瀑布"},
    {"name": "Bali 西北 溫泉", "zh": "峇里島西北方溫泉（示意）", "lat": -8.377, "lon": 115.156, "country": "台灣", "kind": "溫泉"},
    {"name": "Manila 北 觀景台", "zh": "馬尼拉北方觀景台（示意）", "lat": 14.644, "lon": 120.984, "country": "台灣", "kind": "觀景台"},
    {"name": "Manila 南 步道入口", "zh": "馬尼拉南方步道入口（示意）", "lat": 14.554, "lon": 120.984, "country": "台灣", "kind": "步道入口"},
    {"name": "Manila 東 燈塔", "zh": "馬尼拉東方燈塔（示意）", "lat": 14.599, "lon": 121.029, "country": "台灣", "kind": "燈塔"},
    {"name": "Manila 西 漁港", "zh": "馬尼拉西方漁港（示意）", "lat": 14.599, "lon": 120.939, "country": "台灣", "kind": "漁港"},
    {"name": "Manila 東北 老街", "zh": "馬尼拉東北方老街（示意）", "lat": 14.631, "lon": 121.016, "country": "台灣", "kind": "老街"},
    {"name": "Manila 西南 瀑布", "zh": "馬尼拉西南方瀑布（示意）", "lat": 14.567, "lon": 120.952, "country": "台灣", "kind": "瀑布"},
    {"name": "Manila 東南 溫泉", "zh": "馬尼拉東南方溫泉（示意）", "lat": 14.567, "lon": 121.016, "country": "台灣", "kind": "溫泉"},
    {"name": "Manila 西北 海灘", "zh": "馬尼拉西北方海灘（示意）", "lat": 14.631, "lon": 120.952, "country": "台灣", "kind": "海灘"},
    {"name": "Cebu 北 步道入口", "zh": "宿霧北方步道入口（示意）", "lat": 10.36, "lon": 123.885, "country": "台灣", "kind": "步道入口"},
    {"name": "Cebu 南 燈塔", "zh": "宿霧南方燈塔（示意）", "lat": 10.27, "lon": 123.885, "country": "台灣", "kind": "燈塔"},
    {"name": "Cebu 東 漁港", "zh": "宿霧東方漁港（示意）", "lat": 10.315, "lon": 123.93, "country": "台灣", "kind": "漁港"},
    {"name": "Cebu 西 老街", "zh": "宿霧西方老街（示意）", "lat": 10.315, "lon": 123.84, "country": "台灣", "kind": "老街"},
    {"name": "Cebu 東北 瀑布", "zh": "宿霧東北方瀑布（示意）", "lat": 10.347, "lon": 123.917, "country": "台灣", "kind": "瀑布"},
    {"name": "Cebu 西南 溫泉", "zh": "宿霧西南方溫泉（示意）", "lat": 10.283, "lon": 123.853, "country": "台灣", "kind": "溫泉"},
    {"name": "Cebu 東南 海灘", "zh": "宿霧東南方海灘（示意）", "lat": 10.283, "lon": 123.917, "country": "台灣", "kind": "海灘"},
    {"name": "Cebu 西北 山頂", "zh": "宿霧西北方山頂（示意）", "lat": 10.347, "lon": 123.853, "country": "台灣", "kind": "山頂"},
    {"name": "Hanoi 北 燈塔", "zh": "河內北方燈塔（示意）", "lat": 21.072, "lon": 105.834, "country": "台灣", "kind": "燈塔"},
    {"name": "Hanoi 南 漁港", "zh": "河內南方漁港（示意）", "lat": 20.982, "lon": 105.834, "country": "台灣", "kind": "漁港"},
    {"name": "Hanoi 東 老街", "zh": "河內東方老街（示意）", "lat": 21.027, "lon": 105.879, "country": "台灣", "kind": "老街"},
    {"name": "Hanoi 西 瀑布", "zh": "河內西方瀑布（示意）", "lat": 21.027, "lon": 105.789, "country": "台灣", "kind": "瀑布"},
    {"name": "Hanoi 東北 溫泉", "zh": "河內東北方溫泉（示意）", "lat": 21.059, "lon": 105.866, "country": "台灣", "kind": "溫泉"},
    {"name": "Hanoi 西南 海灘", "zh": "河內西南方海灘（示意）", "lat": 20.995, "lon": 105.802, "country": "台灣", "kind": "海灘"},
    {"name": "Hanoi 東南 山頂", "zh": "河內東南方山頂（示意）", "lat": 20.995, "lon": 105.866, "country": "台灣", "kind": "山頂"},
    {"name": "Hanoi 西北 湖畔", "zh": "河內西北方湖畔（示意）", "lat": 21.059, "lon": 105.802, "country": "台灣", "kind": "湖畔"},
    {"name": "Ho Chi Minh 北 漁港", "zh": "胡志明市北方漁港（示意）", "lat": 10.868, "lon": 106.629, "country": "台灣", "kind": "漁港"},
    {"name": "Ho Chi Minh 南 老街", "zh": "胡志明市南方老街（示意）", "lat": 10.778, "lon": 106.629, "country": "台灣", "kind": "老街"},
    {"name": "Ho Chi Minh 東 瀑布", "zh": "胡志明市東方瀑布（示意）", "lat": 10.823, "lon": 106.674, "country": "台灣", "kind": "瀑布"},
    {"name": "Ho Chi Minh 西 溫泉", "zh": "胡志明市西方溫泉（示意）", "lat": 10.823, "lon": 106.584, "country": "台灣", "kind": "溫泉"},
    {"name": "Ho Chi Minh 東北 海灘", "zh": "胡志明市東北方海灘（示意）", "lat": 10.855, "lon": 106.661, "country": "台灣", "kind": "海灘"},
    {"name": "Ho Chi Minh 西南 山頂", "zh": "胡志明市西南方山頂（示意）", "lat": 10.791, "lon": 106.597, "country": "台灣", "kind": "山頂"},
    {"name": "Ho Chi Minh 東南 湖畔", "zh": "胡志明市東南方湖畔（示意）", "lat": 10.791, "lon": 106.661, "country": "台灣", "kind": "湖畔"},
    {"name": "Ho Chi Minh 西北 橋頭", "zh": "胡志明市西北方橋頭（示意）", "lat": 10.855, "lon": 106.597, "country": "台灣", "kind": "橋頭"},
    {"name": "Da Nang 北 老街", "zh": "峴港北方老街（示意）", "lat": 16.099, "lon": 108.202, "country": "台灣", "kind": "老街"},
    {"name": "Da Nang 南 瀑布", "zh": "峴港南方瀑布（示意）", "lat": 16.009, "lon": 108.202, "country": "台灣", "kind": "瀑布"},
    {"name": "Da Nang 東 溫泉", "zh": "峴港東方溫泉（示意）", "lat": 16.054, "lon": 108.247, "country": "台灣", "kind": "溫泉"},
    {"name": "Da Nang 西 海灘", "zh": "峴港西方海灘（示意）", "lat": 16.054, "lon": 108.157, "country": "台灣", "kind": "海灘"},
    {"name": "Da Nang 東北 山頂", "zh": "峴港東北方山頂（示意）", "lat": 16.086, "lon": 108.234, "country": "台灣", "kind": "山頂"},
    {"name": "Da Nang 西南 湖畔", "zh": "峴港西南方湖畔（示意）", "lat": 16.022, "lon": 108.17, "country": "台灣", "kind": "湖畔"},
    {"name": "Da Nang 東南 橋頭", "zh": "峴港東南方橋頭（示意）", "lat": 16.022, "lon": 108.234, "country": "台灣", "kind": "橋頭"},
    {"name": "Da Nang 西北 車站前", "zh": "峴港西北方車站前（示意）", "lat": 16.086, "lon": 108.17, "country": "台灣", "kind": "車站前"},
    {"name": "Yangon 北 瀑布", "zh": "仰光北方瀑布（示意）", "lat": 16.885, "lon": 96.173, "country": "台灣", "kind": "瀑布"},
    {"name": "Yangon 南 溫泉", "zh": "仰光南方溫泉（示意）", "lat": 16.795, "lon": 96.173, "country": "台灣", "kind": "溫泉"},
    {"name": "Yangon 東 海灘", "zh": "仰光東方海灘（示意）", "lat": 16.84, "lon": 96.218, "country": "台灣", "kind": "海灘"},
    {"name": "Yangon 西 山頂", "zh": "仰光西方山頂（示意）", "lat": 16.84, "lon": 96.128, "country": "台灣", "kind": "山頂"},
    {"name": "Yangon 東北 湖畔", "zh": "仰光東北方湖畔（示意）", "lat": 16.872, "lon": 96.205, "country": "台灣", "kind": "湖畔"},
    {"name": "Yangon 西南 橋頭", "zh": "仰光西南方橋頭（示意）", "lat": 16.808, "lon": 96.141, "country": "台灣", "kind": "橋頭"},
    {"name": "Yangon 東南 車站前", "zh": "仰光東南方車站前（示意）", "lat": 16.808, "lon": 96.205, "country": "台灣", "kind": "車站前"},
    {"name": "Yangon 西北 夜市口", "zh": "仰光西北方夜市口（示意）", "lat": 16.872, "lon": 96.141, "country": "台灣", "kind": "夜市口"},
    {"name": "Phnom Penh 北 溫泉", "zh": "金邊北方溫泉（示意）", "lat": 11.589, "lon": 104.916, "country": "台灣", "kind": "溫泉"},
    {"name": "Phnom Penh 南 海灘", "zh": "金邊南方海灘（示意）", "lat": 11.499, "lon": 104.916, "country": "台灣", "kind": "海灘"},
    {"name": "Phnom Penh 東 山頂", "zh": "金邊東方山頂（示意）", "lat": 11.544, "lon": 104.961, "country": "台灣", "kind": "山頂"},
    {"name": "Phnom Penh 西 湖畔", "zh": "金邊西方湖畔（示意）", "lat": 11.544, "lon": 104.871, "country": "台灣", "kind": "湖畔"},
    {"name": "Phnom Penh 東北 橋頭", "zh": "金邊東北方橋頭（示意）", "lat": 11.576, "lon": 104.948, "country": "台灣", "kind": "橋頭"},
    {"name": "Phnom Penh 西南 車站前", "zh": "金邊西南方車站前（示意）", "lat": 11.512, "lon": 104.884, "country": "台灣", "kind": "車站前"},
    {"name": "Phnom Penh 東南 夜市口", "zh": "金邊東南方夜市口（示意）", "lat": 11.512, "lon": 104.948, "country": "台灣", "kind": "夜市口"},
    {"name": "Phnom Penh 西北 神社/廟宇", "zh": "金邊西北方神社/廟宇（示意）", "lat": 11.576, "lon": 104.884, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Siem Reap 北 海灘", "zh": "暹粒北方海灘（示意）", "lat": 13.412, "lon": 103.844, "country": "台灣", "kind": "海灘"},
    {"name": "Siem Reap 南 山頂", "zh": "暹粒南方山頂（示意）", "lat": 13.322, "lon": 103.844, "country": "台灣", "kind": "山頂"},
    {"name": "Siem Reap 東 湖畔", "zh": "暹粒東方湖畔（示意）", "lat": 13.367, "lon": 103.889, "country": "台灣", "kind": "湖畔"},
    {"name": "Siem Reap 西 橋頭", "zh": "暹粒西方橋頭（示意）", "lat": 13.367, "lon": 103.799, "country": "台灣", "kind": "橋頭"},
    {"name": "Siem Reap 東北 車站前", "zh": "暹粒東北方車站前（示意）", "lat": 13.399, "lon": 103.876, "country": "台灣", "kind": "車站前"},
    {"name": "Siem Reap 西南 夜市口", "zh": "暹粒西南方夜市口（示意）", "lat": 13.335, "lon": 103.812, "country": "台灣", "kind": "夜市口"},
    {"name": "Siem Reap 東南 神社/廟宇", "zh": "暹粒東南方神社/廟宇（示意）", "lat": 13.335, "lon": 103.876, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Siem Reap 西北 公園", "zh": "暹粒西北方公園（示意）", "lat": 13.399, "lon": 103.812, "country": "台灣", "kind": "公園"},
    {"name": "Vientiane 北 山頂", "zh": "永珍北方山頂（示意）", "lat": 18.02, "lon": 102.633, "country": "台灣", "kind": "山頂"},
    {"name": "Vientiane 南 湖畔", "zh": "永珍南方湖畔（示意）", "lat": 17.93, "lon": 102.633, "country": "台灣", "kind": "湖畔"},
    {"name": "Vientiane 東 橋頭", "zh": "永珍東方橋頭（示意）", "lat": 17.975, "lon": 102.678, "country": "台灣", "kind": "橋頭"},
    {"name": "Vientiane 西 車站前", "zh": "永珍西方車站前（示意）", "lat": 17.975, "lon": 102.588, "country": "台灣", "kind": "車站前"},
    {"name": "Vientiane 東北 夜市口", "zh": "永珍東北方夜市口（示意）", "lat": 18.007, "lon": 102.665, "country": "台灣", "kind": "夜市口"},
    {"name": "Vientiane 西南 神社/廟宇", "zh": "永珍西南方神社/廟宇（示意）", "lat": 17.943, "lon": 102.601, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Vientiane 東南 公園", "zh": "永珍東南方公園（示意）", "lat": 17.943, "lon": 102.665, "country": "台灣", "kind": "公園"},
    {"name": "Vientiane 西北 港灣", "zh": "永珍西北方港灣（示意）", "lat": 18.007, "lon": 102.601, "country": "台灣", "kind": "港灣"},
    {"name": "Delhi 北 湖畔", "zh": "德里北方湖畔（示意）", "lat": 28.749, "lon": 77.102, "country": "台灣", "kind": "湖畔"},
    {"name": "Delhi 南 橋頭", "zh": "德里南方橋頭（示意）", "lat": 28.659, "lon": 77.102, "country": "台灣", "kind": "橋頭"},
    {"name": "Delhi 東 車站前", "zh": "德里東方車站前（示意）", "lat": 28.704, "lon": 77.147, "country": "台灣", "kind": "車站前"},
    {"name": "Delhi 西 夜市口", "zh": "德里西方夜市口（示意）", "lat": 28.704, "lon": 77.057, "country": "台灣", "kind": "夜市口"},
    {"name": "Delhi 東北 神社/廟宇", "zh": "德里東北方神社/廟宇（示意）", "lat": 28.736, "lon": 77.134, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Delhi 西南 公園", "zh": "德里西南方公園（示意）", "lat": 28.672, "lon": 77.07, "country": "台灣", "kind": "公園"},
    {"name": "Delhi 東南 港灣", "zh": "德里東南方港灣（示意）", "lat": 28.672, "lon": 77.134, "country": "台灣", "kind": "港灣"},
    {"name": "Delhi 西北 觀景台", "zh": "德里西北方觀景台（示意）", "lat": 28.736, "lon": 77.07, "country": "台灣", "kind": "觀景台"},
    {"name": "Mumbai 北 橋頭", "zh": "孟買北方橋頭（示意）", "lat": 19.121, "lon": 72.877, "country": "台灣", "kind": "橋頭"},
    {"name": "Mumbai 南 車站前", "zh": "孟買南方車站前（示意）", "lat": 19.031, "lon": 72.877, "country": "台灣", "kind": "車站前"},
    {"name": "Mumbai 東 夜市口", "zh": "孟買東方夜市口（示意）", "lat": 19.076, "lon": 72.922, "country": "台灣", "kind": "夜市口"},
    {"name": "Mumbai 西 神社/廟宇", "zh": "孟買西方神社/廟宇（示意）", "lat": 19.076, "lon": 72.832, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Mumbai 東北 公園", "zh": "孟買東北方公園（示意）", "lat": 19.108, "lon": 72.909, "country": "台灣", "kind": "公園"},
    {"name": "Mumbai 西南 港灣", "zh": "孟買西南方港灣（示意）", "lat": 19.044, "lon": 72.845, "country": "台灣", "kind": "港灣"},
    {"name": "Mumbai 東南 觀景台", "zh": "孟買東南方觀景台（示意）", "lat": 19.044, "lon": 72.909, "country": "台灣", "kind": "觀景台"},
    {"name": "Mumbai 西北 步道入口", "zh": "孟買西北方步道入口（示意）", "lat": 19.108, "lon": 72.845, "country": "台灣", "kind": "步道入口"},
    {"name": "Bangalore 北 車站前", "zh": "班加羅爾北方車站前（示意）", "lat": 13.016, "lon": 77.594, "country": "台灣", "kind": "車站前"},
    {"name": "Bangalore 南 夜市口", "zh": "班加羅爾南方夜市口（示意）", "lat": 12.926, "lon": 77.594, "country": "台灣", "kind": "夜市口"},
    {"name": "Bangalore 東 神社/廟宇", "zh": "班加羅爾東方神社/廟宇（示意）", "lat": 12.971, "lon": 77.639, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Bangalore 西 公園", "zh": "班加羅爾西方公園（示意）", "lat": 12.971, "lon": 77.549, "country": "台灣", "kind": "公園"},
    {"name": "Bangalore 東北 港灣", "zh": "班加羅爾東北方港灣（示意）", "lat": 13.003, "lon": 77.626, "country": "台灣", "kind": "港灣"},
    {"name": "Bangalore 西南 觀景台", "zh": "班加羅爾西南方觀景台（示意）", "lat": 12.939, "lon": 77.562, "country": "台灣", "kind": "觀景台"},
    {"name": "Bangalore 東南 步道入口", "zh": "班加羅爾東南方步道入口（示意）", "lat": 12.939, "lon": 77.626, "country": "台灣", "kind": "步道入口"},
    {"name": "Bangalore 西北 燈塔", "zh": "班加羅爾西北方燈塔（示意）", "lat": 13.003, "lon": 77.562, "country": "台灣", "kind": "燈塔"},
    {"name": "Chennai 北 夜市口", "zh": "清奈北方夜市口（示意）", "lat": 13.127, "lon": 80.27, "country": "台灣", "kind": "夜市口"},
    {"name": "Chennai 南 神社/廟宇", "zh": "清奈南方神社/廟宇（示意）", "lat": 13.037, "lon": 80.27, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Chennai 東 公園", "zh": "清奈東方公園（示意）", "lat": 13.082, "lon": 80.315, "country": "台灣", "kind": "公園"},
    {"name": "Chennai 西 港灣", "zh": "清奈西方港灣（示意）", "lat": 13.082, "lon": 80.225, "country": "台灣", "kind": "港灣"},
    {"name": "Chennai 東北 觀景台", "zh": "清奈東北方觀景台（示意）", "lat": 13.114, "lon": 80.302, "country": "台灣", "kind": "觀景台"},
    {"name": "Chennai 西南 步道入口", "zh": "清奈西南方步道入口（示意）", "lat": 13.05, "lon": 80.238, "country": "台灣", "kind": "步道入口"},
    {"name": "Chennai 東南 燈塔", "zh": "清奈東南方燈塔（示意）", "lat": 13.05, "lon": 80.302, "country": "台灣", "kind": "燈塔"},
    {"name": "Chennai 西北 漁港", "zh": "清奈西北方漁港（示意）", "lat": 13.114, "lon": 80.238, "country": "台灣", "kind": "漁港"},
    {"name": "Kolkata 北 神社/廟宇", "zh": "加爾各答北方神社/廟宇（示意）", "lat": 22.617, "lon": 88.363, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Kolkata 南 公園", "zh": "加爾各答南方公園（示意）", "lat": 22.527, "lon": 88.363, "country": "台灣", "kind": "公園"},
    {"name": "Kolkata 東 港灣", "zh": "加爾各答東方港灣（示意）", "lat": 22.572, "lon": 88.408, "country": "台灣", "kind": "港灣"},
    {"name": "Kolkata 西 觀景台", "zh": "加爾各答西方觀景台（示意）", "lat": 22.572, "lon": 88.318, "country": "台灣", "kind": "觀景台"},
    {"name": "Kolkata 東北 步道入口", "zh": "加爾各答東北方步道入口（示意）", "lat": 22.604, "lon": 88.395, "country": "台灣", "kind": "步道入口"},
    {"name": "Kolkata 西南 燈塔", "zh": "加爾各答西南方燈塔（示意）", "lat": 22.54, "lon": 88.331, "country": "台灣", "kind": "燈塔"},
    {"name": "Kolkata 東南 漁港", "zh": "加爾各答東南方漁港（示意）", "lat": 22.54, "lon": 88.395, "country": "台灣", "kind": "漁港"},
    {"name": "Kolkata 西北 老街", "zh": "加爾各答西北方老街（示意）", "lat": 22.604, "lon": 88.331, "country": "台灣", "kind": "老街"},
    {"name": "Kathmandu 北 公園", "zh": "加德滿都北方公園（示意）", "lat": 27.755, "lon": 85.324, "country": "台灣", "kind": "公園"},
    {"name": "Kathmandu 南 港灣", "zh": "加德滿都南方港灣（示意）", "lat": 27.665, "lon": 85.324, "country": "台灣", "kind": "港灣"},
    {"name": "Kathmandu 東 觀景台", "zh": "加德滿都東方觀景台（示意）", "lat": 27.71, "lon": 85.369, "country": "台灣", "kind": "觀景台"},
    {"name": "Kathmandu 西 步道入口", "zh": "加德滿都西方步道入口（示意）", "lat": 27.71, "lon": 85.279, "country": "台灣", "kind": "步道入口"},
    {"name": "Kathmandu 東北 燈塔", "zh": "加德滿都東北方燈塔（示意）", "lat": 27.742, "lon": 85.356, "country": "台灣", "kind": "燈塔"},
    {"name": "Kathmandu 西南 漁港", "zh": "加德滿都西南方漁港（示意）", "lat": 27.678, "lon": 85.292, "country": "台灣", "kind": "漁港"},
    {"name": "Kathmandu 東南 老街", "zh": "加德滿都東南方老街（示意）", "lat": 27.678, "lon": 85.356, "country": "台灣", "kind": "老街"},
    {"name": "Kathmandu 西北 瀑布", "zh": "加德滿都西北方瀑布（示意）", "lat": 27.742, "lon": 85.292, "country": "台灣", "kind": "瀑布"},
    {"name": "Colombo 北 港灣", "zh": "可倫坡北方港灣（示意）", "lat": 6.972, "lon": 79.861, "country": "台灣", "kind": "港灣"},
    {"name": "Colombo 南 觀景台", "zh": "可倫坡南方觀景台（示意）", "lat": 6.882, "lon": 79.861, "country": "台灣", "kind": "觀景台"},
    {"name": "Colombo 東 步道入口", "zh": "可倫坡東方步道入口（示意）", "lat": 6.927, "lon": 79.906, "country": "台灣", "kind": "步道入口"},
    {"name": "Colombo 西 燈塔", "zh": "可倫坡西方燈塔（示意）", "lat": 6.927, "lon": 79.816, "country": "台灣", "kind": "燈塔"},
    {"name": "Colombo 東北 漁港", "zh": "可倫坡東北方漁港（示意）", "lat": 6.959, "lon": 79.893, "country": "台灣", "kind": "漁港"},
    {"name": "Colombo 西南 老街", "zh": "可倫坡西南方老街（示意）", "lat": 6.895, "lon": 79.829, "country": "台灣", "kind": "老街"},
    {"name": "Colombo 東南 瀑布", "zh": "可倫坡東南方瀑布（示意）", "lat": 6.895, "lon": 79.893, "country": "台灣", "kind": "瀑布"},
    {"name": "Colombo 西北 溫泉", "zh": "可倫坡西北方溫泉（示意）", "lat": 6.959, "lon": 79.829, "country": "台灣", "kind": "溫泉"},
    {"name": "Dhaka 北 觀景台", "zh": "達卡北方觀景台（示意）", "lat": 23.855, "lon": 90.412, "country": "台灣", "kind": "觀景台"},
    {"name": "Dhaka 南 步道入口", "zh": "達卡南方步道入口（示意）", "lat": 23.765, "lon": 90.412, "country": "台灣", "kind": "步道入口"},
    {"name": "Dhaka 東 燈塔", "zh": "達卡東方燈塔（示意）", "lat": 23.81, "lon": 90.457, "country": "台灣", "kind": "燈塔"},
    {"name": "Dhaka 西 漁港", "zh": "達卡西方漁港（示意）", "lat": 23.81, "lon": 90.367, "country": "台灣", "kind": "漁港"},
    {"name": "Dhaka 東北 老街", "zh": "達卡東北方老街（示意）", "lat": 23.842, "lon": 90.444, "country": "台灣", "kind": "老街"},
    {"name": "Dhaka 西南 瀑布", "zh": "達卡西南方瀑布（示意）", "lat": 23.778, "lon": 90.38, "country": "台灣", "kind": "瀑布"},
    {"name": "Dhaka 東南 溫泉", "zh": "達卡東南方溫泉（示意）", "lat": 23.778, "lon": 90.444, "country": "台灣", "kind": "溫泉"},
    {"name": "Dhaka 西北 海灘", "zh": "達卡西北方海灘（示意）", "lat": 23.842, "lon": 90.38, "country": "台灣", "kind": "海灘"},
    {"name": "Karachi 北 步道入口", "zh": "喀拉蚩北方步道入口（示意）", "lat": 24.905, "lon": 67.001, "country": "台灣", "kind": "步道入口"},
    {"name": "Karachi 南 燈塔", "zh": "喀拉蚩南方燈塔（示意）", "lat": 24.815, "lon": 67.001, "country": "台灣", "kind": "燈塔"},
    {"name": "Karachi 東 漁港", "zh": "喀拉蚩東方漁港（示意）", "lat": 24.86, "lon": 67.046, "country": "台灣", "kind": "漁港"},
    {"name": "Karachi 西 老街", "zh": "喀拉蚩西方老街（示意）", "lat": 24.86, "lon": 66.956, "country": "台灣", "kind": "老街"},
    {"name": "Karachi 東北 瀑布", "zh": "喀拉蚩東北方瀑布（示意）", "lat": 24.892, "lon": 67.033, "country": "台灣", "kind": "瀑布"},
    {"name": "Karachi 西南 溫泉", "zh": "喀拉蚩西南方溫泉（示意）", "lat": 24.828, "lon": 66.969, "country": "台灣", "kind": "溫泉"},
    {"name": "Karachi 東南 海灘", "zh": "喀拉蚩東南方海灘（示意）", "lat": 24.828, "lon": 67.033, "country": "台灣", "kind": "海灘"},
    {"name": "Karachi 西北 山頂", "zh": "喀拉蚩西北方山頂（示意）", "lat": 24.892, "lon": 66.969, "country": "台灣", "kind": "山頂"},
    {"name": "Dubai 北 燈塔", "zh": "杜拜北方燈塔（示意）", "lat": 25.249, "lon": 55.27, "country": "台灣", "kind": "燈塔"},
    {"name": "Dubai 南 漁港", "zh": "杜拜南方漁港（示意）", "lat": 25.159, "lon": 55.27, "country": "台灣", "kind": "漁港"},
    {"name": "Dubai 東 老街", "zh": "杜拜東方老街（示意）", "lat": 25.204, "lon": 55.315, "country": "台灣", "kind": "老街"},
    {"name": "Dubai 西 瀑布", "zh": "杜拜西方瀑布（示意）", "lat": 25.204, "lon": 55.225, "country": "台灣", "kind": "瀑布"},
    {"name": "Dubai 東北 溫泉", "zh": "杜拜東北方溫泉（示意）", "lat": 25.236, "lon": 55.302, "country": "台灣", "kind": "溫泉"},
    {"name": "Dubai 西南 海灘", "zh": "杜拜西南方海灘（示意）", "lat": 25.172, "lon": 55.238, "country": "台灣", "kind": "海灘"},
    {"name": "Dubai 東南 山頂", "zh": "杜拜東南方山頂（示意）", "lat": 25.172, "lon": 55.302, "country": "台灣", "kind": "山頂"},
    {"name": "Dubai 西北 湖畔", "zh": "杜拜西北方湖畔（示意）", "lat": 25.236, "lon": 55.238, "country": "台灣", "kind": "湖畔"},
    {"name": "Abu Dhabi 北 漁港", "zh": "阿布達比北方漁港（示意）", "lat": 24.498, "lon": 54.377, "country": "台灣", "kind": "漁港"},
    {"name": "Abu Dhabi 南 老街", "zh": "阿布達比南方老街（示意）", "lat": 24.408, "lon": 54.377, "country": "台灣", "kind": "老街"},
    {"name": "Abu Dhabi 東 瀑布", "zh": "阿布達比東方瀑布（示意）", "lat": 24.453, "lon": 54.422, "country": "台灣", "kind": "瀑布"},
    {"name": "Abu Dhabi 西 溫泉", "zh": "阿布達比西方溫泉（示意）", "lat": 24.453, "lon": 54.332, "country": "台灣", "kind": "溫泉"},
    {"name": "Abu Dhabi 東北 海灘", "zh": "阿布達比東北方海灘（示意）", "lat": 24.485, "lon": 54.409, "country": "台灣", "kind": "海灘"},
    {"name": "Abu Dhabi 西南 山頂", "zh": "阿布達比西南方山頂（示意）", "lat": 24.421, "lon": 54.345, "country": "台灣", "kind": "山頂"},
    {"name": "Abu Dhabi 東南 湖畔", "zh": "阿布達比東南方湖畔（示意）", "lat": 24.421, "lon": 54.409, "country": "台灣", "kind": "湖畔"},
    {"name": "Abu Dhabi 西北 橋頭", "zh": "阿布達比西北方橋頭（示意）", "lat": 24.485, "lon": 54.345, "country": "台灣", "kind": "橋頭"},
    {"name": "Doha 北 老街", "zh": "杜哈北方老街（示意）", "lat": 25.33, "lon": 51.531, "country": "台灣", "kind": "老街"},
    {"name": "Doha 南 瀑布", "zh": "杜哈南方瀑布（示意）", "lat": 25.24, "lon": 51.531, "country": "台灣", "kind": "瀑布"},
    {"name": "Doha 東 溫泉", "zh": "杜哈東方溫泉（示意）", "lat": 25.285, "lon": 51.576, "country": "台灣", "kind": "溫泉"},
    {"name": "Doha 西 海灘", "zh": "杜哈西方海灘（示意）", "lat": 25.285, "lon": 51.486, "country": "台灣", "kind": "海灘"},
    {"name": "Doha 東北 山頂", "zh": "杜哈東北方山頂（示意）", "lat": 25.317, "lon": 51.563, "country": "台灣", "kind": "山頂"},
    {"name": "Doha 西南 湖畔", "zh": "杜哈西南方湖畔（示意）", "lat": 25.253, "lon": 51.499, "country": "台灣", "kind": "湖畔"},
    {"name": "Doha 東南 橋頭", "zh": "杜哈東南方橋頭（示意）", "lat": 25.253, "lon": 51.563, "country": "台灣", "kind": "橋頭"},
    {"name": "Doha 西北 車站前", "zh": "杜哈西北方車站前（示意）", "lat": 25.317, "lon": 51.499, "country": "台灣", "kind": "車站前"},
    {"name": "Riyadh 北 瀑布", "zh": "利雅德北方瀑布（示意）", "lat": 24.758, "lon": 46.675, "country": "台灣", "kind": "瀑布"},
    {"name": "Riyadh 南 溫泉", "zh": "利雅德南方溫泉（示意）", "lat": 24.668, "lon": 46.675, "country": "台灣", "kind": "溫泉"},
    {"name": "Riyadh 東 海灘", "zh": "利雅德東方海灘（示意）", "lat": 24.713, "lon": 46.72, "country": "台灣", "kind": "海灘"},
    {"name": "Riyadh 西 山頂", "zh": "利雅德西方山頂（示意）", "lat": 24.713, "lon": 46.63, "country": "台灣", "kind": "山頂"},
    {"name": "Riyadh 東北 湖畔", "zh": "利雅德東北方湖畔（示意）", "lat": 24.745, "lon": 46.707, "country": "台灣", "kind": "湖畔"},
    {"name": "Riyadh 西南 橋頭", "zh": "利雅德西南方橋頭（示意）", "lat": 24.681, "lon": 46.643, "country": "台灣", "kind": "橋頭"},
    {"name": "Riyadh 東南 車站前", "zh": "利雅德東南方車站前（示意）", "lat": 24.681, "lon": 46.707, "country": "台灣", "kind": "車站前"},
    {"name": "Riyadh 西北 夜市口", "zh": "利雅德西北方夜市口（示意）", "lat": 24.745, "lon": 46.643, "country": "台灣", "kind": "夜市口"},
    {"name": "Jerusalem 北 溫泉", "zh": "耶路撒冷北方溫泉（示意）", "lat": 31.813, "lon": 35.213, "country": "台灣", "kind": "溫泉"},
    {"name": "Jerusalem 南 海灘", "zh": "耶路撒冷南方海灘（示意）", "lat": 31.723, "lon": 35.213, "country": "台灣", "kind": "海灘"},
    {"name": "Jerusalem 東 山頂", "zh": "耶路撒冷東方山頂（示意）", "lat": 31.768, "lon": 35.258, "country": "台灣", "kind": "山頂"},
    {"name": "Jerusalem 西 湖畔", "zh": "耶路撒冷西方湖畔（示意）", "lat": 31.768, "lon": 35.168, "country": "台灣", "kind": "湖畔"},
    {"name": "Jerusalem 東北 橋頭", "zh": "耶路撒冷東北方橋頭（示意）", "lat": 31.8, "lon": 35.245, "country": "台灣", "kind": "橋頭"},
    {"name": "Jerusalem 西南 車站前", "zh": "耶路撒冷西南方車站前（示意）", "lat": 31.736, "lon": 35.181, "country": "台灣", "kind": "車站前"},
    {"name": "Jerusalem 東南 夜市口", "zh": "耶路撒冷東南方夜市口（示意）", "lat": 31.736, "lon": 35.245, "country": "台灣", "kind": "夜市口"},
    {"name": "Jerusalem 西北 神社/廟宇", "zh": "耶路撒冷西北方神社/廟宇（示意）", "lat": 31.8, "lon": 35.181, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Istanbul 北 海灘", "zh": "伊斯坦堡北方海灘（示意）", "lat": 41.053, "lon": 28.978, "country": "台灣", "kind": "海灘"},
    {"name": "Istanbul 南 山頂", "zh": "伊斯坦堡南方山頂（示意）", "lat": 40.963, "lon": 28.978, "country": "台灣", "kind": "山頂"},
    {"name": "Istanbul 東 湖畔", "zh": "伊斯坦堡東方湖畔（示意）", "lat": 41.008, "lon": 29.023, "country": "台灣", "kind": "湖畔"},
    {"name": "Istanbul 西 橋頭", "zh": "伊斯坦堡西方橋頭（示意）", "lat": 41.008, "lon": 28.933, "country": "台灣", "kind": "橋頭"},
    {"name": "Istanbul 東北 車站前", "zh": "伊斯坦堡東北方車站前（示意）", "lat": 41.04, "lon": 29.01, "country": "台灣", "kind": "車站前"},
    {"name": "Istanbul 西南 夜市口", "zh": "伊斯坦堡西南方夜市口（示意）", "lat": 40.976, "lon": 28.946, "country": "台灣", "kind": "夜市口"},
    {"name": "Istanbul 東南 神社/廟宇", "zh": "伊斯坦堡東南方神社/廟宇（示意）", "lat": 40.976, "lon": 29.01, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Istanbul 西北 公園", "zh": "伊斯坦堡西北方公園（示意）", "lat": 41.04, "lon": 28.946, "country": "台灣", "kind": "公園"},
    {"name": "Ankara 北 山頂", "zh": "安卡拉北方山頂（示意）", "lat": 39.978, "lon": 32.859, "country": "台灣", "kind": "山頂"},
    {"name": "Ankara 南 湖畔", "zh": "安卡拉南方湖畔（示意）", "lat": 39.888, "lon": 32.859, "country": "台灣", "kind": "湖畔"},
    {"name": "Ankara 東 橋頭", "zh": "安卡拉東方橋頭（示意）", "lat": 39.933, "lon": 32.904, "country": "台灣", "kind": "橋頭"},
    {"name": "Ankara 西 車站前", "zh": "安卡拉西方車站前（示意）", "lat": 39.933, "lon": 32.814, "country": "台灣", "kind": "車站前"},
    {"name": "Ankara 東北 夜市口", "zh": "安卡拉東北方夜市口（示意）", "lat": 39.965, "lon": 32.891, "country": "台灣", "kind": "夜市口"},
    {"name": "Ankara 西南 神社/廟宇", "zh": "安卡拉西南方神社/廟宇（示意）", "lat": 39.901, "lon": 32.827, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Ankara 東南 公園", "zh": "安卡拉東南方公園（示意）", "lat": 39.901, "lon": 32.891, "country": "台灣", "kind": "公園"},
    {"name": "Ankara 西北 港灣", "zh": "安卡拉西北方港灣（示意）", "lat": 39.965, "lon": 32.827, "country": "台灣", "kind": "港灣"},
    {"name": "Tehran 北 湖畔", "zh": "德黑蘭北方湖畔（示意）", "lat": 35.734, "lon": 51.389, "country": "台灣", "kind": "湖畔"},
    {"name": "Tehran 南 橋頭", "zh": "德黑蘭南方橋頭（示意）", "lat": 35.644, "lon": 51.389, "country": "台灣", "kind": "橋頭"},
    {"name": "Tehran 東 車站前", "zh": "德黑蘭東方車站前（示意）", "lat": 35.689, "lon": 51.434, "country": "台灣", "kind": "車站前"},
    {"name": "Tehran 西 夜市口", "zh": "德黑蘭西方夜市口（示意）", "lat": 35.689, "lon": 51.344, "country": "台灣", "kind": "夜市口"},
    {"name": "Tehran 東北 神社/廟宇", "zh": "德黑蘭東北方神社/廟宇（示意）", "lat": 35.721, "lon": 51.421, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Tehran 西南 公園", "zh": "德黑蘭西南方公園（示意）", "lat": 35.657, "lon": 51.357, "country": "台灣", "kind": "公園"},
    {"name": "Tehran 東南 港灣", "zh": "德黑蘭東南方港灣（示意）", "lat": 35.657, "lon": 51.421, "country": "台灣", "kind": "港灣"},
    {"name": "Tehran 西北 觀景台", "zh": "德黑蘭西北方觀景台（示意）", "lat": 35.721, "lon": 51.357, "country": "台灣", "kind": "觀景台"},
    {"name": "Baghdad 北 橋頭", "zh": "巴格達北方橋頭（示意）", "lat": 33.36, "lon": 44.366, "country": "台灣", "kind": "橋頭"},
    {"name": "Baghdad 南 車站前", "zh": "巴格達南方車站前（示意）", "lat": 33.27, "lon": 44.366, "country": "台灣", "kind": "車站前"},
    {"name": "Baghdad 東 夜市口", "zh": "巴格達東方夜市口（示意）", "lat": 33.315, "lon": 44.411, "country": "台灣", "kind": "夜市口"},
    {"name": "Baghdad 西 神社/廟宇", "zh": "巴格達西方神社/廟宇（示意）", "lat": 33.315, "lon": 44.321, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Baghdad 東北 公園", "zh": "巴格達東北方公園（示意）", "lat": 33.347, "lon": 44.398, "country": "台灣", "kind": "公園"},
    {"name": "Baghdad 西南 港灣", "zh": "巴格達西南方港灣（示意）", "lat": 33.283, "lon": 44.334, "country": "台灣", "kind": "港灣"},
    {"name": "Baghdad 東南 觀景台", "zh": "巴格達東南方觀景台（示意）", "lat": 33.283, "lon": 44.398, "country": "台灣", "kind": "觀景台"},
    {"name": "Baghdad 西北 步道入口", "zh": "巴格達西北方步道入口（示意）", "lat": 33.347, "lon": 44.334, "country": "台灣", "kind": "步道入口"},
    {"name": "Cairo 北 車站前", "zh": "開羅北方車站前（示意）", "lat": 30.089, "lon": 31.235, "country": "台灣", "kind": "車站前"},
    {"name": "Cairo 南 夜市口", "zh": "開羅南方夜市口（示意）", "lat": 29.999, "lon": 31.235, "country": "台灣", "kind": "夜市口"},
    {"name": "Cairo 東 神社/廟宇", "zh": "開羅東方神社/廟宇（示意）", "lat": 30.044, "lon": 31.28, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Cairo 西 公園", "zh": "開羅西方公園（示意）", "lat": 30.044, "lon": 31.19, "country": "台灣", "kind": "公園"},
    {"name": "Cairo 東北 港灣", "zh": "開羅東北方港灣（示意）", "lat": 30.076, "lon": 31.267, "country": "台灣", "kind": "港灣"},
    {"name": "Cairo 西南 觀景台", "zh": "開羅西南方觀景台（示意）", "lat": 30.012, "lon": 31.203, "country": "台灣", "kind": "觀景台"},
    {"name": "Cairo 東南 步道入口", "zh": "開羅東南方步道入口（示意）", "lat": 30.012, "lon": 31.267, "country": "台灣", "kind": "步道入口"},
    {"name": "Cairo 西北 燈塔", "zh": "開羅西北方燈塔（示意）", "lat": 30.076, "lon": 31.203, "country": "台灣", "kind": "燈塔"},
    {"name": "Alexandria 北 夜市口", "zh": "亞歷山卓北方夜市口（示意）", "lat": 31.245, "lon": 29.918, "country": "台灣", "kind": "夜市口"},
    {"name": "Alexandria 南 神社/廟宇", "zh": "亞歷山卓南方神社/廟宇（示意）", "lat": 31.155, "lon": 29.918, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Alexandria 東 公園", "zh": "亞歷山卓東方公園（示意）", "lat": 31.2, "lon": 29.963, "country": "台灣", "kind": "公園"},
    {"name": "Alexandria 西 港灣", "zh": "亞歷山卓西方港灣（示意）", "lat": 31.2, "lon": 29.873, "country": "台灣", "kind": "港灣"},
    {"name": "Alexandria 東北 觀景台", "zh": "亞歷山卓東北方觀景台（示意）", "lat": 31.232, "lon": 29.95, "country": "台灣", "kind": "觀景台"},
    {"name": "Alexandria 西南 步道入口", "zh": "亞歷山卓西南方步道入口（示意）", "lat": 31.168, "lon": 29.886, "country": "台灣", "kind": "步道入口"},
    {"name": "Alexandria 東南 燈塔", "zh": "亞歷山卓東南方燈塔（示意）", "lat": 31.168, "lon": 29.95, "country": "台灣", "kind": "燈塔"},
    {"name": "Alexandria 西北 漁港", "zh": "亞歷山卓西北方漁港（示意）", "lat": 31.232, "lon": 29.886, "country": "台灣", "kind": "漁港"},
    {"name": "Nairobi 北 神社/廟宇", "zh": "奈洛比北方神社/廟宇（示意）", "lat": -1.247, "lon": 36.821, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Nairobi 南 公園", "zh": "奈洛比南方公園（示意）", "lat": -1.337, "lon": 36.821, "country": "台灣", "kind": "公園"},
    {"name": "Nairobi 東 港灣", "zh": "奈洛比東方港灣（示意）", "lat": -1.292, "lon": 36.866, "country": "台灣", "kind": "港灣"},
    {"name": "Nairobi 西 觀景台", "zh": "奈洛比西方觀景台（示意）", "lat": -1.292, "lon": 36.776, "country": "台灣", "kind": "觀景台"},
    {"name": "Nairobi 東北 步道入口", "zh": "奈洛比東北方步道入口（示意）", "lat": -1.26, "lon": 36.853, "country": "台灣", "kind": "步道入口"},
    {"name": "Nairobi 西南 燈塔", "zh": "奈洛比西南方燈塔（示意）", "lat": -1.324, "lon": 36.789, "country": "台灣", "kind": "燈塔"},
    {"name": "Nairobi 東南 漁港", "zh": "奈洛比東南方漁港（示意）", "lat": -1.324, "lon": 36.853, "country": "台灣", "kind": "漁港"},
    {"name": "Nairobi 西北 老街", "zh": "奈洛比西北方老街（示意）", "lat": -1.26, "lon": 36.789, "country": "台灣", "kind": "老街"},
    {"name": "Johannesburg 北 公園", "zh": "約翰尼斯堡北方公園（示意）", "lat": -26.159, "lon": 28.047, "country": "台灣", "kind": "公園"},
    {"name": "Johannesburg 南 港灣", "zh": "約翰尼斯堡南方港灣（示意）", "lat": -26.249, "lon": 28.047, "country": "台灣", "kind": "港灣"},
    {"name": "Johannesburg 東 觀景台", "zh": "約翰尼斯堡東方觀景台（示意）", "lat": -26.204, "lon": 28.092, "country": "台灣", "kind": "觀景台"},
    {"name": "Johannesburg 西 步道入口", "zh": "約翰尼斯堡西方步道入口（示意）", "lat": -26.204, "lon": 28.002, "country": "台灣", "kind": "步道入口"},
    {"name": "Johannesburg 東北 燈塔", "zh": "約翰尼斯堡東北方燈塔（示意）", "lat": -26.172, "lon": 28.079, "country": "台灣", "kind": "燈塔"},
    {"name": "Johannesburg 西南 漁港", "zh": "約翰尼斯堡西南方漁港（示意）", "lat": -26.236, "lon": 28.015, "country": "台灣", "kind": "漁港"},
    {"name": "Johannesburg 東南 老街", "zh": "約翰尼斯堡東南方老街（示意）", "lat": -26.236, "lon": 28.079, "country": "台灣", "kind": "老街"},
    {"name": "Johannesburg 西北 瀑布", "zh": "約翰尼斯堡西北方瀑布（示意）", "lat": -26.172, "lon": 28.015, "country": "台灣", "kind": "瀑布"},
    {"name": "Cape Town 北 港灣", "zh": "開普敦北方港灣（示意）", "lat": -33.879, "lon": 18.424, "country": "台灣", "kind": "港灣"},
    {"name": "Cape Town 南 觀景台", "zh": "開普敦南方觀景台（示意）", "lat": -33.969, "lon": 18.424, "country": "台灣", "kind": "觀景台"},
    {"name": "Cape Town 東 步道入口", "zh": "開普敦東方步道入口（示意）", "lat": -33.924, "lon": 18.469, "country": "台灣", "kind": "步道入口"},
    {"name": "Cape Town 西 燈塔", "zh": "開普敦西方燈塔（示意）", "lat": -33.924, "lon": 18.379, "country": "台灣", "kind": "燈塔"},
    {"name": "Cape Town 東北 漁港", "zh": "開普敦東北方漁港（示意）", "lat": -33.892, "lon": 18.456, "country": "台灣", "kind": "漁港"},
    {"name": "Cape Town 西南 老街", "zh": "開普敦西南方老街（示意）", "lat": -33.956, "lon": 18.392, "country": "台灣", "kind": "老街"},
    {"name": "Cape Town 東南 瀑布", "zh": "開普敦東南方瀑布（示意）", "lat": -33.956, "lon": 18.456, "country": "台灣", "kind": "瀑布"},
    {"name": "Cape Town 西北 溫泉", "zh": "開普敦西北方溫泉（示意）", "lat": -33.892, "lon": 18.392, "country": "台灣", "kind": "溫泉"},
    {"name": "Lagos 北 觀景台", "zh": "拉哥斯北方觀景台（示意）", "lat": 6.569, "lon": 3.379, "country": "台灣", "kind": "觀景台"},
    {"name": "Lagos 南 步道入口", "zh": "拉哥斯南方步道入口（示意）", "lat": 6.479, "lon": 3.379, "country": "台灣", "kind": "步道入口"},
    {"name": "Lagos 東 燈塔", "zh": "拉哥斯東方燈塔（示意）", "lat": 6.524, "lon": 3.424, "country": "台灣", "kind": "燈塔"},
    {"name": "Lagos 西 漁港", "zh": "拉哥斯西方漁港（示意）", "lat": 6.524, "lon": 3.334, "country": "台灣", "kind": "漁港"},
    {"name": "Lagos 東北 老街", "zh": "拉哥斯東北方老街（示意）", "lat": 6.556, "lon": 3.411, "country": "台灣", "kind": "老街"},
    {"name": "Lagos 西南 瀑布", "zh": "拉哥斯西南方瀑布（示意）", "lat": 6.492, "lon": 3.347, "country": "台灣", "kind": "瀑布"},
    {"name": "Lagos 東南 溫泉", "zh": "拉哥斯東南方溫泉（示意）", "lat": 6.492, "lon": 3.411, "country": "台灣", "kind": "溫泉"},
    {"name": "Lagos 西北 海灘", "zh": "拉哥斯西北方海灘（示意）", "lat": 6.556, "lon": 3.347, "country": "台灣", "kind": "海灘"},
    {"name": "Accra 北 步道入口", "zh": "阿克拉北方步道入口（示意）", "lat": 5.648, "lon": -0.187, "country": "台灣", "kind": "步道入口"},
    {"name": "Accra 南 燈塔", "zh": "阿克拉南方燈塔（示意）", "lat": 5.558, "lon": -0.187, "country": "台灣", "kind": "燈塔"},
    {"name": "Accra 東 漁港", "zh": "阿克拉東方漁港（示意）", "lat": 5.603, "lon": -0.142, "country": "台灣", "kind": "漁港"},
    {"name": "Accra 西 老街", "zh": "阿克拉西方老街（示意）", "lat": 5.603, "lon": -0.232, "country": "台灣", "kind": "老街"},
    {"name": "Accra 東北 瀑布", "zh": "阿克拉東北方瀑布（示意）", "lat": 5.635, "lon": -0.155, "country": "台灣", "kind": "瀑布"},
    {"name": "Accra 西南 溫泉", "zh": "阿克拉西南方溫泉（示意）", "lat": 5.571, "lon": -0.219, "country": "台灣", "kind": "溫泉"},
    {"name": "Accra 東南 海灘", "zh": "阿克拉東南方海灘（示意）", "lat": 5.571, "lon": -0.155, "country": "台灣", "kind": "海灘"},
    {"name": "Accra 西北 山頂", "zh": "阿克拉西北方山頂（示意）", "lat": 5.635, "lon": -0.219, "country": "台灣", "kind": "山頂"},
    {"name": "Casablanca 北 燈塔", "zh": "卡薩布蘭卡北方燈塔（示意）", "lat": 33.618, "lon": -7.589, "country": "台灣", "kind": "燈塔"},
    {"name": "Casablanca 南 漁港", "zh": "卡薩布蘭卡南方漁港（示意）", "lat": 33.528, "lon": -7.589, "country": "台灣", "kind": "漁港"},
    {"name": "Casablanca 東 老街", "zh": "卡薩布蘭卡東方老街（示意）", "lat": 33.573, "lon": -7.544, "country": "台灣", "kind": "老街"},
    {"name": "Casablanca 西 瀑布", "zh": "卡薩布蘭卡西方瀑布（示意）", "lat": 33.573, "lon": -7.634, "country": "台灣", "kind": "瀑布"},
    {"name": "Casablanca 東北 溫泉", "zh": "卡薩布蘭卡東北方溫泉（示意）", "lat": 33.605, "lon": -7.557, "country": "台灣", "kind": "溫泉"},
    {"name": "Casablanca 西南 海灘", "zh": "卡薩布蘭卡西南方海灘（示意）", "lat": 33.541, "lon": -7.621, "country": "台灣", "kind": "海灘"},
    {"name": "Casablanca 東南 山頂", "zh": "卡薩布蘭卡東南方山頂（示意）", "lat": 33.541, "lon": -7.557, "country": "台灣", "kind": "山頂"},
    {"name": "Casablanca 西北 湖畔", "zh": "卡薩布蘭卡西北方湖畔（示意）", "lat": 33.605, "lon": -7.621, "country": "台灣", "kind": "湖畔"},
    {"name": "Tunis 北 漁港", "zh": "突尼斯北方漁港（示意）", "lat": 36.851, "lon": 10.181, "country": "台灣", "kind": "漁港"},
    {"name": "Tunis 南 老街", "zh": "突尼斯南方老街（示意）", "lat": 36.761, "lon": 10.181, "country": "台灣", "kind": "老街"},
    {"name": "Tunis 東 瀑布", "zh": "突尼斯東方瀑布（示意）", "lat": 36.806, "lon": 10.226, "country": "台灣", "kind": "瀑布"},
    {"name": "Tunis 西 溫泉", "zh": "突尼斯西方溫泉（示意）", "lat": 36.806, "lon": 10.136, "country": "台灣", "kind": "溫泉"},
    {"name": "Tunis 東北 海灘", "zh": "突尼斯東北方海灘（示意）", "lat": 36.838, "lon": 10.213, "country": "台灣", "kind": "海灘"},
    {"name": "Tunis 西南 山頂", "zh": "突尼斯西南方山頂（示意）", "lat": 36.774, "lon": 10.149, "country": "台灣", "kind": "山頂"},
    {"name": "Tunis 東南 湖畔", "zh": "突尼斯東南方湖畔（示意）", "lat": 36.774, "lon": 10.213, "country": "台灣", "kind": "湖畔"},
    {"name": "Tunis 西北 橋頭", "zh": "突尼斯西北方橋頭（示意）", "lat": 36.838, "lon": 10.149, "country": "台灣", "kind": "橋頭"},
    {"name": "Algiers 北 老街", "zh": "阿爾及爾北方老街（示意）", "lat": 36.798, "lon": 3.058, "country": "台灣", "kind": "老街"},
    {"name": "Algiers 南 瀑布", "zh": "阿爾及爾南方瀑布（示意）", "lat": 36.708, "lon": 3.058, "country": "台灣", "kind": "瀑布"},
    {"name": "Algiers 東 溫泉", "zh": "阿爾及爾東方溫泉（示意）", "lat": 36.753, "lon": 3.103, "country": "台灣", "kind": "溫泉"},
    {"name": "Algiers 西 海灘", "zh": "阿爾及爾西方海灘（示意）", "lat": 36.753, "lon": 3.013, "country": "台灣", "kind": "海灘"},
    {"name": "Algiers 東北 山頂", "zh": "阿爾及爾東北方山頂（示意）", "lat": 36.785, "lon": 3.09, "country": "台灣", "kind": "山頂"},
    {"name": "Algiers 西南 湖畔", "zh": "阿爾及爾西南方湖畔（示意）", "lat": 36.721, "lon": 3.026, "country": "台灣", "kind": "湖畔"},
    {"name": "Algiers 東南 橋頭", "zh": "阿爾及爾東南方橋頭（示意）", "lat": 36.721, "lon": 3.09, "country": "台灣", "kind": "橋頭"},
    {"name": "Algiers 西北 車站前", "zh": "阿爾及爾西北方車站前（示意）", "lat": 36.785, "lon": 3.026, "country": "台灣", "kind": "車站前"},
    {"name": "London 北 瀑布", "zh": "倫敦北方瀑布（示意）", "lat": 51.552, "lon": -0.127, "country": "台灣", "kind": "瀑布"},
    {"name": "London 南 溫泉", "zh": "倫敦南方溫泉（示意）", "lat": 51.462, "lon": -0.127, "country": "台灣", "kind": "溫泉"},
    {"name": "London 東 海灘", "zh": "倫敦東方海灘（示意）", "lat": 51.507, "lon": -0.082, "country": "台灣", "kind": "海灘"},
    {"name": "London 西 山頂", "zh": "倫敦西方山頂（示意）", "lat": 51.507, "lon": -0.172, "country": "台灣", "kind": "山頂"},
    {"name": "London 東北 湖畔", "zh": "倫敦東北方湖畔（示意）", "lat": 51.539, "lon": -0.095, "country": "台灣", "kind": "湖畔"},
    {"name": "London 西南 橋頭", "zh": "倫敦西南方橋頭（示意）", "lat": 51.475, "lon": -0.159, "country": "台灣", "kind": "橋頭"},
    {"name": "London 東南 車站前", "zh": "倫敦東南方車站前（示意）", "lat": 51.475, "lon": -0.095, "country": "台灣", "kind": "車站前"},
    {"name": "London 西北 夜市口", "zh": "倫敦西北方夜市口（示意）", "lat": 51.539, "lon": -0.159, "country": "台灣", "kind": "夜市口"},
    {"name": "Paris 北 溫泉", "zh": "巴黎北方溫泉（示意）", "lat": 48.901, "lon": 2.352, "country": "台灣", "kind": "溫泉"},
    {"name": "Paris 南 海灘", "zh": "巴黎南方海灘（示意）", "lat": 48.811, "lon": 2.352, "country": "台灣", "kind": "海灘"},
    {"name": "Paris 東 山頂", "zh": "巴黎東方山頂（示意）", "lat": 48.856, "lon": 2.397, "country": "台灣", "kind": "山頂"},
    {"name": "Paris 西 湖畔", "zh": "巴黎西方湖畔（示意）", "lat": 48.856, "lon": 2.307, "country": "台灣", "kind": "湖畔"},
    {"name": "Paris 東北 橋頭", "zh": "巴黎東北方橋頭（示意）", "lat": 48.888, "lon": 2.384, "country": "台灣", "kind": "橋頭"},
    {"name": "Paris 西南 車站前", "zh": "巴黎西南方車站前（示意）", "lat": 48.824, "lon": 2.32, "country": "台灣", "kind": "車站前"},
    {"name": "Paris 東南 夜市口", "zh": "巴黎東南方夜市口（示意）", "lat": 48.824, "lon": 2.384, "country": "台灣", "kind": "夜市口"},
    {"name": "Paris 西北 神社/廟宇", "zh": "巴黎西北方神社/廟宇（示意）", "lat": 48.888, "lon": 2.32, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Berlin 北 海灘", "zh": "柏林北方海灘（示意）", "lat": 52.565, "lon": 13.405, "country": "台灣", "kind": "海灘"},
    {"name": "Berlin 南 山頂", "zh": "柏林南方山頂（示意）", "lat": 52.475, "lon": 13.405, "country": "台灣", "kind": "山頂"},
    {"name": "Berlin 東 湖畔", "zh": "柏林東方湖畔（示意）", "lat": 52.52, "lon": 13.45, "country": "台灣", "kind": "湖畔"},
    {"name": "Berlin 西 橋頭", "zh": "柏林西方橋頭（示意）", "lat": 52.52, "lon": 13.36, "country": "台灣", "kind": "橋頭"},
    {"name": "Berlin 東北 車站前", "zh": "柏林東北方車站前（示意）", "lat": 52.552, "lon": 13.437, "country": "台灣", "kind": "車站前"},
    {"name": "Berlin 西南 夜市口", "zh": "柏林西南方夜市口（示意）", "lat": 52.488, "lon": 13.373, "country": "台灣", "kind": "夜市口"},
    {"name": "Berlin 東南 神社/廟宇", "zh": "柏林東南方神社/廟宇（示意）", "lat": 52.488, "lon": 13.437, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Berlin 西北 公園", "zh": "柏林西北方公園（示意）", "lat": 52.552, "lon": 13.373, "country": "台灣", "kind": "公園"},
    {"name": "Munich 北 山頂", "zh": "慕尼黑北方山頂（示意）", "lat": 48.182, "lon": 11.575, "country": "台灣", "kind": "山頂"},
    {"name": "Munich 南 湖畔", "zh": "慕尼黑南方湖畔（示意）", "lat": 48.092, "lon": 11.575, "country": "台灣", "kind": "湖畔"},
    {"name": "Munich 東 橋頭", "zh": "慕尼黑東方橋頭（示意）", "lat": 48.137, "lon": 11.62, "country": "台灣", "kind": "橋頭"},
    {"name": "Munich 西 車站前", "zh": "慕尼黑西方車站前（示意）", "lat": 48.137, "lon": 11.53, "country": "台灣", "kind": "車站前"},
    {"name": "Munich 東北 夜市口", "zh": "慕尼黑東北方夜市口（示意）", "lat": 48.169, "lon": 11.607, "country": "台灣", "kind": "夜市口"},
    {"name": "Munich 西南 神社/廟宇", "zh": "慕尼黑西南方神社/廟宇（示意）", "lat": 48.105, "lon": 11.543, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Munich 東南 公園", "zh": "慕尼黑東南方公園（示意）", "lat": 48.105, "lon": 11.607, "country": "台灣", "kind": "公園"},
    {"name": "Munich 西北 港灣", "zh": "慕尼黑西北方港灣（示意）", "lat": 48.169, "lon": 11.543, "country": "台灣", "kind": "港灣"},
    {"name": "Hamburg 北 湖畔", "zh": "漢堡北方湖畔（示意）", "lat": 53.596, "lon": 9.993, "country": "台灣", "kind": "湖畔"},
    {"name": "Hamburg 南 橋頭", "zh": "漢堡南方橋頭（示意）", "lat": 53.506, "lon": 9.993, "country": "台灣", "kind": "橋頭"},
    {"name": "Hamburg 東 車站前", "zh": "漢堡東方車站前（示意）", "lat": 53.551, "lon": 10.038, "country": "台灣", "kind": "車站前"},
    {"name": "Hamburg 西 夜市口", "zh": "漢堡西方夜市口（示意）", "lat": 53.551, "lon": 9.948, "country": "台灣", "kind": "夜市口"},
    {"name": "Hamburg 東北 神社/廟宇", "zh": "漢堡東北方神社/廟宇（示意）", "lat": 53.583, "lon": 10.025, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Hamburg 西南 公園", "zh": "漢堡西南方公園（示意）", "lat": 53.519, "lon": 9.961, "country": "台灣", "kind": "公園"},
    {"name": "Hamburg 東南 港灣", "zh": "漢堡東南方港灣（示意）", "lat": 53.519, "lon": 10.025, "country": "台灣", "kind": "港灣"},
    {"name": "Hamburg 西北 觀景台", "zh": "漢堡西北方觀景台（示意）", "lat": 53.583, "lon": 9.961, "country": "台灣", "kind": "觀景台"},
    {"name": "Rome 北 橋頭", "zh": "羅馬北方橋頭（示意）", "lat": 41.947, "lon": 12.496, "country": "台灣", "kind": "橋頭"},
    {"name": "Rome 南 車站前", "zh": "羅馬南方車站前（示意）", "lat": 41.857, "lon": 12.496, "country": "台灣", "kind": "車站前"},
    {"name": "Rome 東 夜市口", "zh": "羅馬東方夜市口（示意）", "lat": 41.902, "lon": 12.541, "country": "台灣", "kind": "夜市口"},
    {"name": "Rome 西 神社/廟宇", "zh": "羅馬西方神社/廟宇（示意）", "lat": 41.902, "lon": 12.451, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Rome 東北 公園", "zh": "羅馬東北方公園（示意）", "lat": 41.934, "lon": 12.528, "country": "台灣", "kind": "公園"},
    {"name": "Rome 西南 港灣", "zh": "羅馬西南方港灣（示意）", "lat": 41.87, "lon": 12.464, "country": "台灣", "kind": "港灣"},
    {"name": "Rome 東南 觀景台", "zh": "羅馬東南方觀景台（示意）", "lat": 41.87, "lon": 12.528, "country": "台灣", "kind": "觀景台"},
    {"name": "Rome 西北 步道入口", "zh": "羅馬西北方步道入口（示意）", "lat": 41.934, "lon": 12.464, "country": "台灣", "kind": "步道入口"},
    {"name": "Milan 北 車站前", "zh": "米蘭北方車站前（示意）", "lat": 45.509, "lon": 9.19, "country": "台灣", "kind": "車站前"},
    {"name": "Milan 南 夜市口", "zh": "米蘭南方夜市口（示意）", "lat": 45.419, "lon": 9.19, "country": "台灣", "kind": "夜市口"},
    {"name": "Milan 東 神社/廟宇", "zh": "米蘭東方神社/廟宇（示意）", "lat": 45.464, "lon": 9.235, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Milan 西 公園", "zh": "米蘭西方公園（示意）", "lat": 45.464, "lon": 9.145, "country": "台灣", "kind": "公園"},
    {"name": "Milan 東北 港灣", "zh": "米蘭東北方港灣（示意）", "lat": 45.496, "lon": 9.222, "country": "台灣", "kind": "港灣"},
    {"name": "Milan 西南 觀景台", "zh": "米蘭西南方觀景台（示意）", "lat": 45.432, "lon": 9.158, "country": "台灣", "kind": "觀景台"},
    {"name": "Milan 東南 步道入口", "zh": "米蘭東南方步道入口（示意）", "lat": 45.432, "lon": 9.222, "country": "台灣", "kind": "步道入口"},
    {"name": "Milan 西北 燈塔", "zh": "米蘭西北方燈塔（示意）", "lat": 45.496, "lon": 9.158, "country": "台灣", "kind": "燈塔"},
    {"name": "Venice 北 夜市口", "zh": "威尼斯北方夜市口（示意）", "lat": 45.485, "lon": 12.315, "country": "台灣", "kind": "夜市口"},
    {"name": "Venice 南 神社/廟宇", "zh": "威尼斯南方神社/廟宇（示意）", "lat": 45.395, "lon": 12.315, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Venice 東 公園", "zh": "威尼斯東方公園（示意）", "lat": 45.44, "lon": 12.36, "country": "台灣", "kind": "公園"},
    {"name": "Venice 西 港灣", "zh": "威尼斯西方港灣（示意）", "lat": 45.44, "lon": 12.27, "country": "台灣", "kind": "港灣"},
    {"name": "Venice 東北 觀景台", "zh": "威尼斯東北方觀景台（示意）", "lat": 45.472, "lon": 12.347, "country": "台灣", "kind": "觀景台"},
    {"name": "Venice 西南 步道入口", "zh": "威尼斯西南方步道入口（示意）", "lat": 45.408, "lon": 12.283, "country": "台灣", "kind": "步道入口"},
    {"name": "Venice 東南 燈塔", "zh": "威尼斯東南方燈塔（示意）", "lat": 45.408, "lon": 12.347, "country": "台灣", "kind": "燈塔"},
    {"name": "Venice 西北 漁港", "zh": "威尼斯西北方漁港（示意）", "lat": 45.472, "lon": 12.283, "country": "台灣", "kind": "漁港"},
    {"name": "Madrid 北 神社/廟宇", "zh": "馬德里北方神社/廟宇（示意）", "lat": 40.461, "lon": -3.703, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Madrid 南 公園", "zh": "馬德里南方公園（示意）", "lat": 40.371, "lon": -3.703, "country": "台灣", "kind": "公園"},
    {"name": "Madrid 東 港灣", "zh": "馬德里東方港灣（示意）", "lat": 40.416, "lon": -3.658, "country": "台灣", "kind": "港灣"},
    {"name": "Madrid 西 觀景台", "zh": "馬德里西方觀景台（示意）", "lat": 40.416, "lon": -3.748, "country": "台灣", "kind": "觀景台"},
    {"name": "Madrid 東北 步道入口", "zh": "馬德里東北方步道入口（示意）", "lat": 40.448, "lon": -3.671, "country": "台灣", "kind": "步道入口"},
    {"name": "Madrid 西南 燈塔", "zh": "馬德里西南方燈塔（示意）", "lat": 40.384, "lon": -3.735, "country": "台灣", "kind": "燈塔"},
    {"name": "Madrid 東南 漁港", "zh": "馬德里東南方漁港（示意）", "lat": 40.384, "lon": -3.671, "country": "台灣", "kind": "漁港"},
    {"name": "Madrid 西北 老街", "zh": "馬德里西北方老街（示意）", "lat": 40.448, "lon": -3.735, "country": "台灣", "kind": "老街"},
    {"name": "Barcelona 北 公園", "zh": "巴塞隆納北方公園（示意）", "lat": 41.432, "lon": 2.173, "country": "台灣", "kind": "公園"},
    {"name": "Barcelona 南 港灣", "zh": "巴塞隆納南方港灣（示意）", "lat": 41.342, "lon": 2.173, "country": "台灣", "kind": "港灣"},
    {"name": "Barcelona 東 觀景台", "zh": "巴塞隆納東方觀景台（示意）", "lat": 41.387, "lon": 2.218, "country": "台灣", "kind": "觀景台"},
    {"name": "Barcelona 西 步道入口", "zh": "巴塞隆納西方步道入口（示意）", "lat": 41.387, "lon": 2.128, "country": "台灣", "kind": "步道入口"},
    {"name": "Barcelona 東北 燈塔", "zh": "巴塞隆納東北方燈塔（示意）", "lat": 41.419, "lon": 2.205, "country": "台灣", "kind": "燈塔"},
    {"name": "Barcelona 西南 漁港", "zh": "巴塞隆納西南方漁港（示意）", "lat": 41.355, "lon": 2.141, "country": "台灣", "kind": "漁港"},
    {"name": "Barcelona 東南 老街", "zh": "巴塞隆納東南方老街（示意）", "lat": 41.355, "lon": 2.205, "country": "台灣", "kind": "老街"},
    {"name": "Barcelona 西北 瀑布", "zh": "巴塞隆納西北方瀑布（示意）", "lat": 41.419, "lon": 2.141, "country": "台灣", "kind": "瀑布"},
    {"name": "Lisbon 北 港灣", "zh": "里斯本北方港灣（示意）", "lat": 38.767, "lon": -9.139, "country": "台灣", "kind": "港灣"},
    {"name": "Lisbon 南 觀景台", "zh": "里斯本南方觀景台（示意）", "lat": 38.677, "lon": -9.139, "country": "台灣", "kind": "觀景台"},
    {"name": "Lisbon 東 步道入口", "zh": "里斯本東方步道入口（示意）", "lat": 38.722, "lon": -9.094, "country": "台灣", "kind": "步道入口"},
    {"name": "Lisbon 西 燈塔", "zh": "里斯本西方燈塔（示意）", "lat": 38.722, "lon": -9.184, "country": "台灣", "kind": "燈塔"},
    {"name": "Lisbon 東北 漁港", "zh": "里斯本東北方漁港（示意）", "lat": 38.754, "lon": -9.107, "country": "台灣", "kind": "漁港"},
    {"name": "Lisbon 西南 老街", "zh": "里斯本西南方老街（示意）", "lat": 38.69, "lon": -9.171, "country": "台灣", "kind": "老街"},
    {"name": "Lisbon 東南 瀑布", "zh": "里斯本東南方瀑布（示意）", "lat": 38.69, "lon": -9.107, "country": "台灣", "kind": "瀑布"},
    {"name": "Lisbon 西北 溫泉", "zh": "里斯本西北方溫泉（示意）", "lat": 38.754, "lon": -9.171, "country": "台灣", "kind": "溫泉"},
    {"name": "Amsterdam 北 觀景台", "zh": "阿姆斯特丹北方觀景台（示意）", "lat": 52.412, "lon": 4.904, "country": "台灣", "kind": "觀景台"},
    {"name": "Amsterdam 南 步道入口", "zh": "阿姆斯特丹南方步道入口（示意）", "lat": 52.322, "lon": 4.904, "country": "台灣", "kind": "步道入口"},
    {"name": "Amsterdam 東 燈塔", "zh": "阿姆斯特丹東方燈塔（示意）", "lat": 52.367, "lon": 4.949, "country": "台灣", "kind": "燈塔"},
    {"name": "Amsterdam 西 漁港", "zh": "阿姆斯特丹西方漁港（示意）", "lat": 52.367, "lon": 4.859, "country": "台灣", "kind": "漁港"},
    {"name": "Amsterdam 東北 老街", "zh": "阿姆斯特丹東北方老街（示意）", "lat": 52.399, "lon": 4.936, "country": "台灣", "kind": "老街"},
    {"name": "Amsterdam 西南 瀑布", "zh": "阿姆斯特丹西南方瀑布（示意）", "lat": 52.335, "lon": 4.872, "country": "台灣", "kind": "瀑布"},
    {"name": "Amsterdam 東南 溫泉", "zh": "阿姆斯特丹東南方溫泉（示意）", "lat": 52.335, "lon": 4.936, "country": "台灣", "kind": "溫泉"},
    {"name": "Amsterdam 西北 海灘", "zh": "阿姆斯特丹西北方海灘（示意）", "lat": 52.399, "lon": 4.872, "country": "台灣", "kind": "海灘"},
    {"name": "Brussels 北 步道入口", "zh": "布魯塞爾北方步道入口（示意）", "lat": 50.895, "lon": 4.351, "country": "台灣", "kind": "步道入口"},
    {"name": "Brussels 南 燈塔", "zh": "布魯塞爾南方燈塔（示意）", "lat": 50.805, "lon": 4.351, "country": "台灣", "kind": "燈塔"},
    {"name": "Brussels 東 漁港", "zh": "布魯塞爾東方漁港（示意）", "lat": 50.85, "lon": 4.396, "country": "台灣", "kind": "漁港"},
    {"name": "Brussels 西 老街", "zh": "布魯塞爾西方老街（示意）", "lat": 50.85, "lon": 4.306, "country": "台灣", "kind": "老街"},
    {"name": "Brussels 東北 瀑布", "zh": "布魯塞爾東北方瀑布（示意）", "lat": 50.882, "lon": 4.383, "country": "台灣", "kind": "瀑布"},
    {"name": "Brussels 西南 溫泉", "zh": "布魯塞爾西南方溫泉（示意）", "lat": 50.818, "lon": 4.319, "country": "台灣", "kind": "溫泉"},
    {"name": "Brussels 東南 海灘", "zh": "布魯塞爾東南方海灘（示意）", "lat": 50.818, "lon": 4.383, "country": "台灣", "kind": "海灘"},
    {"name": "Brussels 西北 山頂", "zh": "布魯塞爾西北方山頂（示意）", "lat": 50.882, "lon": 4.319, "country": "台灣", "kind": "山頂"},
    {"name": "Zurich 北 燈塔", "zh": "蘇黎世北方燈塔（示意）", "lat": 47.421, "lon": 8.541, "country": "台灣", "kind": "燈塔"},
    {"name": "Zurich 南 漁港", "zh": "蘇黎世南方漁港（示意）", "lat": 47.331, "lon": 8.541, "country": "台灣", "kind": "漁港"},
    {"name": "Zurich 東 老街", "zh": "蘇黎世東方老街（示意）", "lat": 47.376, "lon": 8.586, "country": "台灣", "kind": "老街"},
    {"name": "Zurich 西 瀑布", "zh": "蘇黎世西方瀑布（示意）", "lat": 47.376, "lon": 8.496, "country": "台灣", "kind": "瀑布"},
    {"name": "Zurich 東北 溫泉", "zh": "蘇黎世東北方溫泉（示意）", "lat": 47.408, "lon": 8.573, "country": "台灣", "kind": "溫泉"},
    {"name": "Zurich 西南 海灘", "zh": "蘇黎世西南方海灘（示意）", "lat": 47.344, "lon": 8.509, "country": "台灣", "kind": "海灘"},
    {"name": "Zurich 東南 山頂", "zh": "蘇黎世東南方山頂（示意）", "lat": 47.344, "lon": 8.573, "country": "台灣", "kind": "山頂"},
    {"name": "Zurich 西北 湖畔", "zh": "蘇黎世西北方湖畔（示意）", "lat": 47.408, "lon": 8.509, "country": "台灣", "kind": "湖畔"},
    {"name": "Geneva 北 漁港", "zh": "日內瓦北方漁港（示意）", "lat": 46.249, "lon": 6.143, "country": "台灣", "kind": "漁港"},
    {"name": "Geneva 南 老街", "zh": "日內瓦南方老街（示意）", "lat": 46.159, "lon": 6.143, "country": "台灣", "kind": "老街"},
    {"name": "Geneva 東 瀑布", "zh": "日內瓦東方瀑布（示意）", "lat": 46.204, "lon": 6.188, "country": "台灣", "kind": "瀑布"},
    {"name": "Geneva 西 溫泉", "zh": "日內瓦西方溫泉（示意）", "lat": 46.204, "lon": 6.098, "country": "台灣", "kind": "溫泉"},
    {"name": "Geneva 東北 海灘", "zh": "日內瓦東北方海灘（示意）", "lat": 46.236, "lon": 6.175, "country": "台灣", "kind": "海灘"},
    {"name": "Geneva 西南 山頂", "zh": "日內瓦西南方山頂（示意）", "lat": 46.172, "lon": 6.111, "country": "台灣", "kind": "山頂"},
    {"name": "Geneva 東南 湖畔", "zh": "日內瓦東南方湖畔（示意）", "lat": 46.172, "lon": 6.175, "country": "台灣", "kind": "湖畔"},
    {"name": "Geneva 西北 橋頭", "zh": "日內瓦西北方橋頭（示意）", "lat": 46.236, "lon": 6.111, "country": "台灣", "kind": "橋頭"},
    {"name": "Vienna 北 老街", "zh": "維也納北方老街（示意）", "lat": 48.253, "lon": 16.373, "country": "台灣", "kind": "老街"},
    {"name": "Vienna 南 瀑布", "zh": "維也納南方瀑布（示意）", "lat": 48.163, "lon": 16.373, "country": "台灣", "kind": "瀑布"},
    {"name": "Vienna 東 溫泉", "zh": "維也納東方溫泉（示意）", "lat": 48.208, "lon": 16.418, "country": "台灣", "kind": "溫泉"},
    {"name": "Vienna 西 海灘", "zh": "維也納西方海灘（示意）", "lat": 48.208, "lon": 16.328, "country": "台灣", "kind": "海灘"},
    {"name": "Vienna 東北 山頂", "zh": "維也納東北方山頂（示意）", "lat": 48.24, "lon": 16.405, "country": "台灣", "kind": "山頂"},
    {"name": "Vienna 西南 湖畔", "zh": "維也納西南方湖畔（示意）", "lat": 48.176, "lon": 16.341, "country": "台灣", "kind": "湖畔"},
    {"name": "Vienna 東南 橋頭", "zh": "維也納東南方橋頭（示意）", "lat": 48.176, "lon": 16.405, "country": "台灣", "kind": "橋頭"},
    {"name": "Vienna 西北 車站前", "zh": "維也納西北方車站前（示意）", "lat": 48.24, "lon": 16.341, "country": "台灣", "kind": "車站前"},
    {"name": "Prague 北 瀑布", "zh": "布拉格北方瀑布（示意）", "lat": 50.12, "lon": 14.437, "country": "台灣", "kind": "瀑布"},
    {"name": "Prague 南 溫泉", "zh": "布拉格南方溫泉（示意）", "lat": 50.03, "lon": 14.437, "country": "台灣", "kind": "溫泉"},
    {"name": "Prague 東 海灘", "zh": "布拉格東方海灘（示意）", "lat": 50.075, "lon": 14.482, "country": "台灣", "kind": "海灘"},
    {"name": "Prague 西 山頂", "zh": "布拉格西方山頂（示意）", "lat": 50.075, "lon": 14.392, "country": "台灣", "kind": "山頂"},
    {"name": "Prague 東北 湖畔", "zh": "布拉格東北方湖畔（示意）", "lat": 50.107, "lon": 14.469, "country": "台灣", "kind": "湖畔"},
    {"name": "Prague 西南 橋頭", "zh": "布拉格西南方橋頭（示意）", "lat": 50.043, "lon": 14.405, "country": "台灣", "kind": "橋頭"},
    {"name": "Prague 東南 車站前", "zh": "布拉格東南方車站前（示意）", "lat": 50.043, "lon": 14.469, "country": "台灣", "kind": "車站前"},
    {"name": "Prague 西北 夜市口", "zh": "布拉格西北方夜市口（示意）", "lat": 50.107, "lon": 14.405, "country": "台灣", "kind": "夜市口"},
    {"name": "Warsaw 北 溫泉", "zh": "華沙北方溫泉（示意）", "lat": 52.274, "lon": 21.012, "country": "台灣", "kind": "溫泉"},
    {"name": "Warsaw 南 海灘", "zh": "華沙南方海灘（示意）", "lat": 52.184, "lon": 21.012, "country": "台灣", "kind": "海灘"},
    {"name": "Warsaw 東 山頂", "zh": "華沙東方山頂（示意）", "lat": 52.229, "lon": 21.057, "country": "台灣", "kind": "山頂"},
    {"name": "Warsaw 西 湖畔", "zh": "華沙西方湖畔（示意）", "lat": 52.229, "lon": 20.967, "country": "台灣", "kind": "湖畔"},
    {"name": "Warsaw 東北 橋頭", "zh": "華沙東北方橋頭（示意）", "lat": 52.261, "lon": 21.044, "country": "台灣", "kind": "橋頭"},
    {"name": "Warsaw 西南 車站前", "zh": "華沙西南方車站前（示意）", "lat": 52.197, "lon": 20.98, "country": "台灣", "kind": "車站前"},
    {"name": "Warsaw 東南 夜市口", "zh": "華沙東南方夜市口（示意）", "lat": 52.197, "lon": 21.044, "country": "台灣", "kind": "夜市口"},
    {"name": "Warsaw 西北 神社/廟宇", "zh": "華沙西北方神社/廟宇（示意）", "lat": 52.261, "lon": 20.98, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Budapest 北 海灘", "zh": "布達佩斯北方海灘（示意）", "lat": 47.542, "lon": 19.04, "country": "台灣", "kind": "海灘"},
    {"name": "Budapest 南 山頂", "zh": "布達佩斯南方山頂（示意）", "lat": 47.452, "lon": 19.04, "country": "台灣", "kind": "山頂"},
    {"name": "Budapest 東 湖畔", "zh": "布達佩斯東方湖畔（示意）", "lat": 47.497, "lon": 19.085, "country": "台灣", "kind": "湖畔"},
    {"name": "Budapest 西 橋頭", "zh": "布達佩斯西方橋頭（示意）", "lat": 47.497, "lon": 18.995, "country": "台灣", "kind": "橋頭"},
    {"name": "Budapest 東北 車站前", "zh": "布達佩斯東北方車站前（示意）", "lat": 47.529, "lon": 19.072, "country": "台灣", "kind": "車站前"},
    {"name": "Budapest 西南 夜市口", "zh": "布達佩斯西南方夜市口（示意）", "lat": 47.465, "lon": 19.008, "country": "台灣", "kind": "夜市口"},
    {"name": "Budapest 東南 神社/廟宇", "zh": "布達佩斯東南方神社/廟宇（示意）", "lat": 47.465, "lon": 19.072, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Budapest 西北 公園", "zh": "布達佩斯西北方公園（示意）", "lat": 47.529, "lon": 19.008, "country": "台灣", "kind": "公園"},
    {"name": "Athens 北 山頂", "zh": "雅典北方山頂（示意）", "lat": 38.028, "lon": 23.727, "country": "台灣", "kind": "山頂"},
    {"name": "Athens 南 湖畔", "zh": "雅典南方湖畔（示意）", "lat": 37.938, "lon": 23.727, "country": "台灣", "kind": "湖畔"},
    {"name": "Athens 東 橋頭", "zh": "雅典東方橋頭（示意）", "lat": 37.983, "lon": 23.772, "country": "台灣", "kind": "橋頭"},
    {"name": "Athens 西 車站前", "zh": "雅典西方車站前（示意）", "lat": 37.983, "lon": 23.682, "country": "台灣", "kind": "車站前"},
    {"name": "Athens 東北 夜市口", "zh": "雅典東北方夜市口（示意）", "lat": 38.015, "lon": 23.759, "country": "台灣", "kind": "夜市口"},
    {"name": "Athens 西南 神社/廟宇", "zh": "雅典西南方神社/廟宇（示意）", "lat": 37.951, "lon": 23.695, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Athens 東南 公園", "zh": "雅典東南方公園（示意）", "lat": 37.951, "lon": 23.759, "country": "台灣", "kind": "公園"},
    {"name": "Athens 西北 港灣", "zh": "雅典西北方港灣（示意）", "lat": 38.015, "lon": 23.695, "country": "台灣", "kind": "港灣"},
    {"name": "Stockholm 北 湖畔", "zh": "斯德哥爾摩北方湖畔（示意）", "lat": 59.374, "lon": 18.068, "country": "台灣", "kind": "湖畔"},
    {"name": "Stockholm 南 橋頭", "zh": "斯德哥爾摩南方橋頭（示意）", "lat": 59.284, "lon": 18.068, "country": "台灣", "kind": "橋頭"},
    {"name": "Stockholm 東 車站前", "zh": "斯德哥爾摩東方車站前（示意）", "lat": 59.329, "lon": 18.113, "country": "台灣", "kind": "車站前"},
    {"name": "Stockholm 西 夜市口", "zh": "斯德哥爾摩西方夜市口（示意）", "lat": 59.329, "lon": 18.023, "country": "台灣", "kind": "夜市口"},
    {"name": "Stockholm 東北 神社/廟宇", "zh": "斯德哥爾摩東北方神社/廟宇（示意）", "lat": 59.361, "lon": 18.1, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Stockholm 西南 公園", "zh": "斯德哥爾摩西南方公園（示意）", "lat": 59.297, "lon": 18.036, "country": "台灣", "kind": "公園"},
    {"name": "Stockholm 東南 港灣", "zh": "斯德哥爾摩東南方港灣（示意）", "lat": 59.297, "lon": 18.1, "country": "台灣", "kind": "港灣"},
    {"name": "Stockholm 西北 觀景台", "zh": "斯德哥爾摩西北方觀景台（示意）", "lat": 59.361, "lon": 18.036, "country": "台灣", "kind": "觀景台"},
    {"name": "Oslo 北 橋頭", "zh": "奧斯陸北方橋頭（示意）", "lat": 59.958, "lon": 10.752, "country": "台灣", "kind": "橋頭"},
    {"name": "Oslo 南 車站前", "zh": "奧斯陸南方車站前（示意）", "lat": 59.868, "lon": 10.752, "country": "台灣", "kind": "車站前"},
    {"name": "Oslo 東 夜市口", "zh": "奧斯陸東方夜市口（示意）", "lat": 59.913, "lon": 10.797, "country": "台灣", "kind": "夜市口"},
    {"name": "Oslo 西 神社/廟宇", "zh": "奧斯陸西方神社/廟宇（示意）", "lat": 59.913, "lon": 10.707, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Oslo 東北 公園", "zh": "奧斯陸東北方公園（示意）", "lat": 59.945, "lon": 10.784, "country": "台灣", "kind": "公園"},
    {"name": "Oslo 西南 港灣", "zh": "奧斯陸西南方港灣（示意）", "lat": 59.881, "lon": 10.72, "country": "台灣", "kind": "港灣"},
    {"name": "Oslo 東南 觀景台", "zh": "奧斯陸東南方觀景台（示意）", "lat": 59.881, "lon": 10.784, "country": "台灣", "kind": "觀景台"},
    {"name": "Oslo 西北 步道入口", "zh": "奧斯陸西北方步道入口（示意）", "lat": 59.945, "lon": 10.72, "country": "台灣", "kind": "步道入口"},
    {"name": "Copenhagen 北 車站前", "zh": "哥本哈根北方車站前（示意）", "lat": 55.721, "lon": 12.568, "country": "台灣", "kind": "車站前"},
    {"name": "Copenhagen 南 夜市口", "zh": "哥本哈根南方夜市口（示意）", "lat": 55.631, "lon": 12.568, "country": "台灣", "kind": "夜市口"},
    {"name": "Copenhagen 東 神社/廟宇", "zh": "哥本哈根東方神社/廟宇（示意）", "lat": 55.676, "lon": 12.613, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Copenhagen 西 公園", "zh": "哥本哈根西方公園（示意）", "lat": 55.676, "lon": 12.523, "country": "台灣", "kind": "公園"},
    {"name": "Copenhagen 東北 港灣", "zh": "哥本哈根東北方港灣（示意）", "lat": 55.708, "lon": 12.6, "country": "台灣", "kind": "港灣"},
    {"name": "Copenhagen 西南 觀景台", "zh": "哥本哈根西南方觀景台（示意）", "lat": 55.644, "lon": 12.536, "country": "台灣", "kind": "觀景台"},
    {"name": "Copenhagen 東南 步道入口", "zh": "哥本哈根東南方步道入口（示意）", "lat": 55.644, "lon": 12.6, "country": "台灣", "kind": "步道入口"},
    {"name": "Copenhagen 西北 燈塔", "zh": "哥本哈根西北方燈塔（示意）", "lat": 55.708, "lon": 12.536, "country": "台灣", "kind": "燈塔"},
    {"name": "Helsinki 北 夜市口", "zh": "赫爾辛基北方夜市口（示意）", "lat": 60.214, "lon": 24.938, "country": "台灣", "kind": "夜市口"},
    {"name": "Helsinki 南 神社/廟宇", "zh": "赫爾辛基南方神社/廟宇（示意）", "lat": 60.124, "lon": 24.938, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Helsinki 東 公園", "zh": "赫爾辛基東方公園（示意）", "lat": 60.169, "lon": 24.983, "country": "台灣", "kind": "公園"},
    {"name": "Helsinki 西 港灣", "zh": "赫爾辛基西方港灣（示意）", "lat": 60.169, "lon": 24.893, "country": "台灣", "kind": "港灣"},
    {"name": "Helsinki 東北 觀景台", "zh": "赫爾辛基東北方觀景台（示意）", "lat": 60.201, "lon": 24.97, "country": "台灣", "kind": "觀景台"},
    {"name": "Helsinki 西南 步道入口", "zh": "赫爾辛基西南方步道入口（示意）", "lat": 60.137, "lon": 24.906, "country": "台灣", "kind": "步道入口"},
    {"name": "Helsinki 東南 燈塔", "zh": "赫爾辛基東南方燈塔（示意）", "lat": 60.137, "lon": 24.97, "country": "台灣", "kind": "燈塔"},
    {"name": "Helsinki 西北 漁港", "zh": "赫爾辛基西北方漁港（示意）", "lat": 60.201, "lon": 24.906, "country": "台灣", "kind": "漁港"},
    {"name": "Reykjavik 北 神社/廟宇", "zh": "雷克雅維克北方神社/廟宇（示意）", "lat": 64.191, "lon": -21.942, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Reykjavik 南 公園", "zh": "雷克雅維克南方公園（示意）", "lat": 64.101, "lon": -21.942, "country": "台灣", "kind": "公園"},
    {"name": "Reykjavik 東 港灣", "zh": "雷克雅維克東方港灣（示意）", "lat": 64.146, "lon": -21.897, "country": "台灣", "kind": "港灣"},
    {"name": "Reykjavik 西 觀景台", "zh": "雷克雅維克西方觀景台（示意）", "lat": 64.146, "lon": -21.987, "country": "台灣", "kind": "觀景台"},
    {"name": "Reykjavik 東北 步道入口", "zh": "雷克雅維克東北方步道入口（示意）", "lat": 64.178, "lon": -21.91, "country": "台灣", "kind": "步道入口"},
    {"name": "Reykjavik 西南 燈塔", "zh": "雷克雅維克西南方燈塔（示意）", "lat": 64.114, "lon": -21.974, "country": "台灣", "kind": "燈塔"},
    {"name": "Reykjavik 東南 漁港", "zh": "雷克雅維克東南方漁港（示意）", "lat": 64.114, "lon": -21.91, "country": "台灣", "kind": "漁港"},
    {"name": "Reykjavik 西北 老街", "zh": "雷克雅維克西北方老街（示意）", "lat": 64.178, "lon": -21.974, "country": "台灣", "kind": "老街"},
    {"name": "Dublin 北 公園", "zh": "都柏林北方公園（示意）", "lat": 53.394, "lon": -6.26, "country": "台灣", "kind": "公園"},
    {"name": "Dublin 南 港灣", "zh": "都柏林南方港灣（示意）", "lat": 53.304, "lon": -6.26, "country": "台灣", "kind": "港灣"},
    {"name": "Dublin 東 觀景台", "zh": "都柏林東方觀景台（示意）", "lat": 53.349, "lon": -6.215, "country": "台灣", "kind": "觀景台"},
    {"name": "Dublin 西 步道入口", "zh": "都柏林西方步道入口（示意）", "lat": 53.349, "lon": -6.305, "country": "台灣", "kind": "步道入口"},
    {"name": "Dublin 東北 燈塔", "zh": "都柏林東北方燈塔（示意）", "lat": 53.381, "lon": -6.228, "country": "台灣", "kind": "燈塔"},
    {"name": "Dublin 西南 漁港", "zh": "都柏林西南方漁港（示意）", "lat": 53.317, "lon": -6.292, "country": "台灣", "kind": "漁港"},
    {"name": "Dublin 東南 老街", "zh": "都柏林東南方老街（示意）", "lat": 53.317, "lon": -6.228, "country": "台灣", "kind": "老街"},
    {"name": "Dublin 西北 瀑布", "zh": "都柏林西北方瀑布（示意）", "lat": 53.381, "lon": -6.292, "country": "台灣", "kind": "瀑布"},
    {"name": "Edinburgh 北 港灣", "zh": "愛丁堡北方港灣（示意）", "lat": 55.998, "lon": -3.188, "country": "台灣", "kind": "港灣"},
    {"name": "Edinburgh 南 觀景台", "zh": "愛丁堡南方觀景台（示意）", "lat": 55.908, "lon": -3.188, "country": "台灣", "kind": "觀景台"},
    {"name": "Edinburgh 東 步道入口", "zh": "愛丁堡東方步道入口（示意）", "lat": 55.953, "lon": -3.143, "country": "台灣", "kind": "步道入口"},
    {"name": "Edinburgh 西 燈塔", "zh": "愛丁堡西方燈塔（示意）", "lat": 55.953, "lon": -3.233, "country": "台灣", "kind": "燈塔"},
    {"name": "Edinburgh 東北 漁港", "zh": "愛丁堡東北方漁港（示意）", "lat": 55.985, "lon": -3.156, "country": "台灣", "kind": "漁港"},
    {"name": "Edinburgh 西南 老街", "zh": "愛丁堡西南方老街（示意）", "lat": 55.921, "lon": -3.22, "country": "台灣", "kind": "老街"},
    {"name": "Edinburgh 東南 瀑布", "zh": "愛丁堡東南方瀑布（示意）", "lat": 55.921, "lon": -3.156, "country": "台灣", "kind": "瀑布"},
    {"name": "Edinburgh 西北 溫泉", "zh": "愛丁堡西北方溫泉（示意）", "lat": 55.985, "lon": -3.22, "country": "台灣", "kind": "溫泉"},
    {"name": "Moscow 北 觀景台", "zh": "莫斯科北方觀景台（示意）", "lat": 55.8, "lon": 37.617, "country": "台灣", "kind": "觀景台"},
    {"name": "Moscow 南 步道入口", "zh": "莫斯科南方步道入口（示意）", "lat": 55.71, "lon": 37.617, "country": "台灣", "kind": "步道入口"},
    {"name": "Moscow 東 燈塔", "zh": "莫斯科東方燈塔（示意）", "lat": 55.755, "lon": 37.662, "country": "台灣", "kind": "燈塔"},
    {"name": "Moscow 西 漁港", "zh": "莫斯科西方漁港（示意）", "lat": 55.755, "lon": 37.572, "country": "台灣", "kind": "漁港"},
    {"name": "Moscow 東北 老街", "zh": "莫斯科東北方老街（示意）", "lat": 55.787, "lon": 37.649, "country": "台灣", "kind": "老街"},
    {"name": "Moscow 西南 瀑布", "zh": "莫斯科西南方瀑布（示意）", "lat": 55.723, "lon": 37.585, "country": "台灣", "kind": "瀑布"},
    {"name": "Moscow 東南 溫泉", "zh": "莫斯科東南方溫泉（示意）", "lat": 55.723, "lon": 37.649, "country": "台灣", "kind": "溫泉"},
    {"name": "Moscow 西北 海灘", "zh": "莫斯科西北方海灘（示意）", "lat": 55.787, "lon": 37.585, "country": "台灣", "kind": "海灘"},
    {"name": "St Petersburg 北 步道入口", "zh": "聖彼得堡北方步道入口（示意）", "lat": 59.976, "lon": 30.36, "country": "台灣", "kind": "步道入口"},
    {"name": "St Petersburg 南 燈塔", "zh": "聖彼得堡南方燈塔（示意）", "lat": 59.886, "lon": 30.36, "country": "台灣", "kind": "燈塔"},
    {"name": "St Petersburg 東 漁港", "zh": "聖彼得堡東方漁港（示意）", "lat": 59.931, "lon": 30.405, "country": "台灣", "kind": "漁港"},
    {"name": "St Petersburg 西 老街", "zh": "聖彼得堡西方老街（示意）", "lat": 59.931, "lon": 30.315, "country": "台灣", "kind": "老街"},
    {"name": "St Petersburg 東北 瀑布", "zh": "聖彼得堡東北方瀑布（示意）", "lat": 59.963, "lon": 30.392, "country": "台灣", "kind": "瀑布"},
    {"name": "St Petersburg 西南 溫泉", "zh": "聖彼得堡西南方溫泉（示意）", "lat": 59.899, "lon": 30.328, "country": "台灣", "kind": "溫泉"},
    {"name": "St Petersburg 東南 海灘", "zh": "聖彼得堡東南方海灘（示意）", "lat": 59.899, "lon": 30.392, "country": "台灣", "kind": "海灘"},
    {"name": "St Petersburg 西北 山頂", "zh": "聖彼得堡西北方山頂（示意）", "lat": 59.963, "lon": 30.328, "country": "台灣", "kind": "山頂"},
    {"name": "Kyiv 北 燈塔", "zh": "基輔北方燈塔（示意）", "lat": 50.495, "lon": 30.523, "country": "台灣", "kind": "燈塔"},
    {"name": "Kyiv 南 漁港", "zh": "基輔南方漁港（示意）", "lat": 50.405, "lon": 30.523, "country": "台灣", "kind": "漁港"},
    {"name": "Kyiv 東 老街", "zh": "基輔東方老街（示意）", "lat": 50.45, "lon": 30.568, "country": "台灣", "kind": "老街"},
    {"name": "Kyiv 西 瀑布", "zh": "基輔西方瀑布（示意）", "lat": 50.45, "lon": 30.478, "country": "台灣", "kind": "瀑布"},
    {"name": "Kyiv 東北 溫泉", "zh": "基輔東北方溫泉（示意）", "lat": 50.482, "lon": 30.555, "country": "台灣", "kind": "溫泉"},
    {"name": "Kyiv 西南 海灘", "zh": "基輔西南方海灘（示意）", "lat": 50.418, "lon": 30.491, "country": "台灣", "kind": "海灘"},
    {"name": "Kyiv 東南 山頂", "zh": "基輔東南方山頂（示意）", "lat": 50.418, "lon": 30.555, "country": "台灣", "kind": "山頂"},
    {"name": "Kyiv 西北 湖畔", "zh": "基輔西北方湖畔（示意）", "lat": 50.482, "lon": 30.491, "country": "台灣", "kind": "湖畔"},
    {"name": "New York 北 漁港", "zh": "紐約北方漁港（示意）", "lat": 40.757, "lon": -74.005, "country": "台灣", "kind": "漁港"},
    {"name": "New York 南 老街", "zh": "紐約南方老街（示意）", "lat": 40.667, "lon": -74.005, "country": "台灣", "kind": "老街"},
    {"name": "New York 東 瀑布", "zh": "紐約東方瀑布（示意）", "lat": 40.712, "lon": -73.96, "country": "台灣", "kind": "瀑布"},
    {"name": "New York 西 溫泉", "zh": "紐約西方溫泉（示意）", "lat": 40.712, "lon": -74.05, "country": "台灣", "kind": "溫泉"},
    {"name": "New York 東北 海灘", "zh": "紐約東北方海灘（示意）", "lat": 40.744, "lon": -73.973, "country": "台灣", "kind": "海灘"},
    {"name": "New York 西南 山頂", "zh": "紐約西南方山頂（示意）", "lat": 40.68, "lon": -74.037, "country": "台灣", "kind": "山頂"},
    {"name": "New York 東南 湖畔", "zh": "紐約東南方湖畔（示意）", "lat": 40.68, "lon": -73.973, "country": "台灣", "kind": "湖畔"},
    {"name": "New York 西北 橋頭", "zh": "紐約西北方橋頭（示意）", "lat": 40.744, "lon": -74.037, "country": "台灣", "kind": "橋頭"},
    {"name": "Los Angeles 北 老街", "zh": "洛杉磯北方老街（示意）", "lat": 34.097, "lon": -118.243, "country": "台灣", "kind": "老街"},
    {"name": "Los Angeles 南 瀑布", "zh": "洛杉磯南方瀑布（示意）", "lat": 34.007, "lon": -118.243, "country": "台灣", "kind": "瀑布"},
    {"name": "Los Angeles 東 溫泉", "zh": "洛杉磯東方溫泉（示意）", "lat": 34.052, "lon": -118.198, "country": "台灣", "kind": "溫泉"},
    {"name": "Los Angeles 西 海灘", "zh": "洛杉磯西方海灘（示意）", "lat": 34.052, "lon": -118.288, "country": "台灣", "kind": "海灘"},
    {"name": "Los Angeles 東北 山頂", "zh": "洛杉磯東北方山頂（示意）", "lat": 34.084, "lon": -118.211, "country": "台灣", "kind": "山頂"},
    {"name": "Los Angeles 西南 湖畔", "zh": "洛杉磯西南方湖畔（示意）", "lat": 34.02, "lon": -118.275, "country": "台灣", "kind": "湖畔"},
    {"name": "Los Angeles 東南 橋頭", "zh": "洛杉磯東南方橋頭（示意）", "lat": 34.02, "lon": -118.211, "country": "台灣", "kind": "橋頭"},
    {"name": "Los Angeles 西北 車站前", "zh": "洛杉磯西北方車站前（示意）", "lat": 34.084, "lon": -118.275, "country": "台灣", "kind": "車站前"},
    {"name": "San Francisco 北 瀑布", "zh": "舊金山北方瀑布（示意）", "lat": 37.819, "lon": -122.419, "country": "台灣", "kind": "瀑布"},
    {"name": "San Francisco 南 溫泉", "zh": "舊金山南方溫泉（示意）", "lat": 37.729, "lon": -122.419, "country": "台灣", "kind": "溫泉"},
    {"name": "San Francisco 東 海灘", "zh": "舊金山東方海灘（示意）", "lat": 37.774, "lon": -122.374, "country": "台灣", "kind": "海灘"},
    {"name": "San Francisco 西 山頂", "zh": "舊金山西方山頂（示意）", "lat": 37.774, "lon": -122.464, "country": "台灣", "kind": "山頂"},
    {"name": "San Francisco 東北 湖畔", "zh": "舊金山東北方湖畔（示意）", "lat": 37.806, "lon": -122.387, "country": "台灣", "kind": "湖畔"},
    {"name": "San Francisco 西南 橋頭", "zh": "舊金山西南方橋頭（示意）", "lat": 37.742, "lon": -122.451, "country": "台灣", "kind": "橋頭"},
    {"name": "San Francisco 東南 車站前", "zh": "舊金山東南方車站前（示意）", "lat": 37.742, "lon": -122.387, "country": "台灣", "kind": "車站前"},
    {"name": "San Francisco 西北 夜市口", "zh": "舊金山西北方夜市口（示意）", "lat": 37.806, "lon": -122.451, "country": "台灣", "kind": "夜市口"},
    {"name": "Seattle 北 溫泉", "zh": "西雅圖北方溫泉（示意）", "lat": 47.651, "lon": -122.332, "country": "台灣", "kind": "溫泉"},
    {"name": "Seattle 南 海灘", "zh": "西雅圖南方海灘（示意）", "lat": 47.561, "lon": -122.332, "country": "台灣", "kind": "海灘"},
    {"name": "Seattle 東 山頂", "zh": "西雅圖東方山頂（示意）", "lat": 47.606, "lon": -122.287, "country": "台灣", "kind": "山頂"},
    {"name": "Seattle 西 湖畔", "zh": "西雅圖西方湖畔（示意）", "lat": 47.606, "lon": -122.377, "country": "台灣", "kind": "湖畔"},
    {"name": "Seattle 東北 橋頭", "zh": "西雅圖東北方橋頭（示意）", "lat": 47.638, "lon": -122.3, "country": "台灣", "kind": "橋頭"},
    {"name": "Seattle 西南 車站前", "zh": "西雅圖西南方車站前（示意）", "lat": 47.574, "lon": -122.364, "country": "台灣", "kind": "車站前"},
    {"name": "Seattle 東南 夜市口", "zh": "西雅圖東南方夜市口（示意）", "lat": 47.574, "lon": -122.3, "country": "台灣", "kind": "夜市口"},
    {"name": "Seattle 西北 神社/廟宇", "zh": "西雅圖西北方神社/廟宇（示意）", "lat": 47.638, "lon": -122.364, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Chicago 北 海灘", "zh": "芝加哥北方海灘（示意）", "lat": 41.923, "lon": -87.629, "country": "台灣", "kind": "海灘"},
    {"name": "Chicago 南 山頂", "zh": "芝加哥南方山頂（示意）", "lat": 41.833, "lon": -87.629, "country": "台灣", "kind": "山頂"},
    {"name": "Chicago 東 湖畔", "zh": "芝加哥東方湖畔（示意）", "lat": 41.878, "lon": -87.584, "country": "台灣", "kind": "湖畔"},
    {"name": "Chicago 西 橋頭", "zh": "芝加哥西方橋頭（示意）", "lat": 41.878, "lon": -87.674, "country": "台灣", "kind": "橋頭"},
    {"name": "Chicago 東北 車站前", "zh": "芝加哥東北方車站前（示意）", "lat": 41.91, "lon": -87.597, "country": "台灣", "kind": "車站前"},
    {"name": "Chicago 西南 夜市口", "zh": "芝加哥西南方夜市口（示意）", "lat": 41.846, "lon": -87.661, "country": "台灣", "kind": "夜市口"},
    {"name": "Chicago 東南 神社/廟宇", "zh": "芝加哥東南方神社/廟宇（示意）", "lat": 41.846, "lon": -87.597, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Chicago 西北 公園", "zh": "芝加哥西北方公園（示意）", "lat": 41.91, "lon": -87.661, "country": "台灣", "kind": "公園"},
    {"name": "Houston 北 山頂", "zh": "休士頓北方山頂（示意）", "lat": 29.805, "lon": -95.369, "country": "台灣", "kind": "山頂"},
    {"name": "Houston 南 湖畔", "zh": "休士頓南方湖畔（示意）", "lat": 29.715, "lon": -95.369, "country": "台灣", "kind": "湖畔"},
    {"name": "Houston 東 橋頭", "zh": "休士頓東方橋頭（示意）", "lat": 29.76, "lon": -95.324, "country": "台灣", "kind": "橋頭"},
    {"name": "Houston 西 車站前", "zh": "休士頓西方車站前（示意）", "lat": 29.76, "lon": -95.414, "country": "台灣", "kind": "車站前"},
    {"name": "Houston 東北 夜市口", "zh": "休士頓東北方夜市口（示意）", "lat": 29.792, "lon": -95.337, "country": "台灣", "kind": "夜市口"},
    {"name": "Houston 西南 神社/廟宇", "zh": "休士頓西南方神社/廟宇（示意）", "lat": 29.728, "lon": -95.401, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Houston 東南 公園", "zh": "休士頓東南方公園（示意）", "lat": 29.728, "lon": -95.337, "country": "台灣", "kind": "公園"},
    {"name": "Houston 西北 港灣", "zh": "休士頓西北方港灣（示意）", "lat": 29.792, "lon": -95.401, "country": "台灣", "kind": "港灣"},
    {"name": "Dallas 北 湖畔", "zh": "達拉斯北方湖畔（示意）", "lat": 32.821, "lon": -96.796, "country": "台灣", "kind": "湖畔"},
    {"name": "Dallas 南 橋頭", "zh": "達拉斯南方橋頭（示意）", "lat": 32.731, "lon": -96.796, "country": "台灣", "kind": "橋頭"},
    {"name": "Dallas 東 車站前", "zh": "達拉斯東方車站前（示意）", "lat": 32.776, "lon": -96.751, "country": "台灣", "kind": "車站前"},
    {"name": "Dallas 西 夜市口", "zh": "達拉斯西方夜市口（示意）", "lat": 32.776, "lon": -96.841, "country": "台灣", "kind": "夜市口"},
    {"name": "Dallas 東北 神社/廟宇", "zh": "達拉斯東北方神社/廟宇（示意）", "lat": 32.808, "lon": -96.764, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Dallas 西南 公園", "zh": "達拉斯西南方公園（示意）", "lat": 32.744, "lon": -96.828, "country": "台灣", "kind": "公園"},
    {"name": "Dallas 東南 港灣", "zh": "達拉斯東南方港灣（示意）", "lat": 32.744, "lon": -96.764, "country": "台灣", "kind": "港灣"},
    {"name": "Dallas 西北 觀景台", "zh": "達拉斯西北方觀景台（示意）", "lat": 32.808, "lon": -96.828, "country": "台灣", "kind": "觀景台"},
    {"name": "Miami 北 橋頭", "zh": "邁阿密北方橋頭（示意）", "lat": 25.806, "lon": -80.191, "country": "台灣", "kind": "橋頭"},
    {"name": "Miami 南 車站前", "zh": "邁阿密南方車站前（示意）", "lat": 25.716, "lon": -80.191, "country": "台灣", "kind": "車站前"},
    {"name": "Miami 東 夜市口", "zh": "邁阿密東方夜市口（示意）", "lat": 25.761, "lon": -80.146, "country": "台灣", "kind": "夜市口"},
    {"name": "Miami 西 神社/廟宇", "zh": "邁阿密西方神社/廟宇（示意）", "lat": 25.761, "lon": -80.236, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Miami 東北 公園", "zh": "邁阿密東北方公園（示意）", "lat": 25.793, "lon": -80.159, "country": "台灣", "kind": "公園"},
    {"name": "Miami 西南 港灣", "zh": "邁阿密西南方港灣（示意）", "lat": 25.729, "lon": -80.223, "country": "台灣", "kind": "港灣"},
    {"name": "Miami 東南 觀景台", "zh": "邁阿密東南方觀景台（示意）", "lat": 25.729, "lon": -80.159, "country": "台灣", "kind": "觀景台"},
    {"name": "Miami 西北 步道入口", "zh": "邁阿密西北方步道入口（示意）", "lat": 25.793, "lon": -80.223, "country": "台灣", "kind": "步道入口"},
    {"name": "Boston 北 車站前", "zh": "波士頓北方車站前（示意）", "lat": 42.405, "lon": -71.058, "country": "台灣", "kind": "車站前"},
    {"name": "Boston 南 夜市口", "zh": "波士頓南方夜市口（示意）", "lat": 42.315, "lon": -71.058, "country": "台灣", "kind": "夜市口"},
    {"name": "Boston 東 神社/廟宇", "zh": "波士頓東方神社/廟宇（示意）", "lat": 42.36, "lon": -71.013, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Boston 西 公園", "zh": "波士頓西方公園（示意）", "lat": 42.36, "lon": -71.103, "country": "台灣", "kind": "公園"},
    {"name": "Boston 東北 港灣", "zh": "波士頓東北方港灣（示意）", "lat": 42.392, "lon": -71.026, "country": "台灣", "kind": "港灣"},
    {"name": "Boston 西南 觀景台", "zh": "波士頓西南方觀景台（示意）", "lat": 42.328, "lon": -71.09, "country": "台灣", "kind": "觀景台"},
    {"name": "Boston 東南 步道入口", "zh": "波士頓東南方步道入口（示意）", "lat": 42.328, "lon": -71.026, "country": "台灣", "kind": "步道入口"},
    {"name": "Boston 西北 燈塔", "zh": "波士頓西北方燈塔（示意）", "lat": 42.392, "lon": -71.09, "country": "台灣", "kind": "燈塔"},
    {"name": "Washington DC 北 夜市口", "zh": "華盛頓特區北方夜市口（示意）", "lat": 38.952, "lon": -77.036, "country": "台灣", "kind": "夜市口"},
    {"name": "Washington DC 南 神社/廟宇", "zh": "華盛頓特區南方神社/廟宇（示意）", "lat": 38.862, "lon": -77.036, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Washington DC 東 公園", "zh": "華盛頓特區東方公園（示意）", "lat": 38.907, "lon": -76.991, "country": "台灣", "kind": "公園"},
    {"name": "Washington DC 西 港灣", "zh": "華盛頓特區西方港灣（示意）", "lat": 38.907, "lon": -77.081, "country": "台灣", "kind": "港灣"},
    {"name": "Washington DC 東北 觀景台", "zh": "華盛頓特區東北方觀景台（示意）", "lat": 38.939, "lon": -77.004, "country": "台灣", "kind": "觀景台"},
    {"name": "Washington DC 西南 步道入口", "zh": "華盛頓特區西南方步道入口（示意）", "lat": 38.875, "lon": -77.068, "country": "台灣", "kind": "步道入口"},
    {"name": "Washington DC 東南 燈塔", "zh": "華盛頓特區東南方燈塔（示意）", "lat": 38.875, "lon": -77.004, "country": "台灣", "kind": "燈塔"},
    {"name": "Washington DC 西北 漁港", "zh": "華盛頓特區西北方漁港（示意）", "lat": 38.939, "lon": -77.068, "country": "台灣", "kind": "漁港"},
    {"name": "Las Vegas 北 神社/廟宇", "zh": "拉斯維加斯北方神社/廟宇（示意）", "lat": 36.214, "lon": -115.139, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Las Vegas 南 公園", "zh": "拉斯維加斯南方公園（示意）", "lat": 36.124, "lon": -115.139, "country": "台灣", "kind": "公園"},
    {"name": "Las Vegas 東 港灣", "zh": "拉斯維加斯東方港灣（示意）", "lat": 36.169, "lon": -115.094, "country": "台灣", "kind": "港灣"},
    {"name": "Las Vegas 西 觀景台", "zh": "拉斯維加斯西方觀景台（示意）", "lat": 36.169, "lon": -115.184, "country": "台灣", "kind": "觀景台"},
    {"name": "Las Vegas 東北 步道入口", "zh": "拉斯維加斯東北方步道入口（示意）", "lat": 36.201, "lon": -115.107, "country": "台灣", "kind": "步道入口"},
    {"name": "Las Vegas 西南 燈塔", "zh": "拉斯維加斯西南方燈塔（示意）", "lat": 36.137, "lon": -115.171, "country": "台灣", "kind": "燈塔"},
    {"name": "Las Vegas 東南 漁港", "zh": "拉斯維加斯東南方漁港（示意）", "lat": 36.137, "lon": -115.107, "country": "台灣", "kind": "漁港"},
    {"name": "Las Vegas 西北 老街", "zh": "拉斯維加斯西北方老街（示意）", "lat": 36.201, "lon": -115.171, "country": "台灣", "kind": "老街"},
    {"name": "Denver 北 公園", "zh": "丹佛北方公園（示意）", "lat": 39.784, "lon": -104.99, "country": "台灣", "kind": "公園"},
    {"name": "Denver 南 港灣", "zh": "丹佛南方港灣（示意）", "lat": 39.694, "lon": -104.99, "country": "台灣", "kind": "港灣"},
    {"name": "Denver 東 觀景台", "zh": "丹佛東方觀景台（示意）", "lat": 39.739, "lon": -104.945, "country": "台灣", "kind": "觀景台"},
    {"name": "Denver 西 步道入口", "zh": "丹佛西方步道入口（示意）", "lat": 39.739, "lon": -105.035, "country": "台灣", "kind": "步道入口"},
    {"name": "Denver 東北 燈塔", "zh": "丹佛東北方燈塔（示意）", "lat": 39.771, "lon": -104.958, "country": "台灣", "kind": "燈塔"},
    {"name": "Denver 西南 漁港", "zh": "丹佛西南方漁港（示意）", "lat": 39.707, "lon": -105.022, "country": "台灣", "kind": "漁港"},
    {"name": "Denver 東南 老街", "zh": "丹佛東南方老街（示意）", "lat": 39.707, "lon": -104.958, "country": "台灣", "kind": "老街"},
    {"name": "Denver 西北 瀑布", "zh": "丹佛西北方瀑布（示意）", "lat": 39.771, "lon": -105.022, "country": "台灣", "kind": "瀑布"},
    {"name": "Phoenix 北 港灣", "zh": "鳳凰城北方港灣（示意）", "lat": 33.493, "lon": -112.074, "country": "台灣", "kind": "港灣"},
    {"name": "Phoenix 南 觀景台", "zh": "鳳凰城南方觀景台（示意）", "lat": 33.403, "lon": -112.074, "country": "台灣", "kind": "觀景台"},
    {"name": "Phoenix 東 步道入口", "zh": "鳳凰城東方步道入口（示意）", "lat": 33.448, "lon": -112.029, "country": "台灣", "kind": "步道入口"},
    {"name": "Phoenix 西 燈塔", "zh": "鳳凰城西方燈塔（示意）", "lat": 33.448, "lon": -112.119, "country": "台灣", "kind": "燈塔"},
    {"name": "Phoenix 東北 漁港", "zh": "鳳凰城東北方漁港（示意）", "lat": 33.48, "lon": -112.042, "country": "台灣", "kind": "漁港"},
    {"name": "Phoenix 西南 老街", "zh": "鳳凰城西南方老街（示意）", "lat": 33.416, "lon": -112.106, "country": "台灣", "kind": "老街"},
    {"name": "Phoenix 東南 瀑布", "zh": "鳳凰城東南方瀑布（示意）", "lat": 33.416, "lon": -112.042, "country": "台灣", "kind": "瀑布"},
    {"name": "Phoenix 西北 溫泉", "zh": "鳳凰城西北方溫泉（示意）", "lat": 33.48, "lon": -112.106, "country": "台灣", "kind": "溫泉"},
    {"name": "Atlanta 北 觀景台", "zh": "亞特蘭大北方觀景台（示意）", "lat": 33.794, "lon": -84.388, "country": "台灣", "kind": "觀景台"},
    {"name": "Atlanta 南 步道入口", "zh": "亞特蘭大南方步道入口（示意）", "lat": 33.704, "lon": -84.388, "country": "台灣", "kind": "步道入口"},
    {"name": "Atlanta 東 燈塔", "zh": "亞特蘭大東方燈塔（示意）", "lat": 33.749, "lon": -84.343, "country": "台灣", "kind": "燈塔"},
    {"name": "Atlanta 西 漁港", "zh": "亞特蘭大西方漁港（示意）", "lat": 33.749, "lon": -84.433, "country": "台灣", "kind": "漁港"},
    {"name": "Atlanta 東北 老街", "zh": "亞特蘭大東北方老街（示意）", "lat": 33.781, "lon": -84.356, "country": "台灣", "kind": "老街"},
    {"name": "Atlanta 西南 瀑布", "zh": "亞特蘭大西南方瀑布（示意）", "lat": 33.717, "lon": -84.42, "country": "台灣", "kind": "瀑布"},
    {"name": "Atlanta 東南 溫泉", "zh": "亞特蘭大東南方溫泉（示意）", "lat": 33.717, "lon": -84.356, "country": "台灣", "kind": "溫泉"},
    {"name": "Atlanta 西北 海灘", "zh": "亞特蘭大西北方海灘（示意）", "lat": 33.781, "lon": -84.42, "country": "台灣", "kind": "海灘"},
    {"name": "Honolulu 北 步道入口", "zh": "檀香山北方步道入口（示意）", "lat": 21.354, "lon": -157.858, "country": "台灣", "kind": "步道入口"},
    {"name": "Honolulu 南 燈塔", "zh": "檀香山南方燈塔（示意）", "lat": 21.264, "lon": -157.858, "country": "台灣", "kind": "燈塔"},
    {"name": "Honolulu 東 漁港", "zh": "檀香山東方漁港（示意）", "lat": 21.309, "lon": -157.813, "country": "台灣", "kind": "漁港"},
    {"name": "Honolulu 西 老街", "zh": "檀香山西方老街（示意）", "lat": 21.309, "lon": -157.903, "country": "台灣", "kind": "老街"},
    {"name": "Honolulu 東北 瀑布", "zh": "檀香山東北方瀑布（示意）", "lat": 21.341, "lon": -157.826, "country": "台灣", "kind": "瀑布"},
    {"name": "Honolulu 西南 溫泉", "zh": "檀香山西南方溫泉（示意）", "lat": 21.277, "lon": -157.89, "country": "台灣", "kind": "溫泉"},
    {"name": "Honolulu 東南 海灘", "zh": "檀香山東南方海灘（示意）", "lat": 21.277, "lon": -157.826, "country": "台灣", "kind": "海灘"},
    {"name": "Honolulu 西北 山頂", "zh": "檀香山西北方山頂（示意）", "lat": 21.341, "lon": -157.89, "country": "台灣", "kind": "山頂"},
    {"name": "Anchorage 北 燈塔", "zh": "安克拉治北方燈塔（示意）", "lat": 61.263, "lon": -149.9, "country": "台灣", "kind": "燈塔"},
    {"name": "Anchorage 南 漁港", "zh": "安克拉治南方漁港（示意）", "lat": 61.173, "lon": -149.9, "country": "台灣", "kind": "漁港"},
    {"name": "Anchorage 東 老街", "zh": "安克拉治東方老街（示意）", "lat": 61.218, "lon": -149.855, "country": "台灣", "kind": "老街"},
    {"name": "Anchorage 西 瀑布", "zh": "安克拉治西方瀑布（示意）", "lat": 61.218, "lon": -149.945, "country": "台灣", "kind": "瀑布"},
    {"name": "Anchorage 東北 溫泉", "zh": "安克拉治東北方溫泉（示意）", "lat": 61.25, "lon": -149.868, "country": "台灣", "kind": "溫泉"},
    {"name": "Anchorage 西南 海灘", "zh": "安克拉治西南方海灘（示意）", "lat": 61.186, "lon": -149.932, "country": "台灣", "kind": "海灘"},
    {"name": "Anchorage 東南 山頂", "zh": "安克拉治東南方山頂（示意）", "lat": 61.186, "lon": -149.868, "country": "台灣", "kind": "山頂"},
    {"name": "Anchorage 西北 湖畔", "zh": "安克拉治西北方湖畔（示意）", "lat": 61.25, "lon": -149.932, "country": "台灣", "kind": "湖畔"},
    {"name": "Toronto 北 漁港", "zh": "多倫多北方漁港（示意）", "lat": 43.698, "lon": -79.383, "country": "台灣", "kind": "漁港"},
    {"name": "Toronto 南 老街", "zh": "多倫多南方老街（示意）", "lat": 43.608, "lon": -79.383, "country": "台灣", "kind": "老街"},
    {"name": "Toronto 東 瀑布", "zh": "多倫多東方瀑布（示意）", "lat": 43.653, "lon": -79.338, "country": "台灣", "kind": "瀑布"},
    {"name": "Toronto 西 溫泉", "zh": "多倫多西方溫泉（示意）", "lat": 43.653, "lon": -79.428, "country": "台灣", "kind": "溫泉"},
    {"name": "Toronto 東北 海灘", "zh": "多倫多東北方海灘（示意）", "lat": 43.685, "lon": -79.351, "country": "台灣", "kind": "海灘"},
    {"name": "Toronto 西南 山頂", "zh": "多倫多西南方山頂（示意）", "lat": 43.621, "lon": -79.415, "country": "台灣", "kind": "山頂"},
    {"name": "Toronto 東南 湖畔", "zh": "多倫多東南方湖畔（示意）", "lat": 43.621, "lon": -79.351, "country": "台灣", "kind": "湖畔"},
    {"name": "Toronto 西北 橋頭", "zh": "多倫多西北方橋頭（示意）", "lat": 43.685, "lon": -79.415, "country": "台灣", "kind": "橋頭"},
    {"name": "Vancouver 北 老街", "zh": "溫哥華北方老街（示意）", "lat": 49.327, "lon": -123.12, "country": "台灣", "kind": "老街"},
    {"name": "Vancouver 南 瀑布", "zh": "溫哥華南方瀑布（示意）", "lat": 49.237, "lon": -123.12, "country": "台灣", "kind": "瀑布"},
    {"name": "Vancouver 東 溫泉", "zh": "溫哥華東方溫泉（示意）", "lat": 49.282, "lon": -123.075, "country": "台灣", "kind": "溫泉"},
    {"name": "Vancouver 西 海灘", "zh": "溫哥華西方海灘（示意）", "lat": 49.282, "lon": -123.165, "country": "台灣", "kind": "海灘"},
    {"name": "Vancouver 東北 山頂", "zh": "溫哥華東北方山頂（示意）", "lat": 49.314, "lon": -123.088, "country": "台灣", "kind": "山頂"},
    {"name": "Vancouver 西南 湖畔", "zh": "溫哥華西南方湖畔（示意）", "lat": 49.25, "lon": -123.152, "country": "台灣", "kind": "湖畔"},
    {"name": "Vancouver 東南 橋頭", "zh": "溫哥華東南方橋頭（示意）", "lat": 49.25, "lon": -123.088, "country": "台灣", "kind": "橋頭"},
    {"name": "Vancouver 西北 車站前", "zh": "溫哥華西北方車站前（示意）", "lat": 49.314, "lon": -123.152, "country": "台灣", "kind": "車站前"},
    {"name": "Montreal 北 瀑布", "zh": "蒙特婁北方瀑布（示意）", "lat": 45.546, "lon": -73.567, "country": "台灣", "kind": "瀑布"},
    {"name": "Montreal 南 溫泉", "zh": "蒙特婁南方溫泉（示意）", "lat": 45.456, "lon": -73.567, "country": "台灣", "kind": "溫泉"},
    {"name": "Montreal 東 海灘", "zh": "蒙特婁東方海灘（示意）", "lat": 45.501, "lon": -73.522, "country": "台灣", "kind": "海灘"},
    {"name": "Montreal 西 山頂", "zh": "蒙特婁西方山頂（示意）", "lat": 45.501, "lon": -73.612, "country": "台灣", "kind": "山頂"},
    {"name": "Montreal 東北 湖畔", "zh": "蒙特婁東北方湖畔（示意）", "lat": 45.533, "lon": -73.535, "country": "台灣", "kind": "湖畔"},
    {"name": "Montreal 西南 橋頭", "zh": "蒙特婁西南方橋頭（示意）", "lat": 45.469, "lon": -73.599, "country": "台灣", "kind": "橋頭"},
    {"name": "Montreal 東南 車站前", "zh": "蒙特婁東南方車站前（示意）", "lat": 45.469, "lon": -73.535, "country": "台灣", "kind": "車站前"},
    {"name": "Montreal 西北 夜市口", "zh": "蒙特婁西北方夜市口（示意）", "lat": 45.533, "lon": -73.599, "country": "台灣", "kind": "夜市口"},
    {"name": "Calgary 北 溫泉", "zh": "卡加利北方溫泉（示意）", "lat": 51.089, "lon": -114.071, "country": "台灣", "kind": "溫泉"},
    {"name": "Calgary 南 海灘", "zh": "卡加利南方海灘（示意）", "lat": 50.999, "lon": -114.071, "country": "台灣", "kind": "海灘"},
    {"name": "Calgary 東 山頂", "zh": "卡加利東方山頂（示意）", "lat": 51.044, "lon": -114.026, "country": "台灣", "kind": "山頂"},
    {"name": "Calgary 西 湖畔", "zh": "卡加利西方湖畔（示意）", "lat": 51.044, "lon": -114.116, "country": "台灣", "kind": "湖畔"},
    {"name": "Calgary 東北 橋頭", "zh": "卡加利東北方橋頭（示意）", "lat": 51.076, "lon": -114.039, "country": "台灣", "kind": "橋頭"},
    {"name": "Calgary 西南 車站前", "zh": "卡加利西南方車站前（示意）", "lat": 51.012, "lon": -114.103, "country": "台灣", "kind": "車站前"},
    {"name": "Calgary 東南 夜市口", "zh": "卡加利東南方夜市口（示意）", "lat": 51.012, "lon": -114.039, "country": "台灣", "kind": "夜市口"},
    {"name": "Calgary 西北 神社/廟宇", "zh": "卡加利西北方神社/廟宇（示意）", "lat": 51.076, "lon": -114.103, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Mexico City 北 海灘", "zh": "墨西哥城北方海灘（示意）", "lat": 19.477, "lon": -99.133, "country": "台灣", "kind": "海灘"},
    {"name": "Mexico City 南 山頂", "zh": "墨西哥城南方山頂（示意）", "lat": 19.387, "lon": -99.133, "country": "台灣", "kind": "山頂"},
    {"name": "Mexico City 東 湖畔", "zh": "墨西哥城東方湖畔（示意）", "lat": 19.432, "lon": -99.088, "country": "台灣", "kind": "湖畔"},
    {"name": "Mexico City 西 橋頭", "zh": "墨西哥城西方橋頭（示意）", "lat": 19.432, "lon": -99.178, "country": "台灣", "kind": "橋頭"},
    {"name": "Mexico City 東北 車站前", "zh": "墨西哥城東北方車站前（示意）", "lat": 19.464, "lon": -99.101, "country": "台灣", "kind": "車站前"},
    {"name": "Mexico City 西南 夜市口", "zh": "墨西哥城西南方夜市口（示意）", "lat": 19.4, "lon": -99.165, "country": "台灣", "kind": "夜市口"},
    {"name": "Mexico City 東南 神社/廟宇", "zh": "墨西哥城東南方神社/廟宇（示意）", "lat": 19.4, "lon": -99.101, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Mexico City 西北 公園", "zh": "墨西哥城西北方公園（示意）", "lat": 19.464, "lon": -99.165, "country": "台灣", "kind": "公園"},
    {"name": "Cancun 北 山頂", "zh": "坎昆北方山頂（示意）", "lat": 21.206, "lon": -86.851, "country": "台灣", "kind": "山頂"},
    {"name": "Cancun 南 湖畔", "zh": "坎昆南方湖畔（示意）", "lat": 21.116, "lon": -86.851, "country": "台灣", "kind": "湖畔"},
    {"name": "Cancun 東 橋頭", "zh": "坎昆東方橋頭（示意）", "lat": 21.161, "lon": -86.806, "country": "台灣", "kind": "橋頭"},
    {"name": "Cancun 西 車站前", "zh": "坎昆西方車站前（示意）", "lat": 21.161, "lon": -86.896, "country": "台灣", "kind": "車站前"},
    {"name": "Cancun 東北 夜市口", "zh": "坎昆東北方夜市口（示意）", "lat": 21.193, "lon": -86.819, "country": "台灣", "kind": "夜市口"},
    {"name": "Cancun 西南 神社/廟宇", "zh": "坎昆西南方神社/廟宇（示意）", "lat": 21.129, "lon": -86.883, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Cancun 東南 公園", "zh": "坎昆東南方公園（示意）", "lat": 21.129, "lon": -86.819, "country": "台灣", "kind": "公園"},
    {"name": "Cancun 西北 港灣", "zh": "坎昆西北方港灣（示意）", "lat": 21.193, "lon": -86.883, "country": "台灣", "kind": "港灣"},
    {"name": "Sao Paulo 北 湖畔", "zh": "聖保羅北方湖畔（示意）", "lat": -23.505, "lon": -46.633, "country": "台灣", "kind": "湖畔"},
    {"name": "Sao Paulo 南 橋頭", "zh": "聖保羅南方橋頭（示意）", "lat": -23.595, "lon": -46.633, "country": "台灣", "kind": "橋頭"},
    {"name": "Sao Paulo 東 車站前", "zh": "聖保羅東方車站前（示意）", "lat": -23.55, "lon": -46.588, "country": "台灣", "kind": "車站前"},
    {"name": "Sao Paulo 西 夜市口", "zh": "聖保羅西方夜市口（示意）", "lat": -23.55, "lon": -46.678, "country": "台灣", "kind": "夜市口"},
    {"name": "Sao Paulo 東北 神社/廟宇", "zh": "聖保羅東北方神社/廟宇（示意）", "lat": -23.518, "lon": -46.601, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Sao Paulo 西南 公園", "zh": "聖保羅西南方公園（示意）", "lat": -23.582, "lon": -46.665, "country": "台灣", "kind": "公園"},
    {"name": "Sao Paulo 東南 港灣", "zh": "聖保羅東南方港灣（示意）", "lat": -23.582, "lon": -46.601, "country": "台灣", "kind": "港灣"},
    {"name": "Sao Paulo 西北 觀景台", "zh": "聖保羅西北方觀景台（示意）", "lat": -23.518, "lon": -46.665, "country": "台灣", "kind": "觀景台"},
    {"name": "Rio de Janeiro 北 橋頭", "zh": "里約熱內盧北方橋頭（示意）", "lat": -22.861, "lon": -43.172, "country": "台灣", "kind": "橋頭"},
    {"name": "Rio de Janeiro 南 車站前", "zh": "里約熱內盧南方車站前（示意）", "lat": -22.951, "lon": -43.172, "country": "台灣", "kind": "車站前"},
    {"name": "Rio de Janeiro 東 夜市口", "zh": "里約熱內盧東方夜市口（示意）", "lat": -22.906, "lon": -43.127, "country": "台灣", "kind": "夜市口"},
    {"name": "Rio de Janeiro 西 神社/廟宇", "zh": "里約熱內盧西方神社/廟宇（示意）", "lat": -22.906, "lon": -43.217, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Rio de Janeiro 東北 公園", "zh": "里約熱內盧東北方公園（示意）", "lat": -22.874, "lon": -43.14, "country": "台灣", "kind": "公園"},
    {"name": "Rio de Janeiro 西南 港灣", "zh": "里約熱內盧西南方港灣（示意）", "lat": -22.938, "lon": -43.204, "country": "台灣", "kind": "港灣"},
    {"name": "Rio de Janeiro 東南 觀景台", "zh": "里約熱內盧東南方觀景台（示意）", "lat": -22.938, "lon": -43.14, "country": "台灣", "kind": "觀景台"},
    {"name": "Rio de Janeiro 西北 步道入口", "zh": "里約熱內盧西北方步道入口（示意）", "lat": -22.874, "lon": -43.204, "country": "台灣", "kind": "步道入口"},
    {"name": "Buenos Aires 北 車站前", "zh": "布宜諾斯艾利斯北方車站前（示意）", "lat": -34.558, "lon": -58.381, "country": "台灣", "kind": "車站前"},
    {"name": "Buenos Aires 南 夜市口", "zh": "布宜諾斯艾利斯南方夜市口（示意）", "lat": -34.648, "lon": -58.381, "country": "台灣", "kind": "夜市口"},
    {"name": "Buenos Aires 東 神社/廟宇", "zh": "布宜諾斯艾利斯東方神社/廟宇（示意）", "lat": -34.603, "lon": -58.336, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Buenos Aires 西 公園", "zh": "布宜諾斯艾利斯西方公園（示意）", "lat": -34.603, "lon": -58.426, "country": "台灣", "kind": "公園"},
    {"name": "Buenos Aires 東北 港灣", "zh": "布宜諾斯艾利斯東北方港灣（示意）", "lat": -34.571, "lon": -58.349, "country": "台灣", "kind": "港灣"},
    {"name": "Buenos Aires 西南 觀景台", "zh": "布宜諾斯艾利斯西南方觀景台（示意）", "lat": -34.635, "lon": -58.413, "country": "台灣", "kind": "觀景台"},
    {"name": "Buenos Aires 東南 步道入口", "zh": "布宜諾斯艾利斯東南方步道入口（示意）", "lat": -34.635, "lon": -58.349, "country": "台灣", "kind": "步道入口"},
    {"name": "Buenos Aires 西北 燈塔", "zh": "布宜諾斯艾利斯西北方燈塔（示意）", "lat": -34.571, "lon": -58.413, "country": "台灣", "kind": "燈塔"},
    {"name": "Santiago 北 夜市口", "zh": "聖地牙哥北方夜市口（示意）", "lat": -33.403, "lon": -70.669, "country": "台灣", "kind": "夜市口"},
    {"name": "Santiago 南 神社/廟宇", "zh": "聖地牙哥南方神社/廟宇（示意）", "lat": -33.493, "lon": -70.669, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Santiago 東 公園", "zh": "聖地牙哥東方公園（示意）", "lat": -33.448, "lon": -70.624, "country": "台灣", "kind": "公園"},
    {"name": "Santiago 西 港灣", "zh": "聖地牙哥西方港灣（示意）", "lat": -33.448, "lon": -70.714, "country": "台灣", "kind": "港灣"},
    {"name": "Santiago 東北 觀景台", "zh": "聖地牙哥東北方觀景台（示意）", "lat": -33.416, "lon": -70.637, "country": "台灣", "kind": "觀景台"},
    {"name": "Santiago 西南 步道入口", "zh": "聖地牙哥西南方步道入口（示意）", "lat": -33.48, "lon": -70.701, "country": "台灣", "kind": "步道入口"},
    {"name": "Santiago 東南 燈塔", "zh": "聖地牙哥東南方燈塔（示意）", "lat": -33.48, "lon": -70.637, "country": "台灣", "kind": "燈塔"},
    {"name": "Santiago 西北 漁港", "zh": "聖地牙哥西北方漁港（示意）", "lat": -33.416, "lon": -70.701, "country": "台灣", "kind": "漁港"},
    {"name": "Lima 北 神社/廟宇", "zh": "利馬北方神社/廟宇（示意）", "lat": -12.001, "lon": -77.042, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Lima 南 公園", "zh": "利馬南方公園（示意）", "lat": -12.091, "lon": -77.042, "country": "台灣", "kind": "公園"},
    {"name": "Lima 東 港灣", "zh": "利馬東方港灣（示意）", "lat": -12.046, "lon": -76.997, "country": "台灣", "kind": "港灣"},
    {"name": "Lima 西 觀景台", "zh": "利馬西方觀景台（示意）", "lat": -12.046, "lon": -77.087, "country": "台灣", "kind": "觀景台"},
    {"name": "Lima 東北 步道入口", "zh": "利馬東北方步道入口（示意）", "lat": -12.014, "lon": -77.01, "country": "台灣", "kind": "步道入口"},
    {"name": "Lima 西南 燈塔", "zh": "利馬西南方燈塔（示意）", "lat": -12.078, "lon": -77.074, "country": "台灣", "kind": "燈塔"},
    {"name": "Lima 東南 漁港", "zh": "利馬東南方漁港（示意）", "lat": -12.078, "lon": -77.01, "country": "台灣", "kind": "漁港"},
    {"name": "Lima 西北 老街", "zh": "利馬西北方老街（示意）", "lat": -12.014, "lon": -77.074, "country": "台灣", "kind": "老街"},
    {"name": "Bogota 北 公園", "zh": "波哥大北方公園（示意）", "lat": 4.755, "lon": -74.072, "country": "台灣", "kind": "公園"},
    {"name": "Bogota 南 港灣", "zh": "波哥大南方港灣（示意）", "lat": 4.665, "lon": -74.072, "country": "台灣", "kind": "港灣"},
    {"name": "Bogota 東 觀景台", "zh": "波哥大東方觀景台（示意）", "lat": 4.71, "lon": -74.027, "country": "台灣", "kind": "觀景台"},
    {"name": "Bogota 西 步道入口", "zh": "波哥大西方步道入口（示意）", "lat": 4.71, "lon": -74.117, "country": "台灣", "kind": "步道入口"},
    {"name": "Bogota 東北 燈塔", "zh": "波哥大東北方燈塔（示意）", "lat": 4.742, "lon": -74.04, "country": "台灣", "kind": "燈塔"},
    {"name": "Bogota 西南 漁港", "zh": "波哥大西南方漁港（示意）", "lat": 4.678, "lon": -74.104, "country": "台灣", "kind": "漁港"},
    {"name": "Bogota 東南 老街", "zh": "波哥大東南方老街（示意）", "lat": 4.678, "lon": -74.04, "country": "台灣", "kind": "老街"},
    {"name": "Bogota 西北 瀑布", "zh": "波哥大西北方瀑布（示意）", "lat": 4.742, "lon": -74.104, "country": "台灣", "kind": "瀑布"},
    {"name": "Quito 北 港灣", "zh": "基多北方港灣（示意）", "lat": -0.135, "lon": -78.467, "country": "台灣", "kind": "港灣"},
    {"name": "Quito 南 觀景台", "zh": "基多南方觀景台（示意）", "lat": -0.225, "lon": -78.467, "country": "台灣", "kind": "觀景台"},
    {"name": "Quito 東 步道入口", "zh": "基多東方步道入口（示意）", "lat": -0.18, "lon": -78.422, "country": "台灣", "kind": "步道入口"},
    {"name": "Quito 西 燈塔", "zh": "基多西方燈塔（示意）", "lat": -0.18, "lon": -78.512, "country": "台灣", "kind": "燈塔"},
    {"name": "Quito 東北 漁港", "zh": "基多東北方漁港（示意）", "lat": -0.148, "lon": -78.435, "country": "台灣", "kind": "漁港"},
    {"name": "Quito 西南 老街", "zh": "基多西南方老街（示意）", "lat": -0.212, "lon": -78.499, "country": "台灣", "kind": "老街"},
    {"name": "Quito 東南 瀑布", "zh": "基多東南方瀑布（示意）", "lat": -0.212, "lon": -78.435, "country": "台灣", "kind": "瀑布"},
    {"name": "Quito 西北 溫泉", "zh": "基多西北方溫泉（示意）", "lat": -0.148, "lon": -78.499, "country": "台灣", "kind": "溫泉"},
    {"name": "La Paz 北 觀景台", "zh": "拉巴斯北方觀景台（示意）", "lat": -16.444, "lon": -68.119, "country": "台灣", "kind": "觀景台"},
    {"name": "La Paz 南 步道入口", "zh": "拉巴斯南方步道入口（示意）", "lat": -16.534, "lon": -68.119, "country": "台灣", "kind": "步道入口"},
    {"name": "La Paz 東 燈塔", "zh": "拉巴斯東方燈塔（示意）", "lat": -16.489, "lon": -68.074, "country": "台灣", "kind": "燈塔"},
    {"name": "La Paz 西 漁港", "zh": "拉巴斯西方漁港（示意）", "lat": -16.489, "lon": -68.164, "country": "台灣", "kind": "漁港"},
    {"name": "La Paz 東北 老街", "zh": "拉巴斯東北方老街（示意）", "lat": -16.457, "lon": -68.087, "country": "台灣", "kind": "老街"},
    {"name": "La Paz 西南 瀑布", "zh": "拉巴斯西南方瀑布（示意）", "lat": -16.521, "lon": -68.151, "country": "台灣", "kind": "瀑布"},
    {"name": "La Paz 東南 溫泉", "zh": "拉巴斯東南方溫泉（示意）", "lat": -16.521, "lon": -68.087, "country": "台灣", "kind": "溫泉"},
    {"name": "La Paz 西北 海灘", "zh": "拉巴斯西北方海灘（示意）", "lat": -16.457, "lon": -68.151, "country": "台灣", "kind": "海灘"},
    {"name": "Sydney 北 步道入口", "zh": "雪梨北方步道入口（示意）", "lat": -33.823, "lon": 151.209, "country": "台灣", "kind": "步道入口"},
    {"name": "Sydney 南 燈塔", "zh": "雪梨南方燈塔（示意）", "lat": -33.913, "lon": 151.209, "country": "台灣", "kind": "燈塔"},
    {"name": "Sydney 東 漁港", "zh": "雪梨東方漁港（示意）", "lat": -33.868, "lon": 151.254, "country": "台灣", "kind": "漁港"},
    {"name": "Sydney 西 老街", "zh": "雪梨西方老街（示意）", "lat": -33.868, "lon": 151.164, "country": "台灣", "kind": "老街"},
    {"name": "Sydney 東北 瀑布", "zh": "雪梨東北方瀑布（示意）", "lat": -33.836, "lon": 151.241, "country": "台灣", "kind": "瀑布"},
    {"name": "Sydney 西南 溫泉", "zh": "雪梨西南方溫泉（示意）", "lat": -33.9, "lon": 151.177, "country": "台灣", "kind": "溫泉"},
    {"name": "Sydney 東南 海灘", "zh": "雪梨東南方海灘（示意）", "lat": -33.9, "lon": 151.241, "country": "台灣", "kind": "海灘"},
    {"name": "Sydney 西北 山頂", "zh": "雪梨西北方山頂（示意）", "lat": -33.836, "lon": 151.177, "country": "台灣", "kind": "山頂"},
    {"name": "Melbourne 北 燈塔", "zh": "墨爾本北方燈塔（示意）", "lat": -37.768, "lon": 144.963, "country": "台灣", "kind": "燈塔"},
    {"name": "Melbourne 南 漁港", "zh": "墨爾本南方漁港（示意）", "lat": -37.858, "lon": 144.963, "country": "台灣", "kind": "漁港"},
    {"name": "Melbourne 東 老街", "zh": "墨爾本東方老街（示意）", "lat": -37.813, "lon": 145.008, "country": "台灣", "kind": "老街"},
    {"name": "Melbourne 西 瀑布", "zh": "墨爾本西方瀑布（示意）", "lat": -37.813, "lon": 144.918, "country": "台灣", "kind": "瀑布"},
    {"name": "Melbourne 東北 溫泉", "zh": "墨爾本東北方溫泉（示意）", "lat": -37.781, "lon": 144.995, "country": "台灣", "kind": "溫泉"},
    {"name": "Melbourne 西南 海灘", "zh": "墨爾本西南方海灘（示意）", "lat": -37.845, "lon": 144.931, "country": "台灣", "kind": "海灘"},
    {"name": "Melbourne 東南 山頂", "zh": "墨爾本東南方山頂（示意）", "lat": -37.845, "lon": 144.995, "country": "台灣", "kind": "山頂"},
    {"name": "Melbourne 西北 湖畔", "zh": "墨爾本西北方湖畔（示意）", "lat": -37.781, "lon": 144.931, "country": "台灣", "kind": "湖畔"},
    {"name": "Brisbane 北 漁港", "zh": "布里斯本北方漁港（示意）", "lat": -27.424, "lon": 153.025, "country": "台灣", "kind": "漁港"},
    {"name": "Brisbane 南 老街", "zh": "布里斯本南方老街（示意）", "lat": -27.514, "lon": 153.025, "country": "台灣", "kind": "老街"},
    {"name": "Brisbane 東 瀑布", "zh": "布里斯本東方瀑布（示意）", "lat": -27.469, "lon": 153.07, "country": "台灣", "kind": "瀑布"},
    {"name": "Brisbane 西 溫泉", "zh": "布里斯本西方溫泉（示意）", "lat": -27.469, "lon": 152.98, "country": "台灣", "kind": "溫泉"},
    {"name": "Brisbane 東北 海灘", "zh": "布里斯本東北方海灘（示意）", "lat": -27.437, "lon": 153.057, "country": "台灣", "kind": "海灘"},
    {"name": "Brisbane 西南 山頂", "zh": "布里斯本西南方山頂（示意）", "lat": -27.501, "lon": 152.993, "country": "台灣", "kind": "山頂"},
    {"name": "Brisbane 東南 湖畔", "zh": "布里斯本東南方湖畔（示意）", "lat": -27.501, "lon": 153.057, "country": "台灣", "kind": "湖畔"},
    {"name": "Brisbane 西北 橋頭", "zh": "布里斯本西北方橋頭（示意）", "lat": -27.437, "lon": 152.993, "country": "台灣", "kind": "橋頭"},
    {"name": "Perth 北 老街", "zh": "伯斯北方老街（示意）", "lat": -31.905, "lon": 115.857, "country": "台灣", "kind": "老街"},
    {"name": "Perth 南 瀑布", "zh": "伯斯南方瀑布（示意）", "lat": -31.995, "lon": 115.857, "country": "台灣", "kind": "瀑布"},
    {"name": "Perth 東 溫泉", "zh": "伯斯東方溫泉（示意）", "lat": -31.95, "lon": 115.902, "country": "台灣", "kind": "溫泉"},
    {"name": "Perth 西 海灘", "zh": "伯斯西方海灘（示意）", "lat": -31.95, "lon": 115.812, "country": "台灣", "kind": "海灘"},
    {"name": "Perth 東北 山頂", "zh": "伯斯東北方山頂（示意）", "lat": -31.918, "lon": 115.889, "country": "台灣", "kind": "山頂"},
    {"name": "Perth 西南 湖畔", "zh": "伯斯西南方湖畔（示意）", "lat": -31.982, "lon": 115.825, "country": "台灣", "kind": "湖畔"},
    {"name": "Perth 東南 橋頭", "zh": "伯斯東南方橋頭（示意）", "lat": -31.982, "lon": 115.889, "country": "台灣", "kind": "橋頭"},
    {"name": "Perth 西北 車站前", "zh": "伯斯西北方車站前（示意）", "lat": -31.918, "lon": 115.825, "country": "台灣", "kind": "車站前"},
    {"name": "Adelaide 北 瀑布", "zh": "阿德萊德北方瀑布（示意）", "lat": -34.883, "lon": 138.6, "country": "台灣", "kind": "瀑布"},
    {"name": "Adelaide 南 溫泉", "zh": "阿德萊德南方溫泉（示意）", "lat": -34.973, "lon": 138.6, "country": "台灣", "kind": "溫泉"},
    {"name": "Adelaide 東 海灘", "zh": "阿德萊德東方海灘（示意）", "lat": -34.928, "lon": 138.645, "country": "台灣", "kind": "海灘"},
    {"name": "Adelaide 西 山頂", "zh": "阿德萊德西方山頂（示意）", "lat": -34.928, "lon": 138.555, "country": "台灣", "kind": "山頂"},
    {"name": "Adelaide 東北 湖畔", "zh": "阿德萊德東北方湖畔（示意）", "lat": -34.896, "lon": 138.632, "country": "台灣", "kind": "湖畔"},
    {"name": "Adelaide 西南 橋頭", "zh": "阿德萊德西南方橋頭（示意）", "lat": -34.96, "lon": 138.568, "country": "台灣", "kind": "橋頭"},
    {"name": "Adelaide 東南 車站前", "zh": "阿德萊德東南方車站前（示意）", "lat": -34.96, "lon": 138.632, "country": "台灣", "kind": "車站前"},
    {"name": "Adelaide 西北 夜市口", "zh": "阿德萊德西北方夜市口（示意）", "lat": -34.896, "lon": 138.568, "country": "台灣", "kind": "夜市口"},
    {"name": "Canberra 北 溫泉", "zh": "坎培拉北方溫泉（示意）", "lat": -35.235, "lon": 149.13, "country": "台灣", "kind": "溫泉"},
    {"name": "Canberra 南 海灘", "zh": "坎培拉南方海灘（示意）", "lat": -35.325, "lon": 149.13, "country": "台灣", "kind": "海灘"},
    {"name": "Canberra 東 山頂", "zh": "坎培拉東方山頂（示意）", "lat": -35.28, "lon": 149.175, "country": "台灣", "kind": "山頂"},
    {"name": "Canberra 西 湖畔", "zh": "坎培拉西方湖畔（示意）", "lat": -35.28, "lon": 149.085, "country": "台灣", "kind": "湖畔"},
    {"name": "Canberra 東北 橋頭", "zh": "坎培拉東北方橋頭（示意）", "lat": -35.248, "lon": 149.162, "country": "台灣", "kind": "橋頭"},
    {"name": "Canberra 西南 車站前", "zh": "坎培拉西南方車站前（示意）", "lat": -35.312, "lon": 149.098, "country": "台灣", "kind": "車站前"},
    {"name": "Canberra 東南 夜市口", "zh": "坎培拉東南方夜市口（示意）", "lat": -35.312, "lon": 149.162, "country": "台灣", "kind": "夜市口"},
    {"name": "Canberra 西北 神社/廟宇", "zh": "坎培拉西北方神社/廟宇（示意）", "lat": -35.248, "lon": 149.098, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Auckland 北 海灘", "zh": "奧克蘭北方海灘（示意）", "lat": -36.803, "lon": 174.763, "country": "台灣", "kind": "海灘"},
    {"name": "Auckland 南 山頂", "zh": "奧克蘭南方山頂（示意）", "lat": -36.893, "lon": 174.763, "country": "台灣", "kind": "山頂"},
    {"name": "Auckland 東 湖畔", "zh": "奧克蘭東方湖畔（示意）", "lat": -36.848, "lon": 174.808, "country": "台灣", "kind": "湖畔"},
    {"name": "Auckland 西 橋頭", "zh": "奧克蘭西方橋頭（示意）", "lat": -36.848, "lon": 174.718, "country": "台灣", "kind": "橋頭"},
    {"name": "Auckland 東北 車站前", "zh": "奧克蘭東北方車站前（示意）", "lat": -36.816, "lon": 174.795, "country": "台灣", "kind": "車站前"},
    {"name": "Auckland 西南 夜市口", "zh": "奧克蘭西南方夜市口（示意）", "lat": -36.88, "lon": 174.731, "country": "台灣", "kind": "夜市口"},
    {"name": "Auckland 東南 神社/廟宇", "zh": "奧克蘭東南方神社/廟宇（示意）", "lat": -36.88, "lon": 174.795, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Auckland 西北 公園", "zh": "奧克蘭西北方公園（示意）", "lat": -36.816, "lon": 174.731, "country": "台灣", "kind": "公園"},
    {"name": "Wellington 北 山頂", "zh": "威靈頓北方山頂（示意）", "lat": -41.241, "lon": 174.775, "country": "台灣", "kind": "山頂"},
    {"name": "Wellington 南 湖畔", "zh": "威靈頓南方湖畔（示意）", "lat": -41.331, "lon": 174.775, "country": "台灣", "kind": "湖畔"},
    {"name": "Wellington 東 橋頭", "zh": "威靈頓東方橋頭（示意）", "lat": -41.286, "lon": 174.82, "country": "台灣", "kind": "橋頭"},
    {"name": "Wellington 西 車站前", "zh": "威靈頓西方車站前（示意）", "lat": -41.286, "lon": 174.73, "country": "台灣", "kind": "車站前"},
    {"name": "Wellington 東北 夜市口", "zh": "威靈頓東北方夜市口（示意）", "lat": -41.254, "lon": 174.807, "country": "台灣", "kind": "夜市口"},
    {"name": "Wellington 西南 神社/廟宇", "zh": "威靈頓西南方神社/廟宇（示意）", "lat": -41.318, "lon": 174.743, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Wellington 東南 公園", "zh": "威靈頓東南方公園（示意）", "lat": -41.318, "lon": 174.807, "country": "台灣", "kind": "公園"},
    {"name": "Wellington 西北 港灣", "zh": "威靈頓西北方港灣（示意）", "lat": -41.254, "lon": 174.743, "country": "台灣", "kind": "港灣"},
    {"name": "Christchurch 北 湖畔", "zh": "基督城北方湖畔（示意）", "lat": -43.487, "lon": 172.636, "country": "台灣", "kind": "湖畔"},
    {"name": "Christchurch 南 橋頭", "zh": "基督城南方橋頭（示意）", "lat": -43.577, "lon": 172.636, "country": "台灣", "kind": "橋頭"},
    {"name": "Christchurch 東 車站前", "zh": "基督城東方車站前（示意）", "lat": -43.532, "lon": 172.681, "country": "台灣", "kind": "車站前"},
    {"name": "Christchurch 西 夜市口", "zh": "基督城西方夜市口（示意）", "lat": -43.532, "lon": 172.591, "country": "台灣", "kind": "夜市口"},
    {"name": "Christchurch 東北 神社/廟宇", "zh": "基督城東北方神社/廟宇（示意）", "lat": -43.5, "lon": 172.668, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Christchurch 西南 公園", "zh": "基督城西南方公園（示意）", "lat": -43.564, "lon": 172.604, "country": "台灣", "kind": "公園"},
    {"name": "Christchurch 東南 港灣", "zh": "基督城東南方港灣（示意）", "lat": -43.564, "lon": 172.668, "country": "台灣", "kind": "港灣"},
    {"name": "Christchurch 西北 觀景台", "zh": "基督城西北方觀景台（示意）", "lat": -43.5, "lon": 172.604, "country": "台灣", "kind": "觀景台"},
    {"name": "Fiji 北 橋頭", "zh": "斐濟北方橋頭（示意）", "lat": -17.668, "lon": 178.065, "country": "台灣", "kind": "橋頭"},
    {"name": "Fiji 南 車站前", "zh": "斐濟南方車站前（示意）", "lat": -17.758, "lon": 178.065, "country": "台灣", "kind": "車站前"},
    {"name": "Fiji 東 夜市口", "zh": "斐濟東方夜市口（示意）", "lat": -17.713, "lon": 178.11, "country": "台灣", "kind": "夜市口"},
    {"name": "Fiji 西 神社/廟宇", "zh": "斐濟西方神社/廟宇（示意）", "lat": -17.713, "lon": 178.02, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Fiji 東北 公園", "zh": "斐濟東北方公園（示意）", "lat": -17.681, "lon": 178.097, "country": "台灣", "kind": "公園"},
    {"name": "Fiji 西南 港灣", "zh": "斐濟西南方港灣（示意）", "lat": -17.745, "lon": 178.033, "country": "台灣", "kind": "港灣"},
    {"name": "Fiji 東南 觀景台", "zh": "斐濟東南方觀景台（示意）", "lat": -17.745, "lon": 178.097, "country": "台灣", "kind": "觀景台"},
    {"name": "Fiji 西北 步道入口", "zh": "斐濟西北方步道入口（示意）", "lat": -17.681, "lon": 178.033, "country": "台灣", "kind": "步道入口"},
    {"name": "Tahiti 北 車站前", "zh": "大溪地北方車站前（示意）", "lat": -17.605, "lon": -149.426, "country": "台灣", "kind": "車站前"},
    {"name": "Tahiti 南 夜市口", "zh": "大溪地南方夜市口（示意）", "lat": -17.695, "lon": -149.426, "country": "台灣", "kind": "夜市口"},
    {"name": "Tahiti 東 神社/廟宇", "zh": "大溪地東方神社/廟宇（示意）", "lat": -17.65, "lon": -149.381, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Tahiti 西 公園", "zh": "大溪地西方公園（示意）", "lat": -17.65, "lon": -149.471, "country": "台灣", "kind": "公園"},
    {"name": "Tahiti 東北 港灣", "zh": "大溪地東北方港灣（示意）", "lat": -17.618, "lon": -149.394, "country": "台灣", "kind": "港灣"},
    {"name": "Tahiti 西南 觀景台", "zh": "大溪地西南方觀景台（示意）", "lat": -17.682, "lon": -149.458, "country": "台灣", "kind": "觀景台"},
    {"name": "Tahiti 東南 步道入口", "zh": "大溪地東南方步道入口（示意）", "lat": -17.682, "lon": -149.394, "country": "台灣", "kind": "步道入口"},
    {"name": "Tahiti 西北 燈塔", "zh": "大溪地西北方燈塔（示意）", "lat": -17.618, "lon": -149.458, "country": "台灣", "kind": "燈塔"},
    {"name": "Guam 北 夜市口", "zh": "關島北方夜市口（示意）", "lat": 13.489, "lon": 144.793, "country": "台灣", "kind": "夜市口"},
    {"name": "Guam 南 神社/廟宇", "zh": "關島南方神社/廟宇（示意）", "lat": 13.399, "lon": 144.793, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Guam 東 公園", "zh": "關島東方公園（示意）", "lat": 13.444, "lon": 144.838, "country": "台灣", "kind": "公園"},
    {"name": "Guam 西 港灣", "zh": "關島西方港灣（示意）", "lat": 13.444, "lon": 144.748, "country": "台灣", "kind": "港灣"},
    {"name": "Guam 東北 觀景台", "zh": "關島東北方觀景台（示意）", "lat": 13.476, "lon": 144.825, "country": "台灣", "kind": "觀景台"},
    {"name": "Guam 西南 步道入口", "zh": "關島西南方步道入口（示意）", "lat": 13.412, "lon": 144.761, "country": "台灣", "kind": "步道入口"},
    {"name": "Guam 東南 燈塔", "zh": "關島東南方燈塔（示意）", "lat": 13.412, "lon": 144.825, "country": "台灣", "kind": "燈塔"},
    {"name": "Guam 西北 漁港", "zh": "關島西北方漁港（示意）", "lat": 13.476, "lon": 144.761, "country": "台灣", "kind": "漁港"},
    {"name": "North Pole 北 神社/廟宇", "zh": "北極點北方神社/廟宇（示意）", "lat": 90.045, "lon": 0.0, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "North Pole 南 公園", "zh": "北極點南方公園（示意）", "lat": 89.955, "lon": 0.0, "country": "台灣", "kind": "公園"},
    {"name": "North Pole 東 港灣", "zh": "北極點東方港灣（示意）", "lat": 90.0, "lon": 0.045, "country": "台灣", "kind": "港灣"},
    {"name": "North Pole 西 觀景台", "zh": "北極點西方觀景台（示意）", "lat": 90.0, "lon": -0.045, "country": "台灣", "kind": "觀景台"},
    {"name": "North Pole 東北 步道入口", "zh": "北極點東北方步道入口（示意）", "lat": 90.032, "lon": 0.032, "country": "台灣", "kind": "步道入口"},
    {"name": "North Pole 西南 燈塔", "zh": "北極點西南方燈塔（示意）", "lat": 89.968, "lon": -0.032, "country": "台灣", "kind": "燈塔"},
    {"name": "North Pole 東南 漁港", "zh": "北極點東南方漁港（示意）", "lat": 89.968, "lon": 0.032, "country": "台灣", "kind": "漁港"},
    {"name": "North Pole 西北 老街", "zh": "北極點西北方老街（示意）", "lat": 90.032, "lon": -0.032, "country": "台灣", "kind": "老街"},
    {"name": "South Pole 北 公園", "zh": "南極點北方公園（示意）", "lat": -89.955, "lon": 0.0, "country": "台灣", "kind": "公園"},
    {"name": "South Pole 南 港灣", "zh": "南極點南方港灣（示意）", "lat": -90.045, "lon": 0.0, "country": "台灣", "kind": "港灣"},
    {"name": "South Pole 東 觀景台", "zh": "南極點東方觀景台（示意）", "lat": -90.0, "lon": 0.045, "country": "台灣", "kind": "觀景台"},
    {"name": "South Pole 西 步道入口", "zh": "南極點西方步道入口（示意）", "lat": -90.0, "lon": -0.045, "country": "台灣", "kind": "步道入口"},
    {"name": "South Pole 東北 燈塔", "zh": "南極點東北方燈塔（示意）", "lat": -89.968, "lon": 0.032, "country": "台灣", "kind": "燈塔"},
    {"name": "South Pole 西南 漁港", "zh": "南極點西南方漁港（示意）", "lat": -90.032, "lon": -0.032, "country": "台灣", "kind": "漁港"},
    {"name": "South Pole 東南 老街", "zh": "南極點東南方老街（示意）", "lat": -90.032, "lon": 0.032, "country": "台灣", "kind": "老街"},
    {"name": "South Pole 西北 瀑布", "zh": "南極點西北方瀑布（示意）", "lat": -89.968, "lon": -0.032, "country": "台灣", "kind": "瀑布"},
    {"name": "Equator Prime 北 港灣", "zh": "赤道本初子午線北方港灣（示意）", "lat": 0.045, "lon": 0.0, "country": "台灣", "kind": "港灣"},
    {"name": "Equator Prime 南 觀景台", "zh": "赤道本初子午線南方觀景台（示意）", "lat": -0.045, "lon": 0.0, "country": "台灣", "kind": "觀景台"},
    {"name": "Equator Prime 東 步道入口", "zh": "赤道本初子午線東方步道入口（示意）", "lat": 0.0, "lon": 0.045, "country": "台灣", "kind": "步道入口"},
    {"name": "Equator Prime 西 燈塔", "zh": "赤道本初子午線西方燈塔（示意）", "lat": 0.0, "lon": -0.045, "country": "台灣", "kind": "燈塔"},
    {"name": "Equator Prime 東北 漁港", "zh": "赤道本初子午線東北方漁港（示意）", "lat": 0.032, "lon": 0.032, "country": "台灣", "kind": "漁港"},
    {"name": "Equator Prime 西南 老街", "zh": "赤道本初子午線西南方老街（示意）", "lat": -0.032, "lon": -0.032, "country": "台灣", "kind": "老街"},
    {"name": "Equator Prime 東南 瀑布", "zh": "赤道本初子午線東南方瀑布（示意）", "lat": -0.032, "lon": 0.032, "country": "台灣", "kind": "瀑布"},
    {"name": "Equator Prime 西北 溫泉", "zh": "赤道本初子午線西北方溫泉（示意）", "lat": 0.032, "lon": -0.032, "country": "台灣", "kind": "溫泉"},
    {"name": "Mount Everest 北 觀景台", "zh": "聖母峰北方觀景台（示意）", "lat": 28.033, "lon": 86.925, "country": "台灣", "kind": "觀景台"},
    {"name": "Mount Everest 南 步道入口", "zh": "聖母峰南方步道入口（示意）", "lat": 27.943, "lon": 86.925, "country": "台灣", "kind": "步道入口"},
    {"name": "Mount Everest 東 燈塔", "zh": "聖母峰東方燈塔（示意）", "lat": 27.988, "lon": 86.97, "country": "台灣", "kind": "燈塔"},
    {"name": "Mount Everest 西 漁港", "zh": "聖母峰西方漁港（示意）", "lat": 27.988, "lon": 86.88, "country": "台灣", "kind": "漁港"},
    {"name": "Mount Everest 東北 老街", "zh": "聖母峰東北方老街（示意）", "lat": 28.02, "lon": 86.957, "country": "台灣", "kind": "老街"},
    {"name": "Mount Everest 西南 瀑布", "zh": "聖母峰西南方瀑布（示意）", "lat": 27.956, "lon": 86.893, "country": "台灣", "kind": "瀑布"},
    {"name": "Mount Everest 東南 溫泉", "zh": "聖母峰東南方溫泉（示意）", "lat": 27.956, "lon": 86.957, "country": "台灣", "kind": "溫泉"},
    {"name": "Mount Everest 西北 海灘", "zh": "聖母峰西北方海灘（示意）", "lat": 28.02, "lon": 86.893, "country": "台灣", "kind": "海灘"},
    {"name": "Mount Fuji 北 步道入口", "zh": "富士山北方步道入口（示意）", "lat": 35.405, "lon": 138.727, "country": "台灣", "kind": "步道入口"},
    {"name": "Mount Fuji 南 燈塔", "zh": "富士山南方燈塔（示意）", "lat": 35.315, "lon": 138.727, "country": "台灣", "kind": "燈塔"},
    {"name": "Mount Fuji 東 漁港", "zh": "富士山東方漁港（示意）", "lat": 35.36, "lon": 138.772, "country": "台灣", "kind": "漁港"},
    {"name": "Mount Fuji 西 老街", "zh": "富士山西方老街（示意）", "lat": 35.36, "lon": 138.682, "country": "台灣", "kind": "老街"},
    {"name": "Mount Fuji 東北 瀑布", "zh": "富士山東北方瀑布（示意）", "lat": 35.392, "lon": 138.759, "country": "台灣", "kind": "瀑布"},
    {"name": "Mount Fuji 西南 溫泉", "zh": "富士山西南方溫泉（示意）", "lat": 35.328, "lon": 138.695, "country": "台灣", "kind": "溫泉"},
    {"name": "Mount Fuji 東南 海灘", "zh": "富士山東南方海灘（示意）", "lat": 35.328, "lon": 138.759, "country": "台灣", "kind": "海灘"},
    {"name": "Mount Fuji 西北 山頂", "zh": "富士山西北方山頂（示意）", "lat": 35.392, "lon": 138.695, "country": "台灣", "kind": "山頂"},
    {"name": "Grand Canyon 北 燈塔", "zh": "大峽谷北方燈塔（示意）", "lat": 36.151, "lon": -112.112, "country": "台灣", "kind": "燈塔"},
    {"name": "Grand Canyon 南 漁港", "zh": "大峽谷南方漁港（示意）", "lat": 36.061, "lon": -112.112, "country": "台灣", "kind": "漁港"},
    {"name": "Grand Canyon 東 老街", "zh": "大峽谷東方老街（示意）", "lat": 36.106, "lon": -112.067, "country": "台灣", "kind": "老街"},
    {"name": "Grand Canyon 西 瀑布", "zh": "大峽谷西方瀑布（示意）", "lat": 36.106, "lon": -112.157, "country": "台灣", "kind": "瀑布"},
    {"name": "Grand Canyon 東北 溫泉", "zh": "大峽谷東北方溫泉（示意）", "lat": 36.138, "lon": -112.08, "country": "台灣", "kind": "溫泉"},
    {"name": "Grand Canyon 西南 海灘", "zh": "大峽谷西南方海灘（示意）", "lat": 36.074, "lon": -112.144, "country": "台灣", "kind": "海灘"},
    {"name": "Grand Canyon 東南 山頂", "zh": "大峽谷東南方山頂（示意）", "lat": 36.074, "lon": -112.08, "country": "台灣", "kind": "山頂"},
    {"name": "Grand Canyon 西北 湖畔", "zh": "大峽谷西北方湖畔（示意）", "lat": 36.138, "lon": -112.144, "country": "台灣", "kind": "湖畔"},
    {"name": "Niagara Falls 北 漁港", "zh": "尼加拉瀑布北方漁港（示意）", "lat": 43.141, "lon": -79.037, "country": "台灣", "kind": "漁港"},
    {"name": "Niagara Falls 南 老街", "zh": "尼加拉瀑布南方老街（示意）", "lat": 43.051, "lon": -79.037, "country": "台灣", "kind": "老街"},
    {"name": "Niagara Falls 東 瀑布", "zh": "尼加拉瀑布東方瀑布（示意）", "lat": 43.096, "lon": -78.992, "country": "台灣", "kind": "瀑布"},
    {"name": "Niagara Falls 西 溫泉", "zh": "尼加拉瀑布西方溫泉（示意）", "lat": 43.096, "lon": -79.082, "country": "台灣", "kind": "溫泉"},
    {"name": "Niagara Falls 東北 海灘", "zh": "尼加拉瀑布東北方海灘（示意）", "lat": 43.128, "lon": -79.005, "country": "台灣", "kind": "海灘"},
    {"name": "Niagara Falls 西南 山頂", "zh": "尼加拉瀑布西南方山頂（示意）", "lat": 43.064, "lon": -79.069, "country": "台灣", "kind": "山頂"},
    {"name": "Niagara Falls 東南 湖畔", "zh": "尼加拉瀑布東南方湖畔（示意）", "lat": 43.064, "lon": -79.005, "country": "台灣", "kind": "湖畔"},
    {"name": "Niagara Falls 西北 橋頭", "zh": "尼加拉瀑布西北方橋頭（示意）", "lat": 43.128, "lon": -79.069, "country": "台灣", "kind": "橋頭"},
    {"name": "Sahara 北 老街", "zh": "撒哈拉沙漠北方老街（示意）", "lat": 23.461, "lon": 25.662, "country": "台灣", "kind": "老街"},
    {"name": "Sahara 南 瀑布", "zh": "撒哈拉沙漠南方瀑布（示意）", "lat": 23.371, "lon": 25.662, "country": "台灣", "kind": "瀑布"},
    {"name": "Sahara 東 溫泉", "zh": "撒哈拉沙漠東方溫泉（示意）", "lat": 23.416, "lon": 25.707, "country": "台灣", "kind": "溫泉"},
    {"name": "Sahara 西 海灘", "zh": "撒哈拉沙漠西方海灘（示意）", "lat": 23.416, "lon": 25.617, "country": "台灣", "kind": "海灘"},
    {"name": "Sahara 東北 山頂", "zh": "撒哈拉沙漠東北方山頂（示意）", "lat": 23.448, "lon": 25.694, "country": "台灣", "kind": "山頂"},
    {"name": "Sahara 西南 湖畔", "zh": "撒哈拉沙漠西南方湖畔（示意）", "lat": 23.384, "lon": 25.63, "country": "台灣", "kind": "湖畔"},
    {"name": "Sahara 東南 橋頭", "zh": "撒哈拉沙漠東南方橋頭（示意）", "lat": 23.384, "lon": 25.694, "country": "台灣", "kind": "橋頭"},
    {"name": "Sahara 西北 車站前", "zh": "撒哈拉沙漠西北方車站前（示意）", "lat": 23.448, "lon": 25.63, "country": "台灣", "kind": "車站前"},
    {"name": "Amazon 北 瀑布", "zh": "亞馬遜雨林北方瀑布（示意）", "lat": -3.42, "lon": -62.215, "country": "台灣", "kind": "瀑布"},
    {"name": "Amazon 南 溫泉", "zh": "亞馬遜雨林南方溫泉（示意）", "lat": -3.51, "lon": -62.215, "country": "台灣", "kind": "溫泉"},
    {"name": "Amazon 東 海灘", "zh": "亞馬遜雨林東方海灘（示意）", "lat": -3.465, "lon": -62.17, "country": "台灣", "kind": "海灘"},
    {"name": "Amazon 西 山頂", "zh": "亞馬遜雨林西方山頂（示意）", "lat": -3.465, "lon": -62.26, "country": "台灣", "kind": "山頂"},
    {"name": "Amazon 東北 湖畔", "zh": "亞馬遜雨林東北方湖畔（示意）", "lat": -3.433, "lon": -62.183, "country": "台灣", "kind": "湖畔"},
    {"name": "Amazon 西南 橋頭", "zh": "亞馬遜雨林西南方橋頭（示意）", "lat": -3.497, "lon": -62.247, "country": "台灣", "kind": "橋頭"},
    {"name": "Amazon 東南 車站前", "zh": "亞馬遜雨林東南方車站前（示意）", "lat": -3.497, "lon": -62.183, "country": "台灣", "kind": "車站前"},
    {"name": "Amazon 西北 夜市口", "zh": "亞馬遜雨林西北方夜市口（示意）", "lat": -3.433, "lon": -62.247, "country": "台灣", "kind": "夜市口"},
    {"name": "Great Barrier Reef 北 溫泉", "zh": "大堡礁北方溫泉（示意）", "lat": -18.242, "lon": 147.699, "country": "台灣", "kind": "溫泉"},
    {"name": "Great Barrier Reef 南 海灘", "zh": "大堡礁南方海灘（示意）", "lat": -18.332, "lon": 147.699, "country": "台灣", "kind": "海灘"},
    {"name": "Great Barrier Reef 東 山頂", "zh": "大堡礁東方山頂（示意）", "lat": -18.287, "lon": 147.744, "country": "台灣", "kind": "山頂"},
    {"name": "Great Barrier Reef 西 湖畔", "zh": "大堡礁西方湖畔（示意）", "lat": -18.287, "lon": 147.654, "country": "台灣", "kind": "湖畔"},
    {"name": "Great Barrier Reef 東北 橋頭", "zh": "大堡礁東北方橋頭（示意）", "lat": -18.255, "lon": 147.731, "country": "台灣", "kind": "橋頭"},
    {"name": "Great Barrier Reef 西南 車站前", "zh": "大堡礁西南方車站前（示意）", "lat": -18.319, "lon": 147.667, "country": "台灣", "kind": "車站前"},
    {"name": "Great Barrier Reef 東南 夜市口", "zh": "大堡礁東南方夜市口（示意）", "lat": -18.319, "lon": 147.731, "country": "台灣", "kind": "夜市口"},
    {"name": "Great Barrier Reef 西北 神社/廟宇", "zh": "大堡礁西北方神社/廟宇（示意）", "lat": -18.255, "lon": 147.667, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Dead Sea 北 海灘", "zh": "死海北方海灘（示意）", "lat": 31.604, "lon": 35.473, "country": "台灣", "kind": "海灘"},
    {"name": "Dead Sea 南 山頂", "zh": "死海南方山頂（示意）", "lat": 31.514, "lon": 35.473, "country": "台灣", "kind": "山頂"},
    {"name": "Dead Sea 東 湖畔", "zh": "死海東方湖畔（示意）", "lat": 31.559, "lon": 35.518, "country": "台灣", "kind": "湖畔"},
    {"name": "Dead Sea 西 橋頭", "zh": "死海西方橋頭（示意）", "lat": 31.559, "lon": 35.428, "country": "台灣", "kind": "橋頭"},
    {"name": "Dead Sea 東北 車站前", "zh": "死海東北方車站前（示意）", "lat": 31.591, "lon": 35.505, "country": "台灣", "kind": "車站前"},
    {"name": "Dead Sea 西南 夜市口", "zh": "死海西南方夜市口（示意）", "lat": 31.527, "lon": 35.441, "country": "台灣", "kind": "夜市口"},
    {"name": "Dead Sea 東南 神社/廟宇", "zh": "死海東南方神社/廟宇（示意）", "lat": 31.527, "lon": 35.505, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Dead Sea 西北 公園", "zh": "死海西北方公園（示意）", "lat": 31.591, "lon": 35.441, "country": "台灣", "kind": "公園"},
    {"name": "Mecca 北 山頂", "zh": "麥加北方山頂（示意）", "lat": 21.467, "lon": 39.826, "country": "台灣", "kind": "山頂"},
    {"name": "Mecca 南 湖畔", "zh": "麥加南方湖畔（示意）", "lat": 21.377, "lon": 39.826, "country": "台灣", "kind": "湖畔"},
    {"name": "Mecca 東 橋頭", "zh": "麥加東方橋頭（示意）", "lat": 21.422, "lon": 39.871, "country": "台灣", "kind": "橋頭"},
    {"name": "Mecca 西 車站前", "zh": "麥加西方車站前（示意）", "lat": 21.422, "lon": 39.781, "country": "台灣", "kind": "車站前"},
    {"name": "Mecca 東北 夜市口", "zh": "麥加東北方夜市口（示意）", "lat": 21.454, "lon": 39.858, "country": "台灣", "kind": "夜市口"},
    {"name": "Mecca 西南 神社/廟宇", "zh": "麥加西南方神社/廟宇（示意）", "lat": 21.39, "lon": 39.794, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Mecca 東南 公園", "zh": "麥加東南方公園（示意）", "lat": 21.39, "lon": 39.858, "country": "台灣", "kind": "公園"},
    {"name": "Mecca 西北 港灣", "zh": "麥加西北方港灣（示意）", "lat": 21.454, "lon": 39.794, "country": "台灣", "kind": "港灣"},
    {"name": "Vatican 北 湖畔", "zh": "梵蒂岡北方湖畔（示意）", "lat": 41.947, "lon": 12.453, "country": "台灣", "kind": "湖畔"},
    {"name": "Vatican 南 橋頭", "zh": "梵蒂岡南方橋頭（示意）", "lat": 41.857, "lon": 12.453, "country": "台灣", "kind": "橋頭"},
    {"name": "Vatican 東 車站前", "zh": "梵蒂岡東方車站前（示意）", "lat": 41.902, "lon": 12.498, "country": "台灣", "kind": "車站前"},
    {"name": "Vatican 西 夜市口", "zh": "梵蒂岡西方夜市口（示意）", "lat": 41.902, "lon": 12.408, "country": "台灣", "kind": "夜市口"},
    {"name": "Vatican 東北 神社/廟宇", "zh": "梵蒂岡東北方神社/廟宇（示意）", "lat": 41.934, "lon": 12.485, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Vatican 西南 公園", "zh": "梵蒂岡西南方公園（示意）", "lat": 41.87, "lon": 12.421, "country": "台灣", "kind": "公園"},
    {"name": "Vatican 東南 港灣", "zh": "梵蒂岡東南方港灣（示意）", "lat": 41.87, "lon": 12.485, "country": "台灣", "kind": "港灣"},
    {"name": "Vatican 西北 觀景台", "zh": "梵蒂岡西北方觀景台（示意）", "lat": 41.934, "lon": 12.421, "country": "台灣", "kind": "觀景台"},
    {"name": "Monaco 北 橋頭", "zh": "摩納哥北方橋頭（示意）", "lat": 43.783, "lon": 7.424, "country": "台灣", "kind": "橋頭"},
    {"name": "Monaco 南 車站前", "zh": "摩納哥南方車站前（示意）", "lat": 43.693, "lon": 7.424, "country": "台灣", "kind": "車站前"},
    {"name": "Monaco 東 夜市口", "zh": "摩納哥東方夜市口（示意）", "lat": 43.738, "lon": 7.469, "country": "台灣", "kind": "夜市口"},
    {"name": "Monaco 西 神社/廟宇", "zh": "摩納哥西方神社/廟宇（示意）", "lat": 43.738, "lon": 7.379, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Monaco 東北 公園", "zh": "摩納哥東北方公園（示意）", "lat": 43.77, "lon": 7.456, "country": "台灣", "kind": "公園"},
    {"name": "Monaco 西南 港灣", "zh": "摩納哥西南方港灣（示意）", "lat": 43.706, "lon": 7.392, "country": "台灣", "kind": "港灣"},
    {"name": "Monaco 東南 觀景台", "zh": "摩納哥東南方觀景台（示意）", "lat": 43.706, "lon": 7.456, "country": "台灣", "kind": "觀景台"},
    {"name": "Monaco 西北 步道入口", "zh": "摩納哥西北方步道入口（示意）", "lat": 43.77, "lon": 7.392, "country": "台灣", "kind": "步道入口"},
    {"name": "Andorra 北 車站前", "zh": "安道爾北方車站前（示意）", "lat": 42.591, "lon": 1.601, "country": "台灣", "kind": "車站前"},
    {"name": "Andorra 南 夜市口", "zh": "安道爾南方夜市口（示意）", "lat": 42.501, "lon": 1.601, "country": "台灣", "kind": "夜市口"},
    {"name": "Andorra 東 神社/廟宇", "zh": "安道爾東方神社/廟宇（示意）", "lat": 42.546, "lon": 1.646, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Andorra 西 公園", "zh": "安道爾西方公園（示意）", "lat": 42.546, "lon": 1.556, "country": "台灣", "kind": "公園"},
    {"name": "Andorra 東北 港灣", "zh": "安道爾東北方港灣（示意）", "lat": 42.578, "lon": 1.633, "country": "台灣", "kind": "港灣"},
    {"name": "Andorra 西南 觀景台", "zh": "安道爾西南方觀景台（示意）", "lat": 42.514, "lon": 1.569, "country": "台灣", "kind": "觀景台"},
    {"name": "Andorra 東南 步道入口", "zh": "安道爾東南方步道入口（示意）", "lat": 42.514, "lon": 1.633, "country": "台灣", "kind": "步道入口"},
    {"name": "Andorra 西北 燈塔", "zh": "安道爾西北方燈塔（示意）", "lat": 42.578, "lon": 1.569, "country": "台灣", "kind": "燈塔"},
    {"name": "Liechtenstein 北 夜市口", "zh": "列支敦斯登北方夜市口（示意）", "lat": 47.211, "lon": 9.555, "country": "台灣", "kind": "夜市口"},
    {"name": "Liechtenstein 南 神社/廟宇", "zh": "列支敦斯登南方神社/廟宇（示意）", "lat": 47.121, "lon": 9.555, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "Liechtenstein 東 公園", "zh": "列支敦斯登東方公園（示意）", "lat": 47.166, "lon": 9.6, "country": "台灣", "kind": "公園"},
    {"name": "Liechtenstein 西 港灣", "zh": "列支敦斯登西方港灣（示意）", "lat": 47.166, "lon": 9.51, "country": "台灣", "kind": "港灣"},
    {"name": "Liechtenstein 東北 觀景台", "zh": "列支敦斯登東北方觀景台（示意）", "lat": 47.198, "lon": 9.587, "country": "台灣", "kind": "觀景台"},
    {"name": "Liechtenstein 西南 步道入口", "zh": "列支敦斯登西南方步道入口（示意）", "lat": 47.134, "lon": 9.523, "country": "台灣", "kind": "步道入口"},
    {"name": "Liechtenstein 東南 燈塔", "zh": "列支敦斯登東南方燈塔（示意）", "lat": 47.134, "lon": 9.587, "country": "台灣", "kind": "燈塔"},
    {"name": "Liechtenstein 西北 漁港", "zh": "列支敦斯登西北方漁港（示意）", "lat": 47.198, "lon": 9.523, "country": "台灣", "kind": "漁港"},
    {"name": "San Marino 北 神社/廟宇", "zh": "聖馬利諾北方神社/廟宇（示意）", "lat": 43.987, "lon": 12.457, "country": "台灣", "kind": "神社/廟宇"},
    {"name": "San Marino 南 公園", "zh": "聖馬利諾南方公園（示意）", "lat": 43.897, "lon": 12.457, "country": "台灣", "kind": "公園"},
    {"name": "San Marino 東 港灣", "zh": "聖馬利諾東方港灣（示意）", "lat": 43.942, "lon": 12.502, "country": "台灣", "kind": "港灣"},
    {"name": "San Marino 西 觀景台", "zh": "聖馬利諾西方觀景台（示意）", "lat": 43.942, "lon": 12.412, "country": "台灣", "kind": "觀景台"},
    {"name": "San Marino 東北 步道入口", "zh": "聖馬利諾東北方步道入口（示意）", "lat": 43.974, "lon": 12.489, "country": "台灣", "kind": "步道入口"},
    {"name": "San Marino 西南 燈塔", "zh": "聖馬利諾西南方燈塔（示意）", "lat": 43.91, "lon": 12.425, "country": "台灣", "kind": "燈塔"},
    {"name": "San Marino 東南 漁港", "zh": "聖馬利諾東南方漁港（示意）", "lat": 43.91, "lon": 12.489, "country": "台灣", "kind": "漁港"},
    {"name": "San Marino 西北 老街", "zh": "聖馬利諾西北方老街（示意）", "lat": 43.974, "lon": 12.425, "country": "台灣", "kind": "老街"},
    {"name": "Luxembourg 北 公園", "zh": "盧森堡北方公園（示意）", "lat": 49.86, "lon": 6.129, "country": "台灣", "kind": "公園"},
    {"name": "Luxembourg 南 港灣", "zh": "盧森堡南方港灣（示意）", "lat": 49.77, "lon": 6.129, "country": "台灣", "kind": "港灣"},
    {"name": "Luxembourg 東 觀景台", "zh": "盧森堡東方觀景台（示意）", "lat": 49.815, "lon": 6.174, "country": "台灣", "kind": "觀景台"},
    {"name": "Luxembourg 西 步道入口", "zh": "盧森堡西方步道入口（示意）", "lat": 49.815, "lon": 6.084, "country": "台灣", "kind": "步道入口"},
    {"name": "Luxembourg 東北 燈塔", "zh": "盧森堡東北方燈塔（示意）", "lat": 49.847, "lon": 6.161, "country": "台灣", "kind": "燈塔"},
    {"name": "Luxembourg 西南 漁港", "zh": "盧森堡西南方漁港（示意）", "lat": 49.783, "lon": 6.097, "country": "台灣", "kind": "漁港"},
    {"name": "Luxembourg 東南 老街", "zh": "盧森堡東南方老街（示意）", "lat": 49.783, "lon": 6.161, "country": "台灣", "kind": "老街"},
    {"name": "Luxembourg 西北 瀑布", "zh": "盧森堡西北方瀑布（示意）", "lat": 49.847, "lon": 6.097, "country": "台灣", "kind": "瀑布"},
    {"name": "Malta 北 港灣", "zh": "馬爾他北方港灣（示意）", "lat": 35.982, "lon": 14.375, "country": "台灣", "kind": "港灣"},
    {"name": "Malta 南 觀景台", "zh": "馬爾他南方觀景台（示意）", "lat": 35.892, "lon": 14.375, "country": "台灣", "kind": "觀景台"},
    {"name": "Malta 東 步道入口", "zh": "馬爾他東方步道入口（示意）", "lat": 35.937, "lon": 14.42, "country": "台灣", "kind": "步道入口"},
    {"name": "Malta 西 燈塔", "zh": "馬爾他西方燈塔（示意）", "lat": 35.937, "lon": 14.33, "country": "台灣", "kind": "燈塔"},
    {"name": "Malta 東北 漁港", "zh": "馬爾他東北方漁港（示意）", "lat": 35.969, "lon": 14.407, "country": "台灣", "kind": "漁港"},
    {"name": "Malta 西南 老街", "zh": "馬爾他西南方老街（示意）", "lat": 35.905, "lon": 14.343, "country": "台灣", "kind": "老街"},
    {"name": "Malta 東南 瀑布", "zh": "馬爾他東南方瀑布（示意）", "lat": 35.905, "lon": 14.407, "country": "台灣", "kind": "瀑布"},
    {"name": "Malta 西北 溫泉", "zh": "馬爾他西北方溫泉（示意）", "lat": 35.969, "lon": 14.343, "country": "台灣", "kind": "溫泉"},
    {"name": "Cyprus 北 觀景台", "zh": "賽普勒斯北方觀景台（示意）", "lat": 35.171, "lon": 33.429, "country": "台灣", "kind": "觀景台"},
    {"name": "Cyprus 南 步道入口", "zh": "賽普勒斯南方步道入口（示意）", "lat": 35.081, "lon": 33.429, "country": "台灣", "kind": "步道入口"},
    {"name": "Cyprus 東 燈塔", "zh": "賽普勒斯東方燈塔（示意）", "lat": 35.126, "lon": 33.474, "country": "台灣", "kind": "燈塔"},
    {"name": "Cyprus 西 漁港", "zh": "賽普勒斯西方漁港（示意）", "lat": 35.126, "lon": 33.384, "country": "台灣", "kind": "漁港"},
    {"name": "Cyprus 東北 老街", "zh": "賽普勒斯東北方老街（示意）", "lat": 35.158, "lon": 33.461, "country": "台灣", "kind": "老街"},
    {"name": "Cyprus 西南 瀑布", "zh": "賽普勒斯西南方瀑布（示意）", "lat": 35.094, "lon": 33.397, "country": "台灣", "kind": "瀑布"},
    {"name": "Cyprus 東南 溫泉", "zh": "賽普勒斯東南方溫泉（示意）", "lat": 35.094, "lon": 33.461, "country": "台灣", "kind": "溫泉"},
    {"name": "Cyprus 西北 海灘", "zh": "賽普勒斯西北方海灘（示意）", "lat": 35.158, "lon": 33.397, "country": "台灣", "kind": "海灘"},
    {"name": "Iceland South 北 步道入口", "zh": "冰島南岸北方步道入口（示意）", "lat": 63.576, "lon": -19.511, "country": "台灣", "kind": "步道入口"},
    {"name": "Iceland South 南 燈塔", "zh": "冰島南岸南方燈塔（示意）", "lat": 63.486, "lon": -19.511, "country": "台灣", "kind": "燈塔"},
    {"name": "Iceland South 東 漁港", "zh": "冰島南岸東方漁港（示意）", "lat": 63.531, "lon": -19.466, "country": "台灣", "kind": "漁港"},
    {"name": "Iceland South 西 老街", "zh": "冰島南岸西方老街（示意）", "lat": 63.531, "lon": -19.556, "country": "台灣", "kind": "老街"},
    {"name": "Iceland South 東北 瀑布", "zh": "冰島南岸東北方瀑布（示意）", "lat": 63.563, "lon": -19.479, "country": "台灣", "kind": "瀑布"},
    {"name": "Iceland South 西南 溫泉", "zh": "冰島南岸西南方溫泉（示意）", "lat": 63.499, "lon": -19.543, "country": "台灣", "kind": "溫泉"},
    {"name": "Iceland South 東南 海灘", "zh": "冰島南岸東南方海灘（示意）", "lat": 63.499, "lon": -19.479, "country": "台灣", "kind": "海灘"},
    {"name": "Iceland South 西北 山頂", "zh": "冰島南岸西北方山頂（示意）", "lat": 63.563, "lon": -19.543, "country": "台灣", "kind": "山頂"},
    {"name": "Taiwan Grid Point 1", "zh": "台灣格網點 1（示意）", "lat": 21.9, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 2", "zh": "台灣格網點 2（示意）", "lat": 22.02, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 3", "zh": "台灣格網點 3（示意）", "lat": 22.14, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 4", "zh": "台灣格網點 4（示意）", "lat": 22.26, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 5", "zh": "台灣格網點 5（示意）", "lat": 22.38, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 6", "zh": "台灣格網點 6（示意）", "lat": 22.5, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 7", "zh": "台灣格網點 7（示意）", "lat": 22.62, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 8", "zh": "台灣格網點 8（示意）", "lat": 22.74, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 9", "zh": "台灣格網點 9（示意）", "lat": 22.86, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 10", "zh": "台灣格網點 10（示意）", "lat": 22.98, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 11", "zh": "台灣格網點 11（示意）", "lat": 23.1, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 12", "zh": "台灣格網點 12（示意）", "lat": 23.22, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 13", "zh": "台灣格網點 13（示意）", "lat": 23.34, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 14", "zh": "台灣格網點 14（示意）", "lat": 23.46, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 15", "zh": "台灣格網點 15（示意）", "lat": 23.58, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 16", "zh": "台灣格網點 16（示意）", "lat": 23.7, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 17", "zh": "台灣格網點 17（示意）", "lat": 23.82, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 18", "zh": "台灣格網點 18（示意）", "lat": 23.94, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 19", "zh": "台灣格網點 19（示意）", "lat": 24.06, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 20", "zh": "台灣格網點 20（示意）", "lat": 24.18, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 21", "zh": "台灣格網點 21（示意）", "lat": 24.3, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 22", "zh": "台灣格網點 22（示意）", "lat": 24.42, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 23", "zh": "台灣格網點 23（示意）", "lat": 24.54, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 24", "zh": "台灣格網點 24（示意）", "lat": 24.66, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 25", "zh": "台灣格網點 25（示意）", "lat": 24.78, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 26", "zh": "台灣格網點 26（示意）", "lat": 24.9, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 27", "zh": "台灣格網點 27（示意）", "lat": 25.02, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 28", "zh": "台灣格網點 28（示意）", "lat": 25.14, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 29", "zh": "台灣格網點 29（示意）", "lat": 25.26, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 30", "zh": "台灣格網點 30（示意）", "lat": 25.38, "lon": 119.3, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 31", "zh": "台灣格網點 31（示意）", "lat": 21.9, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 32", "zh": "台灣格網點 32（示意）", "lat": 22.02, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 33", "zh": "台灣格網點 33（示意）", "lat": 22.14, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 34", "zh": "台灣格網點 34（示意）", "lat": 22.26, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 35", "zh": "台灣格網點 35（示意）", "lat": 22.38, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 36", "zh": "台灣格網點 36（示意）", "lat": 22.5, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 37", "zh": "台灣格網點 37（示意）", "lat": 22.62, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 38", "zh": "台灣格網點 38（示意）", "lat": 22.74, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 39", "zh": "台灣格網點 39（示意）", "lat": 22.86, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 40", "zh": "台灣格網點 40（示意）", "lat": 22.98, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 41", "zh": "台灣格網點 41（示意）", "lat": 23.1, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 42", "zh": "台灣格網點 42（示意）", "lat": 23.22, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 43", "zh": "台灣格網點 43（示意）", "lat": 23.34, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 44", "zh": "台灣格網點 44（示意）", "lat": 23.46, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 45", "zh": "台灣格網點 45（示意）", "lat": 23.58, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 46", "zh": "台灣格網點 46（示意）", "lat": 23.7, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 47", "zh": "台灣格網點 47（示意）", "lat": 23.82, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 48", "zh": "台灣格網點 48（示意）", "lat": 23.94, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 49", "zh": "台灣格網點 49（示意）", "lat": 24.06, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 50", "zh": "台灣格網點 50（示意）", "lat": 24.18, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 51", "zh": "台灣格網點 51（示意）", "lat": 24.3, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 52", "zh": "台灣格網點 52（示意）", "lat": 24.42, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 53", "zh": "台灣格網點 53（示意）", "lat": 24.54, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 54", "zh": "台灣格網點 54（示意）", "lat": 24.66, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 55", "zh": "台灣格網點 55（示意）", "lat": 24.78, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 56", "zh": "台灣格網點 56（示意）", "lat": 24.9, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 57", "zh": "台灣格網點 57（示意）", "lat": 25.02, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 58", "zh": "台灣格網點 58（示意）", "lat": 25.14, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 59", "zh": "台灣格網點 59（示意）", "lat": 25.26, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 60", "zh": "台灣格網點 60（示意）", "lat": 25.38, "lon": 119.58, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 61", "zh": "台灣格網點 61（示意）", "lat": 21.9, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 62", "zh": "台灣格網點 62（示意）", "lat": 22.02, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 63", "zh": "台灣格網點 63（示意）", "lat": 22.14, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 64", "zh": "台灣格網點 64（示意）", "lat": 22.26, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 65", "zh": "台灣格網點 65（示意）", "lat": 22.38, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 66", "zh": "台灣格網點 66（示意）", "lat": 22.5, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 67", "zh": "台灣格網點 67（示意）", "lat": 22.62, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 68", "zh": "台灣格網點 68（示意）", "lat": 22.74, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 69", "zh": "台灣格網點 69（示意）", "lat": 22.86, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 70", "zh": "台灣格網點 70（示意）", "lat": 22.98, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 71", "zh": "台灣格網點 71（示意）", "lat": 23.1, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 72", "zh": "台灣格網點 72（示意）", "lat": 23.22, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 73", "zh": "台灣格網點 73（示意）", "lat": 23.34, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 74", "zh": "台灣格網點 74（示意）", "lat": 23.46, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 75", "zh": "台灣格網點 75（示意）", "lat": 23.58, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 76", "zh": "台灣格網點 76（示意）", "lat": 23.7, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 77", "zh": "台灣格網點 77（示意）", "lat": 23.82, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 78", "zh": "台灣格網點 78（示意）", "lat": 23.94, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 79", "zh": "台灣格網點 79（示意）", "lat": 24.06, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 80", "zh": "台灣格網點 80（示意）", "lat": 24.18, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 81", "zh": "台灣格網點 81（示意）", "lat": 24.3, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 82", "zh": "台灣格網點 82（示意）", "lat": 24.42, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 83", "zh": "台灣格網點 83（示意）", "lat": 24.54, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 84", "zh": "台灣格網點 84（示意）", "lat": 24.66, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 85", "zh": "台灣格網點 85（示意）", "lat": 24.78, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 86", "zh": "台灣格網點 86（示意）", "lat": 24.9, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 87", "zh": "台灣格網點 87（示意）", "lat": 25.02, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 88", "zh": "台灣格網點 88（示意）", "lat": 25.14, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 89", "zh": "台灣格網點 89（示意）", "lat": 25.26, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 90", "zh": "台灣格網點 90（示意）", "lat": 25.38, "lon": 119.86, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 91", "zh": "台灣格網點 91（示意）", "lat": 21.9, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 92", "zh": "台灣格網點 92（示意）", "lat": 22.02, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 93", "zh": "台灣格網點 93（示意）", "lat": 22.14, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 94", "zh": "台灣格網點 94（示意）", "lat": 22.26, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 95", "zh": "台灣格網點 95（示意）", "lat": 22.38, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 96", "zh": "台灣格網點 96（示意）", "lat": 22.5, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 97", "zh": "台灣格網點 97（示意）", "lat": 22.62, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 98", "zh": "台灣格網點 98（示意）", "lat": 22.74, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 99", "zh": "台灣格網點 99（示意）", "lat": 22.86, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 100", "zh": "台灣格網點 100（示意）", "lat": 22.98, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 101", "zh": "台灣格網點 101（示意）", "lat": 23.1, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 102", "zh": "台灣格網點 102（示意）", "lat": 23.22, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 103", "zh": "台灣格網點 103（示意）", "lat": 23.34, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 104", "zh": "台灣格網點 104（示意）", "lat": 23.46, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 105", "zh": "台灣格網點 105（示意）", "lat": 23.58, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 106", "zh": "台灣格網點 106（示意）", "lat": 23.7, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 107", "zh": "台灣格網點 107（示意）", "lat": 23.82, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 108", "zh": "台灣格網點 108（示意）", "lat": 23.94, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 109", "zh": "台灣格網點 109（示意）", "lat": 24.06, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 110", "zh": "台灣格網點 110（示意）", "lat": 24.18, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 111", "zh": "台灣格網點 111（示意）", "lat": 24.3, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 112", "zh": "台灣格網點 112（示意）", "lat": 24.42, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 113", "zh": "台灣格網點 113（示意）", "lat": 24.54, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 114", "zh": "台灣格網點 114（示意）", "lat": 24.66, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 115", "zh": "台灣格網點 115（示意）", "lat": 24.78, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 116", "zh": "台灣格網點 116（示意）", "lat": 24.9, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 117", "zh": "台灣格網點 117（示意）", "lat": 25.02, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 118", "zh": "台灣格網點 118（示意）", "lat": 25.14, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 119", "zh": "台灣格網點 119（示意）", "lat": 25.26, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 120", "zh": "台灣格網點 120（示意）", "lat": 25.38, "lon": 120.14, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 121", "zh": "台灣格網點 121（示意）", "lat": 21.9, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 122", "zh": "台灣格網點 122（示意）", "lat": 22.02, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 123", "zh": "台灣格網點 123（示意）", "lat": 22.14, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 124", "zh": "台灣格網點 124（示意）", "lat": 22.26, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 125", "zh": "台灣格網點 125（示意）", "lat": 22.38, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 126", "zh": "台灣格網點 126（示意）", "lat": 22.5, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 127", "zh": "台灣格網點 127（示意）", "lat": 22.62, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 128", "zh": "台灣格網點 128（示意）", "lat": 22.74, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 129", "zh": "台灣格網點 129（示意）", "lat": 22.86, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 130", "zh": "台灣格網點 130（示意）", "lat": 22.98, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 131", "zh": "台灣格網點 131（示意）", "lat": 23.1, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 132", "zh": "台灣格網點 132（示意）", "lat": 23.22, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 133", "zh": "台灣格網點 133（示意）", "lat": 23.34, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 134", "zh": "台灣格網點 134（示意）", "lat": 23.46, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 135", "zh": "台灣格網點 135（示意）", "lat": 23.58, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 136", "zh": "台灣格網點 136（示意）", "lat": 23.7, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 137", "zh": "台灣格網點 137（示意）", "lat": 23.82, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 138", "zh": "台灣格網點 138（示意）", "lat": 23.94, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 139", "zh": "台灣格網點 139（示意）", "lat": 24.06, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 140", "zh": "台灣格網點 140（示意）", "lat": 24.18, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 141", "zh": "台灣格網點 141（示意）", "lat": 24.3, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 142", "zh": "台灣格網點 142（示意）", "lat": 24.42, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 143", "zh": "台灣格網點 143（示意）", "lat": 24.54, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 144", "zh": "台灣格網點 144（示意）", "lat": 24.66, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 145", "zh": "台灣格網點 145（示意）", "lat": 24.78, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 146", "zh": "台灣格網點 146（示意）", "lat": 24.9, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 147", "zh": "台灣格網點 147（示意）", "lat": 25.02, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 148", "zh": "台灣格網點 148（示意）", "lat": 25.14, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 149", "zh": "台灣格網點 149（示意）", "lat": 25.26, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 150", "zh": "台灣格網點 150（示意）", "lat": 25.38, "lon": 120.42, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 151", "zh": "台灣格網點 151（示意）", "lat": 21.9, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 152", "zh": "台灣格網點 152（示意）", "lat": 22.02, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 153", "zh": "台灣格網點 153（示意）", "lat": 22.14, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 154", "zh": "台灣格網點 154（示意）", "lat": 22.26, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 155", "zh": "台灣格網點 155（示意）", "lat": 22.38, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 156", "zh": "台灣格網點 156（示意）", "lat": 22.5, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 157", "zh": "台灣格網點 157（示意）", "lat": 22.62, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 158", "zh": "台灣格網點 158（示意）", "lat": 22.74, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 159", "zh": "台灣格網點 159（示意）", "lat": 22.86, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 160", "zh": "台灣格網點 160（示意）", "lat": 22.98, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 161", "zh": "台灣格網點 161（示意）", "lat": 23.1, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 162", "zh": "台灣格網點 162（示意）", "lat": 23.22, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 163", "zh": "台灣格網點 163（示意）", "lat": 23.34, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 164", "zh": "台灣格網點 164（示意）", "lat": 23.46, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 165", "zh": "台灣格網點 165（示意）", "lat": 23.58, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 166", "zh": "台灣格網點 166（示意）", "lat": 23.7, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 167", "zh": "台灣格網點 167（示意）", "lat": 23.82, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 168", "zh": "台灣格網點 168（示意）", "lat": 23.94, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 169", "zh": "台灣格網點 169（示意）", "lat": 24.06, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 170", "zh": "台灣格網點 170（示意）", "lat": 24.18, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 171", "zh": "台灣格網點 171（示意）", "lat": 24.3, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 172", "zh": "台灣格網點 172（示意）", "lat": 24.42, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 173", "zh": "台灣格網點 173（示意）", "lat": 24.54, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 174", "zh": "台灣格網點 174（示意）", "lat": 24.66, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 175", "zh": "台灣格網點 175（示意）", "lat": 24.78, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 176", "zh": "台灣格網點 176（示意）", "lat": 24.9, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 177", "zh": "台灣格網點 177（示意）", "lat": 25.02, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 178", "zh": "台灣格網點 178（示意）", "lat": 25.14, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 179", "zh": "台灣格網點 179（示意）", "lat": 25.26, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 180", "zh": "台灣格網點 180（示意）", "lat": 25.38, "lon": 120.7, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 181", "zh": "台灣格網點 181（示意）", "lat": 21.9, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 182", "zh": "台灣格網點 182（示意）", "lat": 22.02, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 183", "zh": "台灣格網點 183（示意）", "lat": 22.14, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 184", "zh": "台灣格網點 184（示意）", "lat": 22.26, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 185", "zh": "台灣格網點 185（示意）", "lat": 22.38, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 186", "zh": "台灣格網點 186（示意）", "lat": 22.5, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 187", "zh": "台灣格網點 187（示意）", "lat": 22.62, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 188", "zh": "台灣格網點 188（示意）", "lat": 22.74, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 189", "zh": "台灣格網點 189（示意）", "lat": 22.86, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 190", "zh": "台灣格網點 190（示意）", "lat": 22.98, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 191", "zh": "台灣格網點 191（示意）", "lat": 23.1, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 192", "zh": "台灣格網點 192（示意）", "lat": 23.22, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 193", "zh": "台灣格網點 193（示意）", "lat": 23.34, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 194", "zh": "台灣格網點 194（示意）", "lat": 23.46, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 195", "zh": "台灣格網點 195（示意）", "lat": 23.58, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 196", "zh": "台灣格網點 196（示意）", "lat": 23.7, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 197", "zh": "台灣格網點 197（示意）", "lat": 23.82, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 198", "zh": "台灣格網點 198（示意）", "lat": 23.94, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 199", "zh": "台灣格網點 199（示意）", "lat": 24.06, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 200", "zh": "台灣格網點 200（示意）", "lat": 24.18, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 201", "zh": "台灣格網點 201（示意）", "lat": 24.3, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 202", "zh": "台灣格網點 202（示意）", "lat": 24.42, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 203", "zh": "台灣格網點 203（示意）", "lat": 24.54, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 204", "zh": "台灣格網點 204（示意）", "lat": 24.66, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 205", "zh": "台灣格網點 205（示意）", "lat": 24.78, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 206", "zh": "台灣格網點 206（示意）", "lat": 24.9, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 207", "zh": "台灣格網點 207（示意）", "lat": 25.02, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 208", "zh": "台灣格網點 208（示意）", "lat": 25.14, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 209", "zh": "台灣格網點 209（示意）", "lat": 25.26, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 210", "zh": "台灣格網點 210（示意）", "lat": 25.38, "lon": 120.98, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 211", "zh": "台灣格網點 211（示意）", "lat": 21.9, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 212", "zh": "台灣格網點 212（示意）", "lat": 22.02, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 213", "zh": "台灣格網點 213（示意）", "lat": 22.14, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 214", "zh": "台灣格網點 214（示意）", "lat": 22.26, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 215", "zh": "台灣格網點 215（示意）", "lat": 22.38, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 216", "zh": "台灣格網點 216（示意）", "lat": 22.5, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 217", "zh": "台灣格網點 217（示意）", "lat": 22.62, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 218", "zh": "台灣格網點 218（示意）", "lat": 22.74, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 219", "zh": "台灣格網點 219（示意）", "lat": 22.86, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 220", "zh": "台灣格網點 220（示意）", "lat": 22.98, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 221", "zh": "台灣格網點 221（示意）", "lat": 23.1, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 222", "zh": "台灣格網點 222（示意）", "lat": 23.22, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 223", "zh": "台灣格網點 223（示意）", "lat": 23.34, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 224", "zh": "台灣格網點 224（示意）", "lat": 23.46, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 225", "zh": "台灣格網點 225（示意）", "lat": 23.58, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 226", "zh": "台灣格網點 226（示意）", "lat": 23.7, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 227", "zh": "台灣格網點 227（示意）", "lat": 23.82, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 228", "zh": "台灣格網點 228（示意）", "lat": 23.94, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 229", "zh": "台灣格網點 229（示意）", "lat": 24.06, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 230", "zh": "台灣格網點 230（示意）", "lat": 24.18, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 231", "zh": "台灣格網點 231（示意）", "lat": 24.3, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 232", "zh": "台灣格網點 232（示意）", "lat": 24.42, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 233", "zh": "台灣格網點 233（示意）", "lat": 24.54, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 234", "zh": "台灣格網點 234（示意）", "lat": 24.66, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 235", "zh": "台灣格網點 235（示意）", "lat": 24.78, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 236", "zh": "台灣格網點 236（示意）", "lat": 24.9, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 237", "zh": "台灣格網點 237（示意）", "lat": 25.02, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 238", "zh": "台灣格網點 238（示意）", "lat": 25.14, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 239", "zh": "台灣格網點 239（示意）", "lat": 25.26, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 240", "zh": "台灣格網點 240（示意）", "lat": 25.38, "lon": 121.26, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 241", "zh": "台灣格網點 241（示意）", "lat": 21.9, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 242", "zh": "台灣格網點 242（示意）", "lat": 22.02, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 243", "zh": "台灣格網點 243（示意）", "lat": 22.14, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 244", "zh": "台灣格網點 244（示意）", "lat": 22.26, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 245", "zh": "台灣格網點 245（示意）", "lat": 22.38, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 246", "zh": "台灣格網點 246（示意）", "lat": 22.5, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 247", "zh": "台灣格網點 247（示意）", "lat": 22.62, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 248", "zh": "台灣格網點 248（示意）", "lat": 22.74, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 249", "zh": "台灣格網點 249（示意）", "lat": 22.86, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 250", "zh": "台灣格網點 250（示意）", "lat": 22.98, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 251", "zh": "台灣格網點 251（示意）", "lat": 23.1, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 252", "zh": "台灣格網點 252（示意）", "lat": 23.22, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 253", "zh": "台灣格網點 253（示意）", "lat": 23.34, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 254", "zh": "台灣格網點 254（示意）", "lat": 23.46, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 255", "zh": "台灣格網點 255（示意）", "lat": 23.58, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 256", "zh": "台灣格網點 256（示意）", "lat": 23.7, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 257", "zh": "台灣格網點 257（示意）", "lat": 23.82, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 258", "zh": "台灣格網點 258（示意）", "lat": 23.94, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 259", "zh": "台灣格網點 259（示意）", "lat": 24.06, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 260", "zh": "台灣格網點 260（示意）", "lat": 24.18, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 261", "zh": "台灣格網點 261（示意）", "lat": 24.3, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 262", "zh": "台灣格網點 262（示意）", "lat": 24.42, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 263", "zh": "台灣格網點 263（示意）", "lat": 24.54, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 264", "zh": "台灣格網點 264（示意）", "lat": 24.66, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 265", "zh": "台灣格網點 265（示意）", "lat": 24.78, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 266", "zh": "台灣格網點 266（示意）", "lat": 24.9, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 267", "zh": "台灣格網點 267（示意）", "lat": 25.02, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 268", "zh": "台灣格網點 268（示意）", "lat": 25.14, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 269", "zh": "台灣格網點 269（示意）", "lat": 25.26, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 270", "zh": "台灣格網點 270（示意）", "lat": 25.38, "lon": 121.54, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 271", "zh": "台灣格網點 271（示意）", "lat": 21.9, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 272", "zh": "台灣格網點 272（示意）", "lat": 22.02, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 273", "zh": "台灣格網點 273（示意）", "lat": 22.14, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 274", "zh": "台灣格網點 274（示意）", "lat": 22.26, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 275", "zh": "台灣格網點 275（示意）", "lat": 22.38, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 276", "zh": "台灣格網點 276（示意）", "lat": 22.5, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 277", "zh": "台灣格網點 277（示意）", "lat": 22.62, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 278", "zh": "台灣格網點 278（示意）", "lat": 22.74, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 279", "zh": "台灣格網點 279（示意）", "lat": 22.86, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 280", "zh": "台灣格網點 280（示意）", "lat": 22.98, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 281", "zh": "台灣格網點 281（示意）", "lat": 23.1, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 282", "zh": "台灣格網點 282（示意）", "lat": 23.22, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 283", "zh": "台灣格網點 283（示意）", "lat": 23.34, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 284", "zh": "台灣格網點 284（示意）", "lat": 23.46, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 285", "zh": "台灣格網點 285（示意）", "lat": 23.58, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 286", "zh": "台灣格網點 286（示意）", "lat": 23.7, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 287", "zh": "台灣格網點 287（示意）", "lat": 23.82, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 288", "zh": "台灣格網點 288（示意）", "lat": 23.94, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 289", "zh": "台灣格網點 289（示意）", "lat": 24.06, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 290", "zh": "台灣格網點 290（示意）", "lat": 24.18, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 291", "zh": "台灣格網點 291（示意）", "lat": 24.3, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 292", "zh": "台灣格網點 292（示意）", "lat": 24.42, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 293", "zh": "台灣格網點 293（示意）", "lat": 24.54, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 294", "zh": "台灣格網點 294（示意）", "lat": 24.66, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 295", "zh": "台灣格網點 295（示意）", "lat": 24.78, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 296", "zh": "台灣格網點 296（示意）", "lat": 24.9, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 297", "zh": "台灣格網點 297（示意）", "lat": 25.02, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 298", "zh": "台灣格網點 298（示意）", "lat": 25.14, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 299", "zh": "台灣格網點 299（示意）", "lat": 25.26, "lon": 121.82, "country": "台灣", "kind": "格網點"},
    {"name": "Taiwan Grid Point 300", "zh": "台灣格網點 300（示意）", "lat": 25.38, "lon": 121.82, "country": "台灣", "kind": "格網點"},
  ];
  var STARS = [
    {"name": "Polaris", "zh": "北極星", "dec": 89.26, "ra": 37.95},
    {"name": "Sirius", "zh": "天狼星", "dec": -16.72, "ra": 101.29},
    {"name": "Canopus", "zh": "老人星", "dec": -52.7, "ra": 95.99},
    {"name": "Arcturus", "zh": "大角星", "dec": 19.18, "ra": 213.92},
    {"name": "Vega", "zh": "織女星", "dec": 38.78, "ra": 279.23},
    {"name": "Capella", "zh": "五車二", "dec": 45.99, "ra": 79.17},
    {"name": "Rigel", "zh": "參宿七", "dec": -8.2, "ra": 78.63},
    {"name": "Procyon", "zh": "南河三", "dec": 5.22, "ra": 114.83},
    {"name": "Betelgeuse", "zh": "參宿四", "dec": 7.41, "ra": 88.79},
    {"name": "Altair", "zh": "牛郎星", "dec": 8.87, "ra": 297.7},
    {"name": "Aldebaran", "zh": "畢宿五", "dec": 16.51, "ra": 69.0},
    {"name": "Antares", "zh": "心宿二", "dec": -26.43, "ra": 247.35},
    {"name": "Spica", "zh": "角宿一", "dec": -11.16, "ra": 201.3},
    {"name": "Pollux", "zh": "北河三", "dec": 28.03, "ra": 116.33},
    {"name": "Fomalhaut", "zh": "北落師門", "dec": -29.62, "ra": 344.41},
    {"name": "Deneb", "zh": "天津四", "dec": 45.28, "ra": 310.36},
    {"name": "Regulus", "zh": "軒轅十四", "dec": 11.97, "ra": 152.09},
    {"name": "Castor", "zh": "北河二", "dec": 31.89, "ra": 113.65},
    {"name": "Bellatrix", "zh": "參宿五", "dec": 6.35, "ra": 81.28},
    {"name": "Alnilam", "zh": "參宿二", "dec": -1.2, "ra": 84.05},
    {"name": "Alnitak", "zh": "參宿一", "dec": -1.94, "ra": 85.19},
    {"name": "Dubhe", "zh": "天樞", "dec": 61.75, "ra": 165.93},
    {"name": "Merak", "zh": "天璇", "dec": 56.38, "ra": 165.46},
    {"name": "Phecda", "zh": "天璣", "dec": 53.69, "ra": 178.46},
    {"name": "Megrez", "zh": "天權", "dec": 57.03, "ra": 183.86},
    {"name": "Alioth", "zh": "玉衡", "dec": 55.96, "ra": 193.51},
    {"name": "Mizar", "zh": "開陽", "dec": 54.93, "ra": 200.98},
    {"name": "Alkaid", "zh": "搖光", "dec": 49.31, "ra": 206.89},
    {"name": "Kochab", "zh": "北極二", "dec": 74.16, "ra": 222.68},
    {"name": "Pherkad", "zh": "太子", "dec": 71.83, "ra": 230.18},
  ];
  var BEAUFORT = [
    {"level": 0, "zh": "無風", "desc": "煙直上", "minMs": 0, "maxMs": 0.5},
    {"level": 1, "zh": "軟風", "desc": "煙偏向", "minMs": 0.5, "maxMs": 1.5},
    {"level": 2, "zh": "輕風", "desc": "臉感有風", "minMs": 1.6, "maxMs": 3.3},
    {"level": 3, "zh": "微風", "desc": "樹葉搖動", "minMs": 3.4, "maxMs": 5.4},
    {"level": 4, "zh": "和風", "desc": "灰塵揚起", "minMs": 5.5, "maxMs": 7.9},
    {"level": 5, "zh": "清風", "desc": "小樹搖擺", "minMs": 8.0, "maxMs": 10.7},
    {"level": 6, "zh": "強風", "desc": "大樹枝搖動", "minMs": 10.8, "maxMs": 13.8},
    {"level": 7, "zh": "疾風", "desc": "行走困難", "minMs": 13.9, "maxMs": 17.1},
    {"level": 8, "zh": "大風", "desc": "樹枝折斷", "minMs": 17.2, "maxMs": 20.7},
    {"level": 9, "zh": "烈風", "desc": "建築輕損", "minMs": 20.8, "maxMs": 24.4},
    {"level": 10, "zh": "狂風", "desc": "樹木連根拔", "minMs": 24.5, "maxMs": 28.4},
    {"level": 11, "zh": "暴風", "desc": "廣泛破壞", "minMs": 28.5, "maxMs": 32.6},
    {"level": 12, "zh": "颶風", "desc": "嚴重破壞", "minMs": 32.7, "maxMs": 99},
  ];
  var ALL_PLACES = PLACES.concat(WAYPOINTS);
  var CARDINALS16 = ['北', '北北東', '東北', '東北東', '東', '東南東', '東南', '南南東',
    '南', '南南西', '西南', '西南西', '西', '西北西', '西北', '北北西'];
  var CARDINALS16_EN = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  var CARDINALS8 = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];
  function cardinal(heading, points) {
    var list = points === 8 ? CARDINALS8 : CARDINALS16;
    var idx = Math.round(norm360(heading) / (360 / list.length)) % list.length;
    return list[idx];
  }
  function cardinalEn(heading) {
    return CARDINALS16_EN[Math.round(norm360(heading) / 22.5) % 16];
  }
  function headingFromOrientation(alpha, beta, gamma, screenAngle) {
    if (alpha == null) return null;
    var heading = 360 - alpha;
    if (beta != null && gamma != null) {
      var x = rad(beta), y = rad(gamma), z = rad(alpha);
      var vx = -Math.cos(z) * Math.sin(y) - Math.sin(z) * Math.sin(x) * Math.cos(y);
      var vy = -Math.sin(z) * Math.sin(y) + Math.cos(z) * Math.sin(x) * Math.cos(y);
      if (Math.abs(vx) > 0.001 || Math.abs(vy) > 0.001) {
        heading = deg(Math.atan2(vx, vy));
        if (heading < 0) heading += 360;
        heading = 360 - heading;
      }
    }
    return norm360(heading + (screenAngle || 0));
  }
  function smoothHeading(prev, next, factor) {
    if (prev == null) return norm360(next);
    var diff = norm180(next - prev);
    return norm360(prev + diff * clamp(factor == null ? 0.18 : factor, 0, 1));
  }
  function haversineKm(lat1, lon1, lat2, lon2) {
    var R = 6371.0088;
    var dLat = rad(lat2 - lat1), dLon = rad(lon2 - lon1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rad(lat1)) * Math.cos(rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  function bearingDeg(lat1, lon1, lat2, lon2) {
    var dLon = rad(lon2 - lon1);
    var y = Math.sin(dLon) * Math.cos(rad(lat2));
    var x = Math.cos(rad(lat1)) * Math.sin(rad(lat2)) -
      Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(dLon);
    return norm360(deg(Math.atan2(y, x)));
  }
  function finalBearingDeg(lat1, lon1, lat2, lon2) {
    return norm360(bearingDeg(lat2, lon2, lat1, lon1) + 180);
  }
  function midpoint(lat1, lon1, lat2, lon2) {
    var dLon = rad(lon2 - lon1);
    var bx = Math.cos(rad(lat2)) * Math.cos(dLon);
    var by = Math.cos(rad(lat2)) * Math.sin(dLon);
    var lat3 = Math.atan2(Math.sin(rad(lat1)) + Math.sin(rad(lat2)),
      Math.sqrt((Math.cos(rad(lat1)) + bx) * (Math.cos(rad(lat1)) + bx) + by * by));
    var lon3 = rad(lon1) + Math.atan2(by, Math.cos(rad(lat1)) + bx);
    return { lat: deg(lat3), lon: norm180(deg(lon3)) };
  }
  function destination(lat, lon, bearing, distanceKm) {
    var R = 6371.0088, d = distanceKm / R, br = rad(bearing);
    var lat1 = rad(lat), lon1 = rad(lon);
    var lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) +
      Math.cos(lat1) * Math.sin(d) * Math.cos(br));
    var lon2 = lon1 + Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(lat1),
      Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
    return { lat: deg(lat2), lon: norm180(deg(lon2)) };
  }
  function crossTrackKm(lat, lon, lat1, lon1, lat2, lon2) {
    var R = 6371.0088;
    var d13 = haversineKm(lat1, lon1, lat, lon) / R;
    var t13 = rad(bearingDeg(lat1, lon1, lat, lon));
    var t12 = rad(bearingDeg(lat1, lon1, lat2, lon2));
    return Math.asin(Math.sin(d13) * Math.sin(t13 - t12)) * R;
  }
  /* Approximate magnetic declination (simplified dipole model, labelled 示意).
     Real navigation should use current WMM values. */
  function magneticDeclination(lat, lon) {
    var poleLat = 80.65, poleLon = -72.68;
    var bearingToPole = bearingDeg(lat, lon, poleLat, poleLon);
    var dec = norm180(bearingToPole);
    dec = clamp(dec * 0.42, -28, 28);
    var taiwanAdjust = Math.exp(-(Math.pow(lat - 23.7, 2) + Math.pow(lon - 121, 2)) / 60) * -4.2;
    return Math.round((dec + taiwanAdjust) * 10) / 10;
  }
  function trueToMagnetic(trueHeading, lat, lon) {
    return norm360(trueHeading - magneticDeclination(lat, lon));
  }
  function magneticToTrue(magHeading, lat, lon) {
    return norm360(magHeading + magneticDeclination(lat, lon));
  }
  function formatDMS(value, isLat) {
    var dir = isLat ? (value >= 0 ? 'N' : 'S') : (value >= 0 ? 'E' : 'W');
    var abs = Math.abs(value);
    var d = Math.floor(abs);
    var mFloat = (abs - d) * 60;
    var m = Math.floor(mFloat);
    var s = (mFloat - m) * 60;
    return d + '°' + String(m).padStart(2, '0') + '′' + s.toFixed(1).padStart(4, '0') + '″' + dir;
  }
  function formatCoord(lat, lon, style) {
    if (style === 'dms') return formatDMS(lat, true) + '  ' + formatDMS(lon, false);
    if (style === 'dm') {
      function dm(v, isLat) {
        var dir = isLat ? (v >= 0 ? 'N' : 'S') : (v >= 0 ? 'E' : 'W');
        var abs = Math.abs(v), d = Math.floor(abs), m = (abs - d) * 60;
        return d + '°' + m.toFixed(3) + '′' + dir;
      }
      return dm(lat, true) + '  ' + dm(lon, false);
    }
    return lat.toFixed(5) + ', ' + lon.toFixed(5);
  }
  function parseCoord(text) {
    var nums = String(text).match(/-?\d+(?:\.\d+)?/g);
    if (!nums || nums.length < 2) return null;
    var lat = parseFloat(nums[0]), lon = parseFloat(nums[1]);
    if (/S/i.test(text)) lat = -Math.abs(lat);
    if (/W/i.test(text)) lon = -Math.abs(lon);
    if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
    return { lat: lat, lon: lon };
  }
  function utmZone(lon) { return Math.floor((lon + 180) / 6) + 1; }
  function gridRef(lat, lon) {
    var letters = 'CDEFGHJKLMNPQRSTUVWXX';
    var band = letters[clamp(Math.floor((lat + 80) / 8), 0, letters.length - 1)];
    return utmZone(lon) + band;
  }
  function dayOfYear(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date - start) / 86400000);
  }
  function solarDeclination(date) {
    return -23.44 * Math.cos(rad(360 / 365 * (dayOfYear(date) + 10)));
  }
  function equationOfTime(date) {
    var b = rad(360 / 365 * (dayOfYear(date) - 81));
    return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  }
  function sunTimes(date, lat, lon, tzOffsetHours) {
    var decl = rad(solarDeclination(date));
    var latR = rad(lat);
    var cosH = (Math.cos(rad(90.833)) - Math.sin(latR) * Math.sin(decl)) /
      (Math.cos(latR) * Math.cos(decl));
    if (cosH > 1) return { polarNight: true };
    if (cosH < -1) return { polarDay: true };
    var hourAngle = deg(Math.acos(cosH));
    var tz = tzOffsetHours == null ? -date.getTimezoneOffset() / 60 : tzOffsetHours;
    var solarNoonMin = 720 - 4 * lon - equationOfTime(date) + tz * 60;
    var sunriseMin = solarNoonMin - hourAngle * 4;
    var sunsetMin = solarNoonMin + hourAngle * 4;
    function toTime(min) {
      min = ((min % 1440) + 1440) % 1440;
      return { hours: Math.floor(min / 60), minutes: Math.floor(min % 60), totalMinutes: min };
    }
    return {
      sunrise: toTime(sunriseMin), sunset: toTime(sunsetMin),
      solarNoon: toTime(solarNoonMin),
      dayLengthMin: sunsetMin - sunriseMin,
      declination: solarDeclination(date)
    };
  }
  function sunPosition(date, lat, lon) {
    var decl = rad(solarDeclination(date));
    var tz = -date.getTimezoneOffset() / 60;
    var solarTimeMin = date.getHours() * 60 + date.getMinutes() +
      equationOfTime(date) + 4 * lon - tz * 60;
    var hourAngle = rad((solarTimeMin / 4) - 180);
    var latR = rad(lat);
    var altitude = Math.asin(Math.sin(decl) * Math.sin(latR) +
      Math.cos(decl) * Math.cos(latR) * Math.cos(hourAngle));
    var azimuth = Math.atan2(Math.sin(hourAngle),
      Math.cos(hourAngle) * Math.sin(latR) - Math.tan(decl) * Math.cos(latR));
    return { altitude: deg(altitude), azimuth: norm360(deg(azimuth) + 180) };
  }
  function moonPhase(date) {
    var synodic = 29.530588853;
    var known = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
    var days = date.getTime() / 86400000 - known;
    var age = ((days % synodic) + synodic) % synodic;
    var illumination = (1 - Math.cos(2 * Math.PI * age / synodic)) / 2;
    var names = ['新月', '眉月', '上弦月', '盈凸月', '滿月', '虧凸月', '下弦月', '殘月'];
    var idx = Math.floor(((age / synodic) * 8 + 0.5)) % 8;
    return { age: age, illumination: illumination, name: names[idx], phase: age / synodic };
  }
  function levelFromOrientation(beta, gamma) {
    var pitch = beta || 0, roll = gamma || 0;
    var tilt = Math.sqrt(pitch * pitch + roll * roll);
    return { pitch: pitch, roll: roll, tilt: tilt, isLevel: tilt < 1.5 };
  }
  function searchPlaces(query, limit) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return PLACES.slice(0, limit || 40);
    return ALL_PLACES.filter(function (p) {
      return p.name.toLowerCase().indexOf(q) >= 0 || p.zh.indexOf(q) >= 0 ||
        p.country.indexOf(q) >= 0 || p.kind.indexOf(q) >= 0;
    }).slice(0, limit || 60);
  }
  function nearestPlaces(lat, lon, count, includeWaypoints) {
    var pool = includeWaypoints ? ALL_PLACES : PLACES;
    return pool.map(function (p) {
      return { place: p, distanceKm: haversineKm(lat, lon, p.lat, p.lon),
        bearing: bearingDeg(lat, lon, p.lat, p.lon) };
    }).sort(function (a, b) { return a.distanceKm - b.distanceKm; })
      .slice(0, count || 10);
  }
  function trackStats(points) {
    if (!points || points.length < 2) {
      return { distanceKm: 0, durationMin: 0, avgSpeedKmh: 0, maxSpeedKmh: 0, elevationGain: 0 };
    }
    var dist = 0, maxSpeed = 0, gain = 0, i;
    for (i = 1; i < points.length; i++) {
      var d = haversineKm(points[i - 1].lat, points[i - 1].lon, points[i].lat, points[i].lon);
      dist += d;
      var dt = (points[i].ts - points[i - 1].ts) / 3600000;
      if (dt > 0) maxSpeed = Math.max(maxSpeed, d / dt);
      if (points[i].alt != null && points[i - 1].alt != null) {
        gain += Math.max(0, points[i].alt - points[i - 1].alt);
      }
    }
    var durationMin = (points[points.length - 1].ts - points[0].ts) / 60000;
    return { distanceKm: dist, durationMin: durationMin,
      avgSpeedKmh: durationMin > 0 ? dist / (durationMin / 60) : 0,
      maxSpeedKmh: maxSpeed, elevationGain: gain };
  }
  function beaufortFor(ms) {
    for (var i = 0; i < BEAUFORT.length; i++) {
      if (ms >= BEAUFORT[i].minMs && ms <= BEAUFORT[i].maxMs) return BEAUFORT[i];
    }
    return BEAUFORT[BEAUFORT.length - 1];
  }
  function starAzimuth(star, date, lat, lon) {
    var jd = date.getTime() / 86400000 + 2440587.5;
    var gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545));
    var lst = norm360(gmst + lon);
    var hourAngle = rad(norm180(lst - star.ra));
    var dec = rad(star.dec), latR = rad(lat);
    var altitude = Math.asin(Math.sin(dec) * Math.sin(latR) +
      Math.cos(dec) * Math.cos(latR) * Math.cos(hourAngle));
    var azimuth = Math.atan2(Math.sin(hourAngle),
      Math.cos(hourAngle) * Math.sin(latR) - Math.tan(dec) * Math.cos(latR));
    return { altitude: deg(altitude), azimuth: norm360(deg(azimuth) + 180) };
  }
  var Compass = {
    PLACES: PLACES, WAYPOINTS: WAYPOINTS, ALL_PLACES: ALL_PLACES, STARS: STARS,
    BEAUFORT: BEAUFORT, CARDINALS16: CARDINALS16, CARDINALS16_EN: CARDINALS16_EN,
    cardinal: cardinal, cardinalEn: cardinalEn,
    headingFromOrientation: headingFromOrientation, smoothHeading: smoothHeading,
    haversineKm: haversineKm, bearingDeg: bearingDeg, finalBearingDeg: finalBearingDeg,
    midpoint: midpoint, destination: destination, crossTrackKm: crossTrackKm,
    magneticDeclination: magneticDeclination, trueToMagnetic: trueToMagnetic,
    magneticToTrue: magneticToTrue, formatDMS: formatDMS, formatCoord: formatCoord,
    parseCoord: parseCoord, utmZone: utmZone, gridRef: gridRef,
    solarDeclination: solarDeclination, equationOfTime: equationOfTime,
    sunTimes: sunTimes, sunPosition: sunPosition, moonPhase: moonPhase,
    levelFromOrientation: levelFromOrientation, searchPlaces: searchPlaces,
    nearestPlaces: nearestPlaces, trackStats: trackStats, beaufortFor: beaufortFor,
    starAzimuth: starAzimuth, norm360: norm360, norm180: norm180
  };
  WBP.Compass = Compass;
  /* ================= UI ================= */
  function openCompass(el, ctx) {
    var S = WBP.AppsCShared;
    var store = S.storage(ctx, 'compass');
    var state = {
      tab: store.get('tab', 'compass'),
      heading: store.get('heading', 32),
      targetHeading: store.get('heading', 32),
      lat: store.get('lat', 25.033), lon: store.get('lon', 121.565),
      placeName: store.get('placeName', '台北'),
      useMagnetic: store.get('useMagnetic', false),
      coordStyle: store.get('coordStyle', 'decimal'),
      favorites: store.get('favorites', []),
      track: store.get('track', []),
      tracking: false,
      pitch: 0, roll: 0, sensor: false, sensorError: '',
      altitude: store.get('altitude', 15),
      query: ''
    };
    var layout = S.layout('ac-compass');
    el.appendChild(layout.root);
    var side = layout.side, main = layout.main;
    var raf = null, timers = [], destroyed = false;
    function persist() {
      store.set('tab', state.tab); store.set('heading', Math.round(state.heading));
      store.set('lat', state.lat); store.set('lon', state.lon);
      store.set('placeName', state.placeName);
      store.set('useMagnetic', state.useMagnetic);
      store.set('coordStyle', state.coordStyle);
      store.set('favorites', state.favorites);
      store.set('track', state.track.slice(-500));
      store.set('altitude', state.altitude);
    }
    function displayHeading() {
      return state.useMagnetic
        ? trueToMagnetic(state.heading, state.lat, state.lon) : state.heading;
    }
    function renderSide() {
      S.clear(side);
      side.appendChild(S.header('指南針', state.sensor ? '裝置感測器' : '模擬航向（示意）'));
      var nav = S.h('div', 'ac-nav');
      [['compass', '🧭 指南針'], ['places', '📍 地點與方位'], ['sun', '☀️ 日月星辰'],
       ['level', '📐 水平儀'], ['track', '🛰️ 軌跡紀錄'], ['tools', '🧮 導航工具']
      ].forEach(function (item) {
        nav.appendChild(S.btn(item[1], function () {
          state.tab = item[0]; persist(); renderSide(); renderMain();
        }, 'ac-nav-item' + (state.tab === item[0] ? ' ac-nav-active' : '')));
      });
      side.appendChild(nav);
      var info = S.card();
      info.appendChild(S.sectionTitle('目前位置'));
      info.appendChild(S.kv('地點', state.placeName));
      info.appendChild(S.kv('座標', formatCoord(state.lat, state.lon, state.coordStyle)));
      info.appendChild(S.kv('UTM 分帶', gridRef(state.lat, state.lon)));
      info.appendChild(S.kv('磁偏角（示意）',
        magneticDeclination(state.lat, state.lon).toFixed(1) + '°'));
      info.appendChild(S.kv('海拔（示意）', state.altitude + ' m'));
      side.appendChild(info);
      var locRow = S.h('div', 'ac-btn-row');
      locRow.appendChild(S.btn('📍 使用裝置定位', requestLocation, 'ac-btn-primary'));
      locRow.appendChild(S.btn('🧭 啟用感測器', requestSensor));
      side.appendChild(locRow);
      if (state.sensorError) side.appendChild(S.h('div', 'ac-disclaimer', state.sensorError));
      side.appendChild(S.toggle('顯示磁北航向', state.useMagnetic, function (v) {
        state.useMagnetic = v; persist(); renderSide(); renderMain();
      }));
      side.appendChild(S.field('座標格式', S.select([
        { value: 'decimal', label: '十進位' }, { value: 'dms', label: '度分秒' },
        { value: 'dm', label: '度分' }
      ], state.coordStyle, function (v) {
        state.coordStyle = v; persist(); renderSide(); renderMain();
      })));
      var nearest = nearestPlaces(state.lat, state.lon, 5, false);
      var nearCard = S.card();
      nearCard.appendChild(S.sectionTitle('附近地點'));
      nearest.forEach(function (n) {
        nearCard.appendChild(S.listItem({
          title: n.place.zh, sub: n.place.country,
          meta: n.distanceKm < 1 ? Math.round(n.distanceKm * 1000) + ' m'
            : n.distanceKm.toFixed(1) + ' km · ' + Math.round(n.bearing) + '°',
          onClick: function () { setPlace(n.place); }
        }));
      });
      side.appendChild(nearCard);
      side.appendChild(S.h('div', 'ac-disclaimer',
        '磁偏角與示意座標為近似值，正式導航請使用專業儀器與最新圖資。'));
    }
    function setPlace(place) {
      state.lat = place.lat; state.lon = place.lon;
      state.placeName = place.zh;
      persist(); renderSide(); renderMain();
      S.toast(layout.root, '📍 ' + place.zh + ' ' + formatCoord(place.lat, place.lon, state.coordStyle));
    }
    function requestLocation() {
      if (!navigator.geolocation) {
        S.toast(layout.root, '此裝置不支援定位，維持示意座標');
        return;
      }
      S.toast(layout.root, '定位中…');
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.lat = Math.round(pos.coords.latitude * 100000) / 100000;
        state.lon = Math.round(pos.coords.longitude * 100000) / 100000;
        if (pos.coords.altitude != null) state.altitude = Math.round(pos.coords.altitude);
        var near = nearestPlaces(state.lat, state.lon, 1, false)[0];
        state.placeName = near && near.distanceKm < 30 ? near.place.zh + '附近' : '目前位置';
        persist(); renderSide(); renderMain();
        S.toast(layout.root, '📍 已更新位置（精度 ±' + Math.round(pos.coords.accuracy) + ' m）');
      }, function (err) {
        S.toast(layout.root, '定位失敗：' + err.message + '（維持示意座標）');
      }, { timeout: 8000 });
    }
    function requestSensor() {
      function enable() {
        window.addEventListener('deviceorientation', onOrientation);
        state.sensor = true;
        state.sensorError = '';
        S.toast(layout.root, '🧭 已啟用裝置方向感測器');
        renderSide(); renderMain();
      }
      if (typeof DeviceOrientationEvent !== 'undefined' &&
          typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(function (result) {
          if (result === 'granted') enable();
          else {
            state.sensorError = '感測器權限被拒絕，使用模擬航向。';
            renderSide();
          }
        }).catch(function () {
          state.sensorError = '無法取得感測器權限，使用模擬航向。';
          renderSide();
        });
      } else if (typeof DeviceOrientationEvent !== 'undefined') {
        enable();
      } else {
        state.sensorError = '此裝置不支援方向感測器，使用模擬航向（可拖曳羅盤或用滑桿）。';
        renderSide();
      }
    }
    function onOrientation(e) {
      var screenAngle = (window.screen && window.screen.orientation)
        ? window.screen.orientation.angle : 0;
      var heading = e.webkitCompassHeading != null
        ? e.webkitCompassHeading
        : headingFromOrientation(e.alpha, e.beta, e.gamma, screenAngle);
      if (heading != null) state.targetHeading = heading;
      state.pitch = e.beta || 0;
      state.roll = e.gamma || 0;
    }
    function renderMain() {
      S.clear(main);
      if (state.tab === 'compass') renderCompass();
      else if (state.tab === 'places') renderPlaces();
      else if (state.tab === 'sun') renderSun();
      else if (state.tab === 'level') renderLevel();
      else if (state.tab === 'track') renderTrack();
      else if (state.tab === 'tools') renderTools();
    }
    function renderCompass() {
      var heading = displayHeading();
      main.appendChild(S.header('指南針',
        (state.useMagnetic ? '磁北' : '真北') + ' · ' + state.placeName));
      var read = S.h('div', 'ac-heading-readout');
      S.add(read,
        S.h('span', 'ac-heading-deg', Math.round(heading) + '°'),
        S.h('span', 'ac-heading-cardinal', cardinal(heading) + ' ' + cardinalEn(heading)));
      main.appendChild(read);
      var dialWrap = S.h('div', 'ac-dial-wrap');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-dial';
      dialWrap.appendChild(canvas);
      main.appendChild(dialWrap);
      drawDial(canvas);
      var controls = S.card();
      controls.appendChild(S.sectionTitle(state.sensor ? '感測器航向' : '模擬航向控制'));
      var slider = S.range(0, 359, 1, Math.round(state.targetHeading), function (v) {
        state.targetHeading = v;
      }, 'ac-heading-slider');
      controls.appendChild(slider);
      var chipRow = S.h('div', 'ac-chip-row');
      [['北', 0], ['東北', 45], ['東', 90], ['東南', 135], ['南', 180],
       ['西南', 225], ['西', 270], ['西北', 315]].forEach(function (pair) {
        chipRow.appendChild(S.chip(pair[0] + ' ' + pair[1] + '°', function () {
          state.targetHeading = pair[1];
          slider.value = pair[1];
        }));
      });
      chipRow.appendChild(S.chip('🎲 隨機', function () {
        state.targetHeading = Math.floor(Math.random() * 360);
        slider.value = state.targetHeading;
      }));
      chipRow.appendChild(S.chip('▶ 緩慢旋轉', function () { toggleSpin(); }));
      controls.appendChild(chipRow);
      controls.appendChild(S.h('div', 'ac-muted',
        '也可以直接拖曳羅盤旋轉。紅色指針指向' + (state.useMagnetic ? '磁北' : '真北') + '。'));
      main.appendChild(controls);
      var stats = S.h('div', 'ac-stat-grid');
      var sun = sunPosition(new Date(), state.lat, state.lon);
      stats.appendChild(S.stat('航向', Math.round(heading) + '° ' + cardinal(heading)));
      stats.appendChild(S.stat('反方位', Math.round(norm360(heading + 180)) + '° ' +
        cardinal(heading + 180)));
      stats.appendChild(S.stat('太陽方位', Math.round(sun.azimuth) + '° ' + cardinal(sun.azimuth)));
      stats.appendChild(S.stat('太陽高度', sun.altitude.toFixed(1) + '°'));
      stats.appendChild(S.stat('磁偏角（示意）', magneticDeclination(state.lat, state.lon).toFixed(1) + '°'));
      stats.appendChild(S.stat('座標', formatCoord(state.lat, state.lon, state.coordStyle)));
      main.appendChild(stats);
      var drag = null;
      canvas.addEventListener('pointerdown', function (e) {
        drag = { x: e.clientX, heading: state.targetHeading };
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener('pointermove', function (e) {
        if (!drag) return;
        state.targetHeading = norm360(drag.heading + (e.clientX - drag.x) * 0.6);
        slider.value = Math.round(state.targetHeading);
      });
      canvas.addEventListener('pointerup', function () { drag = null; persist(); });
      state._dialCanvas = canvas;
      state._headingReadout = read;
    }
    var spinning = false;
    function toggleSpin() {
      spinning = !spinning;
      S.toast(layout.root, spinning ? '▶ 羅盤緩慢旋轉中' : '⏸ 已停止旋轉');
    }
    function drawDial(canvas) {
      var size = Math.min(520, Math.max(320, (main.clientWidth || 640) - 80));
      var ctx2 = S.fitCanvas(canvas, size, size);
      var cx = size / 2, cy = size / 2, R = size / 2 - 14;
      var heading = displayHeading();
      ctx2.clearRect(0, 0, size, size);
      var grad = ctx2.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
      grad.addColorStop(0, 'rgba(70,85,110,0.30)');
      grad.addColorStop(1, 'rgba(20,26,38,0.55)');
      ctx2.fillStyle = grad;
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.fill();
      ctx2.strokeStyle = 'rgba(160,175,200,0.55)';
      ctx2.lineWidth = 2;
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.stroke();
      ctx2.beginPath(); ctx2.arc(cx, cy, R * 0.78, 0, Math.PI * 2);
      ctx2.strokeStyle = 'rgba(160,175,200,0.22)';
      ctx2.stroke();
      var i, angle, x1, y1, x2, y2;
      for (i = 0; i < 360; i += 2) {
        angle = (i - heading - 90) * Math.PI / 180;
        var major = i % 30 === 0, mid = i % 10 === 0;
        var len = major ? 20 : mid ? 13 : 7;
        x1 = cx + Math.cos(angle) * (R - 4);
        y1 = cy + Math.sin(angle) * (R - 4);
        x2 = cx + Math.cos(angle) * (R - 4 - len);
        y2 = cy + Math.sin(angle) * (R - 4 - len);
        ctx2.strokeStyle = i === 0 ? '#ff3b30' : major ? 'rgba(230,238,250,0.95)' : 'rgba(170,185,210,0.55)';
        ctx2.lineWidth = major ? 2.4 : 1;
        ctx2.beginPath(); ctx2.moveTo(x1, y1); ctx2.lineTo(x2, y2); ctx2.stroke();
      }
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      for (i = 0; i < 360; i += 30) {
        angle = (i - heading - 90) * Math.PI / 180;
        var lx = cx + Math.cos(angle) * (R - 44);
        var ly = cy + Math.sin(angle) * (R - 44);
        ctx2.fillStyle = 'rgba(205,218,238,0.92)';
        ctx2.font = '600 13px system-ui, sans-serif';
        ctx2.fillText(String(i), lx, ly);
      }
      var labels = [['北', 0, '#ff3b30', 30], ['東', 90, '#e8eef8', 24],
        ['南', 180, '#e8eef8', 24], ['西', 270, '#e8eef8', 24],
        ['東北', 45, '#9fb4d8', 15], ['東南', 135, '#9fb4d8', 15],
        ['西南', 225, '#9fb4d8', 15], ['西北', 315, '#9fb4d8', 15]];
      labels.forEach(function (item) {
        var a = (item[1] - heading - 90) * Math.PI / 180;
        var lx = cx + Math.cos(a) * (R * 0.62);
        var ly = cy + Math.sin(a) * (R * 0.62);
        ctx2.fillStyle = item[2];
        ctx2.font = '700 ' + item[3] + 'px system-ui, sans-serif';
        ctx2.fillText(item[0], lx, ly);
      });
      var sun = sunPosition(new Date(), state.lat, state.lon);
      if (sun.altitude > -6) {
        var sa = (sun.azimuth - heading - 90) * Math.PI / 180;
        var sx = cx + Math.cos(sa) * (R * 0.86);
        var sy = cy + Math.sin(sa) * (R * 0.86);
        ctx2.font = '20px system-ui, sans-serif';
        ctx2.fillText('☀️', sx, sy);
      }
      ctx2.save();
      ctx2.translate(cx, cy);
      ctx2.fillStyle = '#ff3b30';
      ctx2.beginPath();
      ctx2.moveTo(0, -R * 0.52); ctx2.lineTo(11, 0); ctx2.lineTo(-11, 0);
      ctx2.closePath(); ctx2.fill();
      ctx2.fillStyle = 'rgba(220,230,245,0.92)';
      ctx2.beginPath();
      ctx2.moveTo(0, R * 0.52); ctx2.lineTo(11, 0); ctx2.lineTo(-11, 0);
      ctx2.closePath(); ctx2.fill();
      ctx2.fillStyle = '#0a84ff';
      ctx2.beginPath(); ctx2.arc(0, 0, 12, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#fff';
      ctx2.beginPath(); ctx2.arc(0, 0, 5, 0, Math.PI * 2); ctx2.fill();
      ctx2.restore();
      ctx2.fillStyle = '#ff3b30';
      ctx2.beginPath();
      ctx2.moveTo(cx, 2); ctx2.lineTo(cx - 9, 20); ctx2.lineTo(cx + 9, 20);
      ctx2.closePath(); ctx2.fill();
    }
    function animationLoop() {
      if (destroyed) return;
      if (spinning) state.targetHeading = norm360(state.targetHeading + 0.35);
      var before = state.heading;
      state.heading = smoothHeading(state.heading, state.targetHeading, 0.16);
      if (Math.abs(norm180(state.heading - before)) > 0.01) {
        if (state.tab === 'compass' && state._dialCanvas &&
            document.body.contains(state._dialCanvas)) {
          drawDial(state._dialCanvas);
          var heading = displayHeading();
          if (state._headingReadout) {
            state._headingReadout.children[0].textContent = Math.round(heading) + '°';
            state._headingReadout.children[1].textContent =
              cardinal(heading) + ' ' + cardinalEn(heading);
          }
        }
      }
      raf = requestAnimationFrame(animationLoop);
    }
    function renderPlaces() {
      main.appendChild(S.header('地點與方位',
        '從 ' + state.placeName + ' 出發 · ' + ALL_PLACES.length + ' 個地點（含示意航點）'));
      var search = S.searchInput('搜尋城市、地標、國家', function (q) {
        state.query = q; draw(q);
      });
      main.appendChild(search);
      var manual = S.card();
      manual.appendChild(S.sectionTitle('手動設定座標'));
      var latInput = S.input('緯度', String(state.lat)); latInput.type = 'number'; latInput.step = '0.0001';
      var lonInput = S.input('經度', String(state.lon)); lonInput.type = 'number'; lonInput.step = '0.0001';
      var form = S.h('div', 'ac-inline-form');
      S.add(form, latInput, lonInput, S.btn('設定位置', function () {
        var lat = parseFloat(latInput.value), lon = parseFloat(lonInput.value);
        if (isNaN(lat) || isNaN(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
          S.toast(layout.root, '座標格式錯誤');
          return;
        }
        state.lat = lat; state.lon = lon; state.placeName = '自訂座標';
        persist(); renderSide(); renderMain();
      }, 'ac-btn-primary'));
      manual.appendChild(form);
      var parseInput = S.input('貼上座標，例如 25.033, 121.565', '');
      var parseRow = S.h('div', 'ac-inline-form');
      S.add(parseRow, parseInput, S.btn('解析', function () {
        var parsed = parseCoord(parseInput.value);
        if (!parsed) { S.toast(layout.root, '無法解析座標'); return; }
        state.lat = parsed.lat; state.lon = parsed.lon; state.placeName = '自訂座標';
        persist(); renderSide(); renderMain();
      }));
      manual.appendChild(parseRow);
      main.appendChild(manual);
      var box = S.h('div', 'ac-place-list');
      main.appendChild(box);
      function draw(q) {
        S.clear(box);
        var list = searchPlaces(q || '', 70);
        box.appendChild(S.h('div', 'ac-muted', '顯示 ' + list.length + ' 個地點，依距離排序'));
        list = list.map(function (p) {
          return { p: p, d: haversineKm(state.lat, state.lon, p.lat, p.lon),
            b: bearingDeg(state.lat, state.lon, p.lat, p.lon) };
        }).sort(function (a, b) { return a.d - b.d; });
        list.forEach(function (item) {
          var p = item.p;
          var fav = state.favorites.indexOf(p.zh) >= 0;
          var row = S.h('div', 'ac-place-row');
          var mainBtn = S.h('button', 'ac-place-main');
          mainBtn.type = 'button';
          S.add(mainBtn,
            S.h('span', 'ac-place-name', p.zh + ' ' + p.name),
            S.h('span', 'ac-place-meta', p.country + ' · ' + p.kind + ' · ' +
              formatCoord(p.lat, p.lon, state.coordStyle)));
          mainBtn.addEventListener('click', function () { showPlace(p); });
          S.add(row, mainBtn,
            S.h('span', 'ac-place-bearing', Math.round(item.b) + '° ' + cardinal(item.b)),
            S.h('span', 'ac-place-dist', item.d < 1 ? Math.round(item.d * 1000) + ' m'
              : item.d < 100 ? item.d.toFixed(1) + ' km' : S.fmtNum(Math.round(item.d)) + ' km'),
            S.iconBtn(fav ? '★' : '☆', '收藏', function () {
              var i = state.favorites.indexOf(p.zh);
              if (i >= 0) state.favorites.splice(i, 1);
              else state.favorites.unshift(p.zh);
              persist(); draw(state.query);
            }),
            S.btn('設為位置', function () { setPlace(p); }, 'ac-btn-ghost'));
          box.appendChild(row);
        });
      }
      draw(state.query);
    }
    function showPlace(place) {
      var dist = haversineKm(state.lat, state.lon, place.lat, place.lon);
      var bearing = bearingDeg(state.lat, state.lon, place.lat, place.lon);
      var mid = midpoint(state.lat, state.lon, place.lat, place.lon);
      S.modal(layout.root, place.zh, function (body, close) {
        S.add(body,
          S.h('div', 'ac-muted', place.name + ' · ' + place.country + ' · ' + place.kind),
          S.kv('座標', formatCoord(place.lat, place.lon, 'dms')),
          S.kv('距目前位置', dist < 1 ? Math.round(dist * 1000) + ' 公尺'
            : S.fmtNum(Math.round(dist * 10) / 10) + ' 公里'),
          S.kv('初始方位', Math.round(bearing) + '° ' + cardinal(bearing) + ' ' + cardinalEn(bearing)),
          S.kv('抵達方位', Math.round(finalBearingDeg(state.lat, state.lon, place.lat, place.lon)) + '°'),
          S.kv('中點', formatCoord(mid.lat, mid.lon, state.coordStyle)),
          S.kv('步行估計', dist < 50 ? Math.round(dist / 5 * 60) + ' 分鐘（5 km/h）' : '—'),
          S.kv('飛行估計', dist > 100 ? (dist / 800).toFixed(1) + ' 小時（800 km/h，不含轉機）' : '—'),
          S.kv('磁偏角（示意）', magneticDeclination(place.lat, place.lon).toFixed(1) + '°'));
        var row = S.h('div', 'ac-btn-row');
        S.add(row,
          S.btn('🧭 指向此地', function () {
            state.targetHeading = bearing;
            state.tab = 'compass';
            close(); persist(); renderSide(); renderMain();
          }, 'ac-btn-primary'),
          S.btn('設為目前位置', function () { close(); setPlace(place); }),
          S.btn('複製座標', function () {
            S.copyText(place.lat + ', ' + place.lon);
            S.toast(layout.root, '已複製座標');
          }, 'ac-btn-ghost'));
        body.appendChild(row);
      });
    }
    function renderSun() {
      var now = new Date();
      main.appendChild(S.header('日月星辰', state.placeName + ' · ' + S.fmtDateTime(now.getTime())));
      var times = sunTimes(now, state.lat, state.lon);
      var pos = sunPosition(now, state.lat, state.lon);
      var moon = moonPhase(now);
      var stats = S.h('div', 'ac-stat-grid');
      if (times.polarDay) stats.appendChild(S.stat('日照', '永晝'));
      else if (times.polarNight) stats.appendChild(S.stat('日照', '永夜'));
      else {
        stats.appendChild(S.stat('🌅 日出', S.pad(times.sunrise.hours) + ':' + S.pad(times.sunrise.minutes)));
        stats.appendChild(S.stat('🌇 日落', S.pad(times.sunset.hours) + ':' + S.pad(times.sunset.minutes)));
        stats.appendChild(S.stat('☀️ 太陽正午', S.pad(times.solarNoon.hours) + ':' + S.pad(times.solarNoon.minutes)));
        stats.appendChild(S.stat('白晝長度', Math.floor(times.dayLengthMin / 60) + ' 小時 ' +
          Math.round(times.dayLengthMin % 60) + ' 分'));
      }
      stats.appendChild(S.stat('太陽方位', Math.round(pos.azimuth) + '° ' + cardinal(pos.azimuth)));
      stats.appendChild(S.stat('太陽高度角', pos.altitude.toFixed(1) + '°'));
      stats.appendChild(S.stat('🌙 月相', moon.name));
      stats.appendChild(S.stat('月亮照亮比例', Math.round(moon.illumination * 100) + '%'));
      stats.appendChild(S.stat('月齡', moon.age.toFixed(1) + ' 天'));
      stats.appendChild(S.stat('太陽赤緯', solarDeclination(now).toFixed(1) + '°'));
      main.appendChild(stats);
      var moonCard = S.card('ac-moon-card');
      var moonCanvas = document.createElement('canvas');
      moonCanvas.className = 'ac-moon';
      moonCard.appendChild(moonCanvas);
      var moonInfo = S.h('div', '');
      S.add(moonInfo,
        S.h('div', 'ac-subhead', moon.name),
        S.h('p', 'ac-body-text',
          '月齡 ' + moon.age.toFixed(1) + ' 天，照亮比例 ' +
          Math.round(moon.illumination * 100) + '%。' +
          (moon.phase < 0.5 ? '月亮正在變圓（盈），傍晚較容易在西方天空看見。'
            : '月亮正在變虧，清晨較容易在東方天空看見。')));
      moonCard.appendChild(moonInfo);
      main.appendChild(moonCard);
      drawMoon(moonCanvas, moon);
      var sunCard = S.card();
      sunCard.appendChild(S.sectionTitle('今日太陽路徑'));
      var sunCanvas = document.createElement('canvas');
      sunCanvas.className = 'ac-sun-path';
      sunCard.appendChild(sunCanvas);
      main.appendChild(sunCard);
      drawSunPath(sunCanvas);
      var starCard = S.card();
      starCard.appendChild(S.sectionTitle('亮星方位（即時計算）'));
      var visible = STARS.map(function (star) {
        var p = starAzimuth(star, now, state.lat, state.lon);
        return { star: star, altitude: p.altitude, azimuth: p.azimuth };
      }).sort(function (a, b) { return b.altitude - a.altitude; });
      visible.slice(0, 15).forEach(function (item) {
        starCard.appendChild(S.kv(
          (item.altitude > 0 ? '⭐ ' : '· ') + item.star.zh + ' ' + item.star.name,
          '方位 ' + Math.round(item.azimuth) + '° ' + cardinal(item.azimuth) +
          ' · 高度 ' + item.altitude.toFixed(1) + '°' +
          (item.altitude <= 0 ? '（地平線下）' : '')));
      });
      main.appendChild(starCard);
      var weekCard = S.card();
      weekCard.appendChild(S.sectionTitle('未來七天日出日落'));
      for (var i = 0; i < 7; i++) {
        var d = new Date(now.getTime() + i * 86400000);
        var t = sunTimes(d, state.lat, state.lon);
        weekCard.appendChild(S.kv(S.fmtDate(d.getTime()),
          t.polarDay ? '永晝' : t.polarNight ? '永夜'
            : '🌅 ' + S.pad(t.sunrise.hours) + ':' + S.pad(t.sunrise.minutes) +
              '  🌇 ' + S.pad(t.sunset.hours) + ':' + S.pad(t.sunset.minutes) +
              '  白晝 ' + Math.floor(t.dayLengthMin / 60) + 'h' + Math.round(t.dayLengthMin % 60) + 'm'));
      }
      main.appendChild(weekCard);
    }
    function drawMoon(canvas, moon) {
      var size = 150;
      var ctx2 = S.fitCanvas(canvas, size, size);
      var cx = size / 2, cy = size / 2, R = size / 2 - 8;
      ctx2.fillStyle = '#10141f';
      ctx2.beginPath(); ctx2.arc(cx, cy, R + 4, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#2a3040';
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.fill();
      var phase = moon.phase;
      ctx2.save();
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.clip();
      ctx2.fillStyle = '#f4ecd8';
      var k = Math.cos(2 * Math.PI * phase);
      if (phase < 0.5) {
        ctx2.beginPath(); ctx2.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx2.fill();
        ctx2.fillStyle = k > 0 ? '#2a3040' : '#f4ecd8';
        ctx2.beginPath();
        ctx2.ellipse(cx, cy, Math.abs(k) * R, R, 0, 0, Math.PI * 2);
        ctx2.fill();
      } else {
        ctx2.beginPath(); ctx2.arc(cx, cy, R, Math.PI / 2, Math.PI * 1.5); ctx2.fill();
        ctx2.fillStyle = k > 0 ? '#2a3040' : '#f4ecd8';
        ctx2.beginPath();
        ctx2.ellipse(cx, cy, Math.abs(k) * R, R, 0, 0, Math.PI * 2);
        ctx2.fill();
      }
      ctx2.restore();
      ctx2.strokeStyle = 'rgba(200,210,230,0.4)';
      ctx2.beginPath(); ctx2.arc(cx, cy, R, 0, Math.PI * 2); ctx2.stroke();
    }
    function drawSunPath(canvas) {
      var w = Math.max(480, main.clientWidth - 80 || 680), h = 220;
      var ctx2 = S.fitCanvas(canvas, w, h);
      var pad = { l: 44, r: 16, t: 16, b: 30 };
      ctx2.fillStyle = 'rgba(120,140,180,0.10)';
      ctx2.fillRect(pad.l, pad.t, w - pad.l - pad.r, h - pad.t - pad.b);
      var horizonY = pad.t + (h - pad.t - pad.b) * 0.72;
      ctx2.strokeStyle = 'rgba(160,175,200,0.7)';
      ctx2.beginPath(); ctx2.moveTo(pad.l, horizonY); ctx2.lineTo(w - pad.r, horizonY); ctx2.stroke();
      ctx2.fillStyle = 'rgba(160,175,200,0.9)';
      ctx2.font = '11px system-ui, sans-serif';
      ctx2.textAlign = 'right';
      ctx2.fillText('地平線', pad.l - 4, horizonY + 4);
      var pts = [], now = new Date();
      for (var hour = 0; hour <= 24; hour += 0.25) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(),
          Math.floor(hour), Math.round((hour % 1) * 60));
        var p = sunPosition(d, state.lat, state.lon);
        pts.push({
          x: pad.l + (w - pad.l - pad.r) * hour / 24,
          y: horizonY - p.altitude / 90 * (horizonY - pad.t) * 1.35,
          alt: p.altitude
        });
      }
      S.drawLine(ctx2, pts, '#ffb340', 2.6, null);
      var nowX = pad.l + (w - pad.l - pad.r) * (now.getHours() + now.getMinutes() / 60) / 24;
      var nowPos = sunPosition(now, state.lat, state.lon);
      var nowY = horizonY - nowPos.altitude / 90 * (horizonY - pad.t) * 1.35;
      ctx2.font = '20px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText('☀️', nowX, nowY);
      ctx2.fillStyle = 'rgba(160,175,200,0.95)';
      ctx2.font = '11px system-ui, sans-serif';
      [0, 6, 12, 18, 24].forEach(function (hour) {
        ctx2.fillText(hour + ':00', pad.l + (w - pad.l - pad.r) * hour / 24, h - 8);
      });
    }
    function renderLevel() {
      main.appendChild(S.header('水平儀', state.sensor ? '裝置感測器' : '模擬傾斜（可調整滑桿）'));
      var level = levelFromOrientation(state.pitch, state.roll);
      var wrap = S.h('div', 'ac-level-wrap');
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-level';
      wrap.appendChild(canvas);
      main.appendChild(wrap);
      drawLevel(canvas);
      state._levelCanvas = canvas;
      var stats = S.h('div', 'ac-stat-grid');
      stats.appendChild(S.stat('前後傾斜 Pitch', state.pitch.toFixed(1) + '°'));
      stats.appendChild(S.stat('左右傾斜 Roll', state.roll.toFixed(1) + '°'));
      stats.appendChild(S.stat('總傾斜', level.tilt.toFixed(1) + '°'));
      stats.appendChild(S.stat('狀態', level.isLevel ? '✅ 水平' : '⚠️ 未水平'));
      main.appendChild(stats);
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
        S.btn('隨機傾斜', function () {
          state.pitch = Math.round((Math.random() * 50 - 25) * 2) / 2;
          state.roll = Math.round((Math.random() * 50 - 25) * 2) / 2;
          pitchSlider.value = state.pitch; rollSlider.value = state.roll; updateLevel();
        }),
        S.btn('🧭 啟用感測器', requestSensor, 'ac-btn-ghost'));
      controls.appendChild(row);
      main.appendChild(controls);
      var barCard = S.card();
      barCard.appendChild(S.sectionTitle('條式水平儀'));
      var barCanvas = document.createElement('canvas');
      barCanvas.className = 'ac-level-bar';
      barCard.appendChild(barCanvas);
      main.appendChild(barCard);
      drawLevelBar(barCanvas);
      state._levelBar = barCanvas;
      function updateLevel() {
        drawLevel(canvas);
        drawLevelBar(barCanvas);
        var lv = levelFromOrientation(state.pitch, state.roll);
        stats.children[0].children[0].textContent = state.pitch.toFixed(1) + '°';
        stats.children[1].children[0].textContent = state.roll.toFixed(1) + '°';
        stats.children[2].children[0].textContent = lv.tilt.toFixed(1) + '°';
        stats.children[3].children[0].textContent = lv.isLevel ? '✅ 水平' : '⚠️ 未水平';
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
      var maxTilt = 30;
      var bx = cx + clamp(state.roll / maxTilt, -1, 1) * (R - 42);
      var by = cy + clamp(state.pitch / maxTilt, -1, 1) * (R - 42);
      var level = levelFromOrientation(state.pitch, state.roll);
      var bubbleR = 34;
      var bgrad = ctx2.createRadialGradient(bx - 10, by - 12, 4, bx, by, bubbleR);
      bgrad.addColorStop(0, 'rgba(255,255,255,0.95)');
      bgrad.addColorStop(0.55, level.isLevel ? 'rgba(120,255,170,0.75)' : 'rgba(255,210,110,0.80)');
      bgrad.addColorStop(1, level.isLevel ? 'rgba(40,180,90,0.55)' : 'rgba(230,150,40,0.55)');
      ctx2.fillStyle = bgrad;
      ctx2.beginPath(); ctx2.arc(bx, by, bubbleR, 0, Math.PI * 2); ctx2.fill();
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
    function drawLevelBar(canvas) {
      var w = Math.max(440, main.clientWidth - 80 || 640), h = 72;
      var ctx2 = S.fitCanvas(canvas, w, h);
      ctx2.clearRect(0, 0, w, h);
      S.roundRect(ctx2, 8, 14, w - 16, 44, 22);
      ctx2.fillStyle = 'rgba(90,200,120,0.25)';
      ctx2.fill();
      ctx2.strokeStyle = 'rgba(170,220,190,0.7)';
      ctx2.stroke();
      var cx = w / 2;
      [-46, 46].forEach(function (dx) {
        ctx2.strokeStyle = 'rgba(230,245,235,0.8)';
        ctx2.beginPath();
        ctx2.moveTo(cx + dx, 16); ctx2.lineTo(cx + dx, 56);
        ctx2.stroke();
      });
      var bx = cx + clamp(state.roll / 30, -1, 1) * (w / 2 - 70);
      var level = Math.abs(state.roll) < 1.5;
      ctx2.fillStyle = level ? 'rgba(120,255,170,0.85)' : 'rgba(255,210,110,0.9)';
      ctx2.beginPath();
      ctx2.ellipse(bx, 36, 42, 18, 0, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = 'rgba(230,245,235,0.95)';
      ctx2.font = '600 13px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText('Roll ' + state.roll.toFixed(1) + '°', cx, h - 4);
    }
    function renderTrack() {
      var stats = trackStats(state.track);
      main.appendChild(S.header('軌跡紀錄', state.tracking ? '🔴 紀錄中（模擬移動）' : '已停止',
        [S.btn(state.tracking ? '⏹ 停止紀錄' : '▶ 開始模擬紀錄', function () {
           state.tracking = !state.tracking;
           if (state.tracking) addTrackPoint(true);
           renderMain();
         }, state.tracking ? 'ac-btn-danger' : 'ac-btn-primary'),
         S.btn('清除軌跡', function () {
           state.track = []; persist(); renderMain();
         }, 'ac-btn-ghost')]));
      var grid = S.h('div', 'ac-stat-grid');
      grid.appendChild(S.stat('距離', stats.distanceKm.toFixed(2) + ' km'));
      grid.appendChild(S.stat('時間', Math.round(stats.durationMin) + ' 分鐘'));
      grid.appendChild(S.stat('平均速度', stats.avgSpeedKmh.toFixed(1) + ' km/h'));
      grid.appendChild(S.stat('最高速度', stats.maxSpeedKmh.toFixed(1) + ' km/h'));
      grid.appendChild(S.stat('累計爬升', Math.round(stats.elevationGain) + ' m'));
      grid.appendChild(S.stat('紀錄點', state.track.length + ' 個'));
      main.appendChild(grid);
      var mapCard = S.card();
      mapCard.appendChild(S.sectionTitle('軌跡圖（示意）'));
      var canvas = document.createElement('canvas');
      canvas.className = 'ac-track-map';
      mapCard.appendChild(canvas);
      main.appendChild(mapCard);
      drawTrack(canvas);
      var listCard = S.card();
      listCard.appendChild(S.sectionTitle('紀錄點'));
      if (!state.track.length) listCard.appendChild(S.h('div', 'ac-muted', '尚無紀錄，點「開始模擬紀錄」'));
      state.track.slice(-20).reverse().forEach(function (p) {
        listCard.appendChild(S.kv(S.fmtClock(p.ts) + ' ' + formatCoord(p.lat, p.lon, state.coordStyle),
          '海拔 ' + Math.round(p.alt || 0) + ' m · 航向 ' + Math.round(p.heading || 0) + '°'));
      });
      main.appendChild(listCard);
      main.appendChild(S.btn('匯出 GPX', function () {
        var gpx = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="WhiskyBossPad">\n<trk><name>Compass Track</name><trkseg>\n' +
          state.track.map(function (p) {
            return '<trkpt lat="' + p.lat + '" lon="' + p.lon + '"><ele>' +
              Math.round(p.alt || 0) + '</ele><time>' + new Date(p.ts).toISOString() + '</time></trkpt>';
          }).join('\n') + '\n</trkseg></trk>\n</gpx>';
        S.download('compass-track.gpx', gpx, 'application/gpx+xml');
      }, 'ac-btn-ghost'));
    }
    function addTrackPoint(first) {
      var heading = state.targetHeading;
      var stepKm = first ? 0 : 0.06 + Math.random() * 0.08;
      var dest = destination(state.lat, state.lon, heading + (Math.random() * 24 - 12), stepKm);
      state.lat = Math.round(dest.lat * 100000) / 100000;
      state.lon = Math.round(dest.lon * 100000) / 100000;
      state.altitude = Math.max(0, state.altitude + Math.round(Math.random() * 10 - 4));
      state.track.push({ lat: state.lat, lon: state.lon, alt: state.altitude,
        heading: heading, ts: Date.now() });
      if (state.track.length > 500) state.track = state.track.slice(-500);
      persist();
    }
    function drawTrack(canvas) {
      var w = Math.max(480, main.clientWidth - 80 || 680), h = 340;
      var ctx2 = S.fitCanvas(canvas, w, h);
      ctx2.fillStyle = 'rgba(70,100,140,0.16)';
      ctx2.fillRect(0, 0, w, h);
      ctx2.strokeStyle = 'rgba(150,170,200,0.22)';
      for (var gx = 0; gx < w; gx += 48) {
        ctx2.beginPath(); ctx2.moveTo(gx, 0); ctx2.lineTo(gx, h); ctx2.stroke();
      }
      for (var gy = 0; gy < h; gy += 48) {
        ctx2.beginPath(); ctx2.moveTo(0, gy); ctx2.lineTo(w, gy); ctx2.stroke();
      }
      ctx2.fillStyle = 'rgba(220,232,248,0.95)';
      ctx2.font = '700 16px system-ui, sans-serif';
      ctx2.textAlign = 'center';
      ctx2.fillText('北 ↑', w - 40, 26);
      if (state.track.length < 2) {
        ctx2.fillStyle = 'rgba(180,195,220,0.9)';
        ctx2.font = '15px system-ui, sans-serif';
        ctx2.fillText('尚無軌跡', w / 2, h / 2);
        ctx2.fillText('📍 ' + state.placeName, w / 2, h / 2 + 28);
        return;
      }
      var lats = state.track.map(function (p) { return p.lat; });
      var lons = state.track.map(function (p) { return p.lon; });
      var minLat = Math.min.apply(null, lats), maxLat = Math.max.apply(null, lats);
      var minLon = Math.min.apply(null, lons), maxLon = Math.max.apply(null, lons);
      var padLat = Math.max(0.002, (maxLat - minLat) * 0.18);
      var padLon = Math.max(0.002, (maxLon - minLon) * 0.18);
      minLat -= padLat; maxLat += padLat; minLon -= padLon; maxLon += padLon;
      function X(lon) { return 36 + (w - 72) * (lon - minLon) / (maxLon - minLon); }
      function Y(lat) { return 30 + (h - 60) * (1 - (lat - minLat) / (maxLat - minLat)); }
      var pts = state.track.map(function (p) { return { x: X(p.lon), y: Y(p.lat) }; });
      S.drawLine(ctx2, pts, '#0a84ff', 3, null);
      ctx2.fillStyle = '#34c759';
      ctx2.beginPath(); ctx2.arc(pts[0].x, pts[0].y, 7, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#ff3b30';
      ctx2.beginPath(); ctx2.arc(pts[pts.length - 1].x, pts[pts.length - 1].y, 7, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = 'rgba(230,240,252,0.95)';
      ctx2.font = '12px system-ui, sans-serif';
      ctx2.fillText('起點', pts[0].x, pts[0].y - 14);
      ctx2.fillText('目前位置', pts[pts.length - 1].x, pts[pts.length - 1].y - 14);
    }
    function renderTools() {
      main.appendChild(S.header('導航工具', '方位角 · 距離 · 蒲福風級 · 座標換算'));
      var destCard = S.card();
      destCard.appendChild(S.sectionTitle('目的地計算'));
      var bearingInput = S.input('方位角（度）', '45'); bearingInput.type = 'number';
      var distInput = S.input('距離（公里）', '10'); distInput.type = 'number';
      var destOut = S.h('div', '');
      function calcDest() {
        var dest = destination(state.lat, state.lon,
          parseFloat(bearingInput.value) || 0, parseFloat(distInput.value) || 0);
        var near = nearestPlaces(dest.lat, dest.lon, 1, true)[0];
        S.clear(destOut);
        S.add(destOut,
          S.kv('目的地座標', formatCoord(dest.lat, dest.lon, state.coordStyle)),
          S.kv('最近地點', near.place.zh + '（' + near.distanceKm.toFixed(1) + ' km）'));
      }
      var destForm = S.h('div', 'ac-inline-form');
      S.add(destForm, bearingInput, distInput, S.btn('計算', calcDest, 'ac-btn-primary'));
      destCard.appendChild(destForm);
      destCard.appendChild(destOut);
      main.appendChild(destCard);
      calcDest();
      var pairCard = S.card();
      pairCard.appendChild(S.sectionTitle('兩地距離與方位'));
      var placeA = S.select(PLACES.slice(0, 80).map(function (p, i) {
        return { value: String(i), label: p.zh };
      }), '0');
      var placeB = S.select(PLACES.slice(0, 80).map(function (p, i) {
        return { value: String(i), label: p.zh };
      }), '3');
      var pairOut = S.h('div', '');
      function calcPair() {
        var a = PLACES[parseInt(placeA.value, 10)], b = PLACES[parseInt(placeB.value, 10)];
        var dist = haversineKm(a.lat, a.lon, b.lat, b.lon);
        var bearing = bearingDeg(a.lat, a.lon, b.lat, b.lon);
        S.clear(pairOut);
        S.add(pairOut,
          S.kv(a.zh + ' → ' + b.zh, S.fmtNum(Math.round(dist * 10) / 10) + ' 公里'),
          S.kv('初始方位', Math.round(bearing) + '° ' + cardinal(bearing)),
          S.kv('反方位', Math.round(bearingDeg(b.lat, b.lon, a.lat, a.lon)) + '°'),
          S.kv('中點', formatCoord(midpoint(a.lat, a.lon, b.lat, b.lon).lat,
            midpoint(a.lat, a.lon, b.lat, b.lon).lon, state.coordStyle)));
      }
      placeA.addEventListener('change', calcPair);
      placeB.addEventListener('change', calcPair);
      var pairForm = S.h('div', 'ac-inline-form');
      S.add(pairForm, placeA, S.h('span', '', '→'), placeB);
      pairCard.appendChild(pairForm);
      pairCard.appendChild(pairOut);
      main.appendChild(pairCard);
      calcPair();
      var windCard = S.card();
      windCard.appendChild(S.sectionTitle('蒲福風級表'));
      var windInput = S.range(0, 35, 0.5, 6, function (v) {
        var b = beaufortFor(v);
        windOut.textContent = v.toFixed(1) + ' m/s = ' + b.level + ' 級「' + b.zh + '」— ' + b.desc +
          '（' + Math.round(v * 3.6) + ' km/h）';
      });
      var windOut = S.h('div', 'ac-muted', '');
      windCard.appendChild(windInput);
      windCard.appendChild(windOut);
      windInput.dispatchEvent(new Event('input'));
      BEAUFORT.forEach(function (b) {
        windCard.appendChild(S.kv(b.level + ' 級 ' + b.zh,
          b.minMs + '–' + (b.maxMs > 90 ? '∞' : b.maxMs) + ' m/s · ' + b.desc));
      });
      main.appendChild(windCard);
      var cardCard = S.card();
      cardCard.appendChild(S.sectionTitle('十六方位表'));
      var grid = S.h('div', 'ac-cardinal-grid');
      CARDINALS16.forEach(function (name, i) {
        var cell = S.h('button', 'ac-cardinal-cell');
        cell.type = 'button';
        S.add(cell, S.h('span', 'ac-cardinal-name', name),
          S.h('span', 'ac-muted', CARDINALS16_EN[i] + ' · ' + (i * 22.5) + '°'));
        cell.addEventListener('click', function () {
          state.targetHeading = i * 22.5;
          state.tab = 'compass';
          persist(); renderSide(); renderMain();
        });
        grid.appendChild(cell);
      });
      cardCard.appendChild(grid);
      main.appendChild(cardCard);
    }
    renderSide();
    renderMain();
    animationLoop();
    var trackTimer = setInterval(function () {
      if (state.tracking && !destroyed) {
        addTrackPoint(false);
        renderSide();
        if (state.tab === 'track') renderMain();
      }
    }, 3000);
    timers.push(trackTimer);
    var sensorTimer = setInterval(function () {
      if (state.sensor && state.tab === 'level' && state._updateLevel) state._updateLevel();
    }, 240);
    timers.push(sensorTimer);
    return { destroy: function () {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      timers.forEach(clearInterval);
      window.removeEventListener('deviceorientation', onOrientation);
      persist();
    } };
  }
  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'compass', name: '指南針', icon: '🧭', category: 'Utilities',
      open: function (el, ctx) { return openCompass(el, ctx); }
    });
  }
})();

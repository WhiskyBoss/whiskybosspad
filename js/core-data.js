/* WhiskyBossPad — core-data.js
   Catalogs: wallpapers, settings schema, strings, cities, store metadata, help, seed files.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';
(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var Data = WBP.Data || (WBP.Data = {});
  Data.STRINGS = {
    "en": {
      "home": "Home",
      "search": "Search",
      "settings": "Settings",
      "store": "App Store",
      "lock": "Lock",
      "unlock": "Swipe up to unlock",
      "enterPasscode": "Enter passcode",
      "wrongPasscode": "Wrong passcode",
      "notifications": "Notifications",
      "controlCenter": "Control Center",
      "clearAll": "Clear all",
      "noNotifications": "No notifications",
      "today": "Today",
      "tomorrow": "Tomorrow",
      "yesterday": "Yesterday",
      "battery": "Battery",
      "charging": "Charging",
      "wifi": "Wi-Fi",
      "bluetooth": "Bluetooth",
      "airplane": "Airplane Mode",
      "flashlight": "Flashlight",
      "brightness": "Brightness",
      "volume": "Volume",
      "darkMode": "Dark Mode",
      "lightMode": "Light Mode",
      "wallpaper": "Wallpaper",
      "appearance": "Appearance",
      "accent": "Accent colour",
      "about": "About",
      "storage": "Storage",
      "reset": "Reset",
      "general": "General",
      "sound": "Sound",
      "privacy": "Privacy",
      "accessibility": "Accessibility",
      "focus": "Focus",
      "passcode": "Passcode",
      "language": "Language",
      "region": "Region",
      "install": "Install",
      "installed": "Installed",
      "hide": "Hide",
      "show": "Show",
      "open": "Open",
      "close": "Close",
      "cancel": "Cancel",
      "confirm": "Confirm",
      "save": "Save",
      "delete": "Delete",
      "edit": "Edit",
      "done": "Done",
      "back": "Back",
      "next": "Next",
      "previous": "Previous",
      "featured": "Featured",
      "categories": "Categories",
      "updates": "Updates",
      "topCharts": "Top charts",
      "searchApps": "Search apps",
      "searchEverything": "Search apps, settings, files",
      "noResults": "No results",
      "recent": "Recent",
      "favorites": "Favorites",
      "suggested": "S suggested",
      "weather": "Weather",
      "calendar": "Calendar",
      "clock": "Clock",
      "simulated": "Simulated data",
      "demoData": "Demo data",
      "notInvestment": "Not investment advice",
      "version": "Version",
      "buildLines": "Lines of code",
      "fingerprint": "Build fingerprint",
      "copyright": "Copyright",
      "freeSpace": "Free space",
      "usedSpace": "Used space",
      "files": "Files",
      "documents": "Documents",
      "photos": "Photos",
      "music": "Music",
      "downloads": "Downloads",
      "system": "System",
      "splitView": "Split View",
      "appSwitcher": "App Switcher",
      "swapPanes": "Swap panes",
      "closePane": "Close pane",
      "addApp": "Add app",
      "jiggleHint": "Long-press icons to edit",
      "page": "Page",
      "dock": "Dock",
      "widgets": "Widgets",
      "addWidget": "Add widget",
      "goodMorning": "Good morning",
      "goodAfternoon": "Good afternoon",
      "goodEvening": "Good evening",
      "monday": "Monday",
      "tuesday": "Tuesday",
      "wednesday": "Wednesday",
      "thursday": "Thursday",
      "friday": "Friday",
      "saturday": "Saturday",
      "sunday": "Sunday",
      "january": "January",
      "february": "February",
      "march": "March",
      "april": "April",
      "may": "May",
      "june": "June",
      "july": "July",
      "august": "August",
      "september": "September",
      "october": "October",
      "november": "November",
      "december": "December",
      "sunny": "Sunny",
      "cloudy": "Cloudy",
      "rainy": "Rainy",
      "stormy": "Stormy",
      "snowy": "Snowy",
      "foggy": "Foggy",
      "windy": "Windy",
      "humidity": "Humidity",
      "feelsLike": "Feels like",
      "sunrise": "Sunrise",
      "sunset": "Sunset",
      "high": "High",
      "low": "Low",
      "now": "Now",
      "hourly": "Hourly",
      "daily": "Daily",
      "on": "On",
      "off": "Off",
      "auto": "Auto",
      "always": "Always",
      "never": "Never",
      "small": "Small",
      "medium": "Medium",
      "large": "Large",
      "extraLarge": "Extra large",
      "textSize": "Text size",
      "boldText": "Bold text",
      "reduceMotion": "Reduce motion",
      "nightShift": "Night Shift",
      "trueTone": "True Tone",
      "autoBrightness": "Auto-brightness",
      "rotationLock": "Rotation lock",
      "haptics": "Haptics",
      "sounds": "Sounds",
      "alertTone": "Alert tone",
      "batterySaver": "Low Power Mode",
      "batteryHealth": "Battery health",
      "cycleCount": "Cycle count",
      "screenTime": "Screen time",
      "backup": "Backup",
      "exportData": "Export data",
      "importData": "Import data",
      "eraseAll": "Erase all content",
      "resetSettings": "Reset settings",
      "resetHome": "Reset Home layout",
      "help": "Help",
      "shortcuts": "Keyboard shortcuts",
      "tips": "Tips",
      "whatsNew": "What's new",
      "permissions": "Permissions",
      "camera": "Camera",
      "microphone": "Microphone",
      "location": "Location",
      "contacts": "Contacts",
      "photosAccess": "Photo library",
      "notificationsPerm": "Notifications",
      "healthData": "Health data",
      "motion": "Motion & fitness",
      "localNetwork": "Local network",
      "doNotDisturb": "Do Not Disturb",
      "work": "Work",
      "personal": "Personal",
      "sleep": "Sleep",
      "driving": "Driving",
      "reading": "Reading",
      "gaming": "Gaming",
      "study": "Study",
      "airdrop": "AirDrop",
      "hotspot": "Personal Hotspot",
      "vpn": "VPN",
      "cellular": "Cellular",
      "keyboard": "Keyboard",
      "dictation": "Dictation",
      "emoji": "Emoji",
      "autocorrect": "Auto-correct",
      "dateTime": "Date & time",
      "timeZone": "Time zone",
      "autoDate": "Set automatically",
      "softwareUpdate": "Software update",
      "upToDate": "Up to date",
      "checking": "Checking",
      "deviceName": "Device name",
      "model": "Model",
      "serial": "Serial number",
      "capacity": "Capacity",
      "available": "Available",
      "apps": "Apps",
      "media": "Media",
      "other": "Other",
      "rating": "Rating",
      "ageRating": "Age rating",
      "size": "Size",
      "developer": "Developer",
      "whatsNewVersion": "What's new in this version",
      "reviews": "Reviews",
      "related": "You may also like",
      "get": "Get",
      "update": "Update",
      "removeFromHome": "Remove from Home",
      "addToHome": "Add to Home",
      "badge": "Badge",
      "banner": "Banner",
      "lockScreen": "Lock screen",
      "notificationCenter": "Notification Center",
      "soundsPerm": "Sounds",
      "preview": "Preview",
      "grouping": "Grouping",
      "scheduledSummary": "Scheduled summary",
      "wakeUp": "Wake up",
      "sleepTimer": "Sleep timer",
      "alarm": "Alarm",
      "timer": "Timer",
      "stopwatch": "Stopwatch",
      "worldClock": "World clock",
      "stopwatchLap": "Lap",
      "countdown": "Countdown",
      "stepCount": "Steps",
      "heartRate": "Heart rate",
      "sleepHours": "Sleep",
      "calories": "Calories",
      "distance": "Distance",
      "weight": "Weight",
      "height": "Height",
      "water": "Water",
      "balance": "Balance",
      "transactions": "Transactions",
      "cards": "Cards",
      "tickets": "票券",
      "note": "Note",
      "folder": "Folder",
      "newFolder": "New folder",
      "rename": "Rename",
      "share": "Share",
      "copy": "Copy",
      "paste": "Paste",
      "undo": "Undo",
      "redo": "Redo",
      "selectAll": "Select all",
      "find": "Find",
      "replace": "Replace",
      "print": "Print",
      "loading": "Loading",
      "error": "Error",
      "retry": "Retry",
      "offline": "Offline",
      "online": "Online",
      "connected": "Connected",
      "notConnected": "Not connected",
      "signal": "Signal"
    },
    "zh-TW": {
      "home": "主畫面",
      "search": "搜尋",
      "settings": "設定",
      "store": "App Store",
      "lock": "鎖定",
      "unlock": "向上滑動解鎖",
      "enterPasscode": "輸入密碼",
      "wrongPasscode": "密碼錯誤",
      "notifications": "通知中心",
      "controlCenter": "控制中心",
      "clearAll": "全部清除",
      "noNotifications": "沒有通知",
      "today": "今天",
      "tomorrow": "明天",
      "yesterday": "昨天",
      "battery": "電池",
      "charging": "充電中",
      "wifi": "Wi-Fi",
      "bluetooth": "藍牙",
      "airplane": "飛航模式",
      "flashlight": "手電筒",
      "brightness": "亮度",
      "volume": "音量",
      "darkMode": "深色模式",
      "lightMode": "淺色模式",
      "wallpaper": "桌布",
      "appearance": "外觀",
      "accent": "強調色",
      "about": "關於",
      "storage": "儲存空間",
      "reset": "重置",
      "general": "一般",
      "sound": "聲音",
      "privacy": "隱私權",
      "accessibility": "輔助使用",
      "focus": "專注模式",
      "passcode": "密碼",
      "language": "語言",
      "region": "地區",
      "install": "安裝",
      "installed": "已安裝",
      "hide": "隱藏",
      "show": "顯示",
      "open": "開啟",
      "close": "關閉",
      "cancel": "取消",
      "confirm": "確定",
      "save": "儲存",
      "delete": "刪除",
      "edit": "編輯",
      "done": "完成",
      "back": "返回",
      "next": "下一步",
      "previous": "上一步",
      "featured": "精選",
      "categories": "分類",
      "updates": "更新",
      "topCharts": "排行榜",
      "searchApps": "搜尋 App",
      "searchEverything": "搜尋 App、設定、檔案",
      "noResults": "沒有結果",
      "recent": "最近使用",
      "favorites": "我的最愛",
      "suggested": "建議",
      "weather": "天氣",
      "calendar": "行事曆",
      "clock": "時鐘",
      "simulated": "模擬資料",
      "demoData": "示意資料",
      "notInvestment": "非投資建議",
      "version": "版本",
      "buildLines": "程式碼行數",
      "fingerprint": "建置指紋",
      "copyright": "版權",
      "freeSpace": "可用空間",
      "usedSpace": "已使用",
      "files": "檔案",
      "documents": "文件",
      "photos": "照片",
      "music": "音樂",
      "downloads": "下載",
      "system": "系統",
      "splitView": "分割畫面",
      "appSwitcher": "App 切換器",
      "swapPanes": "交換窗格",
      "closePane": "關閉窗格",
      "addApp": "加入 App",
      "jiggleHint": "長按圖示可編輯",
      "page": "頁面",
      "dock": "Dock 列",
      "widgets": "小工具",
      "addWidget": "加入小工具",
      "goodMorning": "早安",
      "goodAfternoon": "午安",
      "goodEvening": "晚安",
      "monday": "星期一",
      "tuesday": "星期二",
      "wednesday": "星期三",
      "thursday": "星期四",
      "friday": "星期五",
      "saturday": "星期六",
      "sunday": "星期日",
      "january": "1月",
      "february": "2月",
      "march": "3月",
      "april": "4月",
      "may": "5月",
      "june": "6月",
      "july": "7月",
      "august": "8月",
      "september": "9月",
      "october": "10月",
      "november": "11月",
      "december": "12月",
      "sunny": "晴",
      "cloudy": "多雲",
      "rainy": "雨",
      "stormy": "雷陣雨",
      "snowy": "雪",
      "foggy": "霧",
      "windy": "強風",
      "humidity": "濕度",
      "feelsLike": "體感溫度",
      "sunrise": "日出",
      "sunset": "日落",
      "high": "最高",
      "low": "最低",
      "now": "現在",
      "hourly": "逐時",
      "daily": "逐日",
      "on": "開啟",
      "off": "關閉",
      "auto": "自動",
      "always": "永遠",
      "never": "永不",
      "small": "小",
      "medium": "中",
      "large": "大",
      "extraLarge": "特大",
      "textSize": "文字大小",
      "boldText": "粗體文字",
      "reduceMotion": "減少動態效果",
      "nightShift": "夜覽",
      "trueTone": "原彩顯示",
      "autoBrightness": "自動亮度",
      "rotationLock": "鎖定旋轉",
      "haptics": "觸覺回饋",
      "sounds": "音效",
      "alertTone": "提示音",
      "batterySaver": "低耗電模式",
      "batteryHealth": "電池健康度",
      "cycleCount": "循環次數",
      "screenTime": "螢幕使用時間",
      "backup": "備份",
      "exportData": "匯出資料",
      "importData": "匯入資料",
      "eraseAll": "清除所有內容",
      "resetSettings": "重置設定",
      "resetHome": "重置主畫面佈局",
      "help": "說明",
      "shortcuts": "鍵盤快速鍵",
      "tips": "小提示",
      "whatsNew": "新功能",
      "permissions": "權限",
      "camera": "相機",
      "microphone": "麥克風",
      "location": "定位",
      "contacts": "聯絡人",
      "photosAccess": "照片圖庫",
      "notificationsPerm": "通知",
      "healthData": "健康資料",
      "motion": "動作與健身",
      "localNetwork": "本機網路",
      "doNotDisturb": "勿擾模式",
      "work": "工作",
      "personal": "個人",
      "sleep": "睡眠",
      "driving": "駕駛",
      "reading": "閱讀",
      "gaming": "遊戲",
      "study": "學習",
      "airdrop": "AirDrop",
      "hotspot": "個人熱點",
      "vpn": "VPN",
      "cellular": "行動網路",
      "keyboard": "鍵盤",
      "dictation": "聽寫",
      "emoji": "表情符號",
      "autocorrect": "自動校正",
      "dateTime": "日期與時間",
      "timeZone": "時區",
      "autoDate": "自動設定",
      "softwareUpdate": "軟體更新",
      "upToDate": "已是最新版本",
      "checking": "檢查中",
      "deviceName": "裝置名稱",
      "model": "機型",
      "serial": "序號",
      "capacity": "容量",
      "available": "可用",
      "apps": "App",
      "media": "媒體",
      "other": "其他",
      "rating": "評分",
      "ageRating": "年齡分級",
      "size": "大小",
      "developer": "開發者",
      "whatsNewVersion": "此版本新功能",
      "reviews": "評論",
      "related": "你可能也喜歡",
      "get": "取得",
      "update": "更新",
      "removeFromHome": "從主畫面移除",
      "addToHome": "加入主畫面",
      "badge": "標記",
      "banner": "橫幅",
      "lockScreen": "鎖定畫面",
      "notificationCenter": "通知中心",
      "soundsPerm": "聲音",
      "preview": "預覽",
      "grouping": "群組",
      "scheduledSummary": "排程摘要",
      "wakeUp": "喚醒",
      "sleepTimer": "睡眠定時",
      "alarm": "鬧鐘",
      "timer": "計時器",
      "stopwatch": "碼錶",
      "worldClock": "世界時鐘",
      "stopwatchLap": "分段",
      "countdown": "倒數",
      "stepCount": "步數",
      "heartRate": "心率",
      "sleepHours": "睡眠",
      "calories": "卡路里",
      "distance": "距離",
      "weight": "體重",
      "height": "身高",
      "water": "飲水",
      "balance": "餘額",
      "transactions": "交易紀錄",
      "cards": "卡片",
      "tickets": "票券",
      "note": "備忘錄",
      "folder": "資料夾",
      "newFolder": "新增資料夾",
      "rename": "重新命名",
      "share": "分享",
      "copy": "複製",
      "paste": "貼上",
      "undo": "復原",
      "redo": "重做",
      "selectAll": "全選",
      "find": "尋找",
      "replace": "取代",
      "print": "列印",
      "loading": "載入中",
      "error": "錯誤",
      "retry": "重試",
      "offline": "離線",
      "online": "線上",
      "connected": "已連接",
      "notConnected": "未連接",
      "signal": "訊號"
    }
  };
  Data.WALLPAPERS = [
    {
      "id": "aurora-reef",
      "name": "Aurora Reef",
      "style": "aurora",
      "stops": [
        "hsl(222,80%,14%)",
        "hsl(190,85%,38%)",
        "hsl(150,75%,48%)"
      ],
      "angle": 135,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "velvet-dunes",
      "name": "Velvet Dunes",
      "style": "mesh",
      "stops": [
        "hsl(227,72%,19%)",
        "hsl(285,78%,39%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 37,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "solar-island",
      "name": "Solar Island",
      "style": "waves",
      "stops": [
        "hsl(274,72%,20%)",
        "hsl(350,78%,40%)",
        "hsl(64,70%,57%)"
      ],
      "angle": 74,
      "dark": true,
      "category": "City"
    },
    {
      "id": "lunar-reef",
      "name": "Lunar Reef",
      "style": "rings",
      "stops": [
        "hsl(321,72%,21%)",
        "hsl(55,78%,41%)",
        "hsl(126,70%,58%)"
      ],
      "angle": 111,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "coral-garden",
      "name": "Coral Garden",
      "style": "peaks",
      "stops": [
        "hsl(8,72%,22%)",
        "hsl(120,78%,42%)",
        "hsl(188,70%,59%)"
      ],
      "angle": 148,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "misty-market",
      "name": "Misty Market",
      "style": "aurora",
      "stops": [
        "hsl(55,72%,23%)",
        "hsl(95,78%,43%)",
        "hsl(250,70%,60%)"
      ],
      "angle": 185,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "golden-marble",
      "name": "Golden Marble",
      "style": "grid",
      "stops": [
        "hsl(102,72%,24%)",
        "hsl(160,78%,44%)",
        "hsl(312,70%,61%)"
      ],
      "angle": 222,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "silent-canyon",
      "name": "Silent Canyon",
      "style": "bloom",
      "stops": [
        "hsl(149,72%,25%)",
        "hsl(225,78%,45%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 259,
      "dark": true,
      "category": "City"
    },
    {
      "id": "electric-glacier",
      "name": "Electric Glacier",
      "style": "gradient",
      "stops": [
        "hsl(196,72%,26%)",
        "hsl(290,78%,46%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 296,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "amber-nebula",
      "name": "Amber Nebula",
      "style": "mesh",
      "stops": [
        "hsl(243,72%,27%)",
        "hsl(355,78%,47%)",
        "hsl(33,70%,64%)"
      ],
      "angle": 333,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "jade-summit",
      "name": "Jade Summit",
      "style": "waves",
      "stops": [
        "hsl(290,72%,28%)",
        "hsl(330,78%,48%)",
        "hsl(95,70%,65%)"
      ],
      "angle": 10,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "scarlet-horizon",
      "name": "Scarlet Horizon",
      "style": "rings",
      "stops": [
        "hsl(337,72%,29%)",
        "hsl(35,78%,49%)",
        "hsl(157,70%,66%)"
      ],
      "angle": 47,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "indigo-lighthouse",
      "name": "Indigo Lighthouse",
      "style": "peaks",
      "stops": [
        "hsl(24,72%,30%)",
        "hsl(100,78%,50%)",
        "hsl(219,70%,67%)"
      ],
      "angle": 84,
      "dark": false,
      "category": "City"
    },
    {
      "id": "pearl-sakura",
      "name": "Pearl Sakura",
      "style": "aurora",
      "stops": [
        "hsl(71,72%,31%)",
        "hsl(165,78%,51%)",
        "hsl(281,70%,68%)"
      ],
      "angle": 121,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "cedar-lagoon",
      "name": "Cedar Lagoon",
      "style": "grid",
      "stops": [
        "hsl(118,72%,32%)",
        "hsl(230,78%,52%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 158,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "ocean-orchard",
      "name": "Ocean Orchard",
      "style": "bloom",
      "stops": [
        "hsl(165,72%,33%)",
        "hsl(205,78%,53%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 195,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "desert-monsoon",
      "name": "Desert Monsoon",
      "style": "gradient",
      "stops": [
        "hsl(212,72%,34%)",
        "hsl(270,78%,54%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 232,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "forest-harbor",
      "name": "Forest Harbor",
      "style": "mesh",
      "stops": [
        "hsl(259,72%,35%)",
        "hsl(335,78%,55%)",
        "hsl(64,70%,57%)"
      ],
      "angle": 269,
      "dark": true,
      "category": "City"
    },
    {
      "id": "crystal-waterfall",
      "name": "Crystal Waterfall",
      "style": "waves",
      "stops": [
        "hsl(306,72%,36%)",
        "hsl(40,78%,38%)",
        "hsl(126,70%,58%)"
      ],
      "angle": 306,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "neon-valley",
      "name": "Neon Valley",
      "style": "rings",
      "stops": [
        "hsl(353,72%,37%)",
        "hsl(105,78%,39%)",
        "hsl(188,70%,59%)"
      ],
      "angle": 343,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "pastel-tide",
      "name": "Pastel Tide",
      "style": "peaks",
      "stops": [
        "hsl(40,72%,18%)",
        "hsl(80,78%,40%)",
        "hsl(250,70%,60%)"
      ],
      "angle": 20,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "midnight-summit",
      "name": "Midnight Summit",
      "style": "aurora",
      "stops": [
        "hsl(87,72%,19%)",
        "hsl(145,78%,41%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 57,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "dawn-temple",
      "name": "Dawn Temple",
      "style": "grid",
      "stops": [
        "hsl(134,72%,20%)",
        "hsl(210,78%,42%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 94,
      "dark": true,
      "category": "City"
    },
    {
      "id": "ember-bamboo",
      "name": "Ember Bamboo",
      "style": "bloom",
      "stops": [
        "hsl(181,72%,21%)",
        "hsl(275,78%,43%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 131,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "aurora-meadow-3",
      "name": "Aurora Meadow 3",
      "style": "gradient",
      "stops": [
        "hsl(228,72%,22%)",
        "hsl(340,78%,44%)",
        "hsl(33,70%,64%)"
      ],
      "angle": 168,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "velvet-dunes-3",
      "name": "Velvet Dunes 3",
      "style": "mesh",
      "stops": [
        "hsl(275,72%,23%)",
        "hsl(315,78%,45%)",
        "hsl(95,70%,65%)"
      ],
      "angle": 205,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "solar-island-3",
      "name": "Solar Island 3",
      "style": "waves",
      "stops": [
        "hsl(322,72%,24%)",
        "hsl(20,78%,46%)",
        "hsl(157,70%,66%)"
      ],
      "angle": 242,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "lunar-reef-3",
      "name": "Lunar Reef 3",
      "style": "rings",
      "stops": [
        "hsl(9,72%,25%)",
        "hsl(85,78%,47%)",
        "hsl(219,70%,67%)"
      ],
      "angle": 279,
      "dark": false,
      "category": "City"
    },
    {
      "id": "coral-garden-3",
      "name": "Coral Garden 3",
      "style": "peaks",
      "stops": [
        "hsl(56,72%,26%)",
        "hsl(150,78%,48%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 316,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "misty-market-3",
      "name": "Misty Market 3",
      "style": "aurora",
      "stops": [
        "hsl(103,72%,27%)",
        "hsl(215,78%,49%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 353,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "golden-marble-3",
      "name": "Golden Marble 3",
      "style": "grid",
      "stops": [
        "hsl(150,72%,28%)",
        "hsl(190,78%,50%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 30,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "silent-canyon-3",
      "name": "Silent Canyon 3",
      "style": "bloom",
      "stops": [
        "hsl(197,72%,29%)",
        "hsl(255,78%,51%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 67,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "electric-glacier-3",
      "name": "Electric Glacier 3",
      "style": "gradient",
      "stops": [
        "hsl(244,72%,30%)",
        "hsl(320,78%,52%)",
        "hsl(64,70%,57%)"
      ],
      "angle": 104,
      "dark": true,
      "category": "City"
    },
    {
      "id": "amber-nebula-3",
      "name": "Amber Nebula 3",
      "style": "mesh",
      "stops": [
        "hsl(291,72%,31%)",
        "hsl(25,78%,53%)",
        "hsl(126,70%,58%)"
      ],
      "angle": 141,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "jade-summit-3",
      "name": "Jade Summit 3",
      "style": "waves",
      "stops": [
        "hsl(338,72%,32%)",
        "hsl(90,78%,54%)",
        "hsl(188,70%,59%)"
      ],
      "angle": 178,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "scarlet-horizon-3",
      "name": "Scarlet Horizon 3",
      "style": "rings",
      "stops": [
        "hsl(25,72%,33%)",
        "hsl(65,78%,55%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 215,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "indigo-lighthouse-3",
      "name": "Indigo Lighthouse 3",
      "style": "peaks",
      "stops": [
        "hsl(72,72%,34%)",
        "hsl(130,78%,38%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 252,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "pearl-sakura-3",
      "name": "Pearl Sakura 3",
      "style": "aurora",
      "stops": [
        "hsl(119,72%,35%)",
        "hsl(195,78%,39%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 289,
      "dark": true,
      "category": "City"
    },
    {
      "id": "cedar-lagoon-3",
      "name": "Cedar Lagoon 3",
      "style": "grid",
      "stops": [
        "hsl(166,72%,36%)",
        "hsl(260,78%,40%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 326,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "ocean-orchard-3",
      "name": "Ocean Orchard 3",
      "style": "bloom",
      "stops": [
        "hsl(213,72%,37%)",
        "hsl(325,78%,41%)",
        "hsl(33,70%,64%)"
      ],
      "angle": 3,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "desert-monsoon-3",
      "name": "Desert Monsoon 3",
      "style": "gradient",
      "stops": [
        "hsl(260,72%,18%)",
        "hsl(300,78%,42%)",
        "hsl(95,70%,65%)"
      ],
      "angle": 40,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "forest-harbor-3",
      "name": "Forest Harbor 3",
      "style": "mesh",
      "stops": [
        "hsl(307,72%,19%)",
        "hsl(5,78%,43%)",
        "hsl(157,70%,66%)"
      ],
      "angle": 77,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "crystal-waterfall-3",
      "name": "Crystal Waterfall 3",
      "style": "waves",
      "stops": [
        "hsl(354,72%,20%)",
        "hsl(70,78%,44%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 114,
      "dark": false,
      "category": "City"
    },
    {
      "id": "neon-valley-3",
      "name": "Neon Valley 3",
      "style": "rings",
      "stops": [
        "hsl(41,72%,21%)",
        "hsl(135,78%,45%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 151,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "pastel-tide-3",
      "name": "Pastel Tide 3",
      "style": "peaks",
      "stops": [
        "hsl(88,72%,22%)",
        "hsl(200,78%,46%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 188,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "midnight-summit-3",
      "name": "Midnight Summit 3",
      "style": "aurora",
      "stops": [
        "hsl(135,72%,23%)",
        "hsl(175,78%,47%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 225,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "dawn-temple-3",
      "name": "Dawn Temple 3",
      "style": "grid",
      "stops": [
        "hsl(182,72%,24%)",
        "hsl(240,78%,48%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 262,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "ember-bamboo-3",
      "name": "Ember Bamboo 3",
      "style": "bloom",
      "stops": [
        "hsl(229,72%,25%)",
        "hsl(305,78%,49%)",
        "hsl(64,70%,57%)"
      ],
      "angle": 299,
      "dark": true,
      "category": "City"
    },
    {
      "id": "aurora-meadow-4",
      "name": "Aurora Meadow 4",
      "style": "gradient",
      "stops": [
        "hsl(276,72%,26%)",
        "hsl(10,78%,50%)",
        "hsl(126,70%,58%)"
      ],
      "angle": 336,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "velvet-dunes-4",
      "name": "Velvet Dunes 4",
      "style": "mesh",
      "stops": [
        "hsl(323,72%,27%)",
        "hsl(75,78%,51%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 13,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "solar-island-4",
      "name": "Solar Island 4",
      "style": "waves",
      "stops": [
        "hsl(10,72%,28%)",
        "hsl(50,78%,52%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 50,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "lunar-reef-4",
      "name": "Lunar Reef 4",
      "style": "rings",
      "stops": [
        "hsl(57,72%,29%)",
        "hsl(115,78%,53%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 87,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "coral-garden-4",
      "name": "Coral Garden 4",
      "style": "peaks",
      "stops": [
        "hsl(104,72%,30%)",
        "hsl(180,78%,54%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 124,
      "dark": true,
      "category": "City"
    },
    {
      "id": "misty-market-4",
      "name": "Misty Market 4",
      "style": "aurora",
      "stops": [
        "hsl(151,72%,31%)",
        "hsl(245,78%,55%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 161,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "golden-marble-4",
      "name": "Golden Marble 4",
      "style": "grid",
      "stops": [
        "hsl(198,72%,32%)",
        "hsl(310,78%,38%)",
        "hsl(33,70%,64%)"
      ],
      "angle": 198,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "silent-canyon-4",
      "name": "Silent Canyon 4",
      "style": "bloom",
      "stops": [
        "hsl(245,72%,33%)",
        "hsl(285,78%,39%)",
        "hsl(95,70%,65%)"
      ],
      "angle": 235,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "electric-glacier-4",
      "name": "Electric Glacier 4",
      "style": "gradient",
      "stops": [
        "hsl(292,72%,34%)",
        "hsl(350,78%,40%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 272,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "amber-nebula-4",
      "name": "Amber Nebula 4",
      "style": "mesh",
      "stops": [
        "hsl(339,72%,35%)",
        "hsl(55,78%,41%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 309,
      "dark": false,
      "category": "City"
    },
    {
      "id": "jade-summit-4",
      "name": "Jade Summit 4",
      "style": "waves",
      "stops": [
        "hsl(26,72%,36%)",
        "hsl(120,78%,42%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 346,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "scarlet-horizon-4",
      "name": "Scarlet Horizon 4",
      "style": "rings",
      "stops": [
        "hsl(73,72%,37%)",
        "hsl(185,78%,43%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 23,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "indigo-lighthouse-4",
      "name": "Indigo Lighthouse 4",
      "style": "peaks",
      "stops": [
        "hsl(120,72%,18%)",
        "hsl(160,78%,44%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 60,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "pearl-sakura-4",
      "name": "Pearl Sakura 4",
      "style": "aurora",
      "stops": [
        "hsl(167,72%,19%)",
        "hsl(225,78%,45%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 97,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "cedar-lagoon-4",
      "name": "Cedar Lagoon 4",
      "style": "grid",
      "stops": [
        "hsl(214,72%,20%)",
        "hsl(290,78%,46%)",
        "hsl(64,70%,57%)"
      ],
      "angle": 134,
      "dark": true,
      "category": "City"
    },
    {
      "id": "ocean-orchard-4",
      "name": "Ocean Orchard 4",
      "style": "bloom",
      "stops": [
        "hsl(261,72%,21%)",
        "hsl(355,78%,47%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 171,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "desert-monsoon-4",
      "name": "Desert Monsoon 4",
      "style": "gradient",
      "stops": [
        "hsl(308,72%,22%)",
        "hsl(60,78%,48%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 208,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "forest-harbor-4",
      "name": "Forest Harbor 4",
      "style": "mesh",
      "stops": [
        "hsl(355,72%,23%)",
        "hsl(35,78%,49%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 245,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "crystal-waterfall-4",
      "name": "Crystal Waterfall 4",
      "style": "waves",
      "stops": [
        "hsl(42,72%,24%)",
        "hsl(100,78%,50%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 282,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "neon-valley-4",
      "name": "Neon Valley 4",
      "style": "rings",
      "stops": [
        "hsl(89,72%,25%)",
        "hsl(165,78%,51%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 319,
      "dark": true,
      "category": "City"
    },
    {
      "id": "pastel-tide-4",
      "name": "Pastel Tide 4",
      "style": "peaks",
      "stops": [
        "hsl(136,72%,26%)",
        "hsl(230,78%,52%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 356,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "midnight-summit-4",
      "name": "Midnight Summit 4",
      "style": "aurora",
      "stops": [
        "hsl(183,72%,27%)",
        "hsl(295,78%,53%)",
        "hsl(33,70%,64%)"
      ],
      "angle": 33,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "dawn-temple-4",
      "name": "Dawn Temple 4",
      "style": "grid",
      "stops": [
        "hsl(230,72%,28%)",
        "hsl(270,78%,54%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 70,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "ember-bamboo-4",
      "name": "Ember Bamboo 4",
      "style": "bloom",
      "stops": [
        "hsl(277,72%,29%)",
        "hsl(335,78%,55%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 107,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "aurora-meadow-5",
      "name": "Aurora Meadow 5",
      "style": "gradient",
      "stops": [
        "hsl(324,72%,30%)",
        "hsl(40,78%,38%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 144,
      "dark": false,
      "category": "City"
    },
    {
      "id": "velvet-dunes-5",
      "name": "Velvet Dunes 5",
      "style": "mesh",
      "stops": [
        "hsl(11,72%,31%)",
        "hsl(105,78%,39%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 181,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "solar-island-5",
      "name": "Solar Island 5",
      "style": "waves",
      "stops": [
        "hsl(58,72%,32%)",
        "hsl(170,78%,40%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 218,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "lunar-reef-5",
      "name": "Lunar Reef 5",
      "style": "rings",
      "stops": [
        "hsl(105,72%,33%)",
        "hsl(145,78%,41%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 255,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "coral-garden-5",
      "name": "Coral Garden 5",
      "style": "peaks",
      "stops": [
        "hsl(152,72%,34%)",
        "hsl(210,78%,42%)",
        "hsl(2,70%,56%)"
      ],
      "angle": 292,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "misty-market-5",
      "name": "Misty Market 5",
      "style": "aurora",
      "stops": [
        "hsl(199,72%,35%)",
        "hsl(275,78%,43%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 329,
      "dark": true,
      "category": "City"
    },
    {
      "id": "golden-marble-5",
      "name": "Golden Marble 5",
      "style": "grid",
      "stops": [
        "hsl(246,72%,36%)",
        "hsl(340,78%,44%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 6,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "silent-canyon-5",
      "name": "Silent Canyon 5",
      "style": "bloom",
      "stops": [
        "hsl(293,72%,37%)",
        "hsl(45,78%,45%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 43,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "electric-glacier-5",
      "name": "Electric Glacier 5",
      "style": "gradient",
      "stops": [
        "hsl(340,72%,18%)",
        "hsl(20,78%,46%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 80,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "amber-nebula-5",
      "name": "Amber Nebula 5",
      "style": "mesh",
      "stops": [
        "hsl(27,72%,19%)",
        "hsl(85,78%,47%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 117,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "jade-summit-5",
      "name": "Jade Summit 5",
      "style": "waves",
      "stops": [
        "hsl(74,72%,20%)",
        "hsl(150,78%,48%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 154,
      "dark": true,
      "category": "City"
    },
    {
      "id": "scarlet-horizon-5",
      "name": "Scarlet Horizon 5",
      "style": "rings",
      "stops": [
        "hsl(121,72%,21%)",
        "hsl(215,78%,49%)",
        "hsl(331,70%,63%)"
      ],
      "angle": 191,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "indigo-lighthouse-5",
      "name": "Indigo Lighthouse 5",
      "style": "peaks",
      "stops": [
        "hsl(168,72%,22%)",
        "hsl(280,78%,50%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 228,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "pearl-sakura-5",
      "name": "Pearl Sakura 5",
      "style": "aurora",
      "stops": [
        "hsl(215,72%,23%)",
        "hsl(255,78%,51%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 265,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "cedar-lagoon-5",
      "name": "Cedar Lagoon 5",
      "style": "grid",
      "stops": [
        "hsl(262,72%,24%)",
        "hsl(320,78%,52%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 302,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "ocean-orchard-5",
      "name": "Ocean Orchard 5",
      "style": "bloom",
      "stops": [
        "hsl(309,72%,25%)",
        "hsl(25,78%,53%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 339,
      "dark": false,
      "category": "City"
    },
    {
      "id": "desert-monsoon-5",
      "name": "Desert Monsoon 5",
      "style": "gradient",
      "stops": [
        "hsl(356,72%,26%)",
        "hsl(90,78%,54%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 16,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "forest-harbor-5",
      "name": "Forest Harbor 5",
      "style": "mesh",
      "stops": [
        "hsl(43,72%,27%)",
        "hsl(155,78%,55%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 53,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "crystal-waterfall-5",
      "name": "Crystal Waterfall 5",
      "style": "waves",
      "stops": [
        "hsl(90,72%,28%)",
        "hsl(130,78%,38%)",
        "hsl(300,70%,55%)"
      ],
      "angle": 90,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "neon-valley-5",
      "name": "Neon Valley 5",
      "style": "rings",
      "stops": [
        "hsl(137,72%,29%)",
        "hsl(195,78%,39%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 127,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "pastel-tide-5",
      "name": "Pastel Tide 5",
      "style": "peaks",
      "stops": [
        "hsl(184,72%,30%)",
        "hsl(260,78%,40%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 164,
      "dark": true,
      "category": "City"
    },
    {
      "id": "midnight-summit-5",
      "name": "Midnight Summit 5",
      "style": "aurora",
      "stops": [
        "hsl(231,72%,31%)",
        "hsl(325,78%,41%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 201,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "dawn-temple-5",
      "name": "Dawn Temple 5",
      "style": "grid",
      "stops": [
        "hsl(278,72%,32%)",
        "hsl(30,78%,42%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 238,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "ember-bamboo-5",
      "name": "Ember Bamboo 5",
      "style": "bloom",
      "stops": [
        "hsl(325,72%,33%)",
        "hsl(5,78%,43%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 275,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "aurora-meadow-6",
      "name": "Aurora Meadow 6",
      "style": "gradient",
      "stops": [
        "hsl(12,72%,34%)",
        "hsl(70,78%,44%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 312,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "velvet-dunes-6",
      "name": "Velvet Dunes 6",
      "style": "mesh",
      "stops": [
        "hsl(59,72%,35%)",
        "hsl(135,78%,45%)",
        "hsl(269,70%,62%)"
      ],
      "angle": 349,
      "dark": true,
      "category": "City"
    },
    {
      "id": "solar-island-6",
      "name": "Solar Island 6",
      "style": "waves",
      "stops": [
        "hsl(106,72%,36%)",
        "hsl(200,78%,46%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 26,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "lunar-reef-6",
      "name": "Lunar Reef 6",
      "style": "rings",
      "stops": [
        "hsl(153,72%,37%)",
        "hsl(265,78%,47%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 63,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "coral-garden-6",
      "name": "Coral Garden 6",
      "style": "peaks",
      "stops": [
        "hsl(200,72%,18%)",
        "hsl(240,78%,48%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 100,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "misty-market-6",
      "name": "Misty Market 6",
      "style": "aurora",
      "stops": [
        "hsl(247,72%,19%)",
        "hsl(305,78%,49%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 137,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "golden-marble-6",
      "name": "Golden Marble 6",
      "style": "grid",
      "stops": [
        "hsl(294,72%,20%)",
        "hsl(10,78%,50%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 174,
      "dark": false,
      "category": "City"
    },
    {
      "id": "silent-canyon-6",
      "name": "Silent Canyon 6",
      "style": "bloom",
      "stops": [
        "hsl(341,72%,21%)",
        "hsl(75,78%,51%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 211,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "electric-glacier-6",
      "name": "Electric Glacier 6",
      "style": "gradient",
      "stops": [
        "hsl(28,72%,22%)",
        "hsl(140,78%,52%)",
        "hsl(238,70%,69%)"
      ],
      "angle": 248,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "amber-nebula-6",
      "name": "Amber Nebula 6",
      "style": "mesh",
      "stops": [
        "hsl(75,72%,23%)",
        "hsl(115,78%,53%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 285,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "jade-summit-6",
      "name": "Jade Summit 6",
      "style": "waves",
      "stops": [
        "hsl(122,72%,24%)",
        "hsl(180,78%,54%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 322,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "scarlet-horizon-6",
      "name": "Scarlet Horizon 6",
      "style": "rings",
      "stops": [
        "hsl(169,72%,25%)",
        "hsl(245,78%,55%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 359,
      "dark": true,
      "category": "City"
    },
    {
      "id": "indigo-lighthouse-6",
      "name": "Indigo Lighthouse 6",
      "style": "peaks",
      "stops": [
        "hsl(216,72%,26%)",
        "hsl(310,78%,38%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 36,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "pearl-sakura-6",
      "name": "Pearl Sakura 6",
      "style": "aurora",
      "stops": [
        "hsl(263,72%,27%)",
        "hsl(15,78%,39%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 73,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "cedar-lagoon-6",
      "name": "Cedar Lagoon 6",
      "style": "grid",
      "stops": [
        "hsl(310,72%,28%)",
        "hsl(350,78%,40%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 110,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "ocean-orchard-6",
      "name": "Ocean Orchard 6",
      "style": "bloom",
      "stops": [
        "hsl(357,72%,29%)",
        "hsl(55,78%,41%)",
        "hsl(207,70%,61%)"
      ],
      "angle": 147,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "desert-monsoon-6",
      "name": "Desert Monsoon 6",
      "style": "gradient",
      "stops": [
        "hsl(44,72%,30%)",
        "hsl(120,78%,42%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 184,
      "dark": true,
      "category": "City"
    },
    {
      "id": "forest-harbor-6",
      "name": "Forest Harbor 6",
      "style": "mesh",
      "stops": [
        "hsl(91,72%,31%)",
        "hsl(185,78%,43%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 221,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "crystal-waterfall-6",
      "name": "Crystal Waterfall 6",
      "style": "waves",
      "stops": [
        "hsl(138,72%,32%)",
        "hsl(250,78%,44%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 258,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "neon-valley-6",
      "name": "Neon Valley 6",
      "style": "rings",
      "stops": [
        "hsl(185,72%,33%)",
        "hsl(225,78%,45%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 295,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "pastel-tide-6",
      "name": "Pastel Tide 6",
      "style": "peaks",
      "stops": [
        "hsl(232,72%,34%)",
        "hsl(290,78%,46%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 332,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "midnight-summit-6",
      "name": "Midnight Summit 6",
      "style": "aurora",
      "stops": [
        "hsl(279,72%,35%)",
        "hsl(355,78%,47%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 9,
      "dark": false,
      "category": "City"
    },
    {
      "id": "dawn-temple-6",
      "name": "Dawn Temple 6",
      "style": "grid",
      "stops": [
        "hsl(326,72%,36%)",
        "hsl(60,78%,48%)",
        "hsl(176,70%,68%)"
      ],
      "angle": 46,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "ember-bamboo-6",
      "name": "Ember Bamboo 6",
      "style": "bloom",
      "stops": [
        "hsl(13,72%,37%)",
        "hsl(125,78%,49%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 83,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "aurora-meadow-7",
      "name": "Aurora Meadow 7",
      "style": "gradient",
      "stops": [
        "hsl(60,72%,18%)",
        "hsl(100,78%,50%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 120,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "velvet-dunes-7",
      "name": "Velvet Dunes 7",
      "style": "mesh",
      "stops": [
        "hsl(107,72%,19%)",
        "hsl(165,78%,51%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 157,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "solar-island-7",
      "name": "Solar Island 7",
      "style": "waves",
      "stops": [
        "hsl(154,72%,20%)",
        "hsl(230,78%,52%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 194,
      "dark": true,
      "category": "City"
    },
    {
      "id": "lunar-reef-7",
      "name": "Lunar Reef 7",
      "style": "rings",
      "stops": [
        "hsl(201,72%,21%)",
        "hsl(295,78%,53%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 231,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "coral-garden-7",
      "name": "Coral Garden 7",
      "style": "peaks",
      "stops": [
        "hsl(248,72%,22%)",
        "hsl(0,78%,54%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 268,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "misty-market-7",
      "name": "Misty Market 7",
      "style": "aurora",
      "stops": [
        "hsl(295,72%,23%)",
        "hsl(335,78%,55%)",
        "hsl(145,70%,60%)"
      ],
      "angle": 305,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "golden-marble-7",
      "name": "Golden Marble 7",
      "style": "grid",
      "stops": [
        "hsl(342,72%,24%)",
        "hsl(40,78%,38%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 342,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "silent-canyon-7",
      "name": "Silent Canyon 7",
      "style": "bloom",
      "stops": [
        "hsl(29,72%,25%)",
        "hsl(105,78%,39%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 19,
      "dark": true,
      "category": "City"
    },
    {
      "id": "electric-glacier-7",
      "name": "Electric Glacier 7",
      "style": "gradient",
      "stops": [
        "hsl(76,72%,26%)",
        "hsl(170,78%,40%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 56,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "amber-nebula-7",
      "name": "Amber Nebula 7",
      "style": "mesh",
      "stops": [
        "hsl(123,72%,27%)",
        "hsl(235,78%,41%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 93,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "jade-summit-7",
      "name": "Jade Summit 7",
      "style": "waves",
      "stops": [
        "hsl(170,72%,28%)",
        "hsl(210,78%,42%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 130,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "scarlet-horizon-7",
      "name": "Scarlet Horizon 7",
      "style": "rings",
      "stops": [
        "hsl(217,72%,29%)",
        "hsl(275,78%,43%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 167,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "indigo-lighthouse-7",
      "name": "Indigo Lighthouse 7",
      "style": "peaks",
      "stops": [
        "hsl(264,72%,30%)",
        "hsl(340,78%,44%)",
        "hsl(114,70%,67%)"
      ],
      "angle": 204,
      "dark": false,
      "category": "City"
    },
    {
      "id": "pearl-sakura-7",
      "name": "Pearl Sakura 7",
      "style": "aurora",
      "stops": [
        "hsl(311,72%,31%)",
        "hsl(45,78%,45%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 241,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "cedar-lagoon-7",
      "name": "Cedar Lagoon 7",
      "style": "grid",
      "stops": [
        "hsl(358,72%,32%)",
        "hsl(110,78%,46%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 278,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "ocean-orchard-7",
      "name": "Ocean Orchard 7",
      "style": "bloom",
      "stops": [
        "hsl(45,72%,33%)",
        "hsl(85,78%,47%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 315,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "desert-monsoon-7",
      "name": "Desert Monsoon 7",
      "style": "gradient",
      "stops": [
        "hsl(92,72%,34%)",
        "hsl(150,78%,48%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 352,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "forest-harbor-7",
      "name": "Forest Harbor 7",
      "style": "mesh",
      "stops": [
        "hsl(139,72%,35%)",
        "hsl(215,78%,49%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 29,
      "dark": true,
      "category": "City"
    },
    {
      "id": "crystal-waterfall-7",
      "name": "Crystal Waterfall 7",
      "style": "waves",
      "stops": [
        "hsl(186,72%,36%)",
        "hsl(280,78%,50%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 66,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "neon-valley-7",
      "name": "Neon Valley 7",
      "style": "rings",
      "stops": [
        "hsl(233,72%,37%)",
        "hsl(345,78%,51%)",
        "hsl(83,70%,59%)"
      ],
      "angle": 103,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "pastel-tide-7",
      "name": "Pastel Tide 7",
      "style": "peaks",
      "stops": [
        "hsl(280,72%,18%)",
        "hsl(320,78%,52%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 140,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "midnight-summit-7",
      "name": "Midnight Summit 7",
      "style": "aurora",
      "stops": [
        "hsl(327,72%,19%)",
        "hsl(25,78%,53%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 177,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "dawn-temple-7",
      "name": "Dawn Temple 7",
      "style": "grid",
      "stops": [
        "hsl(14,72%,20%)",
        "hsl(90,78%,54%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 214,
      "dark": true,
      "category": "City"
    },
    {
      "id": "ember-bamboo-7",
      "name": "Ember Bamboo 7",
      "style": "bloom",
      "stops": [
        "hsl(61,72%,21%)",
        "hsl(155,78%,55%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 251,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "aurora-meadow-8",
      "name": "Aurora Meadow 8",
      "style": "gradient",
      "stops": [
        "hsl(108,72%,22%)",
        "hsl(220,78%,38%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 288,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "velvet-dunes-8",
      "name": "Velvet Dunes 8",
      "style": "mesh",
      "stops": [
        "hsl(155,72%,23%)",
        "hsl(195,78%,39%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 325,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "solar-island-8",
      "name": "Solar Island 8",
      "style": "waves",
      "stops": [
        "hsl(202,72%,24%)",
        "hsl(260,78%,40%)",
        "hsl(52,70%,66%)"
      ],
      "angle": 2,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "lunar-reef-8",
      "name": "Lunar Reef 8",
      "style": "rings",
      "stops": [
        "hsl(249,72%,25%)",
        "hsl(325,78%,41%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 39,
      "dark": false,
      "category": "City"
    },
    {
      "id": "coral-garden-8",
      "name": "Coral Garden 8",
      "style": "peaks",
      "stops": [
        "hsl(296,72%,26%)",
        "hsl(30,78%,42%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 76,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "misty-market-8",
      "name": "Misty Market 8",
      "style": "aurora",
      "stops": [
        "hsl(343,72%,27%)",
        "hsl(95,78%,43%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 113,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "golden-marble-8",
      "name": "Golden Marble 8",
      "style": "grid",
      "stops": [
        "hsl(30,72%,28%)",
        "hsl(70,78%,44%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 150,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "silent-canyon-8",
      "name": "Silent Canyon 8",
      "style": "bloom",
      "stops": [
        "hsl(77,72%,29%)",
        "hsl(135,78%,45%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 187,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "electric-glacier-8",
      "name": "Electric Glacier 8",
      "style": "gradient",
      "stops": [
        "hsl(124,72%,30%)",
        "hsl(200,78%,46%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 224,
      "dark": true,
      "category": "City"
    },
    {
      "id": "amber-nebula-8",
      "name": "Amber Nebula 8",
      "style": "mesh",
      "stops": [
        "hsl(171,72%,31%)",
        "hsl(265,78%,47%)",
        "hsl(21,70%,58%)"
      ],
      "angle": 261,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "jade-summit-8",
      "name": "Jade Summit 8",
      "style": "waves",
      "stops": [
        "hsl(218,72%,32%)",
        "hsl(330,78%,48%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 298,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "scarlet-horizon-8",
      "name": "Scarlet Horizon 8",
      "style": "rings",
      "stops": [
        "hsl(265,72%,33%)",
        "hsl(305,78%,49%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 335,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "indigo-lighthouse-8",
      "name": "Indigo Lighthouse 8",
      "style": "peaks",
      "stops": [
        "hsl(312,72%,34%)",
        "hsl(10,78%,50%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 12,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "pearl-sakura-8",
      "name": "Pearl Sakura 8",
      "style": "aurora",
      "stops": [
        "hsl(359,72%,35%)",
        "hsl(75,78%,51%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 49,
      "dark": true,
      "category": "City"
    },
    {
      "id": "cedar-lagoon-8",
      "name": "Cedar Lagoon 8",
      "style": "grid",
      "stops": [
        "hsl(46,72%,36%)",
        "hsl(140,78%,52%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 86,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "ocean-orchard-8",
      "name": "Ocean Orchard 8",
      "style": "bloom",
      "stops": [
        "hsl(93,72%,37%)",
        "hsl(205,78%,53%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 123,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "desert-monsoon-8",
      "name": "Desert Monsoon 8",
      "style": "gradient",
      "stops": [
        "hsl(140,72%,18%)",
        "hsl(180,78%,54%)",
        "hsl(350,70%,65%)"
      ],
      "angle": 160,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "forest-harbor-8",
      "name": "Forest Harbor 8",
      "style": "mesh",
      "stops": [
        "hsl(187,72%,19%)",
        "hsl(245,78%,55%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 197,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "crystal-waterfall-8",
      "name": "Crystal Waterfall 8",
      "style": "waves",
      "stops": [
        "hsl(234,72%,20%)",
        "hsl(310,78%,38%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 234,
      "dark": false,
      "category": "City"
    },
    {
      "id": "neon-valley-8",
      "name": "Neon Valley 8",
      "style": "rings",
      "stops": [
        "hsl(281,72%,21%)",
        "hsl(15,78%,39%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 271,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "pastel-tide-8",
      "name": "Pastel Tide 8",
      "style": "peaks",
      "stops": [
        "hsl(328,72%,22%)",
        "hsl(80,78%,40%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 308,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "midnight-summit-8",
      "name": "Midnight Summit 8",
      "style": "aurora",
      "stops": [
        "hsl(15,72%,23%)",
        "hsl(55,78%,41%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 345,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "dawn-temple-8",
      "name": "Dawn Temple 8",
      "style": "grid",
      "stops": [
        "hsl(62,72%,24%)",
        "hsl(120,78%,42%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 22,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "ember-bamboo-8",
      "name": "Ember Bamboo 8",
      "style": "bloom",
      "stops": [
        "hsl(109,72%,25%)",
        "hsl(185,78%,43%)",
        "hsl(319,70%,57%)"
      ],
      "angle": 59,
      "dark": true,
      "category": "City"
    },
    {
      "id": "aurora-meadow-9",
      "name": "Aurora Meadow 9",
      "style": "gradient",
      "stops": [
        "hsl(156,72%,26%)",
        "hsl(250,78%,44%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 96,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "velvet-dunes-9",
      "name": "Velvet Dunes 9",
      "style": "mesh",
      "stops": [
        "hsl(203,72%,27%)",
        "hsl(315,78%,45%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 133,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "solar-island-9",
      "name": "Solar Island 9",
      "style": "waves",
      "stops": [
        "hsl(250,72%,28%)",
        "hsl(290,78%,46%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 170,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "lunar-reef-9",
      "name": "Lunar Reef 9",
      "style": "rings",
      "stops": [
        "hsl(297,72%,29%)",
        "hsl(355,78%,47%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 207,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "coral-garden-9",
      "name": "Coral Garden 9",
      "style": "peaks",
      "stops": [
        "hsl(344,72%,30%)",
        "hsl(60,78%,48%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 244,
      "dark": true,
      "category": "City"
    },
    {
      "id": "misty-market-9",
      "name": "Misty Market 9",
      "style": "aurora",
      "stops": [
        "hsl(31,72%,31%)",
        "hsl(125,78%,49%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 281,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "golden-marble-9",
      "name": "Golden Marble 9",
      "style": "grid",
      "stops": [
        "hsl(78,72%,32%)",
        "hsl(190,78%,50%)",
        "hsl(288,70%,64%)"
      ],
      "angle": 318,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "silent-canyon-9",
      "name": "Silent Canyon 9",
      "style": "bloom",
      "stops": [
        "hsl(125,72%,33%)",
        "hsl(165,78%,51%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 355,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "electric-glacier-9",
      "name": "Electric Glacier 9",
      "style": "gradient",
      "stops": [
        "hsl(172,72%,34%)",
        "hsl(230,78%,52%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 32,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "amber-nebula-9",
      "name": "Amber Nebula 9",
      "style": "mesh",
      "stops": [
        "hsl(219,72%,35%)",
        "hsl(295,78%,53%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 69,
      "dark": false,
      "category": "City"
    },
    {
      "id": "jade-summit-9",
      "name": "Jade Summit 9",
      "style": "waves",
      "stops": [
        "hsl(266,72%,36%)",
        "hsl(0,78%,54%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 106,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "scarlet-horizon-9",
      "name": "Scarlet Horizon 9",
      "style": "rings",
      "stops": [
        "hsl(313,72%,37%)",
        "hsl(65,78%,55%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 143,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "indigo-lighthouse-9",
      "name": "Indigo Lighthouse 9",
      "style": "peaks",
      "stops": [
        "hsl(0,72%,18%)",
        "hsl(40,78%,38%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 180,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "pearl-sakura-9",
      "name": "Pearl Sakura 9",
      "style": "aurora",
      "stops": [
        "hsl(47,72%,19%)",
        "hsl(105,78%,39%)",
        "hsl(257,70%,56%)"
      ],
      "angle": 217,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "cedar-lagoon-9",
      "name": "Cedar Lagoon 9",
      "style": "grid",
      "stops": [
        "hsl(94,72%,20%)",
        "hsl(170,78%,40%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 254,
      "dark": true,
      "category": "City"
    },
    {
      "id": "ocean-orchard-9",
      "name": "Ocean Orchard 9",
      "style": "bloom",
      "stops": [
        "hsl(141,72%,21%)",
        "hsl(235,78%,41%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 291,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "desert-monsoon-9",
      "name": "Desert Monsoon 9",
      "style": "gradient",
      "stops": [
        "hsl(188,72%,22%)",
        "hsl(300,78%,42%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 328,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "forest-harbor-9",
      "name": "Forest Harbor 9",
      "style": "mesh",
      "stops": [
        "hsl(235,72%,23%)",
        "hsl(275,78%,43%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 5,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "crystal-waterfall-9",
      "name": "Crystal Waterfall 9",
      "style": "waves",
      "stops": [
        "hsl(282,72%,24%)",
        "hsl(340,78%,44%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 42,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "neon-valley-9",
      "name": "Neon Valley 9",
      "style": "rings",
      "stops": [
        "hsl(329,72%,25%)",
        "hsl(45,78%,45%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 79,
      "dark": true,
      "category": "City"
    },
    {
      "id": "pastel-tide-9",
      "name": "Pastel Tide 9",
      "style": "peaks",
      "stops": [
        "hsl(16,72%,26%)",
        "hsl(110,78%,46%)",
        "hsl(226,70%,63%)"
      ],
      "angle": 116,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "midnight-summit-9",
      "name": "Midnight Summit 9",
      "style": "aurora",
      "stops": [
        "hsl(63,72%,27%)",
        "hsl(175,78%,47%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 153,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "dawn-temple-9",
      "name": "Dawn Temple 9",
      "style": "grid",
      "stops": [
        "hsl(110,72%,28%)",
        "hsl(150,78%,48%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 190,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "ember-bamboo-9",
      "name": "Ember Bamboo 9",
      "style": "bloom",
      "stops": [
        "hsl(157,72%,29%)",
        "hsl(215,78%,49%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 227,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "aurora-meadow-10",
      "name": "Aurora Meadow 10",
      "style": "gradient",
      "stops": [
        "hsl(204,72%,30%)",
        "hsl(280,78%,50%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 264,
      "dark": false,
      "category": "City"
    },
    {
      "id": "velvet-dunes-10",
      "name": "Velvet Dunes 10",
      "style": "mesh",
      "stops": [
        "hsl(251,72%,31%)",
        "hsl(345,78%,51%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 301,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "solar-island-10",
      "name": "Solar Island 10",
      "style": "waves",
      "stops": [
        "hsl(298,72%,32%)",
        "hsl(50,78%,52%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 338,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "lunar-reef-10",
      "name": "Lunar Reef 10",
      "style": "rings",
      "stops": [
        "hsl(345,72%,33%)",
        "hsl(25,78%,53%)",
        "hsl(195,70%,55%)"
      ],
      "angle": 15,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "coral-garden-10",
      "name": "Coral Garden 10",
      "style": "peaks",
      "stops": [
        "hsl(32,72%,34%)",
        "hsl(90,78%,54%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 52,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "misty-market-10",
      "name": "Misty Market 10",
      "style": "aurora",
      "stops": [
        "hsl(79,72%,35%)",
        "hsl(155,78%,55%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 89,
      "dark": true,
      "category": "City"
    },
    {
      "id": "golden-marble-10",
      "name": "Golden Marble 10",
      "style": "grid",
      "stops": [
        "hsl(126,72%,36%)",
        "hsl(220,78%,38%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 126,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "silent-canyon-10",
      "name": "Silent Canyon 10",
      "style": "bloom",
      "stops": [
        "hsl(173,72%,37%)",
        "hsl(285,78%,39%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 163,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "electric-glacier-10",
      "name": "Electric Glacier 10",
      "style": "gradient",
      "stops": [
        "hsl(220,72%,18%)",
        "hsl(260,78%,40%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 200,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "amber-nebula-10",
      "name": "Amber Nebula 10",
      "style": "mesh",
      "stops": [
        "hsl(267,72%,19%)",
        "hsl(325,78%,41%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 237,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "jade-summit-10",
      "name": "Jade Summit 10",
      "style": "waves",
      "stops": [
        "hsl(314,72%,20%)",
        "hsl(30,78%,42%)",
        "hsl(164,70%,62%)"
      ],
      "angle": 274,
      "dark": true,
      "category": "City"
    },
    {
      "id": "scarlet-horizon-10",
      "name": "Scarlet Horizon 10",
      "style": "rings",
      "stops": [
        "hsl(1,72%,21%)",
        "hsl(95,78%,43%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 311,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "indigo-lighthouse-10",
      "name": "Indigo Lighthouse 10",
      "style": "peaks",
      "stops": [
        "hsl(48,72%,22%)",
        "hsl(160,78%,44%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 348,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "pearl-sakura-10",
      "name": "Pearl Sakura 10",
      "style": "aurora",
      "stops": [
        "hsl(95,72%,23%)",
        "hsl(135,78%,45%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 25,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "cedar-lagoon-10",
      "name": "Cedar Lagoon 10",
      "style": "grid",
      "stops": [
        "hsl(142,72%,24%)",
        "hsl(200,78%,46%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 62,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "ocean-orchard-10",
      "name": "Ocean Orchard 10",
      "style": "bloom",
      "stops": [
        "hsl(189,72%,25%)",
        "hsl(265,78%,47%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 99,
      "dark": false,
      "category": "City"
    },
    {
      "id": "desert-monsoon-10",
      "name": "Desert Monsoon 10",
      "style": "gradient",
      "stops": [
        "hsl(236,72%,26%)",
        "hsl(330,78%,48%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 136,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "forest-harbor-10",
      "name": "Forest Harbor 10",
      "style": "mesh",
      "stops": [
        "hsl(283,72%,27%)",
        "hsl(35,78%,49%)",
        "hsl(133,70%,69%)"
      ],
      "angle": 173,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "crystal-waterfall-10",
      "name": "Crystal Waterfall 10",
      "style": "waves",
      "stops": [
        "hsl(330,72%,28%)",
        "hsl(10,78%,50%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 210,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "neon-valley-10",
      "name": "Neon Valley 10",
      "style": "rings",
      "stops": [
        "hsl(17,72%,29%)",
        "hsl(75,78%,51%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 247,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "pastel-tide-10",
      "name": "Pastel Tide 10",
      "style": "peaks",
      "stops": [
        "hsl(64,72%,30%)",
        "hsl(140,78%,52%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 284,
      "dark": true,
      "category": "City"
    },
    {
      "id": "midnight-summit-10",
      "name": "Midnight Summit 10",
      "style": "aurora",
      "stops": [
        "hsl(111,72%,31%)",
        "hsl(205,78%,53%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 321,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "dawn-temple-10",
      "name": "Dawn Temple 10",
      "style": "grid",
      "stops": [
        "hsl(158,72%,32%)",
        "hsl(270,78%,54%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 358,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "ember-bamboo-10",
      "name": "Ember Bamboo 10",
      "style": "bloom",
      "stops": [
        "hsl(205,72%,33%)",
        "hsl(245,78%,55%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 35,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "aurora-meadow-11",
      "name": "Aurora Meadow 11",
      "style": "gradient",
      "stops": [
        "hsl(252,72%,34%)",
        "hsl(310,78%,38%)",
        "hsl(102,70%,61%)"
      ],
      "angle": 72,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "velvet-dunes-11",
      "name": "Velvet Dunes 11",
      "style": "mesh",
      "stops": [
        "hsl(299,72%,35%)",
        "hsl(15,78%,39%)",
        "hsl(59,70%,62%)"
      ],
      "angle": 109,
      "dark": true,
      "category": "City"
    },
    {
      "id": "solar-island-11",
      "name": "Solar Island 11",
      "style": "waves",
      "stops": [
        "hsl(346,72%,36%)",
        "hsl(80,78%,40%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 146,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "lunar-reef-11",
      "name": "Lunar Reef 11",
      "style": "rings",
      "stops": [
        "hsl(33,72%,37%)",
        "hsl(145,78%,41%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 183,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "coral-garden-11",
      "name": "Coral Garden 11",
      "style": "peaks",
      "stops": [
        "hsl(80,72%,18%)",
        "hsl(120,78%,42%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 220,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "misty-market-11",
      "name": "Misty Market 11",
      "style": "aurora",
      "stops": [
        "hsl(127,72%,19%)",
        "hsl(185,78%,43%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 257,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "golden-marble-11",
      "name": "Golden Marble 11",
      "style": "grid",
      "stops": [
        "hsl(174,72%,20%)",
        "hsl(250,78%,44%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 294,
      "dark": false,
      "category": "City"
    },
    {
      "id": "silent-canyon-11",
      "name": "Silent Canyon 11",
      "style": "bloom",
      "stops": [
        "hsl(221,72%,21%)",
        "hsl(315,78%,45%)",
        "hsl(71,70%,68%)"
      ],
      "angle": 331,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "electric-glacier-11",
      "name": "Electric Glacier 11",
      "style": "gradient",
      "stops": [
        "hsl(268,72%,22%)",
        "hsl(20,78%,46%)",
        "hsl(28,70%,69%)"
      ],
      "angle": 8,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "amber-nebula-11",
      "name": "Amber Nebula 11",
      "style": "mesh",
      "stops": [
        "hsl(315,72%,23%)",
        "hsl(355,78%,47%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 45,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "jade-summit-11",
      "name": "Jade Summit 11",
      "style": "waves",
      "stops": [
        "hsl(2,72%,24%)",
        "hsl(60,78%,48%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 82,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "scarlet-horizon-11",
      "name": "Scarlet Horizon 11",
      "style": "rings",
      "stops": [
        "hsl(49,72%,25%)",
        "hsl(125,78%,49%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 119,
      "dark": true,
      "category": "City"
    },
    {
      "id": "indigo-lighthouse-11",
      "name": "Indigo Lighthouse 11",
      "style": "peaks",
      "stops": [
        "hsl(96,72%,26%)",
        "hsl(190,78%,50%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 156,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "pearl-sakura-11",
      "name": "Pearl Sakura 11",
      "style": "aurora",
      "stops": [
        "hsl(143,72%,27%)",
        "hsl(255,78%,51%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 193,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "cedar-lagoon-11",
      "name": "Cedar Lagoon 11",
      "style": "grid",
      "stops": [
        "hsl(190,72%,28%)",
        "hsl(230,78%,52%)",
        "hsl(40,70%,60%)"
      ],
      "angle": 230,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "ocean-orchard-11",
      "name": "Ocean Orchard 11",
      "style": "bloom",
      "stops": [
        "hsl(237,72%,29%)",
        "hsl(295,78%,53%)",
        "hsl(357,70%,61%)"
      ],
      "angle": 267,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "desert-monsoon-11",
      "name": "Desert Monsoon 11",
      "style": "gradient",
      "stops": [
        "hsl(284,72%,30%)",
        "hsl(0,78%,54%)",
        "hsl(59,70%,62%)"
      ],
      "angle": 304,
      "dark": true,
      "category": "City"
    },
    {
      "id": "forest-harbor-11",
      "name": "Forest Harbor 11",
      "style": "mesh",
      "stops": [
        "hsl(331,72%,31%)",
        "hsl(65,78%,55%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 341,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "crystal-waterfall-11",
      "name": "Crystal Waterfall 11",
      "style": "waves",
      "stops": [
        "hsl(18,72%,32%)",
        "hsl(130,78%,38%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 18,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "neon-valley-11",
      "name": "Neon Valley 11",
      "style": "rings",
      "stops": [
        "hsl(65,72%,33%)",
        "hsl(105,78%,39%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 55,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "pastel-tide-11",
      "name": "Pastel Tide 11",
      "style": "peaks",
      "stops": [
        "hsl(112,72%,34%)",
        "hsl(170,78%,40%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 92,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "midnight-summit-11",
      "name": "Midnight Summit 11",
      "style": "aurora",
      "stops": [
        "hsl(159,72%,35%)",
        "hsl(235,78%,41%)",
        "hsl(9,70%,67%)"
      ],
      "angle": 129,
      "dark": false,
      "category": "City"
    },
    {
      "id": "dawn-temple-11",
      "name": "Dawn Temple 11",
      "style": "grid",
      "stops": [
        "hsl(206,72%,36%)",
        "hsl(300,78%,42%)",
        "hsl(326,70%,68%)"
      ],
      "angle": 166,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "ember-bamboo-11",
      "name": "Ember Bamboo 11",
      "style": "bloom",
      "stops": [
        "hsl(253,72%,37%)",
        "hsl(5,78%,43%)",
        "hsl(28,70%,69%)"
      ],
      "angle": 203,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "aurora-meadow-12",
      "name": "Aurora Meadow 12",
      "style": "gradient",
      "stops": [
        "hsl(300,72%,18%)",
        "hsl(340,78%,44%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 240,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "velvet-dunes-12",
      "name": "Velvet Dunes 12",
      "style": "mesh",
      "stops": [
        "hsl(347,72%,19%)",
        "hsl(45,78%,45%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 277,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "solar-island-12",
      "name": "Solar Island 12",
      "style": "waves",
      "stops": [
        "hsl(34,72%,20%)",
        "hsl(110,78%,46%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 314,
      "dark": true,
      "category": "City"
    },
    {
      "id": "lunar-reef-12",
      "name": "Lunar Reef 12",
      "style": "rings",
      "stops": [
        "hsl(81,72%,21%)",
        "hsl(175,78%,47%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 351,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "coral-garden-12",
      "name": "Coral Garden 12",
      "style": "peaks",
      "stops": [
        "hsl(128,72%,22%)",
        "hsl(240,78%,48%)",
        "hsl(338,70%,59%)"
      ],
      "angle": 28,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "misty-market-12",
      "name": "Misty Market 12",
      "style": "aurora",
      "stops": [
        "hsl(175,72%,23%)",
        "hsl(215,78%,49%)",
        "hsl(295,70%,60%)"
      ],
      "angle": 65,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "golden-marble-12",
      "name": "Golden Marble 12",
      "style": "grid",
      "stops": [
        "hsl(222,72%,24%)",
        "hsl(280,78%,50%)",
        "hsl(357,70%,61%)"
      ],
      "angle": 102,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "silent-canyon-12",
      "name": "Silent Canyon 12",
      "style": "bloom",
      "stops": [
        "hsl(269,72%,25%)",
        "hsl(345,78%,51%)",
        "hsl(59,70%,62%)"
      ],
      "angle": 139,
      "dark": true,
      "category": "City"
    },
    {
      "id": "electric-glacier-12",
      "name": "Electric Glacier 12",
      "style": "gradient",
      "stops": [
        "hsl(316,72%,26%)",
        "hsl(50,78%,52%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 176,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "amber-nebula-12",
      "name": "Amber Nebula 12",
      "style": "mesh",
      "stops": [
        "hsl(3,72%,27%)",
        "hsl(115,78%,53%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 213,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "jade-summit-12",
      "name": "Jade Summit 12",
      "style": "waves",
      "stops": [
        "hsl(50,72%,28%)",
        "hsl(90,78%,54%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 250,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "scarlet-horizon-12",
      "name": "Scarlet Horizon 12",
      "style": "rings",
      "stops": [
        "hsl(97,72%,29%)",
        "hsl(155,78%,55%)",
        "hsl(307,70%,66%)"
      ],
      "angle": 287,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "indigo-lighthouse-12",
      "name": "Indigo Lighthouse 12",
      "style": "peaks",
      "stops": [
        "hsl(144,72%,30%)",
        "hsl(220,78%,38%)",
        "hsl(264,70%,67%)"
      ],
      "angle": 324,
      "dark": false,
      "category": "City"
    },
    {
      "id": "pearl-sakura-12",
      "name": "Pearl Sakura 12",
      "style": "aurora",
      "stops": [
        "hsl(191,72%,31%)",
        "hsl(285,78%,39%)",
        "hsl(326,70%,68%)"
      ],
      "angle": 1,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "cedar-lagoon-12",
      "name": "Cedar Lagoon 12",
      "style": "grid",
      "stops": [
        "hsl(238,72%,32%)",
        "hsl(350,78%,40%)",
        "hsl(28,70%,69%)"
      ],
      "angle": 38,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "ocean-orchard-12",
      "name": "Ocean Orchard 12",
      "style": "bloom",
      "stops": [
        "hsl(285,72%,33%)",
        "hsl(325,78%,41%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 75,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "desert-monsoon-12",
      "name": "Desert Monsoon 12",
      "style": "gradient",
      "stops": [
        "hsl(332,72%,34%)",
        "hsl(30,78%,42%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 112,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "forest-harbor-12",
      "name": "Forest Harbor 12",
      "style": "mesh",
      "stops": [
        "hsl(19,72%,35%)",
        "hsl(95,78%,43%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 149,
      "dark": true,
      "category": "City"
    },
    {
      "id": "crystal-waterfall-12",
      "name": "Crystal Waterfall 12",
      "style": "waves",
      "stops": [
        "hsl(66,72%,36%)",
        "hsl(160,78%,44%)",
        "hsl(276,70%,58%)"
      ],
      "angle": 186,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "neon-valley-12",
      "name": "Neon Valley 12",
      "style": "rings",
      "stops": [
        "hsl(113,72%,37%)",
        "hsl(225,78%,45%)",
        "hsl(233,70%,59%)"
      ],
      "angle": 223,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "pastel-tide-12",
      "name": "Pastel Tide 12",
      "style": "peaks",
      "stops": [
        "hsl(160,72%,18%)",
        "hsl(200,78%,46%)",
        "hsl(295,70%,60%)"
      ],
      "angle": 260,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "midnight-summit-12",
      "name": "Midnight Summit 12",
      "style": "aurora",
      "stops": [
        "hsl(207,72%,19%)",
        "hsl(265,78%,47%)",
        "hsl(357,70%,61%)"
      ],
      "angle": 297,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "dawn-temple-12",
      "name": "Dawn Temple 12",
      "style": "grid",
      "stops": [
        "hsl(254,72%,20%)",
        "hsl(330,78%,48%)",
        "hsl(59,70%,62%)"
      ],
      "angle": 334,
      "dark": true,
      "category": "City"
    },
    {
      "id": "ember-bamboo-12",
      "name": "Ember Bamboo 12",
      "style": "bloom",
      "stops": [
        "hsl(301,72%,21%)",
        "hsl(35,78%,49%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 11,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "aurora-meadow-13",
      "name": "Aurora Meadow 13",
      "style": "gradient",
      "stops": [
        "hsl(348,72%,22%)",
        "hsl(100,78%,50%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 48,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "velvet-dunes-13",
      "name": "Velvet Dunes 13",
      "style": "mesh",
      "stops": [
        "hsl(35,72%,23%)",
        "hsl(75,78%,51%)",
        "hsl(245,70%,65%)"
      ],
      "angle": 85,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "solar-island-13",
      "name": "Solar Island 13",
      "style": "waves",
      "stops": [
        "hsl(82,72%,24%)",
        "hsl(140,78%,52%)",
        "hsl(202,70%,66%)"
      ],
      "angle": 122,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "lunar-reef-13",
      "name": "Lunar Reef 13",
      "style": "rings",
      "stops": [
        "hsl(129,72%,25%)",
        "hsl(205,78%,53%)",
        "hsl(264,70%,67%)"
      ],
      "angle": 159,
      "dark": false,
      "category": "City"
    },
    {
      "id": "coral-garden-13",
      "name": "Coral Garden 13",
      "style": "peaks",
      "stops": [
        "hsl(176,72%,26%)",
        "hsl(270,78%,54%)",
        "hsl(326,70%,68%)"
      ],
      "angle": 196,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "misty-market-13",
      "name": "Misty Market 13",
      "style": "aurora",
      "stops": [
        "hsl(223,72%,27%)",
        "hsl(335,78%,55%)",
        "hsl(28,70%,69%)"
      ],
      "angle": 233,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "golden-marble-13",
      "name": "Golden Marble 13",
      "style": "grid",
      "stops": [
        "hsl(270,72%,28%)",
        "hsl(310,78%,38%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 270,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "silent-canyon-13",
      "name": "Silent Canyon 13",
      "style": "bloom",
      "stops": [
        "hsl(317,72%,29%)",
        "hsl(15,78%,39%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 307,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "electric-glacier-13",
      "name": "Electric Glacier 13",
      "style": "gradient",
      "stops": [
        "hsl(4,72%,30%)",
        "hsl(80,78%,40%)",
        "hsl(214,70%,57%)"
      ],
      "angle": 344,
      "dark": true,
      "category": "City"
    },
    {
      "id": "amber-nebula-13",
      "name": "Amber Nebula 13",
      "style": "mesh",
      "stops": [
        "hsl(51,72%,31%)",
        "hsl(145,78%,41%)",
        "hsl(171,70%,58%)"
      ],
      "angle": 21,
      "dark": false,
      "category": "Space"
    },
    {
      "id": "jade-summit-13",
      "name": "Jade Summit 13",
      "style": "waves",
      "stops": [
        "hsl(98,72%,32%)",
        "hsl(210,78%,42%)",
        "hsl(233,70%,59%)"
      ],
      "angle": 58,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "scarlet-horizon-13",
      "name": "Scarlet Horizon 13",
      "style": "rings",
      "stops": [
        "hsl(145,72%,33%)",
        "hsl(185,78%,43%)",
        "hsl(295,70%,60%)"
      ],
      "angle": 95,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "indigo-lighthouse-13",
      "name": "Indigo Lighthouse 13",
      "style": "peaks",
      "stops": [
        "hsl(192,72%,34%)",
        "hsl(250,78%,44%)",
        "hsl(357,70%,61%)"
      ],
      "angle": 132,
      "dark": false,
      "category": "Abstract"
    },
    {
      "id": "pearl-sakura-13",
      "name": "Pearl Sakura 13",
      "style": "aurora",
      "stops": [
        "hsl(239,72%,35%)",
        "hsl(315,78%,45%)",
        "hsl(59,70%,62%)"
      ],
      "angle": 169,
      "dark": true,
      "category": "City"
    },
    {
      "id": "cedar-lagoon-13",
      "name": "Cedar Lagoon 13",
      "style": "grid",
      "stops": [
        "hsl(286,72%,36%)",
        "hsl(20,78%,46%)",
        "hsl(121,70%,63%)"
      ],
      "angle": 206,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "ocean-orchard-13",
      "name": "Ocean Orchard 13",
      "style": "bloom",
      "stops": [
        "hsl(333,72%,37%)",
        "hsl(85,78%,47%)",
        "hsl(183,70%,64%)"
      ],
      "angle": 243,
      "dark": false,
      "category": "Minimal"
    },
    {
      "id": "desert-monsoon-13",
      "name": "Desert Monsoon 13",
      "style": "gradient",
      "stops": [
        "hsl(20,72%,18%)",
        "hsl(60,78%,48%)",
        "hsl(140,70%,65%)"
      ],
      "angle": 280,
      "dark": true,
      "category": "Nature"
    },
    {
      "id": "forest-harbor-13",
      "name": "Forest Harbor 13",
      "style": "mesh",
      "stops": [
        "hsl(67,72%,19%)",
        "hsl(125,78%,49%)",
        "hsl(202,70%,66%)"
      ],
      "angle": 317,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "crystal-waterfall-13",
      "name": "Crystal Waterfall 13",
      "style": "waves",
      "stops": [
        "hsl(114,72%,20%)",
        "hsl(190,78%,50%)",
        "hsl(264,70%,67%)"
      ],
      "angle": 354,
      "dark": false,
      "category": "City"
    },
    {
      "id": "neon-valley-13",
      "name": "Neon Valley 13",
      "style": "rings",
      "stops": [
        "hsl(161,72%,21%)",
        "hsl(255,78%,51%)",
        "hsl(326,70%,68%)"
      ],
      "angle": 31,
      "dark": true,
      "category": "Space"
    },
    {
      "id": "pastel-tide-13",
      "name": "Pastel Tide 13",
      "style": "peaks",
      "stops": [
        "hsl(208,72%,22%)",
        "hsl(320,78%,52%)",
        "hsl(28,70%,69%)"
      ],
      "angle": 68,
      "dark": true,
      "category": "Minimal"
    },
    {
      "id": "midnight-summit-13",
      "name": "Midnight Summit 13",
      "style": "aurora",
      "stops": [
        "hsl(255,72%,23%)",
        "hsl(295,78%,53%)",
        "hsl(90,70%,55%)"
      ],
      "angle": 105,
      "dark": false,
      "category": "Nature"
    },
    {
      "id": "dawn-temple-13",
      "name": "Dawn Temple 13",
      "style": "grid",
      "stops": [
        "hsl(302,72%,24%)",
        "hsl(0,78%,54%)",
        "hsl(152,70%,56%)"
      ],
      "angle": 142,
      "dark": true,
      "category": "Abstract"
    },
    {
      "id": "ember-bamboo-13",
      "name": "Ember Bamboo 13",
      "style": "bloom",
      "stops": [
        "hsl(349,72%,25%)",
        "hsl(65,78%,55%)",
        "hsl(109,70%,57%)"
      ],
      "angle": 179,
      "dark": true,
      "category": "City"
    }
  ];
  Data.ACCENTS = [
    {
      "id": "ocean",
      "name": "Ocean",
      "value": "#0a84ff",
      "hue": 210,
      "light": "#409cff",
      "dark": "#0060df"
    },
    {
      "id": "sky",
      "name": "Sky",
      "value": "hsl(137,85%,55%)",
      "hue": 137,
      "light": "hsl(137,85%,68%)",
      "dark": "hsl(137,80%,42%)"
    },
    {
      "id": "teal",
      "name": "Teal",
      "value": "hsl(274,85%,55%)",
      "hue": 274,
      "light": "hsl(274,85%,68%)",
      "dark": "hsl(274,80%,42%)"
    },
    {
      "id": "mint",
      "name": "Mint",
      "value": "hsl(51,85%,55%)",
      "hue": 51,
      "light": "hsl(51,85%,68%)",
      "dark": "hsl(51,80%,42%)"
    },
    {
      "id": "forest",
      "name": "Forest",
      "value": "hsl(188,85%,55%)",
      "hue": 188,
      "light": "hsl(188,85%,68%)",
      "dark": "hsl(188,80%,42%)"
    },
    {
      "id": "lime",
      "name": "Lime",
      "value": "hsl(325,85%,55%)",
      "hue": 325,
      "light": "hsl(325,85%,68%)",
      "dark": "hsl(325,80%,42%)"
    },
    {
      "id": "gold",
      "name": "Gold",
      "value": "hsl(102,85%,55%)",
      "hue": 102,
      "light": "hsl(102,85%,68%)",
      "dark": "hsl(102,80%,42%)"
    },
    {
      "id": "amber",
      "name": "Amber",
      "value": "hsl(239,85%,55%)",
      "hue": 239,
      "light": "hsl(239,85%,68%)",
      "dark": "hsl(239,80%,42%)"
    },
    {
      "id": "orange",
      "name": "Orange",
      "value": "hsl(16,85%,55%)",
      "hue": 16,
      "light": "hsl(16,85%,68%)",
      "dark": "hsl(16,80%,42%)"
    },
    {
      "id": "coral",
      "name": "Coral",
      "value": "hsl(153,85%,55%)",
      "hue": 153,
      "light": "hsl(153,85%,68%)",
      "dark": "hsl(153,80%,42%)"
    },
    {
      "id": "rose",
      "name": "Rose",
      "value": "hsl(290,85%,55%)",
      "hue": 290,
      "light": "hsl(290,85%,68%)",
      "dark": "hsl(290,80%,42%)"
    },
    {
      "id": "magenta",
      "name": "Magenta",
      "value": "hsl(67,85%,55%)",
      "hue": 67,
      "light": "hsl(67,85%,68%)",
      "dark": "hsl(67,80%,42%)"
    },
    {
      "id": "purple",
      "name": "Purple",
      "value": "hsl(204,85%,55%)",
      "hue": 204,
      "light": "hsl(204,85%,68%)",
      "dark": "hsl(204,80%,42%)"
    },
    {
      "id": "violet",
      "name": "Violet",
      "value": "hsl(341,85%,55%)",
      "hue": 341,
      "light": "hsl(341,85%,68%)",
      "dark": "hsl(341,80%,42%)"
    },
    {
      "id": "indigo",
      "name": "Indigo",
      "value": "hsl(118,85%,55%)",
      "hue": 118,
      "light": "hsl(118,85%,68%)",
      "dark": "hsl(118,80%,42%)"
    },
    {
      "id": "slate",
      "name": "Slate",
      "value": "hsl(255,85%,55%)",
      "hue": 255,
      "light": "hsl(255,85%,68%)",
      "dark": "hsl(255,80%,42%)"
    },
    {
      "id": "crimson",
      "name": "Crimson",
      "value": "hsl(32,85%,55%)",
      "hue": 32,
      "light": "hsl(32,85%,68%)",
      "dark": "hsl(32,80%,42%)"
    },
    {
      "id": "peach",
      "name": "Peach",
      "value": "hsl(169,85%,55%)",
      "hue": 169,
      "light": "hsl(169,85%,68%)",
      "dark": "hsl(169,80%,42%)"
    },
    {
      "id": "aqua",
      "name": "Aqua",
      "value": "hsl(306,85%,55%)",
      "hue": 306,
      "light": "hsl(306,85%,68%)",
      "dark": "hsl(306,80%,42%)"
    },
    {
      "id": "emerald",
      "name": "Emerald",
      "value": "hsl(83,85%,55%)",
      "hue": 83,
      "light": "hsl(83,85%,68%)",
      "dark": "hsl(83,80%,42%)"
    },
    {
      "id": "sapphire",
      "name": "Sapphire",
      "value": "hsl(220,85%,55%)",
      "hue": 220,
      "light": "hsl(220,85%,68%)",
      "dark": "hsl(220,80%,42%)"
    },
    {
      "id": "ruby",
      "name": "Ruby",
      "value": "hsl(357,85%,55%)",
      "hue": 357,
      "light": "hsl(357,85%,68%)",
      "dark": "hsl(357,80%,42%)"
    },
    {
      "id": "bronze",
      "name": "Bronze",
      "value": "hsl(134,85%,55%)",
      "hue": 134,
      "light": "hsl(134,85%,68%)",
      "dark": "hsl(134,80%,42%)"
    },
    {
      "id": "copper",
      "name": "Copper",
      "value": "hsl(271,85%,55%)",
      "hue": 271,
      "light": "hsl(271,85%,68%)",
      "dark": "hsl(271,80%,42%)"
    },
    {
      "id": "lavender",
      "name": "Lavender",
      "value": "hsl(48,85%,55%)",
      "hue": 48,
      "light": "hsl(48,85%,68%)",
      "dark": "hsl(48,80%,42%)"
    },
    {
      "id": "turquoise",
      "name": "Turquoise",
      "value": "hsl(185,85%,55%)",
      "hue": 185,
      "light": "hsl(185,85%,68%)",
      "dark": "hsl(185,80%,42%)"
    },
    {
      "id": "olive",
      "name": "Olive",
      "value": "hsl(322,85%,55%)",
      "hue": 322,
      "light": "hsl(322,85%,68%)",
      "dark": "hsl(322,80%,42%)"
    },
    {
      "id": "navy",
      "name": "Navy",
      "value": "hsl(99,85%,55%)",
      "hue": 99,
      "light": "hsl(99,85%,68%)",
      "dark": "hsl(99,80%,42%)"
    },
    {
      "id": "burgundy",
      "name": "Burgundy",
      "value": "hsl(236,85%,55%)",
      "hue": 236,
      "light": "hsl(236,85%,68%)",
      "dark": "hsl(236,80%,42%)"
    },
    {
      "id": "charcoal",
      "name": "Charcoal",
      "value": "hsl(13,85%,55%)",
      "hue": 13,
      "light": "hsl(13,85%,68%)",
      "dark": "hsl(13,80%,42%)"
    },
    {
      "id": "sand",
      "name": "Sand",
      "value": "hsl(150,85%,55%)",
      "hue": 150,
      "light": "hsl(150,85%,68%)",
      "dark": "hsl(150,80%,42%)"
    },
    {
      "id": "ice",
      "name": "Ice",
      "value": "hsl(287,85%,55%)",
      "hue": 287,
      "light": "hsl(287,85%,68%)",
      "dark": "hsl(287,80%,42%)"
    },
    {
      "id": "flame",
      "name": "Flame",
      "value": "hsl(64,85%,55%)",
      "hue": 64,
      "light": "hsl(64,85%,68%)",
      "dark": "hsl(64,80%,42%)"
    },
    {
      "id": "berry",
      "name": "Berry",
      "value": "hsl(201,85%,55%)",
      "hue": 201,
      "light": "hsl(201,85%,68%)",
      "dark": "hsl(201,80%,42%)"
    },
    {
      "id": "moss",
      "name": "Moss",
      "value": "hsl(338,85%,55%)",
      "hue": 338,
      "light": "hsl(338,85%,68%)",
      "dark": "hsl(338,80%,42%)"
    },
    {
      "id": "denim",
      "name": "Denim",
      "value": "hsl(115,85%,55%)",
      "hue": 115,
      "light": "hsl(115,85%,68%)",
      "dark": "hsl(115,80%,42%)"
    },
    {
      "id": "plum",
      "name": "Plum",
      "value": "hsl(252,85%,55%)",
      "hue": 252,
      "light": "hsl(252,85%,68%)",
      "dark": "hsl(252,80%,42%)"
    },
    {
      "id": "honey",
      "name": "Honey",
      "value": "hsl(29,85%,55%)",
      "hue": 29,
      "light": "hsl(29,85%,68%)",
      "dark": "hsl(29,80%,42%)"
    },
    {
      "id": "clay",
      "name": "Clay",
      "value": "hsl(166,85%,55%)",
      "hue": 166,
      "light": "hsl(166,85%,68%)",
      "dark": "hsl(166,80%,42%)"
    },
    {
      "id": "fern",
      "name": "Fern",
      "value": "hsl(303,85%,55%)",
      "hue": 303,
      "light": "hsl(303,85%,68%)",
      "dark": "hsl(303,80%,42%)"
    },
    {
      "id": "storm",
      "name": "Storm",
      "value": "hsl(80,85%,55%)",
      "hue": 80,
      "light": "hsl(80,85%,68%)",
      "dark": "hsl(80,80%,42%)"
    },
    {
      "id": "blush",
      "name": "Blush",
      "value": "hsl(217,85%,55%)",
      "hue": 217,
      "light": "hsl(217,85%,68%)",
      "dark": "hsl(217,80%,42%)"
    },
    {
      "id": "cobalt",
      "name": "Cobalt",
      "value": "hsl(354,85%,55%)",
      "hue": 354,
      "light": "hsl(354,85%,68%)",
      "dark": "hsl(354,80%,42%)"
    },
    {
      "id": "juniper",
      "name": "Juniper",
      "value": "hsl(131,85%,55%)",
      "hue": 131,
      "light": "hsl(131,85%,68%)",
      "dark": "hsl(131,80%,42%)"
    },
    {
      "id": "marigold",
      "name": "Marigold",
      "value": "hsl(268,85%,55%)",
      "hue": 268,
      "light": "hsl(268,85%,68%)",
      "dark": "hsl(268,80%,42%)"
    },
    {
      "id": "orchid",
      "name": "Orchid",
      "value": "hsl(45,85%,55%)",
      "hue": 45,
      "light": "hsl(45,85%,68%)",
      "dark": "hsl(45,80%,42%)"
    },
    {
      "id": "pewter",
      "name": "Pewter",
      "value": "hsl(182,85%,55%)",
      "hue": 182,
      "light": "hsl(182,85%,68%)",
      "dark": "hsl(182,80%,42%)"
    },
    {
      "id": "willow",
      "name": "Willow",
      "value": "hsl(319,85%,55%)",
      "hue": 319,
      "light": "hsl(319,85%,68%)",
      "dark": "hsl(319,80%,42%)"
    }
  ];
  Data.COLORS = [
    {
      "name": "Red 50",
      "family": "Red",
      "shade": "50",
      "value": "hsl(0,95%,90%)",
      "hue": 0
    },
    {
      "name": "Red 100",
      "family": "Red",
      "shade": "100",
      "value": "hsl(0,90%,82%)",
      "hue": 0
    },
    {
      "name": "Red 200",
      "family": "Red",
      "shade": "200",
      "value": "hsl(0,85%,72%)",
      "hue": 0
    },
    {
      "name": "Red 300",
      "family": "Red",
      "shade": "300",
      "value": "hsl(0,80%,62%)",
      "hue": 0
    },
    {
      "name": "Red 400",
      "family": "Red",
      "shade": "400",
      "value": "hsl(0,75%,54%)",
      "hue": 0
    },
    {
      "name": "Red 500",
      "family": "Red",
      "shade": "500",
      "value": "hsl(0,72%,46%)",
      "hue": 0
    },
    {
      "name": "Red 600",
      "family": "Red",
      "shade": "600",
      "value": "hsl(0,70%,38%)",
      "hue": 0
    },
    {
      "name": "Red 700",
      "family": "Red",
      "shade": "700",
      "value": "hsl(0,65%,30%)",
      "hue": 0
    },
    {
      "name": "Red 800",
      "family": "Red",
      "shade": "800",
      "value": "hsl(0,60%,22%)",
      "hue": 0
    },
    {
      "name": "Red 900",
      "family": "Red",
      "shade": "900",
      "value": "hsl(0,55%,15%)",
      "hue": 0
    },
    {
      "name": "Red A100",
      "family": "Red",
      "shade": "A100",
      "value": "hsl(0,100%,70%)",
      "hue": 0
    },
    {
      "name": "Red A400",
      "family": "Red",
      "shade": "A400",
      "value": "hsl(0,100%,55%)",
      "hue": 0
    },
    {
      "name": "Orange 50",
      "family": "Orange",
      "shade": "50",
      "value": "hsl(30,95%,90%)",
      "hue": 30
    },
    {
      "name": "Orange 100",
      "family": "Orange",
      "shade": "100",
      "value": "hsl(30,90%,82%)",
      "hue": 30
    },
    {
      "name": "Orange 200",
      "family": "Orange",
      "shade": "200",
      "value": "hsl(30,85%,72%)",
      "hue": 30
    },
    {
      "name": "Orange 300",
      "family": "Orange",
      "shade": "300",
      "value": "hsl(30,80%,62%)",
      "hue": 30
    },
    {
      "name": "Orange 400",
      "family": "Orange",
      "shade": "400",
      "value": "hsl(30,75%,54%)",
      "hue": 30
    },
    {
      "name": "Orange 500",
      "family": "Orange",
      "shade": "500",
      "value": "hsl(30,72%,46%)",
      "hue": 30
    },
    {
      "name": "Orange 600",
      "family": "Orange",
      "shade": "600",
      "value": "hsl(30,70%,38%)",
      "hue": 30
    },
    {
      "name": "Orange 700",
      "family": "Orange",
      "shade": "700",
      "value": "hsl(30,65%,30%)",
      "hue": 30
    },
    {
      "name": "Orange 800",
      "family": "Orange",
      "shade": "800",
      "value": "hsl(30,60%,22%)",
      "hue": 30
    },
    {
      "name": "Orange 900",
      "family": "Orange",
      "shade": "900",
      "value": "hsl(30,55%,15%)",
      "hue": 30
    },
    {
      "name": "Orange A100",
      "family": "Orange",
      "shade": "A100",
      "value": "hsl(30,100%,70%)",
      "hue": 30
    },
    {
      "name": "Orange A400",
      "family": "Orange",
      "shade": "A400",
      "value": "hsl(30,100%,55%)",
      "hue": 30
    },
    {
      "name": "Amber 50",
      "family": "Amber",
      "shade": "50",
      "value": "hsl(45,95%,90%)",
      "hue": 45
    },
    {
      "name": "Amber 100",
      "family": "Amber",
      "shade": "100",
      "value": "hsl(45,90%,82%)",
      "hue": 45
    },
    {
      "name": "Amber 200",
      "family": "Amber",
      "shade": "200",
      "value": "hsl(45,85%,72%)",
      "hue": 45
    },
    {
      "name": "Amber 300",
      "family": "Amber",
      "shade": "300",
      "value": "hsl(45,80%,62%)",
      "hue": 45
    },
    {
      "name": "Amber 400",
      "family": "Amber",
      "shade": "400",
      "value": "hsl(45,75%,54%)",
      "hue": 45
    },
    {
      "name": "Amber 500",
      "family": "Amber",
      "shade": "500",
      "value": "hsl(45,72%,46%)",
      "hue": 45
    },
    {
      "name": "Amber 600",
      "family": "Amber",
      "shade": "600",
      "value": "hsl(45,70%,38%)",
      "hue": 45
    },
    {
      "name": "Amber 700",
      "family": "Amber",
      "shade": "700",
      "value": "hsl(45,65%,30%)",
      "hue": 45
    },
    {
      "name": "Amber 800",
      "family": "Amber",
      "shade": "800",
      "value": "hsl(45,60%,22%)",
      "hue": 45
    },
    {
      "name": "Amber 900",
      "family": "Amber",
      "shade": "900",
      "value": "hsl(45,55%,15%)",
      "hue": 45
    },
    {
      "name": "Amber A100",
      "family": "Amber",
      "shade": "A100",
      "value": "hsl(45,100%,70%)",
      "hue": 45
    },
    {
      "name": "Amber A400",
      "family": "Amber",
      "shade": "A400",
      "value": "hsl(45,100%,55%)",
      "hue": 45
    },
    {
      "name": "Yellow 50",
      "family": "Yellow",
      "shade": "50",
      "value": "hsl(60,95%,90%)",
      "hue": 60
    },
    {
      "name": "Yellow 100",
      "family": "Yellow",
      "shade": "100",
      "value": "hsl(60,90%,82%)",
      "hue": 60
    },
    {
      "name": "Yellow 200",
      "family": "Yellow",
      "shade": "200",
      "value": "hsl(60,85%,72%)",
      "hue": 60
    },
    {
      "name": "Yellow 300",
      "family": "Yellow",
      "shade": "300",
      "value": "hsl(60,80%,62%)",
      "hue": 60
    },
    {
      "name": "Yellow 400",
      "family": "Yellow",
      "shade": "400",
      "value": "hsl(60,75%,54%)",
      "hue": 60
    },
    {
      "name": "Yellow 500",
      "family": "Yellow",
      "shade": "500",
      "value": "hsl(60,72%,46%)",
      "hue": 60
    },
    {
      "name": "Yellow 600",
      "family": "Yellow",
      "shade": "600",
      "value": "hsl(60,70%,38%)",
      "hue": 60
    },
    {
      "name": "Yellow 700",
      "family": "Yellow",
      "shade": "700",
      "value": "hsl(60,65%,30%)",
      "hue": 60
    },
    {
      "name": "Yellow 800",
      "family": "Yellow",
      "shade": "800",
      "value": "hsl(60,60%,22%)",
      "hue": 60
    },
    {
      "name": "Yellow 900",
      "family": "Yellow",
      "shade": "900",
      "value": "hsl(60,55%,15%)",
      "hue": 60
    },
    {
      "name": "Yellow A100",
      "family": "Yellow",
      "shade": "A100",
      "value": "hsl(60,100%,70%)",
      "hue": 60
    },
    {
      "name": "Yellow A400",
      "family": "Yellow",
      "shade": "A400",
      "value": "hsl(60,100%,55%)",
      "hue": 60
    },
    {
      "name": "Lime 50",
      "family": "Lime",
      "shade": "50",
      "value": "hsl(90,95%,90%)",
      "hue": 90
    },
    {
      "name": "Lime 100",
      "family": "Lime",
      "shade": "100",
      "value": "hsl(90,90%,82%)",
      "hue": 90
    },
    {
      "name": "Lime 200",
      "family": "Lime",
      "shade": "200",
      "value": "hsl(90,85%,72%)",
      "hue": 90
    },
    {
      "name": "Lime 300",
      "family": "Lime",
      "shade": "300",
      "value": "hsl(90,80%,62%)",
      "hue": 90
    },
    {
      "name": "Lime 400",
      "family": "Lime",
      "shade": "400",
      "value": "hsl(90,75%,54%)",
      "hue": 90
    },
    {
      "name": "Lime 500",
      "family": "Lime",
      "shade": "500",
      "value": "hsl(90,72%,46%)",
      "hue": 90
    },
    {
      "name": "Lime 600",
      "family": "Lime",
      "shade": "600",
      "value": "hsl(90,70%,38%)",
      "hue": 90
    },
    {
      "name": "Lime 700",
      "family": "Lime",
      "shade": "700",
      "value": "hsl(90,65%,30%)",
      "hue": 90
    },
    {
      "name": "Lime 800",
      "family": "Lime",
      "shade": "800",
      "value": "hsl(90,60%,22%)",
      "hue": 90
    },
    {
      "name": "Lime 900",
      "family": "Lime",
      "shade": "900",
      "value": "hsl(90,55%,15%)",
      "hue": 90
    },
    {
      "name": "Lime A100",
      "family": "Lime",
      "shade": "A100",
      "value": "hsl(90,100%,70%)",
      "hue": 90
    },
    {
      "name": "Lime A400",
      "family": "Lime",
      "shade": "A400",
      "value": "hsl(90,100%,55%)",
      "hue": 90
    },
    {
      "name": "Green 50",
      "family": "Green",
      "shade": "50",
      "value": "hsl(130,95%,90%)",
      "hue": 130
    },
    {
      "name": "Green 100",
      "family": "Green",
      "shade": "100",
      "value": "hsl(130,90%,82%)",
      "hue": 130
    },
    {
      "name": "Green 200",
      "family": "Green",
      "shade": "200",
      "value": "hsl(130,85%,72%)",
      "hue": 130
    },
    {
      "name": "Green 300",
      "family": "Green",
      "shade": "300",
      "value": "hsl(130,80%,62%)",
      "hue": 130
    },
    {
      "name": "Green 400",
      "family": "Green",
      "shade": "400",
      "value": "hsl(130,75%,54%)",
      "hue": 130
    },
    {
      "name": "Green 500",
      "family": "Green",
      "shade": "500",
      "value": "hsl(130,72%,46%)",
      "hue": 130
    },
    {
      "name": "Green 600",
      "family": "Green",
      "shade": "600",
      "value": "hsl(130,70%,38%)",
      "hue": 130
    },
    {
      "name": "Green 700",
      "family": "Green",
      "shade": "700",
      "value": "hsl(130,65%,30%)",
      "hue": 130
    },
    {
      "name": "Green 800",
      "family": "Green",
      "shade": "800",
      "value": "hsl(130,60%,22%)",
      "hue": 130
    },
    {
      "name": "Green 900",
      "family": "Green",
      "shade": "900",
      "value": "hsl(130,55%,15%)",
      "hue": 130
    },
    {
      "name": "Green A100",
      "family": "Green",
      "shade": "A100",
      "value": "hsl(130,100%,70%)",
      "hue": 130
    },
    {
      "name": "Green A400",
      "family": "Green",
      "shade": "A400",
      "value": "hsl(130,100%,55%)",
      "hue": 130
    },
    {
      "name": "Teal 50",
      "family": "Teal",
      "shade": "50",
      "value": "hsl(170,95%,90%)",
      "hue": 170
    },
    {
      "name": "Teal 100",
      "family": "Teal",
      "shade": "100",
      "value": "hsl(170,90%,82%)",
      "hue": 170
    },
    {
      "name": "Teal 200",
      "family": "Teal",
      "shade": "200",
      "value": "hsl(170,85%,72%)",
      "hue": 170
    },
    {
      "name": "Teal 300",
      "family": "Teal",
      "shade": "300",
      "value": "hsl(170,80%,62%)",
      "hue": 170
    },
    {
      "name": "Teal 400",
      "family": "Teal",
      "shade": "400",
      "value": "hsl(170,75%,54%)",
      "hue": 170
    },
    {
      "name": "Teal 500",
      "family": "Teal",
      "shade": "500",
      "value": "hsl(170,72%,46%)",
      "hue": 170
    },
    {
      "name": "Teal 600",
      "family": "Teal",
      "shade": "600",
      "value": "hsl(170,70%,38%)",
      "hue": 170
    },
    {
      "name": "Teal 700",
      "family": "Teal",
      "shade": "700",
      "value": "hsl(170,65%,30%)",
      "hue": 170
    },
    {
      "name": "Teal 800",
      "family": "Teal",
      "shade": "800",
      "value": "hsl(170,60%,22%)",
      "hue": 170
    },
    {
      "name": "Teal 900",
      "family": "Teal",
      "shade": "900",
      "value": "hsl(170,55%,15%)",
      "hue": 170
    },
    {
      "name": "Teal A100",
      "family": "Teal",
      "shade": "A100",
      "value": "hsl(170,100%,70%)",
      "hue": 170
    },
    {
      "name": "Teal A400",
      "family": "Teal",
      "shade": "A400",
      "value": "hsl(170,100%,55%)",
      "hue": 170
    },
    {
      "name": "Cyan 50",
      "family": "Cyan",
      "shade": "50",
      "value": "hsl(190,95%,90%)",
      "hue": 190
    },
    {
      "name": "Cyan 100",
      "family": "Cyan",
      "shade": "100",
      "value": "hsl(190,90%,82%)",
      "hue": 190
    },
    {
      "name": "Cyan 200",
      "family": "Cyan",
      "shade": "200",
      "value": "hsl(190,85%,72%)",
      "hue": 190
    },
    {
      "name": "Cyan 300",
      "family": "Cyan",
      "shade": "300",
      "value": "hsl(190,80%,62%)",
      "hue": 190
    },
    {
      "name": "Cyan 400",
      "family": "Cyan",
      "shade": "400",
      "value": "hsl(190,75%,54%)",
      "hue": 190
    },
    {
      "name": "Cyan 500",
      "family": "Cyan",
      "shade": "500",
      "value": "hsl(190,72%,46%)",
      "hue": 190
    },
    {
      "name": "Cyan 600",
      "family": "Cyan",
      "shade": "600",
      "value": "hsl(190,70%,38%)",
      "hue": 190
    },
    {
      "name": "Cyan 700",
      "family": "Cyan",
      "shade": "700",
      "value": "hsl(190,65%,30%)",
      "hue": 190
    },
    {
      "name": "Cyan 800",
      "family": "Cyan",
      "shade": "800",
      "value": "hsl(190,60%,22%)",
      "hue": 190
    },
    {
      "name": "Cyan 900",
      "family": "Cyan",
      "shade": "900",
      "value": "hsl(190,55%,15%)",
      "hue": 190
    },
    {
      "name": "Cyan A100",
      "family": "Cyan",
      "shade": "A100",
      "value": "hsl(190,100%,70%)",
      "hue": 190
    },
    {
      "name": "Cyan A400",
      "family": "Cyan",
      "shade": "A400",
      "value": "hsl(190,100%,55%)",
      "hue": 190
    },
    {
      "name": "Blue 50",
      "family": "Blue",
      "shade": "50",
      "value": "hsl(215,95%,90%)",
      "hue": 215
    },
    {
      "name": "Blue 100",
      "family": "Blue",
      "shade": "100",
      "value": "hsl(215,90%,82%)",
      "hue": 215
    },
    {
      "name": "Blue 200",
      "family": "Blue",
      "shade": "200",
      "value": "hsl(215,85%,72%)",
      "hue": 215
    },
    {
      "name": "Blue 300",
      "family": "Blue",
      "shade": "300",
      "value": "hsl(215,80%,62%)",
      "hue": 215
    },
    {
      "name": "Blue 400",
      "family": "Blue",
      "shade": "400",
      "value": "hsl(215,75%,54%)",
      "hue": 215
    },
    {
      "name": "Blue 500",
      "family": "Blue",
      "shade": "500",
      "value": "hsl(215,72%,46%)",
      "hue": 215
    },
    {
      "name": "Blue 600",
      "family": "Blue",
      "shade": "600",
      "value": "hsl(215,70%,38%)",
      "hue": 215
    },
    {
      "name": "Blue 700",
      "family": "Blue",
      "shade": "700",
      "value": "hsl(215,65%,30%)",
      "hue": 215
    },
    {
      "name": "Blue 800",
      "family": "Blue",
      "shade": "800",
      "value": "hsl(215,60%,22%)",
      "hue": 215
    },
    {
      "name": "Blue 900",
      "family": "Blue",
      "shade": "900",
      "value": "hsl(215,55%,15%)",
      "hue": 215
    },
    {
      "name": "Blue A100",
      "family": "Blue",
      "shade": "A100",
      "value": "hsl(215,100%,70%)",
      "hue": 215
    },
    {
      "name": "Blue A400",
      "family": "Blue",
      "shade": "A400",
      "value": "hsl(215,100%,55%)",
      "hue": 215
    },
    {
      "name": "Indigo 50",
      "family": "Indigo",
      "shade": "50",
      "value": "hsl(245,95%,90%)",
      "hue": 245
    },
    {
      "name": "Indigo 100",
      "family": "Indigo",
      "shade": "100",
      "value": "hsl(245,90%,82%)",
      "hue": 245
    },
    {
      "name": "Indigo 200",
      "family": "Indigo",
      "shade": "200",
      "value": "hsl(245,85%,72%)",
      "hue": 245
    },
    {
      "name": "Indigo 300",
      "family": "Indigo",
      "shade": "300",
      "value": "hsl(245,80%,62%)",
      "hue": 245
    },
    {
      "name": "Indigo 400",
      "family": "Indigo",
      "shade": "400",
      "value": "hsl(245,75%,54%)",
      "hue": 245
    },
    {
      "name": "Indigo 500",
      "family": "Indigo",
      "shade": "500",
      "value": "hsl(245,72%,46%)",
      "hue": 245
    },
    {
      "name": "Indigo 600",
      "family": "Indigo",
      "shade": "600",
      "value": "hsl(245,70%,38%)",
      "hue": 245
    },
    {
      "name": "Indigo 700",
      "family": "Indigo",
      "shade": "700",
      "value": "hsl(245,65%,30%)",
      "hue": 245
    },
    {
      "name": "Indigo 800",
      "family": "Indigo",
      "shade": "800",
      "value": "hsl(245,60%,22%)",
      "hue": 245
    },
    {
      "name": "Indigo 900",
      "family": "Indigo",
      "shade": "900",
      "value": "hsl(245,55%,15%)",
      "hue": 245
    },
    {
      "name": "Indigo A100",
      "family": "Indigo",
      "shade": "A100",
      "value": "hsl(245,100%,70%)",
      "hue": 245
    },
    {
      "name": "Indigo A400",
      "family": "Indigo",
      "shade": "A400",
      "value": "hsl(245,100%,55%)",
      "hue": 245
    },
    {
      "name": "Purple 50",
      "family": "Purple",
      "shade": "50",
      "value": "hsl(275,95%,90%)",
      "hue": 275
    },
    {
      "name": "Purple 100",
      "family": "Purple",
      "shade": "100",
      "value": "hsl(275,90%,82%)",
      "hue": 275
    },
    {
      "name": "Purple 200",
      "family": "Purple",
      "shade": "200",
      "value": "hsl(275,85%,72%)",
      "hue": 275
    },
    {
      "name": "Purple 300",
      "family": "Purple",
      "shade": "300",
      "value": "hsl(275,80%,62%)",
      "hue": 275
    },
    {
      "name": "Purple 400",
      "family": "Purple",
      "shade": "400",
      "value": "hsl(275,75%,54%)",
      "hue": 275
    },
    {
      "name": "Purple 500",
      "family": "Purple",
      "shade": "500",
      "value": "hsl(275,72%,46%)",
      "hue": 275
    },
    {
      "name": "Purple 600",
      "family": "Purple",
      "shade": "600",
      "value": "hsl(275,70%,38%)",
      "hue": 275
    },
    {
      "name": "Purple 700",
      "family": "Purple",
      "shade": "700",
      "value": "hsl(275,65%,30%)",
      "hue": 275
    },
    {
      "name": "Purple 800",
      "family": "Purple",
      "shade": "800",
      "value": "hsl(275,60%,22%)",
      "hue": 275
    },
    {
      "name": "Purple 900",
      "family": "Purple",
      "shade": "900",
      "value": "hsl(275,55%,15%)",
      "hue": 275
    },
    {
      "name": "Purple A100",
      "family": "Purple",
      "shade": "A100",
      "value": "hsl(275,100%,70%)",
      "hue": 275
    },
    {
      "name": "Purple A400",
      "family": "Purple",
      "shade": "A400",
      "value": "hsl(275,100%,55%)",
      "hue": 275
    },
    {
      "name": "Magenta 50",
      "family": "Magenta",
      "shade": "50",
      "value": "hsl(315,95%,90%)",
      "hue": 315
    },
    {
      "name": "Magenta 100",
      "family": "Magenta",
      "shade": "100",
      "value": "hsl(315,90%,82%)",
      "hue": 315
    },
    {
      "name": "Magenta 200",
      "family": "Magenta",
      "shade": "200",
      "value": "hsl(315,85%,72%)",
      "hue": 315
    },
    {
      "name": "Magenta 300",
      "family": "Magenta",
      "shade": "300",
      "value": "hsl(315,80%,62%)",
      "hue": 315
    },
    {
      "name": "Magenta 400",
      "family": "Magenta",
      "shade": "400",
      "value": "hsl(315,75%,54%)",
      "hue": 315
    },
    {
      "name": "Magenta 500",
      "family": "Magenta",
      "shade": "500",
      "value": "hsl(315,72%,46%)",
      "hue": 315
    },
    {
      "name": "Magenta 600",
      "family": "Magenta",
      "shade": "600",
      "value": "hsl(315,70%,38%)",
      "hue": 315
    },
    {
      "name": "Magenta 700",
      "family": "Magenta",
      "shade": "700",
      "value": "hsl(315,65%,30%)",
      "hue": 315
    },
    {
      "name": "Magenta 800",
      "family": "Magenta",
      "shade": "800",
      "value": "hsl(315,60%,22%)",
      "hue": 315
    },
    {
      "name": "Magenta 900",
      "family": "Magenta",
      "shade": "900",
      "value": "hsl(315,55%,15%)",
      "hue": 315
    },
    {
      "name": "Magenta A100",
      "family": "Magenta",
      "shade": "A100",
      "value": "hsl(315,100%,70%)",
      "hue": 315
    },
    {
      "name": "Magenta A400",
      "family": "Magenta",
      "shade": "A400",
      "value": "hsl(315,100%,55%)",
      "hue": 315
    },
    {
      "name": "Pink 50",
      "family": "Pink",
      "shade": "50",
      "value": "hsl(335,95%,90%)",
      "hue": 335
    },
    {
      "name": "Pink 100",
      "family": "Pink",
      "shade": "100",
      "value": "hsl(335,90%,82%)",
      "hue": 335
    },
    {
      "name": "Pink 200",
      "family": "Pink",
      "shade": "200",
      "value": "hsl(335,85%,72%)",
      "hue": 335
    },
    {
      "name": "Pink 300",
      "family": "Pink",
      "shade": "300",
      "value": "hsl(335,80%,62%)",
      "hue": 335
    },
    {
      "name": "Pink 400",
      "family": "Pink",
      "shade": "400",
      "value": "hsl(335,75%,54%)",
      "hue": 335
    },
    {
      "name": "Pink 500",
      "family": "Pink",
      "shade": "500",
      "value": "hsl(335,72%,46%)",
      "hue": 335
    },
    {
      "name": "Pink 600",
      "family": "Pink",
      "shade": "600",
      "value": "hsl(335,70%,38%)",
      "hue": 335
    },
    {
      "name": "Pink 700",
      "family": "Pink",
      "shade": "700",
      "value": "hsl(335,65%,30%)",
      "hue": 335
    },
    {
      "name": "Pink 800",
      "family": "Pink",
      "shade": "800",
      "value": "hsl(335,60%,22%)",
      "hue": 335
    },
    {
      "name": "Pink 900",
      "family": "Pink",
      "shade": "900",
      "value": "hsl(335,55%,15%)",
      "hue": 335
    },
    {
      "name": "Pink A100",
      "family": "Pink",
      "shade": "A100",
      "value": "hsl(335,100%,70%)",
      "hue": 335
    },
    {
      "name": "Pink A400",
      "family": "Pink",
      "shade": "A400",
      "value": "hsl(335,100%,55%)",
      "hue": 335
    },
    {
      "name": "Brown 50",
      "family": "Brown",
      "shade": "50",
      "value": "hsl(25,95%,90%)",
      "hue": 25
    },
    {
      "name": "Brown 100",
      "family": "Brown",
      "shade": "100",
      "value": "hsl(25,90%,82%)",
      "hue": 25
    },
    {
      "name": "Brown 200",
      "family": "Brown",
      "shade": "200",
      "value": "hsl(25,85%,72%)",
      "hue": 25
    },
    {
      "name": "Brown 300",
      "family": "Brown",
      "shade": "300",
      "value": "hsl(25,80%,62%)",
      "hue": 25
    },
    {
      "name": "Brown 400",
      "family": "Brown",
      "shade": "400",
      "value": "hsl(25,75%,54%)",
      "hue": 25
    },
    {
      "name": "Brown 500",
      "family": "Brown",
      "shade": "500",
      "value": "hsl(25,72%,46%)",
      "hue": 25
    },
    {
      "name": "Brown 600",
      "family": "Brown",
      "shade": "600",
      "value": "hsl(25,70%,38%)",
      "hue": 25
    },
    {
      "name": "Brown 700",
      "family": "Brown",
      "shade": "700",
      "value": "hsl(25,65%,30%)",
      "hue": 25
    },
    {
      "name": "Brown 800",
      "family": "Brown",
      "shade": "800",
      "value": "hsl(25,60%,22%)",
      "hue": 25
    },
    {
      "name": "Brown 900",
      "family": "Brown",
      "shade": "900",
      "value": "hsl(25,55%,15%)",
      "hue": 25
    },
    {
      "name": "Brown A100",
      "family": "Brown",
      "shade": "A100",
      "value": "hsl(25,100%,70%)",
      "hue": 25
    },
    {
      "name": "Brown A400",
      "family": "Brown",
      "shade": "A400",
      "value": "hsl(25,100%,55%)",
      "hue": 25
    },
    {
      "name": "Gray 50",
      "family": "Gray",
      "shade": "50",
      "value": "hsl(220,12%,90%)",
      "hue": 220
    },
    {
      "name": "Gray 100",
      "family": "Gray",
      "shade": "100",
      "value": "hsl(220,12%,82%)",
      "hue": 220
    },
    {
      "name": "Gray 200",
      "family": "Gray",
      "shade": "200",
      "value": "hsl(220,12%,72%)",
      "hue": 220
    },
    {
      "name": "Gray 300",
      "family": "Gray",
      "shade": "300",
      "value": "hsl(220,12%,62%)",
      "hue": 220
    },
    {
      "name": "Gray 400",
      "family": "Gray",
      "shade": "400",
      "value": "hsl(220,12%,54%)",
      "hue": 220
    },
    {
      "name": "Gray 500",
      "family": "Gray",
      "shade": "500",
      "value": "hsl(220,12%,46%)",
      "hue": 220
    },
    {
      "name": "Gray 600",
      "family": "Gray",
      "shade": "600",
      "value": "hsl(220,12%,38%)",
      "hue": 220
    },
    {
      "name": "Gray 700",
      "family": "Gray",
      "shade": "700",
      "value": "hsl(220,12%,30%)",
      "hue": 220
    },
    {
      "name": "Gray 800",
      "family": "Gray",
      "shade": "800",
      "value": "hsl(220,12%,22%)",
      "hue": 220
    },
    {
      "name": "Gray 900",
      "family": "Gray",
      "shade": "900",
      "value": "hsl(220,12%,15%)",
      "hue": 220
    },
    {
      "name": "Gray A100",
      "family": "Gray",
      "shade": "A100",
      "value": "hsl(220,12%,70%)",
      "hue": 220
    },
    {
      "name": "Gray A400",
      "family": "Gray",
      "shade": "A400",
      "value": "hsl(220,12%,55%)",
      "hue": 220
    },
    {
      "name": "Slate 50",
      "family": "Slate",
      "shade": "50",
      "value": "hsl(210,12%,90%)",
      "hue": 210
    },
    {
      "name": "Slate 100",
      "family": "Slate",
      "shade": "100",
      "value": "hsl(210,12%,82%)",
      "hue": 210
    },
    {
      "name": "Slate 200",
      "family": "Slate",
      "shade": "200",
      "value": "hsl(210,12%,72%)",
      "hue": 210
    },
    {
      "name": "Slate 300",
      "family": "Slate",
      "shade": "300",
      "value": "hsl(210,12%,62%)",
      "hue": 210
    },
    {
      "name": "Slate 400",
      "family": "Slate",
      "shade": "400",
      "value": "hsl(210,12%,54%)",
      "hue": 210
    },
    {
      "name": "Slate 500",
      "family": "Slate",
      "shade": "500",
      "value": "hsl(210,12%,46%)",
      "hue": 210
    },
    {
      "name": "Slate 600",
      "family": "Slate",
      "shade": "600",
      "value": "hsl(210,12%,38%)",
      "hue": 210
    },
    {
      "name": "Slate 700",
      "family": "Slate",
      "shade": "700",
      "value": "hsl(210,12%,30%)",
      "hue": 210
    },
    {
      "name": "Slate 800",
      "family": "Slate",
      "shade": "800",
      "value": "hsl(210,12%,22%)",
      "hue": 210
    },
    {
      "name": "Slate 900",
      "family": "Slate",
      "shade": "900",
      "value": "hsl(210,12%,15%)",
      "hue": 210
    },
    {
      "name": "Slate A100",
      "family": "Slate",
      "shade": "A100",
      "value": "hsl(210,12%,70%)",
      "hue": 210
    },
    {
      "name": "Slate A400",
      "family": "Slate",
      "shade": "A400",
      "value": "hsl(210,12%,55%)",
      "hue": 210
    }
  ];
  Data.SETTINGS_SCHEMA = [
    {
      "key": "brightness",
      "label": "亮度",
      "type": "range",
      "category": "Display & Brightness",
      "help": "調整螢幕亮度，控制中心滑桿同步",
      "default": 0.92,
      "min": 0.25,
      "max": 1.0,
      "step": 0.01
    },
    {
      "key": "autoBrightness",
      "label": "自動亮度",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "依環境光模擬自動調整",
      "default": true
    },
    {
      "key": "nightShift",
      "label": "夜覽",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "晚間降低藍光（示意濾鏡）",
      "default": false
    },
    {
      "key": "trueTone",
      "label": "原彩顯示",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "依環境色溫調整白平衡（示意）",
      "default": true
    },
    {
      "key": "theme",
      "label": "外觀模式",
      "type": "segment",
      "category": "Display & Brightness",
      "help": "深色或淺色介面",
      "default": "dark",
      "options": [
        "dark",
        "light"
      ]
    },
    {
      "key": "textSize",
      "label": "文字大小",
      "type": "range",
      "category": "Display & Brightness",
      "help": "全域字體縮放",
      "default": 1.0,
      "min": 0.85,
      "max": 1.3,
      "step": 0.05
    },
    {
      "key": "boldText",
      "label": "粗體文字",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "提高文字對比與粗細",
      "default": false
    },
    {
      "key": "wallpaperDim",
      "label": "桌布暗化",
      "type": "range",
      "category": "Display & Brightness",
      "help": "主畫面桌布上方暗化程度",
      "default": 0.15,
      "min": 0.0,
      "max": 0.6,
      "step": 0.05
    },
    {
      "key": "rotationLock",
      "label": "鎖定旋轉",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "固定橫向顯示",
      "default": false
    },
    {
      "key": "raiseToWake",
      "label": "拿起喚醒",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "拿起裝置時喚醒（示意）",
      "default": true
    },
    {
      "key": "tapToWake",
      "label": "點按喚醒",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "點按鎖定畫面喚醒",
      "default": true
    },
    {
      "key": "lockAfterMinutes",
      "label": "自動鎖定（分鐘）",
      "type": "range",
      "category": "Display & Brightness",
      "help": "閒置後自動鎖定",
      "default": 5.0,
      "min": 1.0,
      "max": 30.0,
      "step": 1.0
    },
    {
      "key": "showBatteryPercent",
      "label": "顯示電池百分比",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "狀態列顯示百分比",
      "default": true
    },
    {
      "key": "clock24h",
      "label": "24 小時制",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "狀態列與鎖定畫面時鐘格式",
      "default": true
    },
    {
      "key": "homeColumns",
      "label": "主畫面欄數",
      "type": "range",
      "category": "Display & Brightness",
      "help": "每頁圖示欄數",
      "default": 6.0,
      "min": 4.0,
      "max": 8.0,
      "step": 1.0
    },
    {
      "key": "homeRows",
      "label": "主畫面列數",
      "type": "range",
      "category": "Display & Brightness",
      "help": "每頁圖示列數",
      "default": 4.0,
      "min": 3.0,
      "max": 6.0,
      "step": 1.0
    },
    {
      "key": "dockSize",
      "label": "Dock 圖示數",
      "type": "range",
      "category": "Display & Brightness",
      "help": "Dock 最多顯示數量",
      "default": 6.0,
      "min": 4.0,
      "max": 8.0,
      "step": 1.0
    },
    {
      "key": "iconLabels",
      "label": "顯示圖示標籤",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "主畫面 App 名稱",
      "default": true
    },
    {
      "key": "widgetSet",
      "label": "小工具組合",
      "type": "segment",
      "category": "Display & Brightness",
      "help": "主畫面上方小工具",
      "default": "default",
      "options": [
        "default",
        "minimal",
        "info",
        "none"
      ]
    },
    {
      "key": "alwaysOnDisplay",
      "label": "永遠顯示",
      "type": "toggle",
      "category": "Display & Brightness",
      "help": "鎖定時顯示微光時鐘（示意）",
      "default": false
    },
    {
      "key": "volume",
      "label": "音量",
      "type": "range",
      "category": "Sound & Haptics",
      "help": "系統音量",
      "default": 0.6,
      "min": 0.0,
      "max": 1.0,
      "step": 0.01
    },
    {
      "key": "sounds",
      "label": "音效",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "介面操作音效",
      "default": true
    },
    {
      "key": "haptics",
      "label": "觸覺回饋",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "點按震動回饋（示意）",
      "default": true
    },
    {
      "key": "alertTone",
      "label": "提示音",
      "type": "select",
      "category": "Sound & Haptics",
      "help": "通知提示音，可預覽",
      "default": "chime",
      "options": [
        "chime",
        "bell",
        "marimba",
        "ping",
        "whistle"
      ]
    },
    {
      "key": "ringtone",
      "label": "鈴聲",
      "type": "select",
      "category": "Sound & Haptics",
      "help": "來電鈴聲（示意）",
      "default": "aurora",
      "options": [
        "aurora",
        "classic",
        "harbor",
        "meadow"
      ]
    },
    {
      "key": "lockSound",
      "label": "鎖定音效",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "鎖定與解鎖音效",
      "default": true
    },
    {
      "key": "keyboardClicks",
      "label": "鍵盤敲擊聲",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "打字音效",
      "default": false
    },
    {
      "key": "chargeSound",
      "label": "充電音效",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "接上充電時提示",
      "default": true
    },
    {
      "key": "spatialAudio",
      "label": "空間音訊",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "耳機空間音訊（示意）",
      "default": true
    },
    {
      "key": "monoAudio",
      "label": "單聲道音訊",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "左右聲道合併",
      "default": false
    },
    {
      "key": "balance",
      "label": "左右平衡",
      "type": "range",
      "category": "Sound & Haptics",
      "help": "耳機左右聲道平衡",
      "default": 0.0,
      "min": -1.0,
      "max": 1.0,
      "step": 0.05
    },
    {
      "key": "eqPreset",
      "label": "等化器",
      "type": "segment",
      "category": "Sound & Haptics",
      "help": "音樂等化器預設",
      "default": "flat",
      "options": [
        "flat",
        "bass",
        "vocal",
        "treble"
      ]
    },
    {
      "key": "volumeLimit",
      "label": "音量上限",
      "type": "range",
      "category": "Sound & Haptics",
      "help": "保護聽力的最大音量",
      "default": 1.0,
      "min": 0.4,
      "max": 1.0,
      "step": 0.05
    },
    {
      "key": "hearingSafety",
      "label": "聽力安全提醒",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "音量過高時提醒",
      "default": true
    },
    {
      "key": "vibrateOnRing",
      "label": "響鈴時震動",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "來電震動",
      "default": true
    },
    {
      "key": "vibrateOnSilent",
      "label": "靜音時震動",
      "type": "toggle",
      "category": "Sound & Haptics",
      "help": "靜音模式震動",
      "default": false
    },
    {
      "key": "wifi",
      "label": "Wi-Fi",
      "type": "toggle",
      "category": "Connectivity",
      "help": "無線網路",
      "default": true
    },
    {
      "key": "bluetooth",
      "label": "Bluetooth",
      "type": "toggle",
      "category": "Connectivity",
      "help": "藍牙配件連接",
      "default": true
    },
    {
      "key": "airplane",
      "label": "飛航模式",
      "type": "toggle",
      "category": "Connectivity",
      "help": "關閉所有無線電",
      "default": false
    },
    {
      "key": "cellularData",
      "label": "行動數據",
      "type": "toggle",
      "category": "Connectivity",
      "help": "行動網路數據（示意）",
      "default": true
    },
    {
      "key": "hotspot",
      "label": "個人熱點",
      "type": "toggle",
      "category": "Connectivity",
      "help": "分享網路給其他裝置（示意）",
      "default": false
    },
    {
      "key": "vpn",
      "label": "VPN",
      "type": "toggle",
      "category": "Connectivity",
      "help": "虛擬私人網路（示意）",
      "default": false
    },
    {
      "key": "airdropMode",
      "label": "AirDrop 接收",
      "type": "segment",
      "category": "Connectivity",
      "help": "誰可以傳送檔案給你",
      "default": "contacts",
      "options": [
        "off",
        "contacts",
        "everyone"
      ]
    },
    {
      "key": "wifiAssist",
      "label": "Wi-Fi 輔助",
      "type": "toggle",
      "category": "Connectivity",
      "help": "訊號弱時切換行動數據",
      "default": true
    },
    {
      "key": "autoJoinHotspot",
      "label": "自動加入熱點",
      "type": "segment",
      "category": "Connectivity",
      "help": "偵測到熱點時行為",
      "default": "ask",
      "options": [
        "never",
        "ask",
        "auto"
      ]
    },
    {
      "key": "bluetoothAudio",
      "label": "藍牙音訊",
      "type": "toggle",
      "category": "Connectivity",
      "help": "允許藍牙耳機音訊",
      "default": true
    },
    {
      "key": "nfc",
      "label": "NFC",
      "type": "toggle",
      "category": "Connectivity",
      "help": "近場通訊（示意）",
      "default": true
    },
    {
      "key": "uwb",
      "label": "超寬頻",
      "type": "toggle",
      "category": "Connectivity",
      "help": "精確定位晶片（示意）",
      "default": true
    },
    {
      "key": "satellite",
      "label": "衛星 SOS",
      "type": "toggle",
      "category": "Connectivity",
      "help": "緊急衛星通訊（示意）",
      "default": false
    },
    {
      "key": "showBadges",
      "label": "App 標記",
      "type": "toggle",
      "category": "Notifications",
      "help": "圖示右上角數字標記",
      "default": true
    },
    {
      "key": "notificationPreview",
      "label": "預覽顯示",
      "type": "segment",
      "category": "Notifications",
      "help": "鎖定畫面通知預覽",
      "default": "always",
      "options": [
        "always",
        "unlocked",
        "never"
      ]
    },
    {
      "key": "scheduledSummary",
      "label": "排程摘要",
      "type": "toggle",
      "category": "Notifications",
      "help": "每日固定時間彙整通知",
      "default": false
    },
    {
      "key": "summaryHour",
      "label": "摘要時間（時）",
      "type": "range",
      "category": "Notifications",
      "help": "排程摘要送達時間",
      "default": 8.0,
      "min": 0.0,
      "max": 23.0,
      "step": 1.0
    },
    {
      "key": "grouping",
      "label": "通知群組",
      "type": "segment",
      "category": "Notifications",
      "help": "通知中心分組方式",
      "default": "auto",
      "options": [
        "auto",
        "app",
        "off"
      ]
    },
    {
      "key": "announceNotifications",
      "label": "播報通知",
      "type": "toggle",
      "category": "Notifications",
      "help": "耳機朗讀通知（示意）",
      "default": false
    },
    {
      "key": "flashForAlerts",
      "label": "LED 閃爍提示",
      "type": "toggle",
      "category": "Notifications",
      "help": "通知時閃爍（示意）",
      "default": false
    },
    {
      "key": "bannerStyle",
      "label": "橫幅樣式",
      "type": "segment",
      "category": "Notifications",
      "help": "通知橫幅停留方式",
      "default": "temporary",
      "options": [
        "temporary",
        "persistent"
      ]
    },
    {
      "key": "lockScreenNotifications",
      "label": "鎖定畫面通知",
      "type": "toggle",
      "category": "Notifications",
      "help": "鎖定時顯示通知",
      "default": true
    },
    {
      "key": "focusMode",
      "label": "專注模式",
      "type": "select",
      "category": "Focus & Screen Time",
      "help": "目前啟用的專注模式",
      "default": "off",
      "options": [
        "off",
        "work",
        "personal",
        "sleep",
        "driving",
        "reading",
        "gaming",
        "study"
      ]
    },
    {
      "key": "doNotDisturbSchedule",
      "label": "勿擾排程",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "依時間自動勿擾",
      "default": false
    },
    {
      "key": "focusShareStatus",
      "label": "分享專注狀態",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "讓聯絡人知道你正在專注",
      "default": true
    },
    {
      "key": "screenTimeEnabled",
      "label": "螢幕使用時間",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "統計 App 使用量（示意）",
      "default": true
    },
    {
      "key": "downtimeEnabled",
      "label": "停用時間",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "排程限制 App 使用",
      "default": false
    },
    {
      "key": "appLimitsEnabled",
      "label": "App 限額",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "每日 App 使用上限",
      "default": false
    },
    {
      "key": "contentRestrictions",
      "label": "內容限制",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "年齡分級內容過濾",
      "default": false
    },
    {
      "key": "communicationLimits",
      "label": "通訊限制",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "限制可聯絡對象",
      "default": false
    },
    {
      "key": "bedtimeReminder",
      "label": "就寢提醒",
      "type": "toggle",
      "category": "Focus & Screen Time",
      "help": "睡前提醒放下裝置",
      "default": false
    },
    {
      "key": "bedtimeHour",
      "label": "就寢時間（時）",
      "type": "range",
      "category": "Focus & Screen Time",
      "help": "就寢提醒時間",
      "default": 23.0,
      "min": 18.0,
      "max": 23.0,
      "step": 1.0
    },
    {
      "key": "wakeHour",
      "label": "起床時間（時）",
      "type": "range",
      "category": "Focus & Screen Time",
      "help": "睡眠排程起床時間",
      "default": 7.0,
      "min": 4.0,
      "max": 11.0,
      "step": 1.0
    },
    {
      "key": "passcodeEnabled",
      "label": "密碼鎖定",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "解鎖需要密碼",
      "default": false
    },
    {
      "key": "biometricUnlock",
      "label": "生物辨識解鎖",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "臉部/指紋解鎖（示意）",
      "default": true
    },
    {
      "key": "locationServices",
      "label": "定位服務",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "允許 App 使用定位",
      "default": true
    },
    {
      "key": "analyticsSharing",
      "label": "分享分析資料",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "匿名使用統計（示意）",
      "default": false
    },
    {
      "key": "adTracking",
      "label": "廣告追蹤",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "允許跨 App 追蹤",
      "default": false
    },
    {
      "key": "appPrivacyReport",
      "label": "App 隱私報告",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "記錄感測器存取",
      "default": true
    },
    {
      "key": "mailPrivacy",
      "label": "郵件隱私保護",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "隱藏 IP 與開啟狀態",
      "default": true
    },
    {
      "key": "safariFraudWarning",
      "label": "詐騙網站警告",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "瀏覽器安全警告",
      "default": true
    },
    {
      "key": "lockdownMode",
      "label": "封鎖模式",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "極端安全模式（示意）",
      "default": false
    },
    {
      "key": "stolenDeviceProtection",
      "label": "失竊裝置保護",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "敏感變更需延遲驗證",
      "default": true
    },
    {
      "key": "autoLock",
      "label": "自動鎖定",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "閒置自動鎖定",
      "default": true
    },
    {
      "key": "eraseAfterAttempts",
      "label": "多次失敗清除",
      "type": "toggle",
      "category": "Privacy & Security",
      "help": "10 次密碼錯誤清除（示意，不實際執行）",
      "default": false
    },
    {
      "key": "reduceMotion",
      "label": "減少動態效果",
      "type": "toggle",
      "category": "Accessibility",
      "help": "降低介面動畫",
      "default": false
    },
    {
      "key": "reduceTransparency",
      "label": "減少透明度",
      "type": "toggle",
      "category": "Accessibility",
      "help": "提高面板不透明度",
      "default": false
    },
    {
      "key": "increaseContrast",
      "label": "提高對比",
      "type": "toggle",
      "category": "Accessibility",
      "help": "強化文字與背景對比",
      "default": false
    },
    {
      "key": "differentiateWithoutColor",
      "label": "不用顏色區分",
      "type": "toggle",
      "category": "Accessibility",
      "help": "以形狀輔助辨識",
      "default": false
    },
    {
      "key": "voiceOver",
      "label": "旁白",
      "type": "toggle",
      "category": "Accessibility",
      "help": "螢幕朗讀（示意）",
      "default": false
    },
    {
      "key": "zoomEnabled",
      "label": "縮放",
      "type": "toggle",
      "category": "Accessibility",
      "help": "全螢幕放大鏡",
      "default": false
    },
    {
      "key": "magnifier",
      "label": "放大鏡",
      "type": "toggle",
      "category": "Accessibility",
      "help": "相機放大鏡工具",
      "default": false
    },
    {
      "key": "displayAccommodations",
      "label": "顯示調節",
      "type": "toggle",
      "category": "Accessibility",
      "help": "色彩濾鏡與反轉",
      "default": false
    },
    {
      "key": "colorFilter",
      "label": "色彩濾鏡",
      "type": "segment",
      "category": "Accessibility",
      "help": "色覺輔助濾鏡",
      "default": "none",
      "options": [
        "none",
        "gray",
        "red-green",
        "blue-yellow"
      ]
    },
    {
      "key": "assistiveTouch",
      "label": "輔助觸控",
      "type": "toggle",
      "category": "Accessibility",
      "help": "螢幕浮動按鈕（示意）",
      "default": false
    },
    {
      "key": "touchAccommodations",
      "label": "觸控調節",
      "type": "toggle",
      "category": "Accessibility",
      "help": "忽略重複觸控",
      "default": false
    },
    {
      "key": "switchControl",
      "label": "切換控制",
      "type": "toggle",
      "category": "Accessibility",
      "help": "外接開關操作（示意）",
      "default": false
    },
    {
      "key": "subtitles",
      "label": "字幕",
      "type": "toggle",
      "category": "Accessibility",
      "help": "影片字幕預設開啟",
      "default": true
    },
    {
      "key": "audioDescriptions",
      "label": "口述影像",
      "type": "toggle",
      "category": "Accessibility",
      "help": "影片口述旁白",
      "default": false
    },
    {
      "key": "flashAlerts",
      "label": "閃爍提示",
      "type": "toggle",
      "category": "Accessibility",
      "help": "以閃光提示通知",
      "default": false
    },
    {
      "key": "batterySaver",
      "label": "低耗電模式",
      "type": "toggle",
      "category": "Battery",
      "help": "降低背景活動省電",
      "default": false
    },
    {
      "key": "charging",
      "label": "充電中（模擬）",
      "type": "toggle",
      "category": "Battery",
      "help": "模擬接上充電器",
      "default": false
    },
    {
      "key": "optimizedCharging",
      "label": "最佳化充電",
      "type": "toggle",
      "category": "Battery",
      "help": "學習充電習慣延緩充滿",
      "default": true
    },
    {
      "key": "chargeLimit",
      "label": "充電上限",
      "type": "range",
      "category": "Battery",
      "help": "電池充電上限百分比",
      "default": 100.0,
      "min": 80.0,
      "max": 100.0,
      "step": 5.0
    },
    {
      "key": "batteryHealthAlerts",
      "label": "電池健康提醒",
      "type": "toggle",
      "category": "Battery",
      "help": "健康度下降時提醒",
      "default": true
    },
    {
      "key": "backgroundRefresh",
      "label": "背景 App 更新",
      "type": "toggle",
      "category": "Battery",
      "help": "允許背景重新整理",
      "default": true
    },
    {
      "key": "locationBatterySaver",
      "label": "定位省電",
      "type": "toggle",
      "category": "Battery",
      "help": "降低定位頻率",
      "default": false
    },
    {
      "key": "language",
      "label": "語言",
      "type": "select",
      "category": "General",
      "help": "介面語言",
      "default": "zh-TW",
      "options": [
        "zh-TW",
        "en",
        "ja",
        "ko",
        "fr",
        "de",
        "es"
      ]
    },
    {
      "key": "region",
      "label": "地區",
      "type": "select",
      "category": "General",
      "help": "地區格式",
      "default": "TW",
      "options": [
        "TW",
        "US",
        "JP",
        "KR",
        "HK",
        "SG",
        "GB",
        "DE"
      ]
    },
    {
      "key": "temperatureUnit",
      "label": "溫度單位",
      "type": "segment",
      "category": "General",
      "help": "攝氏或華氏",
      "default": "c",
      "options": [
        "c",
        "f"
      ]
    },
    {
      "key": "distanceUnit",
      "label": "距離單位",
      "type": "segment",
      "category": "General",
      "help": "公里或英里",
      "default": "km",
      "options": [
        "km",
        "mi"
      ]
    },
    {
      "key": "currency",
      "label": "貨幣",
      "type": "select",
      "category": "General",
      "help": "預設貨幣",
      "default": "TWD",
      "options": [
        "TWD",
        "USD",
        "JPY",
        "EUR",
        "KRW",
        "HKD"
      ]
    },
    {
      "key": "weekStartsMonday",
      "label": "週一為一週開始",
      "type": "toggle",
      "category": "General",
      "help": "行事曆週起始日",
      "default": true
    },
    {
      "key": "autoDate",
      "label": "自動設定日期時間",
      "type": "toggle",
      "category": "General",
      "help": "依網路校時（示意）",
      "default": true
    },
    {
      "key": "autoUpdate",
      "label": "自動軟體更新",
      "type": "toggle",
      "category": "General",
      "help": "夜間自動更新（示意）",
      "default": true
    },
    {
      "key": "autoDownloadApps",
      "label": "自動下載 App",
      "type": "toggle",
      "category": "General",
      "help": "其他裝置購買自動下載",
      "default": false
    },
    {
      "key": "offloadUnused",
      "label": "卸載未使用 App",
      "type": "toggle",
      "category": "General",
      "help": "自動釋放空間保留資料",
      "default": false
    },
    {
      "key": "handoff",
      "label": "接力",
      "type": "toggle",
      "category": "General",
      "help": "跨裝置接續工作（示意）",
      "default": true
    },
    {
      "key": "airplayAuto",
      "label": "AirPlay 自動連接",
      "type": "segment",
      "category": "General",
      "help": "自動投放行為",
      "default": "ask",
      "options": [
        "never",
        "ask",
        "auto"
      ]
    },
    {
      "key": "carPlay",
      "label": "CarPlay",
      "type": "toggle",
      "category": "General",
      "help": "車載系統（示意）",
      "default": true
    },
    {
      "key": "dictionaryLookup",
      "label": "辭典查詢",
      "type": "toggle",
      "category": "General",
      "help": "長按文字查辭典",
      "default": true
    },
    {
      "key": "autocorrect",
      "label": "自動校正",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "拼字自動修正",
      "default": true
    },
    {
      "key": "autoCapitalization",
      "label": "自動大寫",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "句首自動大寫",
      "default": true
    },
    {
      "key": "predictiveText",
      "label": "預測文字",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "鍵盤上方建議字",
      "default": true
    },
    {
      "key": "dictation",
      "label": "聽寫",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "語音輸入",
      "default": true
    },
    {
      "key": "emojiSuggestions",
      "label": "表情符號建議",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "輸入時建議表情符號",
      "default": true
    },
    {
      "key": "slideToType",
      "label": "滑動輸入",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "滑動打字",
      "default": true
    },
    {
      "key": "keyFlicks",
      "label": "按鍵輕拂",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "下拂輸入數字符號",
      "default": false
    },
    {
      "key": "splitKeyboard",
      "label": "分割鍵盤",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "左右分離鍵盤",
      "default": false
    },
    {
      "key": "floatingKeyboard",
      "label": "浮動鍵盤",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "可拖移小鍵盤",
      "default": false
    },
    {
      "key": "hardwareKeyboard",
      "label": "硬體鍵盤",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "外接鍵盤支援",
      "default": true
    },
    {
      "key": "shortcutExpansion",
      "label": "文字替代",
      "type": "toggle",
      "category": "Keyboard & Input",
      "help": "縮寫自動展開",
      "default": true
    },
    {
      "key": "searchSuggestions",
      "label": "搜尋建議",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "Spotlight 建議內容",
      "default": true
    },
    {
      "key": "spotlightFiles",
      "label": "搜尋檔案",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "Spotlight 包含檔案",
      "default": true
    },
    {
      "key": "spotlightSettings",
      "label": "搜尋設定",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "Spotlight 包含設定項目",
      "default": true
    },
    {
      "key": "spotlightHelp",
      "label": "搜尋說明",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "Spotlight 包含說明主題",
      "default": true
    },
    {
      "key": "spotlightWeb",
      "label": "網路建議",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "Spotlight 網路結果（示意）",
      "default": false
    },
    {
      "key": "recentSearches",
      "label": "最近搜尋",
      "type": "toggle",
      "category": "Search & Spotlight",
      "help": "保留最近搜尋紀錄",
      "default": true
    },
    {
      "key": "splitRatio",
      "label": "分割比例",
      "type": "range",
      "category": "Multitasking",
      "help": "分割畫面預設比例",
      "default": 0.5,
      "min": 0.3,
      "max": 0.7,
      "step": 0.01
    },
    {
      "key": "splitEnabled",
      "label": "允許分割畫面",
      "type": "toggle",
      "category": "Multitasking",
      "help": "兩個 App 並排",
      "default": true
    },
    {
      "key": "slideOverEnabled",
      "label": "側拉 App",
      "type": "toggle",
      "category": "Multitasking",
      "help": "浮動小視窗（示意）",
      "default": true
    },
    {
      "key": "pictureInPicture",
      "label": "子母畫面",
      "type": "toggle",
      "category": "Multitasking",
      "help": "影片子母畫面",
      "default": true
    },
    {
      "key": "gestureNavigation",
      "label": "手勢導覽",
      "type": "toggle",
      "category": "Multitasking",
      "help": "上滑回主畫面等手勢",
      "default": true
    },
    {
      "key": "appSwitcherRecents",
      "label": "切換器顯示最近",
      "type": "toggle",
      "category": "Multitasking",
      "help": "App 切換器內容",
      "default": true
    },
    {
      "key": "cornerGestures",
      "label": "角落手勢",
      "type": "toggle",
      "category": "Multitasking",
      "help": "滑入角落快速筆記/截圖",
      "default": true
    },
    {
      "key": "notify_settings",
      "label": "設定 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「設定」傳送通知橫幅與標記。",
      "appId": "settings"
    },
    {
      "key": "badge_settings",
      "label": "設定 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「設定」未讀標記。",
      "appId": "settings"
    },
    {
      "key": "bgrefresh_settings",
      "label": "設定 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「設定」在背景更新內容。",
      "appId": "settings"
    },
    {
      "key": "notify_store",
      "label": "App Store 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「App Store」傳送通知橫幅與標記。",
      "appId": "store"
    },
    {
      "key": "badge_store",
      "label": "App Store 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「App Store」未讀標記。",
      "appId": "store"
    },
    {
      "key": "bgrefresh_store",
      "label": "App Store 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「App Store」在背景更新內容。",
      "appId": "store"
    },
    {
      "key": "notify_camera",
      "label": "相機 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「相機」傳送通知橫幅與標記。",
      "appId": "camera"
    },
    {
      "key": "badge_camera",
      "label": "相機 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「相機」未讀標記。",
      "appId": "camera"
    },
    {
      "key": "bgrefresh_camera",
      "label": "相機 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「相機」在背景更新內容。",
      "appId": "camera"
    },
    {
      "key": "notify_photos",
      "label": "照片 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「照片」傳送通知橫幅與標記。",
      "appId": "photos"
    },
    {
      "key": "badge_photos",
      "label": "照片 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「照片」未讀標記。",
      "appId": "photos"
    },
    {
      "key": "bgrefresh_photos",
      "label": "照片 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「照片」在背景更新內容。",
      "appId": "photos"
    },
    {
      "key": "notify_messages",
      "label": "訊息 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「訊息」傳送通知橫幅與標記。",
      "appId": "messages"
    },
    {
      "key": "badge_messages",
      "label": "訊息 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「訊息」未讀標記。",
      "appId": "messages"
    },
    {
      "key": "bgrefresh_messages",
      "label": "訊息 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「訊息」在背景更新內容。",
      "appId": "messages"
    },
    {
      "key": "notify_mail",
      "label": "郵件 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「郵件」傳送通知橫幅與標記。",
      "appId": "mail"
    },
    {
      "key": "badge_mail",
      "label": "郵件 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「郵件」未讀標記。",
      "appId": "mail"
    },
    {
      "key": "bgrefresh_mail",
      "label": "郵件 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「郵件」在背景更新內容。",
      "appId": "mail"
    },
    {
      "key": "notify_maps",
      "label": "地圖 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「地圖」傳送通知橫幅與標記。",
      "appId": "maps"
    },
    {
      "key": "badge_maps",
      "label": "地圖 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「地圖」未讀標記。",
      "appId": "maps"
    },
    {
      "key": "bgrefresh_maps",
      "label": "地圖 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「地圖」在背景更新內容。",
      "appId": "maps"
    },
    {
      "key": "notify_weather",
      "label": "天氣 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「天氣」傳送通知橫幅與標記。",
      "appId": "weather"
    },
    {
      "key": "badge_weather",
      "label": "天氣 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「天氣」未讀標記。",
      "appId": "weather"
    },
    {
      "key": "bgrefresh_weather",
      "label": "天氣 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「天氣」在背景更新內容。",
      "appId": "weather"
    },
    {
      "key": "notify_clock",
      "label": "時鐘 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「時鐘」傳送通知橫幅與標記。",
      "appId": "clock"
    },
    {
      "key": "badge_clock",
      "label": "時鐘 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「時鐘」未讀標記。",
      "appId": "clock"
    },
    {
      "key": "bgrefresh_clock",
      "label": "時鐘 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「時鐘」在背景更新內容。",
      "appId": "clock"
    },
    {
      "key": "notify_calendar",
      "label": "行事曆 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「行事曆」傳送通知橫幅與標記。",
      "appId": "calendar"
    },
    {
      "key": "badge_calendar",
      "label": "行事曆 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「行事曆」未讀標記。",
      "appId": "calendar"
    },
    {
      "key": "bgrefresh_calendar",
      "label": "行事曆 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「行事曆」在背景更新內容。",
      "appId": "calendar"
    },
    {
      "key": "notify_notes",
      "label": "備忘錄 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「備忘錄」傳送通知橫幅與標記。",
      "appId": "notes"
    },
    {
      "key": "badge_notes",
      "label": "備忘錄 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「備忘錄」未讀標記。",
      "appId": "notes"
    },
    {
      "key": "bgrefresh_notes",
      "label": "備忘錄 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「備忘錄」在背景更新內容。",
      "appId": "notes"
    },
    {
      "key": "notify_music",
      "label": "音樂 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「音樂」傳送通知橫幅與標記。",
      "appId": "music"
    },
    {
      "key": "badge_music",
      "label": "音樂 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「音樂」未讀標記。",
      "appId": "music"
    },
    {
      "key": "bgrefresh_music",
      "label": "音樂 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「音樂」在背景更新內容。",
      "appId": "music"
    },
    {
      "key": "notify_videos",
      "label": "影片 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「影片」傳送通知橫幅與標記。",
      "appId": "videos"
    },
    {
      "key": "badge_videos",
      "label": "影片 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「影片」未讀標記。",
      "appId": "videos"
    },
    {
      "key": "bgrefresh_videos",
      "label": "影片 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「影片」在背景更新內容。",
      "appId": "videos"
    },
    {
      "key": "notify_browser",
      "label": "瀏覽器 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「瀏覽器」傳送通知橫幅與標記。",
      "appId": "browser"
    },
    {
      "key": "badge_browser",
      "label": "瀏覽器 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「瀏覽器」未讀標記。",
      "appId": "browser"
    },
    {
      "key": "bgrefresh_browser",
      "label": "瀏覽器 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「瀏覽器」在背景更新內容。",
      "appId": "browser"
    },
    {
      "key": "notify_calculator",
      "label": "計算機 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「計算機」傳送通知橫幅與標記。",
      "appId": "calculator"
    },
    {
      "key": "badge_calculator",
      "label": "計算機 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「計算機」未讀標記。",
      "appId": "calculator"
    },
    {
      "key": "bgrefresh_calculator",
      "label": "計算機 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「計算機」在背景更新內容。",
      "appId": "calculator"
    },
    {
      "key": "notify_health",
      "label": "健康 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「健康」傳送通知橫幅與標記。",
      "appId": "health"
    },
    {
      "key": "badge_health",
      "label": "健康 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「健康」未讀標記。",
      "appId": "health"
    },
    {
      "key": "bgrefresh_health",
      "label": "健康 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「健康」在背景更新內容。",
      "appId": "health"
    },
    {
      "key": "notify_wallet",
      "label": "錢包 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「錢包」傳送通知橫幅與標記。",
      "appId": "wallet"
    },
    {
      "key": "badge_wallet",
      "label": "錢包 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「錢包」未讀標記。",
      "appId": "wallet"
    },
    {
      "key": "bgrefresh_wallet",
      "label": "錢包 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「錢包」在背景更新內容。",
      "appId": "wallet"
    },
    {
      "key": "notify_files",
      "label": "檔案 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「檔案」傳送通知橫幅與標記。",
      "appId": "files"
    },
    {
      "key": "badge_files",
      "label": "檔案 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「檔案」未讀標記。",
      "appId": "files"
    },
    {
      "key": "bgrefresh_files",
      "label": "檔案 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「檔案」在背景更新內容。",
      "appId": "files"
    },
    {
      "key": "notify_facetime",
      "label": "FaceTime 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「FaceTime」傳送通知橫幅與標記。",
      "appId": "facetime"
    },
    {
      "key": "badge_facetime",
      "label": "FaceTime 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「FaceTime」未讀標記。",
      "appId": "facetime"
    },
    {
      "key": "bgrefresh_facetime",
      "label": "FaceTime 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「FaceTime」在背景更新內容。",
      "appId": "facetime"
    },
    {
      "key": "notify_voicememos",
      "label": "語音備忘錄 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「語音備忘錄」傳送通知橫幅與標記。",
      "appId": "voicememos"
    },
    {
      "key": "badge_voicememos",
      "label": "語音備忘錄 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「語音備忘錄」未讀標記。",
      "appId": "voicememos"
    },
    {
      "key": "bgrefresh_voicememos",
      "label": "語音備忘錄 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「語音備忘錄」在背景更新內容。",
      "appId": "voicememos"
    },
    {
      "key": "notify_compass",
      "label": "指南針 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「指南針」傳送通知橫幅與標記。",
      "appId": "compass"
    },
    {
      "key": "badge_compass",
      "label": "指南針 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「指南針」未讀標記。",
      "appId": "compass"
    },
    {
      "key": "bgrefresh_compass",
      "label": "指南針 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「指南針」在背景更新內容。",
      "appId": "compass"
    },
    {
      "key": "notify_stocks",
      "label": "股市 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「股市」傳送通知橫幅與標記。",
      "appId": "stocks"
    },
    {
      "key": "badge_stocks",
      "label": "股市 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「股市」未讀標記。",
      "appId": "stocks"
    },
    {
      "key": "bgrefresh_stocks",
      "label": "股市 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「股市」在背景更新內容。",
      "appId": "stocks"
    },
    {
      "key": "notify_books",
      "label": "圖書 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「圖書」傳送通知橫幅與標記。",
      "appId": "books"
    },
    {
      "key": "badge_books",
      "label": "圖書 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「圖書」未讀標記。",
      "appId": "books"
    },
    {
      "key": "bgrefresh_books",
      "label": "圖書 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「圖書」在背景更新內容。",
      "appId": "books"
    },
    {
      "key": "notify_podcasts",
      "label": "Podcasts 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Podcasts」傳送通知橫幅與標記。",
      "appId": "podcasts"
    },
    {
      "key": "badge_podcasts",
      "label": "Podcasts 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Podcasts」未讀標記。",
      "appId": "podcasts"
    },
    {
      "key": "bgrefresh_podcasts",
      "label": "Podcasts 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「Podcasts」在背景更新內容。",
      "appId": "podcasts"
    },
    {
      "key": "notify_translate",
      "label": "翻譯 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「翻譯」傳送通知橫幅與標記。",
      "appId": "translate"
    },
    {
      "key": "badge_translate",
      "label": "翻譯 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「翻譯」未讀標記。",
      "appId": "translate"
    },
    {
      "key": "bgrefresh_translate",
      "label": "翻譯 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「翻譯」在背景更新內容。",
      "appId": "translate"
    },
    {
      "key": "notify_measure",
      "label": "測距儀 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「測距儀」傳送通知橫幅與標記。",
      "appId": "measure"
    },
    {
      "key": "badge_measure",
      "label": "測距儀 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「測距儀」未讀標記。",
      "appId": "measure"
    },
    {
      "key": "bgrefresh_measure",
      "label": "測距儀 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「測距儀」在背景更新內容。",
      "appId": "measure"
    },
    {
      "key": "notify_shortcuts",
      "label": "捷徑 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「捷徑」傳送通知橫幅與標記。",
      "appId": "shortcuts"
    },
    {
      "key": "badge_shortcuts",
      "label": "捷徑 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「捷徑」未讀標記。",
      "appId": "shortcuts"
    },
    {
      "key": "bgrefresh_shortcuts",
      "label": "捷徑 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": true,
      "help": "允許「捷徑」在背景更新內容。",
      "appId": "shortcuts"
    },
    {
      "key": "notify_gravity-painter",
      "label": "Gravity Painter 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Gravity Painter」傳送通知橫幅與標記。",
      "appId": "gravity-painter"
    },
    {
      "key": "badge_gravity-painter",
      "label": "Gravity Painter 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Gravity Painter」未讀標記。",
      "appId": "gravity-painter"
    },
    {
      "key": "bgrefresh_gravity-painter",
      "label": "Gravity Painter 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Gravity Painter」在背景更新內容。",
      "appId": "gravity-painter"
    },
    {
      "key": "notify_echo-cave",
      "label": "Echo Cave 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Echo Cave」傳送通知橫幅與標記。",
      "appId": "echo-cave"
    },
    {
      "key": "badge_echo-cave",
      "label": "Echo Cave 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Echo Cave」未讀標記。",
      "appId": "echo-cave"
    },
    {
      "key": "bgrefresh_echo-cave",
      "label": "Echo Cave 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Echo Cave」在背景更新內容。",
      "appId": "echo-cave"
    },
    {
      "key": "notify_time-loop-chef",
      "label": "Time Loop Chef 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Time Loop Chef」傳送通知橫幅與標記。",
      "appId": "time-loop-chef"
    },
    {
      "key": "badge_time-loop-chef",
      "label": "Time Loop Chef 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Time Loop Chef」未讀標記。",
      "appId": "time-loop-chef"
    },
    {
      "key": "bgrefresh_time-loop-chef",
      "label": "Time Loop Chef 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Time Loop Chef」在背景更新內容。",
      "appId": "time-loop-chef"
    },
    {
      "key": "notify_orbit-weaver",
      "label": "Orbit Weaver 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Orbit Weaver」傳送通知橫幅與標記。",
      "appId": "orbit-weaver"
    },
    {
      "key": "badge_orbit-weaver",
      "label": "Orbit Weaver 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Orbit Weaver」未讀標記。",
      "appId": "orbit-weaver"
    },
    {
      "key": "bgrefresh_orbit-weaver",
      "label": "Orbit Weaver 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Orbit Weaver」在背景更新內容。",
      "appId": "orbit-weaver"
    },
    {
      "key": "notify_signal-lost",
      "label": "Signal Lost 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Signal Lost」傳送通知橫幅與標記。",
      "appId": "signal-lost"
    },
    {
      "key": "badge_signal-lost",
      "label": "Signal Lost 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Signal Lost」未讀標記。",
      "appId": "signal-lost"
    },
    {
      "key": "bgrefresh_signal-lost",
      "label": "Signal Lost 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Signal Lost」在背景更新內容。",
      "appId": "signal-lost"
    },
    {
      "key": "notify_paper-plane",
      "label": "Paper Plane Post 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Paper Plane Post」傳送通知橫幅與標記。",
      "appId": "paper-plane"
    },
    {
      "key": "badge_paper-plane",
      "label": "Paper Plane Post 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Paper Plane Post」未讀標記。",
      "appId": "paper-plane"
    },
    {
      "key": "bgrefresh_paper-plane",
      "label": "Paper Plane Post 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Paper Plane Post」在背景更新內容。",
      "appId": "paper-plane"
    },
    {
      "key": "notify_mushroom-kingdom",
      "label": "Mushroom Kingdom Sim 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Mushroom Kingdom Sim」傳送通知橫幅與標記。",
      "appId": "mushroom-kingdom"
    },
    {
      "key": "badge_mushroom-kingdom",
      "label": "Mushroom Kingdom Sim 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Mushroom Kingdom Sim」未讀標記。",
      "appId": "mushroom-kingdom"
    },
    {
      "key": "bgrefresh_mushroom-kingdom",
      "label": "Mushroom Kingdom Sim 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Mushroom Kingdom Sim」在背景更新內容。",
      "appId": "mushroom-kingdom"
    },
    {
      "key": "notify_neon-samurai",
      "label": "Neon Samurai Rhythm 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Neon Samurai Rhythm」傳送通知橫幅與標記。",
      "appId": "neon-samurai"
    },
    {
      "key": "badge_neon-samurai",
      "label": "Neon Samurai Rhythm 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Neon Samurai Rhythm」未讀標記。",
      "appId": "neon-samurai"
    },
    {
      "key": "bgrefresh_neon-samurai",
      "label": "Neon Samurai Rhythm 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Neon Samurai Rhythm」在背景更新內容。",
      "appId": "neon-samurai"
    },
    {
      "key": "notify_deep-sea",
      "label": "Deep Sea Pressure 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Deep Sea Pressure」傳送通知橫幅與標記。",
      "appId": "deep-sea"
    },
    {
      "key": "badge_deep-sea",
      "label": "Deep Sea Pressure 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Deep Sea Pressure」未讀標記。",
      "appId": "deep-sea"
    },
    {
      "key": "bgrefresh_deep-sea",
      "label": "Deep Sea Pressure 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Deep Sea Pressure」在背景更新內容。",
      "appId": "deep-sea"
    },
    {
      "key": "notify_word-alchemy",
      "label": "Word Alchemy 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Word Alchemy」傳送通知橫幅與標記。",
      "appId": "word-alchemy"
    },
    {
      "key": "badge_word-alchemy",
      "label": "Word Alchemy 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Word Alchemy」未讀標記。",
      "appId": "word-alchemy"
    },
    {
      "key": "bgrefresh_word-alchemy",
      "label": "Word Alchemy 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Word Alchemy」在背景更新內容。",
      "appId": "word-alchemy"
    },
    {
      "key": "notify_traffic-god",
      "label": "Traffic God 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Traffic God」傳送通知橫幅與標記。",
      "appId": "traffic-god"
    },
    {
      "key": "badge_traffic-god",
      "label": "Traffic God 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Traffic God」未讀標記。",
      "appId": "traffic-god"
    },
    {
      "key": "bgrefresh_traffic-god",
      "label": "Traffic God 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Traffic God」在背景更新內容。",
      "appId": "traffic-god"
    },
    {
      "key": "notify_dream-jumper",
      "label": "Dream Jumper 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Dream Jumper」傳送通知橫幅與標記。",
      "appId": "dream-jumper"
    },
    {
      "key": "badge_dream-jumper",
      "label": "Dream Jumper 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Dream Jumper」未讀標記。",
      "appId": "dream-jumper"
    },
    {
      "key": "bgrefresh_dream-jumper",
      "label": "Dream Jumper 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Dream Jumper」在背景更新內容。",
      "appId": "dream-jumper"
    },
    {
      "key": "notify_castaway",
      "label": "Castaway 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Castaway」傳送通知橫幅與標記。",
      "appId": "castaway"
    },
    {
      "key": "badge_castaway",
      "label": "Castaway 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Castaway」未讀標記。",
      "appId": "castaway"
    },
    {
      "key": "bgrefresh_castaway",
      "label": "Castaway 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Castaway」在背景更新內容。",
      "appId": "castaway"
    },
    {
      "key": "notify_metro-architect",
      "label": "Metro Architect 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Metro Architect」傳送通知橫幅與標記。",
      "appId": "metro-architect"
    },
    {
      "key": "badge_metro-architect",
      "label": "Metro Architect 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Metro Architect」未讀標記。",
      "appId": "metro-architect"
    },
    {
      "key": "bgrefresh_metro-architect",
      "label": "Metro Architect 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Metro Architect」在背景更新內容。",
      "appId": "metro-architect"
    },
    {
      "key": "notify_crystal-oracle",
      "label": "Crystal Oracle 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「Crystal Oracle」傳送通知橫幅與標記。",
      "appId": "crystal-oracle"
    },
    {
      "key": "badge_crystal-oracle",
      "label": "Crystal Oracle 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「Crystal Oracle」未讀標記。",
      "appId": "crystal-oracle"
    },
    {
      "key": "bgrefresh_crystal-oracle",
      "label": "Crystal Oracle 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「Crystal Oracle」在背景更新內容。",
      "appId": "crystal-oracle"
    },
    {
      "key": "notify_bosscatch",
      "label": "BossCatch 通知",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "允許「BossCatch」傳送通知橫幅與標記。",
      "appId": "bosscatch"
    },
    {
      "key": "badge_bosscatch",
      "label": "BossCatch 標記",
      "type": "toggle",
      "category": "App Notifications",
      "default": true,
      "help": "在主畫面顯示「BossCatch」未讀標記。",
      "appId": "bosscatch"
    },
    {
      "key": "bgrefresh_bosscatch",
      "label": "BossCatch 背景更新",
      "type": "toggle",
      "category": "Background Refresh",
      "default": false,
      "help": "允許「BossCatch」在背景更新內容。",
      "appId": "bosscatch"
    }
  ];
  Data.SETTINGS_CATEGORIES = [
    {
      "id": "display-brightness",
      "name": "Display & Brightness",
      "order": 0,
      "count": 20
    },
    {
      "id": "sound-haptics",
      "name": "Sound & Haptics",
      "order": 1,
      "count": 16
    },
    {
      "id": "connectivity",
      "name": "Connectivity",
      "order": 2,
      "count": 13
    },
    {
      "id": "notifications",
      "name": "Notifications",
      "order": 3,
      "count": 9
    },
    {
      "id": "focus-screen-time",
      "name": "Focus & Screen Time",
      "order": 4,
      "count": 11
    },
    {
      "id": "privacy-security",
      "name": "Privacy & Security",
      "order": 5,
      "count": 12
    },
    {
      "id": "accessibility",
      "name": "Accessibility",
      "order": 6,
      "count": 15
    },
    {
      "id": "battery",
      "name": "Battery",
      "order": 7,
      "count": 7
    },
    {
      "id": "general",
      "name": "General",
      "order": 8,
      "count": 14
    },
    {
      "id": "keyboard-input",
      "name": "Keyboard & Input",
      "order": 9,
      "count": 11
    },
    {
      "id": "search-spotlight",
      "name": "Search & Spotlight",
      "order": 10,
      "count": 6
    },
    {
      "id": "multitasking",
      "name": "Multitasking",
      "order": 11,
      "count": 7
    },
    {
      "id": "app-notifications",
      "name": "App Notifications",
      "order": 12,
      "count": 86
    },
    {
      "id": "background-refresh",
      "name": "Background Refresh",
      "order": 13,
      "count": 43
    }
  ];
  Data.CITIES = [
    {
      "name": "Taipei",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 25.03,
      "lon": 121.56
    },
    {
      "name": "Taichung",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 24.14,
      "lon": 120.68
    },
    {
      "name": "Kaohsiung",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 22.62,
      "lon": 120.31
    },
    {
      "name": "Tainan",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 22.99,
      "lon": 120.21
    },
    {
      "name": "Hsinchu",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 24.81,
      "lon": 120.97
    },
    {
      "name": "Keelung",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 25.13,
      "lon": 121.74
    },
    {
      "name": "Taoyuan",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 24.99,
      "lon": 121.3
    },
    {
      "name": "Chiayi",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 23.48,
      "lon": 120.45
    },
    {
      "name": "Hualien",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 23.97,
      "lon": 121.6
    },
    {
      "name": "Taitung",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 22.76,
      "lon": 121.14
    },
    {
      "name": "Yilan",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 24.7,
      "lon": 121.74
    },
    {
      "name": "Nantou",
      "country": "Taiwan",
      "tzOffset": 8.0,
      "lat": 23.91,
      "lon": 120.99
    },
    {
      "name": "Tokyo",
      "country": "Japan",
      "tzOffset": 9.0,
      "lat": 35.68,
      "lon": 139.69
    },
    {
      "name": "Osaka",
      "country": "Japan",
      "tzOffset": 9.0,
      "lat": 34.69,
      "lon": 135.5
    },
    {
      "name": "Kyoto",
      "country": "Japan",
      "tzOffset": 9.0,
      "lat": 35.01,
      "lon": 135.77
    },
    {
      "name": "Sapporo",
      "country": "Japan",
      "tzOffset": 9.0,
      "lat": 43.06,
      "lon": 141.35
    },
    {
      "name": "Seoul",
      "country": "South Korea",
      "tzOffset": 9.0,
      "lat": 37.57,
      "lon": 126.98
    },
    {
      "name": "Busan",
      "country": "South Korea",
      "tzOffset": 9.0,
      "lat": 35.18,
      "lon": 129.08
    },
    {
      "name": "Beijing",
      "country": "China",
      "tzOffset": 8.0,
      "lat": 39.9,
      "lon": 116.4
    },
    {
      "name": "Shanghai",
      "country": "China",
      "tzOffset": 8.0,
      "lat": 31.23,
      "lon": 121.47
    },
    {
      "name": "Hong Kong",
      "country": "Hong Kong",
      "tzOffset": 8.0,
      "lat": 22.32,
      "lon": 114.17
    },
    {
      "name": "Singapore",
      "country": "Singapore",
      "tzOffset": 8.0,
      "lat": 1.35,
      "lon": 103.82
    },
    {
      "name": "Bangkok",
      "country": "Thailand",
      "tzOffset": 7.0,
      "lat": 13.76,
      "lon": 100.5
    },
    {
      "name": "Kuala Lumpur",
      "country": "Malaysia",
      "tzOffset": 8.0,
      "lat": 3.14,
      "lon": 101.69
    },
    {
      "name": "Jakarta",
      "country": "Indonesia",
      "tzOffset": 7.0,
      "lat": -6.21,
      "lon": 106.85
    },
    {
      "name": "Manila",
      "country": "Philippines",
      "tzOffset": 8.0,
      "lat": 14.6,
      "lon": 120.98
    },
    {
      "name": "Hanoi",
      "country": "Vietnam",
      "tzOffset": 7.0,
      "lat": 21.03,
      "lon": 105.85
    },
    {
      "name": "Ho Chi Minh City",
      "country": "Vietnam",
      "tzOffset": 7.0,
      "lat": 10.82,
      "lon": 106.63
    },
    {
      "name": "Delhi",
      "country": "India",
      "tzOffset": 5.5,
      "lat": 28.61,
      "lon": 77.21
    },
    {
      "name": "Mumbai",
      "country": "India",
      "tzOffset": 5.5,
      "lat": 19.08,
      "lon": 72.88
    },
    {
      "name": "Dubai",
      "country": "UAE",
      "tzOffset": 4.0,
      "lat": 25.2,
      "lon": 55.27
    },
    {
      "name": "Istanbul",
      "country": "Turkey",
      "tzOffset": 3.0,
      "lat": 41.01,
      "lon": 28.98
    },
    {
      "name": "London",
      "country": "United Kingdom",
      "tzOffset": 0.0,
      "lat": 51.51,
      "lon": -0.13
    },
    {
      "name": "Paris",
      "country": "France",
      "tzOffset": 1.0,
      "lat": 48.86,
      "lon": 2.35
    },
    {
      "name": "Berlin",
      "country": "Germany",
      "tzOffset": 1.0,
      "lat": 52.52,
      "lon": 13.4
    },
    {
      "name": "Madrid",
      "country": "Spain",
      "tzOffset": 1.0,
      "lat": 40.42,
      "lon": -3.7
    },
    {
      "name": "Rome",
      "country": "Italy",
      "tzOffset": 1.0,
      "lat": 41.9,
      "lon": 12.5
    },
    {
      "name": "Amsterdam",
      "country": "Netherlands",
      "tzOffset": 1.0,
      "lat": 52.37,
      "lon": 4.9
    },
    {
      "name": "Zurich",
      "country": "Switzerland",
      "tzOffset": 1.0,
      "lat": 47.38,
      "lon": 8.54
    },
    {
      "name": "Vienna",
      "country": "Austria",
      "tzOffset": 1.0,
      "lat": 48.21,
      "lon": 16.37
    },
    {
      "name": "Stockholm",
      "country": "Sweden",
      "tzOffset": 1.0,
      "lat": 59.33,
      "lon": 18.07
    },
    {
      "name": "Oslo",
      "country": "Norway",
      "tzOffset": 1.0,
      "lat": 59.91,
      "lon": 10.75
    },
    {
      "name": "Copenhagen",
      "country": "Denmark",
      "tzOffset": 1.0,
      "lat": 55.68,
      "lon": 12.57
    },
    {
      "name": "Helsinki",
      "country": "Finland",
      "tzOffset": 2.0,
      "lat": 60.17,
      "lon": 24.94
    },
    {
      "name": "Reykjavik",
      "country": "Iceland",
      "tzOffset": 0.0,
      "lat": 64.15,
      "lon": -21.94
    },
    {
      "name": "Dublin",
      "country": "Ireland",
      "tzOffset": 0.0,
      "lat": 53.35,
      "lon": -6.26
    },
    {
      "name": "Lisbon",
      "country": "Portugal",
      "tzOffset": 0.0,
      "lat": 38.72,
      "lon": -9.14
    },
    {
      "name": "Athens",
      "country": "Greece",
      "tzOffset": 2.0,
      "lat": 37.98,
      "lon": 23.73
    },
    {
      "name": "Prague",
      "country": "Czechia",
      "tzOffset": 1.0,
      "lat": 50.08,
      "lon": 14.44
    },
    {
      "name": "Warsaw",
      "country": "Poland",
      "tzOffset": 1.0,
      "lat": 52.23,
      "lon": 21.01
    },
    {
      "name": "Budapest",
      "country": "Hungary",
      "tzOffset": 1.0,
      "lat": 47.5,
      "lon": 19.04
    },
    {
      "name": "Moscow",
      "country": "Russia",
      "tzOffset": 3.0,
      "lat": 55.76,
      "lon": 37.62
    },
    {
      "name": "New York",
      "country": "United States",
      "tzOffset": -5.0,
      "lat": 40.71,
      "lon": -74.01
    },
    {
      "name": "Los Angeles",
      "country": "United States",
      "tzOffset": -8.0,
      "lat": 34.05,
      "lon": -118.24
    },
    {
      "name": "San Francisco",
      "country": "United States",
      "tzOffset": -8.0,
      "lat": 37.77,
      "lon": -122.42
    },
    {
      "name": "Seattle",
      "country": "United States",
      "tzOffset": -8.0,
      "lat": 47.61,
      "lon": -122.33
    },
    {
      "name": "Chicago",
      "country": "United States",
      "tzOffset": -6.0,
      "lat": 41.88,
      "lon": -87.63
    },
    {
      "name": "Houston",
      "country": "United States",
      "tzOffset": -6.0,
      "lat": 29.76,
      "lon": -95.37
    },
    {
      "name": "Denver",
      "country": "United States",
      "tzOffset": -7.0,
      "lat": 39.74,
      "lon": -104.99
    },
    {
      "name": "Miami",
      "country": "United States",
      "tzOffset": -5.0,
      "lat": 25.76,
      "lon": -80.19
    },
    {
      "name": "Boston",
      "country": "United States",
      "tzOffset": -5.0,
      "lat": 42.36,
      "lon": -71.06
    },
    {
      "name": "Toronto",
      "country": "Canada",
      "tzOffset": -5.0,
      "lat": 43.65,
      "lon": -79.38
    },
    {
      "name": "Vancouver",
      "country": "Canada",
      "tzOffset": -8.0,
      "lat": 49.28,
      "lon": -123.12
    },
    {
      "name": "Montreal",
      "country": "Canada",
      "tzOffset": -5.0,
      "lat": 45.5,
      "lon": -73.57
    },
    {
      "name": "Mexico City",
      "country": "Mexico",
      "tzOffset": -6.0,
      "lat": 19.43,
      "lon": -99.13
    },
    {
      "name": "Sao Paulo",
      "country": "Brazil",
      "tzOffset": -3.0,
      "lat": -23.55,
      "lon": -46.63
    },
    {
      "name": "Buenos Aires",
      "country": "Argentina",
      "tzOffset": -3.0,
      "lat": -34.6,
      "lon": -58.38
    },
    {
      "name": "Santiago",
      "country": "Chile",
      "tzOffset": -4.0,
      "lat": -33.45,
      "lon": -70.67
    },
    {
      "name": "Lima",
      "country": "Peru",
      "tzOffset": -5.0,
      "lat": -12.05,
      "lon": -77.04
    },
    {
      "name": "Bogota",
      "country": "Colombia",
      "tzOffset": -5.0,
      "lat": 4.71,
      "lon": -74.07
    },
    {
      "name": "Sydney",
      "country": "Australia",
      "tzOffset": 10.0,
      "lat": -33.87,
      "lon": 151.21
    },
    {
      "name": "Melbourne",
      "country": "Australia",
      "tzOffset": 10.0,
      "lat": -37.81,
      "lon": 144.96
    },
    {
      "name": "Brisbane",
      "country": "Australia",
      "tzOffset": 10.0,
      "lat": -27.47,
      "lon": 153.03
    },
    {
      "name": "Perth",
      "country": "Australia",
      "tzOffset": 8.0,
      "lat": -31.95,
      "lon": 115.86
    },
    {
      "name": "Auckland",
      "country": "New Zealand",
      "tzOffset": 12.0,
      "lat": -36.85,
      "lon": 174.76
    },
    {
      "name": "Wellington",
      "country": "New Zealand",
      "tzOffset": 12.0,
      "lat": -41.29,
      "lon": 174.78
    },
    {
      "name": "Honolulu",
      "country": "United States",
      "tzOffset": -10.0,
      "lat": 21.31,
      "lon": -157.86
    },
    {
      "name": "Anchorage",
      "country": "United States",
      "tzOffset": -9.0,
      "lat": 61.22,
      "lon": -149.9
    },
    {
      "name": "Cairo",
      "country": "Egypt",
      "tzOffset": 2.0,
      "lat": 30.04,
      "lon": 31.24
    },
    {
      "name": "Nairobi",
      "country": "Kenya",
      "tzOffset": 3.0,
      "lat": -1.29,
      "lon": 36.82
    },
    {
      "name": "Lagos",
      "country": "Nigeria",
      "tzOffset": 1.0,
      "lat": 6.52,
      "lon": 3.37
    },
    {
      "name": "Johannesburg",
      "country": "South Africa",
      "tzOffset": 2.0,
      "lat": -26.2,
      "lon": 28.05
    },
    {
      "name": "Cape Town",
      "country": "South Africa",
      "tzOffset": 2.0,
      "lat": -33.92,
      "lon": 18.42
    },
    {
      "name": "Casablanca",
      "country": "Morocco",
      "tzOffset": 1.0,
      "lat": 33.57,
      "lon": -7.59
    },
    {
      "name": "Jerusalem",
      "country": "Israel",
      "tzOffset": 2.0,
      "lat": 31.77,
      "lon": 35.21
    },
    {
      "name": "Riyadh",
      "country": "Saudi Arabia",
      "tzOffset": 3.0,
      "lat": 24.71,
      "lon": 46.68
    },
    {
      "name": "Tehran",
      "country": "Iran",
      "tzOffset": 3.5,
      "lat": 35.69,
      "lon": 51.39
    },
    {
      "name": "Karachi",
      "country": "Pakistan",
      "tzOffset": 5.0,
      "lat": 24.86,
      "lon": 67.0
    },
    {
      "name": "Dhaka",
      "country": "Bangladesh",
      "tzOffset": 6.0,
      "lat": 23.81,
      "lon": 90.41
    },
    {
      "name": "Kathmandu",
      "country": "Nepal",
      "tzOffset": 5.75,
      "lat": 27.71,
      "lon": 85.32
    },
    {
      "name": "Colombo",
      "country": "Sri Lanka",
      "tzOffset": 5.5,
      "lat": 6.93,
      "lon": 79.86
    },
    {
      "name": "Yangon",
      "country": "Myanmar",
      "tzOffset": 6.5,
      "lat": 16.84,
      "lon": 96.17
    },
    {
      "name": "Phnom Penh",
      "country": "Cambodia",
      "tzOffset": 7.0,
      "lat": 11.56,
      "lon": 104.93
    },
    {
      "name": "Vientiane",
      "country": "Laos",
      "tzOffset": 7.0,
      "lat": 17.97,
      "lon": 102.63
    },
    {
      "name": "Ulaanbaatar",
      "country": "Mongolia",
      "tzOffset": 8.0,
      "lat": 47.92,
      "lon": 106.92
    },
    {
      "name": "Almaty",
      "country": "Kazakhstan",
      "tzOffset": 5.0,
      "lat": 43.24,
      "lon": 76.89
    },
    {
      "name": "Tashkent",
      "country": "Uzbekistan",
      "tzOffset": 5.0,
      "lat": 41.31,
      "lon": 69.24
    }
  ];
  Data.HOLIDAYS = [
    {
      "date": "1-1",
      "name": "元旦",
      "regions": [
        "TW",
        "US",
        "JP"
      ]
    },
    {
      "date": "2-28",
      "name": "和平紀念日",
      "regions": [
        "TW"
      ]
    },
    {
      "date": "4-4",
      "name": "兒童節",
      "regions": [
        "TW"
      ]
    },
    {
      "date": "4-5",
      "name": "清明節（約）",
      "regions": [
        "TW"
      ]
    },
    {
      "date": "5-1",
      "name": "勞動節",
      "regions": [
        "TW",
        "DE",
        "FR"
      ]
    },
    {
      "date": "10-10",
      "name": "國慶日",
      "regions": [
        "TW"
      ]
    },
    {
      "date": "12-25",
      "name": "聖誕節",
      "regions": [
        "US",
        "GB",
        "DE"
      ]
    },
    {
      "date": "1-26",
      "name": "澳洲日",
      "regions": [
        "AU"
      ]
    },
    {
      "date": "2-6",
      "name": "懷唐伊日",
      "regions": [
        "NZ"
      ]
    },
    {
      "date": "2-11",
      "name": "建國紀念日",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "3-1",
      "name": "三一節",
      "regions": [
        "KR"
      ]
    },
    {
      "date": "3-17",
      "name": "聖派翠克節",
      "regions": [
        "IE"
      ]
    },
    {
      "date": "4-25",
      "name": "澳紐軍團日",
      "regions": [
        "AU",
        "NZ"
      ]
    },
    {
      "date": "5-5",
      "name": "兒童日",
      "regions": [
        "JP",
        "KR"
      ]
    },
    {
      "date": "5-17",
      "name": "憲法日",
      "regions": [
        "NO"
      ]
    },
    {
      "date": "6-6",
      "name": "顯忠日",
      "regions": [
        "KR"
      ]
    },
    {
      "date": "6-19",
      "name": "六月節",
      "regions": [
        "US"
      ]
    },
    {
      "date": "7-1",
      "name": "加拿大日",
      "regions": [
        "CA"
      ]
    },
    {
      "date": "7-4",
      "name": "獨立日",
      "regions": [
        "US"
      ]
    },
    {
      "date": "7-14",
      "name": "國慶日",
      "regions": [
        "FR"
      ]
    },
    {
      "date": "8-9",
      "name": "國慶日",
      "regions": [
        "SG"
      ]
    },
    {
      "date": "8-15",
      "name": "光復節",
      "regions": [
        "KR"
      ]
    },
    {
      "date": "8-17",
      "name": "獨立日",
      "regions": [
        "ID"
      ]
    },
    {
      "date": "8-31",
      "name": "國慶日",
      "regions": [
        "MY"
      ]
    },
    {
      "date": "9-16",
      "name": "馬來西亞日",
      "regions": [
        "MY"
      ]
    },
    {
      "date": "10-3",
      "name": "統一日",
      "regions": [
        "DE"
      ]
    },
    {
      "date": "10-9",
      "name": "韓文日",
      "regions": [
        "KR"
      ]
    },
    {
      "date": "11-1",
      "name": "諸聖節",
      "regions": [
        "FR",
        "DE"
      ]
    },
    {
      "date": "11-11",
      "name": "退伍軍人日",
      "regions": [
        "US"
      ]
    },
    {
      "date": "12-6",
      "name": "獨立日",
      "regions": [
        "FI"
      ]
    },
    {
      "date": "12-26",
      "name": "節禮日",
      "regions": [
        "GB",
        "CA",
        "AU"
      ]
    },
    {
      "date": "1-6",
      "name": "主顯節",
      "regions": [
        "ES",
        "IT"
      ]
    },
    {
      "date": "3-21",
      "name": "人權日",
      "regions": [
        "ZA"
      ]
    },
    {
      "date": "4-27",
      "name": "自由日",
      "regions": [
        "ZA"
      ]
    },
    {
      "date": "6-2",
      "name": "共和日",
      "regions": [
        "IT"
      ]
    },
    {
      "date": "8-1",
      "name": "國慶日",
      "regions": [
        "CH"
      ]
    },
    {
      "date": "10-12",
      "name": "國慶日",
      "regions": [
        "ES"
      ]
    },
    {
      "date": "11-3",
      "name": "文化日",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "11-23",
      "name": "勤勞感謝日",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "12-23",
      "name": "天皇誕生日（舊）",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "2-14",
      "name": "情人節",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "3-8",
      "name": "婦女節",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "3-14",
      "name": "白色情人節",
      "regions": [
        "TW",
        "JP",
        "KR"
      ]
    },
    {
      "date": "4-1",
      "name": "愚人節",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "4-22",
      "name": "世界地球日",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "5-12",
      "name": "國際護理師節",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "6-5",
      "name": "世界環境日",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "9-21",
      "name": "國際和平日",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "10-31",
      "name": "萬聖節",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "11-11",
      "name": "雙十一",
      "regions": [
        "TW"
      ]
    },
    {
      "date": "12-24",
      "name": "平安夜",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "12-31",
      "name": "跨年夜",
      "regions": [
        "GLOBAL"
      ]
    },
    {
      "date": "1-15",
      "name": "成人之日（約）",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "7-15",
      "name": "海之日（約）",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "9-15",
      "name": "敬老之日（約）",
      "regions": [
        "JP"
      ]
    },
    {
      "date": "10-14",
      "name": "體育之日（約）",
      "regions": [
        "JP"
      ]
    }
  ];
  Data.LANGUAGES = [
    {
      "code": "zh-TW",
      "nativeName": "繁體中文（台灣）",
      "englishName": "Traditional Chinese"
    },
    {
      "code": "en",
      "nativeName": "English",
      "englishName": "English"
    },
    {
      "code": "ja",
      "nativeName": "日本語",
      "englishName": "Japanese"
    },
    {
      "code": "ko",
      "nativeName": "한국어",
      "englishName": "Korean"
    },
    {
      "code": "fr",
      "nativeName": "Français",
      "englishName": "French"
    },
    {
      "code": "de",
      "nativeName": "Deutsch",
      "englishName": "German"
    },
    {
      "code": "es",
      "nativeName": "Español",
      "englishName": "Spanish"
    },
    {
      "code": "it",
      "nativeName": "Italiano",
      "englishName": "Italian"
    },
    {
      "code": "pt",
      "nativeName": "Português",
      "englishName": "Portuguese"
    },
    {
      "code": "nl",
      "nativeName": "Nederlands",
      "englishName": "Dutch"
    },
    {
      "code": "sv",
      "nativeName": "Svenska",
      "englishName": "Swedish"
    },
    {
      "code": "da",
      "nativeName": "Dansk",
      "englishName": "Danish"
    },
    {
      "code": "no",
      "nativeName": "Norsk",
      "englishName": "Norwegian"
    },
    {
      "code": "fi",
      "nativeName": "Suomi",
      "englishName": "Finnish"
    },
    {
      "code": "pl",
      "nativeName": "Polski",
      "englishName": "Polish"
    },
    {
      "code": "cs",
      "nativeName": "Čeština",
      "englishName": "Czech"
    },
    {
      "code": "sk",
      "nativeName": "Slovenčina",
      "englishName": "Slovak"
    },
    {
      "code": "hu",
      "nativeName": "Magyar",
      "englishName": "Hungarian"
    },
    {
      "code": "ro",
      "nativeName": "Română",
      "englishName": "Romanian"
    },
    {
      "code": "bg",
      "nativeName": "Български",
      "englishName": "Bulgarian"
    },
    {
      "code": "hr",
      "nativeName": "Hrvatski",
      "englishName": "Croatian"
    },
    {
      "code": "sr",
      "nativeName": "Srpski",
      "englishName": "Serbian"
    },
    {
      "code": "sl",
      "nativeName": "Slovenščina",
      "englishName": "Slovenian"
    },
    {
      "code": "et",
      "nativeName": "Eesti",
      "englishName": "Estonian"
    },
    {
      "code": "lv",
      "nativeName": "Latviešu",
      "englishName": "Latvian"
    },
    {
      "code": "lt",
      "nativeName": "Lietuvių",
      "englishName": "Lithuanian"
    },
    {
      "code": "el",
      "nativeName": "Ελληνικά",
      "englishName": "Greek"
    },
    {
      "code": "tr",
      "nativeName": "Türkçe",
      "englishName": "Turkish"
    },
    {
      "code": "ru",
      "nativeName": "Русский",
      "englishName": "Russian"
    },
    {
      "code": "uk",
      "nativeName": "Українська",
      "englishName": "Ukrainian"
    },
    {
      "code": "ar",
      "nativeName": "العربية",
      "englishName": "Arabic"
    },
    {
      "code": "he",
      "nativeName": "עברית",
      "englishName": "Hebrew"
    },
    {
      "code": "fa",
      "nativeName": "فارسی",
      "englishName": "Persian"
    },
    {
      "code": "ur",
      "nativeName": "اردو",
      "englishName": "Urdu"
    },
    {
      "code": "hi",
      "nativeName": "हिन्दी",
      "englishName": "Hindi"
    },
    {
      "code": "bn",
      "nativeName": "বাংলা",
      "englishName": "Bengali"
    },
    {
      "code": "ta",
      "nativeName": "தமிழ்",
      "englishName": "Tamil"
    },
    {
      "code": "te",
      "nativeName": "తెలుగు",
      "englishName": "Telugu"
    },
    {
      "code": "mr",
      "nativeName": "मराठी",
      "englishName": "Marathi"
    },
    {
      "code": "th",
      "nativeName": "ไทย",
      "englishName": "Thai"
    },
    {
      "code": "vi",
      "nativeName": "Tiếng Việt",
      "englishName": "Vietnamese"
    },
    {
      "code": "id",
      "nativeName": "Bahasa Indonesia",
      "englishName": "Indonesian"
    },
    {
      "code": "ms",
      "nativeName": "Bahasa Melayu",
      "englishName": "Malay"
    },
    {
      "code": "fil",
      "nativeName": "Filipino",
      "englishName": "Filipino"
    },
    {
      "code": "km",
      "nativeName": "ខ្មែរ",
      "englishName": "Khmer"
    },
    {
      "code": "lo",
      "nativeName": "ລາວ",
      "englishName": "Lao"
    },
    {
      "code": "my",
      "nativeName": "မြန်မာ",
      "englishName": "Burmese"
    },
    {
      "code": "ne",
      "nativeName": "नेपाली",
      "englishName": "Nepali"
    },
    {
      "code": "si",
      "nativeName": "සිංහල",
      "englishName": "Sinhala"
    },
    {
      "code": "ka",
      "nativeName": "ქართული",
      "englishName": "Georgian"
    },
    {
      "code": "hy",
      "nativeName": "Հայերեն",
      "englishName": "Armenian"
    },
    {
      "code": "az",
      "nativeName": "Azərbaycan",
      "englishName": "Azerbaijani"
    },
    {
      "code": "kk",
      "nativeName": "Қазақша",
      "englishName": "Kazakh"
    },
    {
      "code": "uz",
      "nativeName": "Oʻzbek",
      "englishName": "Uzbek"
    },
    {
      "code": "mn",
      "nativeName": "Монгол",
      "englishName": "Mongolian"
    },
    {
      "code": "is",
      "nativeName": "Íslenska",
      "englishName": "Icelandic"
    },
    {
      "code": "ga",
      "nativeName": "Gaeilge",
      "englishName": "Irish"
    },
    {
      "code": "cy",
      "nativeName": "Cymraeg",
      "englishName": "Welsh"
    },
    {
      "code": "eu",
      "nativeName": "Euskara",
      "englishName": "Basque"
    },
    {
      "code": "ca",
      "nativeName": "Català",
      "englishName": "Catalan"
    },
    {
      "code": "gl",
      "nativeName": "Galego",
      "englishName": "Galician"
    },
    {
      "code": "mt",
      "nativeName": "Malti",
      "englishName": "Maltese"
    },
    {
      "code": "sq",
      "nativeName": "Shqip",
      "englishName": "Albanian"
    },
    {
      "code": "mk",
      "nativeName": "Македонски",
      "englishName": "Macedonian"
    },
    {
      "code": "bs",
      "nativeName": "Bosanski",
      "englishName": "Bosnian"
    },
    {
      "code": "af",
      "nativeName": "Afrikaans",
      "englishName": "Afrikaans"
    },
    {
      "code": "sw",
      "nativeName": "Kiswahili",
      "englishName": "Swahili"
    },
    {
      "code": "am",
      "nativeName": "አማርኛ",
      "englishName": "Amharic"
    }
  ];
  Data.UNITS = [
    {
      "category": "length",
      "code": "mm",
      "label": "毫米",
      "factor": 0.001
    },
    {
      "category": "length",
      "code": "cm",
      "label": "公分",
      "factor": 0.01
    },
    {
      "category": "length",
      "code": "m",
      "label": "公尺",
      "factor": 1
    },
    {
      "category": "length",
      "code": "km",
      "label": "公里",
      "factor": 1000
    },
    {
      "category": "length",
      "code": "in",
      "label": "英吋",
      "factor": 0.0254
    },
    {
      "category": "length",
      "code": "ft",
      "label": "英尺",
      "factor": 0.3048
    },
    {
      "category": "length",
      "code": "yd",
      "label": "碼",
      "factor": 0.9144
    },
    {
      "category": "length",
      "code": "mi",
      "label": "英里",
      "factor": 1609.344
    },
    {
      "category": "length",
      "code": "nmi",
      "label": "海里",
      "factor": 1852
    },
    {
      "category": "length",
      "code": "chi",
      "label": "台尺",
      "factor": 0.303
    },
    {
      "category": "length",
      "code": "cun",
      "label": "台寸",
      "factor": 0.0303
    },
    {
      "category": "length",
      "code": "li",
      "label": "里",
      "factor": 500
    },
    {
      "category": "mass",
      "code": "mg",
      "label": "毫克",
      "factor": 0.001
    },
    {
      "category": "mass",
      "code": "g",
      "label": "公克",
      "factor": 1
    },
    {
      "category": "mass",
      "code": "kg",
      "label": "公斤",
      "factor": 1000
    },
    {
      "category": "mass",
      "code": "t",
      "label": "公噸",
      "factor": 1000000
    },
    {
      "category": "mass",
      "code": "oz",
      "label": "盎司",
      "factor": 28.349523125
    },
    {
      "category": "mass",
      "code": "lb",
      "label": "磅",
      "factor": 453.59237
    },
    {
      "category": "mass",
      "code": "jin-tw",
      "label": "台斤",
      "factor": 600
    },
    {
      "category": "mass",
      "code": "liang",
      "label": "台兩",
      "factor": 37.5
    },
    {
      "category": "mass",
      "code": "carat",
      "label": "克拉",
      "factor": 0.2
    },
    {
      "category": "mass",
      "code": "stone",
      "label": "英石",
      "factor": 6350.29
    },
    {
      "category": "volume",
      "code": "ml",
      "label": "毫升",
      "factor": 0.001
    },
    {
      "category": "volume",
      "code": "l",
      "label": "公升",
      "factor": 1
    },
    {
      "category": "volume",
      "code": "m3",
      "label": "立方公尺",
      "factor": 1000
    },
    {
      "category": "volume",
      "code": "tsp",
      "label": "茶匙",
      "factor": 0.00492892
    },
    {
      "category": "volume",
      "code": "tbsp",
      "label": "湯匙",
      "factor": 0.0147868
    },
    {
      "category": "volume",
      "code": "cup",
      "label": "杯",
      "factor": 0.236588
    },
    {
      "category": "volume",
      "code": "floz",
      "label": "液體盎司",
      "factor": 0.0295735
    },
    {
      "category": "volume",
      "code": "gal",
      "label": "加侖",
      "factor": 3.78541
    },
    {
      "category": "volume",
      "code": "pint",
      "label": "品脫",
      "factor": 0.473176
    },
    {
      "category": "volume",
      "code": "dou",
      "label": "台斗",
      "factor": 18.04
    },
    {
      "category": "area",
      "code": "cm2",
      "label": "平方公分",
      "factor": 0.0001
    },
    {
      "category": "area",
      "code": "m2",
      "label": "平方公尺",
      "factor": 1
    },
    {
      "category": "area",
      "code": "ha",
      "label": "公頃",
      "factor": 10000
    },
    {
      "category": "area",
      "code": "km2",
      "label": "平方公里",
      "factor": 1000000
    },
    {
      "category": "area",
      "code": "ping",
      "label": "坪",
      "factor": 3.30579
    },
    {
      "category": "area",
      "code": "jia",
      "label": "甲",
      "factor": 9699.17
    },
    {
      "category": "area",
      "code": "acre",
      "label": "英畝",
      "factor": 4046.86
    },
    {
      "category": "area",
      "code": "ft2",
      "label": "平方英尺",
      "factor": 0.092903
    },
    {
      "category": "area",
      "code": "in2",
      "label": "平方英吋",
      "factor": 0.00064516
    },
    {
      "category": "speed",
      "code": "mps",
      "label": "公尺/秒",
      "factor": 1
    },
    {
      "category": "speed",
      "code": "kmh",
      "label": "公里/時",
      "factor": 0.277778
    },
    {
      "category": "speed",
      "code": "mph",
      "label": "英里/時",
      "factor": 0.44704
    },
    {
      "category": "speed",
      "code": "knot",
      "label": "節",
      "factor": 0.514444
    },
    {
      "category": "speed",
      "code": "mach",
      "label": "馬赫（海平面約）",
      "factor": 340.29
    },
    {
      "category": "speed",
      "code": "c",
      "label": "光速",
      "factor": 299792458
    },
    {
      "category": "data",
      "code": "bit",
      "label": "位元",
      "factor": 0.125
    },
    {
      "category": "data",
      "code": "B",
      "label": "位元組",
      "factor": 1
    },
    {
      "category": "data",
      "code": "KB",
      "label": "KB",
      "factor": 1000
    },
    {
      "category": "data",
      "code": "MB",
      "label": "MB",
      "factor": 1000000
    },
    {
      "category": "data",
      "code": "GB",
      "label": "GB",
      "factor": 1000000000
    },
    {
      "category": "data",
      "code": "TB",
      "label": "TB",
      "factor": 1000000000000
    },
    {
      "category": "data",
      "code": "KiB",
      "label": "KiB",
      "factor": 1024
    },
    {
      "category": "data",
      "code": "MiB",
      "label": "MiB",
      "factor": 1048576
    },
    {
      "category": "data",
      "code": "GiB",
      "label": "GiB",
      "factor": 1073741824
    },
    {
      "category": "data",
      "code": "TiB",
      "label": "TiB",
      "factor": 1099511627776
    },
    {
      "category": "time",
      "code": "ms",
      "label": "毫秒",
      "factor": 0.001
    },
    {
      "category": "time",
      "code": "s",
      "label": "秒",
      "factor": 1
    },
    {
      "category": "time",
      "code": "min",
      "label": "分鐘",
      "factor": 60
    },
    {
      "category": "time",
      "code": "h",
      "label": "小時",
      "factor": 3600
    },
    {
      "category": "time",
      "code": "day",
      "label": "天",
      "factor": 86400
    },
    {
      "category": "time",
      "code": "week",
      "label": "週",
      "factor": 604800
    },
    {
      "category": "time",
      "code": "month",
      "label": "月（約）",
      "factor": 2629746
    },
    {
      "category": "time",
      "code": "year",
      "label": "年",
      "factor": 31556952
    },
    {
      "category": "energy",
      "code": "J",
      "label": "焦耳",
      "factor": 1
    },
    {
      "category": "energy",
      "code": "kJ",
      "label": "千焦",
      "factor": 1000
    },
    {
      "category": "energy",
      "code": "cal",
      "label": "卡路里",
      "factor": 4.184
    },
    {
      "category": "energy",
      "code": "kcal",
      "label": "大卡",
      "factor": 4184
    },
    {
      "category": "energy",
      "code": "Wh",
      "label": "瓦時",
      "factor": 3600
    },
    {
      "category": "energy",
      "code": "kWh",
      "label": "度（千瓦時）",
      "factor": 3600000
    },
    {
      "category": "energy",
      "code": "BTU",
      "label": "BTU",
      "factor": 1055.06
    },
    {
      "category": "energy",
      "code": "eV",
      "label": "電子伏特",
      "factor": 1.602e-19
    },
    {
      "category": "pressure",
      "code": "Pa",
      "label": "帕斯卡",
      "factor": 1
    },
    {
      "category": "pressure",
      "code": "hPa",
      "label": "百帕",
      "factor": 100
    },
    {
      "category": "pressure",
      "code": "kPa",
      "label": "千帕",
      "factor": 1000
    },
    {
      "category": "pressure",
      "code": "bar",
      "label": "巴",
      "factor": 100000
    },
    {
      "category": "pressure",
      "code": "atm",
      "label": "大氣壓",
      "factor": 101325
    },
    {
      "category": "pressure",
      "code": "mmHg",
      "label": "毫米汞柱",
      "factor": 133.322
    },
    {
      "category": "pressure",
      "code": "psi",
      "label": "psi",
      "factor": 6894.76
    },
    {
      "category": "power",
      "code": "W",
      "label": "瓦",
      "factor": 1
    },
    {
      "category": "power",
      "code": "kW",
      "label": "千瓦",
      "factor": 1000
    },
    {
      "category": "power",
      "code": "MW",
      "label": "百萬瓦",
      "factor": 1000000
    },
    {
      "category": "power",
      "code": "hp",
      "label": "馬力",
      "factor": 745.7
    },
    {
      "category": "power",
      "code": "ps",
      "label": "公制馬力",
      "factor": 735.5
    },
    {
      "category": "angle",
      "code": "deg",
      "label": "度",
      "factor": 1
    },
    {
      "category": "angle",
      "code": "rad",
      "label": "弧度",
      "factor": 57.29578
    },
    {
      "category": "angle",
      "code": "grad",
      "label": "百分度",
      "factor": 0.9
    },
    {
      "category": "angle",
      "code": "turn",
      "label": "圈",
      "factor": 360
    },
    {
      "category": "angle",
      "code": "arcmin",
      "label": "角分",
      "factor": 0.0166667
    },
    {
      "category": "angle",
      "code": "arcsec",
      "label": "角秒",
      "factor": 0.00027778
    },
    {
      "category": "fuel",
      "code": "kml",
      "label": "公里/公升",
      "factor": 1
    },
    {
      "category": "fuel",
      "code": "l100",
      "label": "公升/百公里（倒數）",
      "factor": 1
    },
    {
      "category": "fuel",
      "code": "mpg",
      "label": "英里/加侖",
      "factor": 0.425144
    }
  ];
  Data.STORE_META = {
    "settings": {
      "id": "settings",
      "name": "設定",
      "category": "Utilities",
      "blurb": "調整桌布、外觀、通知、隱私與系統偏好。",
      "developer": "WhiskyBoss",
      "sizeMB": 50.1,
      "rating": 4.3,
      "ratingCount": 5967,
      "ageRating": "9+",
      "version": "4.8.4",
      "updatedDaysAgo": 76,
      "features": [
        "深色模式支援",
        "鍵盤快速鍵",
        "資料匯出",
        "分割畫面支援"
      ],
      "screenshots": [
        "設定 主畫面（示意）",
        "設定 詳細檢視（示意）",
        "設定 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.1.0",
          "daysAgo": 155,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "6.6.0",
          "daysAgo": 23,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 613,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Ken",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "store": {
      "id": "store",
      "name": "App Store",
      "category": "Utilities",
      "blurb": "瀏覽、安裝或隱藏 WhiskyBossPad 上的 App。",
      "developer": "WhiskyBoss",
      "sizeMB": 328.0,
      "rating": 4.5,
      "ratingCount": 6817,
      "ageRating": "4+",
      "version": "6.9.3",
      "updatedDaysAgo": 70,
      "features": [
        "小工具支援",
        "鍵盤快速鍵",
        "資料匯出",
        "分割畫面支援"
      ],
      "screenshots": [
        "App Store 主畫面（示意）",
        "App Store 詳細檢視（示意）",
        "App Store 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "4.7.0",
          "daysAgo": 149,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "6.3.0",
          "daysAgo": 17,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 402,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "camera": {
      "id": "camera",
      "name": "相機",
      "category": "Photo & Video",
      "blurb": "拍照、錄影與即時濾鏡（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 320.8,
      "rating": 4.7,
      "ratingCount": 59055,
      "ageRating": "9+",
      "version": "1.9.3",
      "updatedDaysAgo": 40,
      "features": [
        "離線可用",
        "批次整理",
        "即時預覽",
        "分享面板"
      ],
      "screenshots": [
        "相機 主畫面（示意）",
        "相機 詳細檢視（示意）",
        "相機 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.4.0",
          "daysAgo": 93,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.1.0",
          "daysAgo": 16,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 506,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小波",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "photos": {
      "id": "photos",
      "name": "照片",
      "category": "Photo & Video",
      "blurb": "瀏覽、整理與編輯照片圖庫。",
      "developer": "WhiskyBoss",
      "sizeMB": 161.0,
      "rating": 4.7,
      "ratingCount": 57646,
      "ageRating": "12+",
      "version": "5.6.3",
      "updatedDaysAgo": 31,
      "features": [
        "濾鏡收藏",
        "分享面板",
        "批次整理",
        "小工具支援"
      ],
      "screenshots": [
        "照片 主畫面（示意）",
        "照片 詳細檢視（示意）",
        "照片 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.4.0",
          "daysAgo": 155,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.3.0",
          "daysAgo": 22,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 569,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "阿哲",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "messages": {
      "id": "messages",
      "name": "訊息",
      "category": "Social",
      "blurb": "與朋友傳訊息、貼圖與反應。",
      "developer": "WhiskyBoss",
      "sizeMB": 246.8,
      "rating": 4.4,
      "ratingCount": 8277,
      "ageRating": "4+",
      "version": "6.1.2",
      "updatedDaysAgo": 11,
      "features": [
        "搜尋紀錄",
        "小工具支援",
        "深色模式支援",
        "隱私控制"
      ],
      "screenshots": [
        "訊息 主畫面（示意）",
        "訊息 詳細檢視（示意）",
        "訊息 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.2.0",
          "daysAgo": 38,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.7.0",
          "daysAgo": 26,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 295,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小葵",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "mail": {
      "id": "mail",
      "name": "郵件",
      "category": "Productivity",
      "blurb": "收發與整理電子郵件（示意信箱）。",
      "developer": "WhiskyBoss",
      "sizeMB": 189.9,
      "rating": 4.2,
      "ratingCount": 24318,
      "ageRating": "4+",
      "version": "2.1.1",
      "updatedDaysAgo": 78,
      "features": [
        "搜尋與篩選",
        "鍵盤快速鍵",
        "資料夾整理",
        "提醒通知"
      ],
      "screenshots": [
        "郵件 主畫面（示意）",
        "郵件 詳細檢視（示意）",
        "郵件 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.9.0",
          "daysAgo": 40,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.2.0",
          "daysAgo": 9,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 434,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "maps": {
      "id": "maps",
      "name": "地圖",
      "category": "Navigation",
      "blurb": "探索城市、路線與地點（示意地圖）。",
      "developer": "WhiskyBoss",
      "sizeMB": 217.9,
      "rating": 4.0,
      "ratingCount": 45439,
      "ageRating": "4+",
      "version": "1.5.1",
      "updatedDaysAgo": 65,
      "features": [
        "收藏地點",
        "分割畫面支援",
        "離線地圖（示意）",
        "路線規劃"
      ],
      "screenshots": [
        "地圖 主畫面（示意）",
        "地圖 詳細檢視（示意）",
        "地圖 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.7.0",
          "daysAgo": 55,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.5.0",
          "daysAgo": 11,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 231,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Leo",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "weather": {
      "id": "weather",
      "name": "天氣",
      "category": "Weather",
      "blurb": "逐時與逐日天氣預報（模擬資料）。",
      "developer": "WhiskyBoss",
      "sizeMB": 55.1,
      "rating": 4.9,
      "ratingCount": 24726,
      "ageRating": "9+",
      "version": "3.3.5",
      "updatedDaysAgo": 85,
      "features": [
        "降雨提醒",
        "多城市",
        "模擬資料標示",
        "深色模式支援"
      ],
      "screenshots": [
        "天氣 主畫面（示意）",
        "天氣 詳細檢視（示意）",
        "天氣 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.1.0",
          "daysAgo": 73,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.3.0",
          "daysAgo": 19,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 607,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Sam",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "clock": {
      "id": "clock",
      "name": "時鐘",
      "category": "Utilities",
      "blurb": "世界時鐘、鬧鐘、碼錶與計時器。",
      "developer": "WhiskyBoss",
      "sizeMB": 126.0,
      "rating": 4.7,
      "ratingCount": 41636,
      "ageRating": "4+",
      "version": "5.6.2",
      "updatedDaysAgo": 72,
      "features": [
        "離線可用",
        "小工具支援",
        "深色模式支援",
        "鍵盤快速鍵"
      ],
      "screenshots": [
        "時鐘 主畫面（示意）",
        "時鐘 詳細檢視（示意）",
        "時鐘 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.8.0",
          "daysAgo": 116,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.8.0",
          "daysAgo": 18,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 453,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "calendar": {
      "id": "calendar",
      "name": "行事曆",
      "category": "Productivity",
      "blurb": "行程、提醒與節日一覽。",
      "developer": "WhiskyBoss",
      "sizeMB": 220.9,
      "rating": 4.2,
      "ratingCount": 33399,
      "ageRating": "9+",
      "version": "6.1.1",
      "updatedDaysAgo": 42,
      "features": [
        "分割畫面支援",
        "匯出備份",
        "搜尋與篩選",
        "鍵盤快速鍵"
      ],
      "screenshots": [
        "行事曆 主畫面（示意）",
        "行事曆 詳細檢視（示意）",
        "行事曆 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.2.0",
          "daysAgo": 106,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.9.0",
          "daysAgo": 23,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 422,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "怡君",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "notes": {
      "id": "notes",
      "name": "備忘錄",
      "category": "Productivity",
      "blurb": "快速筆記、清單與資料夾。",
      "developer": "WhiskyBoss",
      "sizeMB": 273.1,
      "rating": 4.8,
      "ratingCount": 74974,
      "ageRating": "4+",
      "version": "6.5.7",
      "updatedDaysAgo": 10,
      "features": [
        "匯出備份",
        "資料夾整理",
        "提醒通知",
        "分割畫面支援"
      ],
      "screenshots": [
        "備忘錄 主畫面（示意）",
        "備忘錄 詳細檢視（示意）",
        "備忘錄 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.5.0",
          "daysAgo": 133,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.2.0",
          "daysAgo": 24,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 526,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Nora",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "music": {
      "id": "music",
      "name": "音樂",
      "category": "Music",
      "blurb": "播放清單、專輯與即時歌詞（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 35.1,
      "rating": 4.4,
      "ratingCount": 26340,
      "ageRating": "4+",
      "version": "3.5.1",
      "updatedDaysAgo": 10,
      "features": [
        "背景播放",
        "離線下載（示意）",
        "小工具支援",
        "歌詞顯示"
      ],
      "screenshots": [
        "音樂 主畫面（示意）",
        "音樂 詳細檢視（示意）",
        "音樂 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.7.0",
          "daysAgo": 60,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.5.0",
          "daysAgo": 5,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 559,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "videos": {
      "id": "videos",
      "name": "影片",
      "category": "Entertainment",
      "blurb": "電影與節目收藏（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 252.6,
      "rating": 4.7,
      "ratingCount": 74909,
      "ageRating": "4+",
      "version": "1.8.3",
      "updatedDaysAgo": 72,
      "features": [
        "收藏清單",
        "分享面板",
        "子母畫面",
        "離線下載（示意）"
      ],
      "screenshots": [
        "影片 主畫面（示意）",
        "影片 詳細檢視（示意）",
        "影片 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.2.0",
          "daysAgo": 91,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.2.0",
          "daysAgo": 16,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 246,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Sam",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "browser": {
      "id": "browser",
      "name": "瀏覽器",
      "category": "Utilities",
      "blurb": "分頁瀏覽與書籤（示意頁面）。",
      "developer": "WhiskyBoss",
      "sizeMB": 162.4,
      "rating": 4.4,
      "ratingCount": 58374,
      "ageRating": "12+",
      "version": "5.1.3",
      "updatedDaysAgo": 70,
      "features": [
        "鍵盤快速鍵",
        "小工具支援",
        "資料匯出",
        "分割畫面支援"
      ],
      "screenshots": [
        "瀏覽器 主畫面（示意）",
        "瀏覽器 詳細檢視（示意）",
        "瀏覽器 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "4.1.0",
          "daysAgo": 161,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "6.9.0",
          "daysAgo": 21,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 653,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "阿哲",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "calculator": {
      "id": "calculator",
      "name": "計算機",
      "category": "Utilities",
      "blurb": "標準與科學計算、單位換算。",
      "developer": "WhiskyBoss",
      "sizeMB": 126.2,
      "rating": 4.4,
      "ratingCount": 71186,
      "ageRating": "4+",
      "version": "4.9.4",
      "updatedDaysAgo": 12,
      "features": [
        "深色模式支援",
        "分割畫面支援",
        "資料匯出",
        "鍵盤快速鍵"
      ],
      "screenshots": [
        "計算機 主畫面（示意）",
        "計算機 詳細檢視（示意）",
        "計算機 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.6.0",
          "daysAgo": 142,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.2.0",
          "daysAgo": 26,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 676,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Nora",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "health": {
      "id": "health",
      "name": "健康",
      "category": "Health & Fitness",
      "blurb": "步數、心率與睡眠摘要（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 401.5,
      "rating": 3.8,
      "ratingCount": 94966,
      "ageRating": "4+",
      "version": "4.5.8",
      "updatedDaysAgo": 6,
      "features": [
        "提醒通知",
        "資料匯出",
        "趨勢圖表",
        "目標設定"
      ],
      "screenshots": [
        "健康 主畫面（示意）",
        "健康 詳細檢視（示意）",
        "健康 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.0.0",
          "daysAgo": 67,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.9.0",
          "daysAgo": 11,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 419,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Mina",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "wallet": {
      "id": "wallet",
      "name": "錢包",
      "category": "Finance",
      "blurb": "卡片、票券與餘額（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 405.2,
      "rating": 4.6,
      "ratingCount": 6098,
      "ageRating": "4+",
      "version": "5.5.8",
      "updatedDaysAgo": 10,
      "features": [
        "隱私鎖定",
        "走勢圖表",
        "價格提醒（示意）",
        "小工具支援"
      ],
      "screenshots": [
        "錢包 主畫面（示意）",
        "錢包 詳細檢視（示意）",
        "錢包 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.8.0",
          "daysAgo": 124,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.1.0",
          "daysAgo": 10,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 516,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小波",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "files": {
      "id": "files",
      "name": "檔案",
      "category": "Productivity",
      "blurb": "瀏覽 WhiskyBossPad 虛擬檔案系統。",
      "developer": "WhiskyBoss",
      "sizeMB": 44.1,
      "rating": 4.2,
      "ratingCount": 1955,
      "ageRating": "4+",
      "version": "1.4.2",
      "updatedDaysAgo": 61,
      "features": [
        "鍵盤快速鍵",
        "分割畫面支援",
        "匯出備份",
        "資料夾整理"
      ],
      "screenshots": [
        "檔案 主畫面（示意）",
        "檔案 詳細檢視（示意）",
        "檔案 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.7.0",
          "daysAgo": 37,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.4.0",
          "daysAgo": 25,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 587,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "facetime": {
      "id": "facetime",
      "name": "FaceTime",
      "category": "Social",
      "blurb": "視訊與語音通話（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 21.5,
      "rating": 4.6,
      "ratingCount": 17809,
      "ageRating": "4+",
      "version": "2.6.1",
      "updatedDaysAgo": 35,
      "features": [
        "即時通知",
        "表情反應",
        "搜尋紀錄",
        "隱私控制"
      ],
      "screenshots": [
        "FaceTime 主畫面（示意）",
        "FaceTime 詳細檢視（示意）",
        "FaceTime 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.8.0",
          "daysAgo": 71,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "2.7.0",
          "daysAgo": 17,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 377,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "voicememos": {
      "id": "voicememos",
      "name": "語音備忘錄",
      "category": "Utilities",
      "blurb": "錄音、剪輯與逐字稿（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 305.9,
      "rating": 4.5,
      "ratingCount": 91428,
      "ageRating": "4+",
      "version": "1.3.0",
      "updatedDaysAgo": 6,
      "features": [
        "深色模式支援",
        "小工具支援",
        "離線可用",
        "分割畫面支援"
      ],
      "screenshots": [
        "語音備忘錄 主畫面（示意）",
        "語音備忘錄 詳細檢視（示意）",
        "語音備忘錄 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.1.0",
          "daysAgo": 123,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.9.0",
          "daysAgo": 5,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 517,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Sam",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "compass": {
      "id": "compass",
      "name": "指南針",
      "category": "Navigation",
      "blurb": "方位、海拔與座標（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 349.0,
      "rating": 3.9,
      "ratingCount": 81643,
      "ageRating": "4+",
      "version": "3.8.3",
      "updatedDaysAgo": 49,
      "features": [
        "即時路況（示意）",
        "小工具支援",
        "路線規劃",
        "分割畫面支援"
      ],
      "screenshots": [
        "指南針 主畫面（示意）",
        "指南針 詳細檢視（示意）",
        "指南針 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "4.3.0",
          "daysAgo": 116,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.2.0",
          "daysAgo": 18,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 538,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "怡君",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "stocks": {
      "id": "stocks",
      "name": "股市",
      "category": "Finance",
      "blurb": "自選股與走勢圖（示意，非投資建議）。",
      "developer": "WhiskyBoss",
      "sizeMB": 5.7,
      "rating": 4.5,
      "ratingCount": 38433,
      "ageRating": "4+",
      "version": "3.9.6",
      "updatedDaysAgo": 28,
      "features": [
        "隱私鎖定",
        "小工具支援",
        "價格提醒（示意）",
        "資料匯出"
      ],
      "screenshots": [
        "股市 主畫面（示意）",
        "股市 詳細檢視（示意）",
        "股市 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.6.0",
          "daysAgo": 41,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "6.5.0",
          "daysAgo": 24,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 333,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "怡君",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "阿哲",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "功能完整，離線也能用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "books": {
      "id": "books",
      "name": "圖書",
      "category": "Books",
      "blurb": "電子書收藏與閱讀進度。",
      "developer": "WhiskyBoss",
      "sizeMB": 282.7,
      "rating": 3.8,
      "ratingCount": 71939,
      "ageRating": "9+",
      "version": "2.1.3",
      "updatedDaysAgo": 50,
      "features": [
        "離線閱讀",
        "書籤筆記",
        "字體調整",
        "閱讀進度"
      ],
      "screenshots": [
        "圖書 主畫面（示意）",
        "圖書 詳細檢視（示意）",
        "圖書 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.5.0",
          "daysAgo": 41,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "2.9.0",
          "daysAgo": 14,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 416,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小波",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "podcasts": {
      "id": "podcasts",
      "name": "Podcasts",
      "category": "Entertainment",
      "blurb": "節目訂閱與播放清單（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 370.8,
      "rating": 4.6,
      "ratingCount": 35235,
      "ageRating": "9+",
      "version": "6.7.8",
      "updatedDaysAgo": 88,
      "features": [
        "分享面板",
        "離線下載（示意）",
        "子母畫面",
        "深色模式支援"
      ],
      "screenshots": [
        "Podcasts 主畫面（示意）",
        "Podcasts 詳細檢視（示意）",
        "Podcasts 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.6.0",
          "daysAgo": 96,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "2.7.0",
          "daysAgo": 8,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 376,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "阿哲",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "translate": {
      "id": "translate",
      "name": "翻譯",
      "category": "Utilities",
      "blurb": "多語言文字與對話翻譯（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 26.3,
      "rating": 4.2,
      "ratingCount": 22777,
      "ageRating": "12+",
      "version": "2.4.7",
      "updatedDaysAgo": 48,
      "features": [
        "資料匯出",
        "分割畫面支援",
        "小工具支援",
        "離線可用"
      ],
      "screenshots": [
        "翻譯 主畫面（示意）",
        "翻譯 詳細檢視（示意）",
        "翻譯 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.6.0",
          "daysAgo": 106,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.3.0",
          "daysAgo": 10,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 256,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小葵",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "measure": {
      "id": "measure",
      "name": "測距儀",
      "category": "Utilities",
      "blurb": "以相機測量長度與面積（示意）。",
      "developer": "WhiskyBoss",
      "sizeMB": 28.5,
      "rating": 4.2,
      "ratingCount": 47030,
      "ageRating": "4+",
      "version": "1.4.4",
      "updatedDaysAgo": 79,
      "features": [
        "鍵盤快速鍵",
        "離線可用",
        "資料匯出",
        "小工具支援"
      ],
      "screenshots": [
        "測距儀 主畫面（示意）",
        "測距儀 詳細檢視（示意）",
        "測距儀 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.5.0",
          "daysAgo": 137,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.7.0",
          "daysAgo": 22,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 607,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小波",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Ken",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Sam",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "shortcuts": {
      "id": "shortcuts",
      "name": "捷徑",
      "category": "Productivity",
      "blurb": "自動化流程與快速動作。",
      "developer": "WhiskyBoss",
      "sizeMB": 214.8,
      "rating": 4.2,
      "ratingCount": 56514,
      "ageRating": "9+",
      "version": "5.1.6",
      "updatedDaysAgo": 47,
      "features": [
        "鍵盤快速鍵",
        "分割畫面支援",
        "搜尋與篩選",
        "匯出備份"
      ],
      "screenshots": [
        "捷徑 主畫面（示意）",
        "捷徑 詳細檢視（示意）",
        "捷徑 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.2.0",
          "daysAgo": 136,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.5.0",
          "daysAgo": 9,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 365,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "gravity-painter": {
      "id": "gravity-painter",
      "name": "Gravity Painter",
      "category": "Games",
      "blurb": "以重力引導顏料作畫的物理遊戲。",
      "developer": "WhiskyBoss",
      "sizeMB": 220.7,
      "rating": 4.3,
      "ratingCount": 96000,
      "ageRating": "12+",
      "version": "1.3.0",
      "updatedDaysAgo": 48,
      "features": [
        "成就系統",
        "排行榜（本機）",
        "暫停選單",
        "存檔進度"
      ],
      "screenshots": [
        "Gravity Painter 主畫面（示意）",
        "Gravity Painter 詳細檢視（示意）",
        "Gravity Painter 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.9.0",
          "daysAgo": 64,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.9.0",
          "daysAgo": 25,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 644,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "echo-cave": {
      "id": "echo-cave",
      "name": "Echo Cave",
      "category": "Games",
      "blurb": "靠回聲探路的洞穴冒險。",
      "developer": "WhiskyBoss",
      "sizeMB": 375.1,
      "rating": 4.0,
      "ratingCount": 23128,
      "ageRating": "12+",
      "version": "4.9.0",
      "updatedDaysAgo": 53,
      "features": [
        "存檔進度",
        "排行榜（本機）",
        "成就系統",
        "新手教學"
      ],
      "screenshots": [
        "Echo Cave 主畫面（示意）",
        "Echo Cave 詳細檢視（示意）",
        "Echo Cave 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.7.0",
          "daysAgo": 73,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "2.8.0",
          "daysAgo": 25,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 233,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小葵",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "time-loop-chef": {
      "id": "time-loop-chef",
      "name": "Time Loop Chef",
      "category": "Games",
      "blurb": "在時間迴圈裡完成料理訂單。",
      "developer": "WhiskyBoss",
      "sizeMB": 190.4,
      "rating": 4.1,
      "ratingCount": 23026,
      "ageRating": "9+",
      "version": "5.7.7",
      "updatedDaysAgo": 8,
      "features": [
        "成就系統",
        "音效與震動",
        "暫停選單",
        "新手教學"
      ],
      "screenshots": [
        "Time Loop Chef 主畫面（示意）",
        "Time Loop Chef 詳細檢視（示意）",
        "Time Loop Chef 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.0.0",
          "daysAgo": 107,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.4.0",
          "daysAgo": 14,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 414,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Sam",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "orbit-weaver": {
      "id": "orbit-weaver",
      "name": "Orbit Weaver",
      "category": "Games",
      "blurb": "編織軌道、守護行星系統。",
      "developer": "WhiskyBoss",
      "sizeMB": 54.8,
      "rating": 4.6,
      "ratingCount": 35023,
      "ageRating": "4+",
      "version": "5.2.8",
      "updatedDaysAgo": 87,
      "features": [
        "排行榜（本機）",
        "暫停選單",
        "成就系統",
        "音效與震動"
      ],
      "screenshots": [
        "Orbit Weaver 主畫面（示意）",
        "Orbit Weaver 詳細檢視（示意）",
        "Orbit Weaver 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.9.0",
          "daysAgo": 74,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.8.0",
          "daysAgo": 29,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 424,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "signal-lost": {
      "id": "signal-lost",
      "name": "Signal Lost",
      "category": "Games",
      "blurb": "修復深空訊號的解謎冒險。",
      "developer": "WhiskyBoss",
      "sizeMB": 191.3,
      "rating": 4.1,
      "ratingCount": 89140,
      "ageRating": "4+",
      "version": "5.9.5",
      "updatedDaysAgo": 14,
      "features": [
        "新手教學",
        "音效與震動",
        "存檔進度",
        "成就系統"
      ],
      "screenshots": [
        "Signal Lost 主畫面（示意）",
        "Signal Lost 詳細檢視（示意）",
        "Signal Lost 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.6.0",
          "daysAgo": 43,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.7.0",
          "daysAgo": 11,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 508,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Ken",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Ken",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "Sam",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "paper-plane": {
      "id": "paper-plane",
      "name": "Paper Plane Post",
      "category": "Games",
      "blurb": "駕駛紙飛機送信穿越城市。",
      "developer": "WhiskyBoss",
      "sizeMB": 338.4,
      "rating": 3.9,
      "ratingCount": 7581,
      "ageRating": "4+",
      "version": "6.2.8",
      "updatedDaysAgo": 12,
      "features": [
        "成就系統",
        "音效與震動",
        "排行榜（本機）",
        "暫停選單"
      ],
      "screenshots": [
        "Paper Plane Post 主畫面（示意）",
        "Paper Plane Post 詳細檢視（示意）",
        "Paper Plane Post 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.7.0",
          "daysAgo": 151,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.2.0",
          "daysAgo": 6,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 429,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Sam",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "小工具很實用，每天都看。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "mushroom-kingdom": {
      "id": "mushroom-kingdom",
      "name": "Mushroom Kingdom Sim",
      "category": "Games",
      "blurb": "經營蘑菇王國的模擬遊戲。",
      "developer": "WhiskyBoss",
      "sizeMB": 419.8,
      "rating": 4.8,
      "ratingCount": 19603,
      "ageRating": "9+",
      "version": "5.8.0",
      "updatedDaysAgo": 23,
      "features": [
        "暫停選單",
        "排行榜（本機）",
        "新手教學",
        "音效與震動"
      ],
      "screenshots": [
        "Mushroom Kingdom Sim 主畫面（示意）",
        "Mushroom Kingdom Sim 詳細檢視（示意）",
        "Mushroom Kingdom Sim 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "6.3.0",
          "daysAgo": 157,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 8,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 452,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Sam",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Ken",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "功能完整，離線也能用。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "neon-samurai": {
      "id": "neon-samurai",
      "name": "Neon Samurai Rhythm",
      "category": "Games",
      "blurb": "霓虹武士節奏斬擊。",
      "developer": "WhiskyBoss",
      "sizeMB": 122.2,
      "rating": 3.9,
      "ratingCount": 21760,
      "ageRating": "4+",
      "version": "2.8.6",
      "updatedDaysAgo": 59,
      "features": [
        "音效與震動",
        "存檔進度",
        "新手教學",
        "成就系統"
      ],
      "screenshots": [
        "Neon Samurai Rhythm 主畫面（示意）",
        "Neon Samurai Rhythm 詳細檢視（示意）",
        "Neon Samurai Rhythm 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.9.0",
          "daysAgo": 169,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.4.0",
          "daysAgo": 12,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 326,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Leo",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "小葵",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小庭",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "deep-sea": {
      "id": "deep-sea",
      "name": "Deep Sea Pressure",
      "category": "Games",
      "blurb": "深海下潛與壓力管理。",
      "developer": "WhiskyBoss",
      "sizeMB": 320.9,
      "rating": 4.8,
      "ratingCount": 32506,
      "ageRating": "9+",
      "version": "6.7.6",
      "updatedDaysAgo": 67,
      "features": [
        "存檔進度",
        "排行榜（本機）",
        "新手教學",
        "成就系統"
      ],
      "screenshots": [
        "Deep Sea Pressure 主畫面（示意）",
        "Deep Sea Pressure 詳細檢視（示意）",
        "Deep Sea Pressure 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.4.0",
          "daysAgo": 173,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.5.0",
          "daysAgo": 20,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 637,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小庭",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Ken",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "word-alchemy": {
      "id": "word-alchemy",
      "name": "Word Alchemy",
      "category": "Games",
      "blurb": "組合文字煉成新詞。",
      "developer": "WhiskyBoss",
      "sizeMB": 93.0,
      "rating": 4.9,
      "ratingCount": 163,
      "ageRating": "9+",
      "version": "5.2.4",
      "updatedDaysAgo": 84,
      "features": [
        "新手教學",
        "存檔進度",
        "成就系統",
        "暫停選單"
      ],
      "screenshots": [
        "Word Alchemy 主畫面（示意）",
        "Word Alchemy 詳細檢視（示意）",
        "Word Alchemy 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.6.0",
          "daysAgo": 63,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 29,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 436,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "怡君",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "traffic-god": {
      "id": "traffic-god",
      "name": "Traffic God",
      "category": "Games",
      "blurb": "掌控路口車流的神明模擬。",
      "developer": "WhiskyBoss",
      "sizeMB": 364.4,
      "rating": 4.8,
      "ratingCount": 64619,
      "ageRating": "12+",
      "version": "4.7.1",
      "updatedDaysAgo": 79,
      "features": [
        "新手教學",
        "成就系統",
        "音效與震動",
        "存檔進度"
      ],
      "screenshots": [
        "Traffic God 主畫面（示意）",
        "Traffic God 詳細檢視（示意）",
        "Traffic God 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "5.3.0",
          "daysAgo": 51,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "5.5.0",
          "daysAgo": 16,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 520,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Nora",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Mina",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "dream-jumper": {
      "id": "dream-jumper",
      "name": "Dream Jumper",
      "category": "Games",
      "blurb": "在夢境平台間跳躍。",
      "developer": "WhiskyBoss",
      "sizeMB": 171.8,
      "rating": 4.0,
      "ratingCount": 63271,
      "ageRating": "4+",
      "version": "5.9.8",
      "updatedDaysAgo": 60,
      "features": [
        "新手教學",
        "暫停選單",
        "存檔進度",
        "成就系統"
      ],
      "screenshots": [
        "Dream Jumper 主畫面（示意）",
        "Dream Jumper 詳細檢視（示意）",
        "Dream Jumper 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.3.0",
          "daysAgo": 170,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "2.1.0",
          "daysAgo": 9,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 517,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小葵",
          "stars": 4,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "小葵",
          "stars": 5,
          "text": "更新後更穩定了。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "castaway": {
      "id": "castaway",
      "name": "Castaway",
      "category": "Games",
      "blurb": "荒島生存與建造。",
      "developer": "WhiskyBoss",
      "sizeMB": 131.6,
      "rating": 4.5,
      "ratingCount": 68935,
      "ageRating": "4+",
      "version": "4.1.6",
      "updatedDaysAgo": 36,
      "features": [
        "存檔進度",
        "新手教學",
        "暫停選單",
        "成就系統"
      ],
      "screenshots": [
        "Castaway 主畫面（示意）",
        "Castaway 詳細檢視（示意）",
        "Castaway 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.1.0",
          "daysAgo": 144,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.6.0",
          "daysAgo": 24,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 259,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小波",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "阿哲",
          "stars": 4,
          "text": "效能不錯，不耗電（示意）。"
        },
        {
          "author": "怡君",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "metro-architect": {
      "id": "metro-architect",
      "name": "Metro Architect",
      "category": "Games",
      "blurb": "規劃地鐵網路與城市成長。",
      "developer": "WhiskyBoss",
      "sizeMB": 152.8,
      "rating": 4.1,
      "ratingCount": 76700,
      "ageRating": "4+",
      "version": "1.2.7",
      "updatedDaysAgo": 20,
      "features": [
        "新手教學",
        "存檔進度",
        "音效與震動",
        "暫停選單"
      ],
      "screenshots": [
        "Metro Architect 主畫面（示意）",
        "Metro Architect 詳細檢視（示意）",
        "Metro Architect 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "3.4.0",
          "daysAgo": 113,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.4.0",
          "daysAgo": 8,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 471,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Mina",
          "stars": 5,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "新手教學清楚易懂。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "小工具很實用，每天都看。"
        },
        {
          "author": "小波",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Ken",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "crystal-oracle": {
      "id": "crystal-oracle",
      "name": "Crystal Oracle",
      "category": "Games",
      "blurb": "水晶占卜與命運抉擇。",
      "developer": "WhiskyBoss",
      "sizeMB": 234.7,
      "rating": 4.1,
      "ratingCount": 36631,
      "ageRating": "4+",
      "version": "6.7.6",
      "updatedDaysAgo": 77,
      "features": [
        "新手教學",
        "暫停選單",
        "排行榜（本機）",
        "成就系統"
      ],
      "screenshots": [
        "Crystal Oracle 主畫面（示意）",
        "Crystal Oracle 詳細檢視（示意）",
        "Crystal Oracle 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "2.7.0",
          "daysAgo": 95,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "3.6.0",
          "daysAgo": 19,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 466,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "Mina",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "小庭",
          "stars": 4,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "怡君",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Nora",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "Leo",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    },
    "bosscatch": {
      "id": "bosscatch",
      "name": "BossCatch",
      "category": "Games",
      "blurb": "探索、捕捉與培育原創怪獸的旗艦冒險。",
      "developer": "WhiskyBoss",
      "sizeMB": 379.5,
      "rating": 3.9,
      "ratingCount": 61465,
      "ageRating": "4+",
      "version": "3.4.3",
      "updatedDaysAgo": 26,
      "features": [
        "成就系統",
        "暫停選單",
        "存檔進度",
        "音效與震動"
      ],
      "screenshots": [
        "BossCatch 主畫面（示意）",
        "BossCatch 詳細檢視（示意）",
        "BossCatch 設定（示意）"
      ],
      "versionHistory": [
        {
          "version": "1.5.0",
          "daysAgo": 86,
          "notes": "效能改善與錯誤修正。"
        },
        {
          "version": "4.9.0",
          "daysAgo": 28,
          "notes": "新增小工具與分割畫面支援。"
        },
        {
          "version": "1.0.0",
          "daysAgo": 649,
          "notes": "首次發布。"
        }
      ],
      "reviews": [
        {
          "author": "小葵",
          "stars": 4,
          "text": "更新後更穩定了。"
        },
        {
          "author": "小波",
          "stars": 4,
          "text": "介面順暢，分割畫面很好用。"
        },
        {
          "author": "Nora",
          "stars": 5,
          "text": "設計乾淨，學習曲線低。"
        },
        {
          "author": "Mina",
          "stars": 5,
          "text": "希望再加更多自訂選項。"
        },
        {
          "author": "Leo",
          "stars": 5,
          "text": "新手教學清楚易懂。"
        }
      ],
      "privacy": [
        "不追蹤你",
        "資料留在裝置上（示意）",
        "不收集個人資料"
      ],
      "languages": [
        "繁體中文",
        "English"
      ],
      "simulated": true
    }
  };
  Data.STORE_CATEGORIES = [
    {
      "name": "Books",
      "glyph": "▦",
      "appIds": [
        "books"
      ]
    },
    {
      "name": "Entertainment",
      "glyph": "♪",
      "appIds": [
        "videos",
        "podcasts"
      ]
    },
    {
      "name": "Finance",
      "glyph": "✎",
      "appIds": [
        "wallet",
        "stocks"
      ]
    },
    {
      "name": "Games",
      "glyph": "◉",
      "appIds": [
        "gravity-painter",
        "echo-cave",
        "time-loop-chef",
        "orbit-weaver",
        "signal-lost",
        "paper-plane",
        "mushroom-kingdom",
        "neon-samurai",
        "deep-sea",
        "word-alchemy",
        "traffic-god",
        "dream-jumper",
        "castaway",
        "metro-architect",
        "crystal-oracle",
        "bosscatch"
      ]
    },
    {
      "name": "Health & Fitness",
      "glyph": "⬢",
      "appIds": [
        "health"
      ]
    },
    {
      "name": "Music",
      "glyph": "♟",
      "appIds": [
        "music"
      ]
    },
    {
      "name": "Navigation",
      "glyph": "✈",
      "appIds": [
        "maps",
        "compass"
      ]
    },
    {
      "name": "Photo & Video",
      "glyph": "☀",
      "appIds": [
        "camera",
        "photos"
      ]
    },
    {
      "name": "Productivity",
      "glyph": "▦",
      "appIds": [
        "mail",
        "calendar",
        "notes",
        "files",
        "shortcuts"
      ]
    },
    {
      "name": "Social",
      "glyph": "♪",
      "appIds": [
        "messages",
        "facetime"
      ]
    },
    {
      "name": "Utilities",
      "glyph": "✎",
      "appIds": [
        "settings",
        "store",
        "clock",
        "browser",
        "calculator",
        "voicememos",
        "translate",
        "measure"
      ]
    },
    {
      "name": "Weather",
      "glyph": "◉",
      "appIds": [
        "weather"
      ]
    }
  ];
  Data.STORE_COLLECTIONS = [
    {
      "id": "essentials",
      "title": "必備精選",
      "subtitle": "每天都用得到的 App",
      "appIds": [
        "settings",
        "store",
        "notes",
        "calendar",
        "clock",
        "weather",
        "files",
        "calculator"
      ]
    },
    {
      "id": "create",
      "title": "創作工具",
      "subtitle": "記錄、編輯與分享",
      "appIds": [
        "camera",
        "photos",
        "notes",
        "voicememos",
        "music",
        "videos"
      ]
    },
    {
      "id": "play",
      "title": "遊戲精選",
      "subtitle": "原創遊戲合輯",
      "appIds": [
        "bosscatch",
        "gravity-painter",
        "echo-cave",
        "neon-samurai",
        "word-alchemy",
        "castaway"
      ]
    },
    {
      "id": "travel",
      "title": "旅行好幫手",
      "subtitle": "地圖、天氣與翻譯",
      "appIds": [
        "maps",
        "weather",
        "translate",
        "compass",
        "wallet",
        "clock"
      ]
    },
    {
      "id": "focus",
      "title": "專注與效率",
      "subtitle": "把事情做完",
      "appIds": [
        "calendar",
        "notes",
        "shortcuts",
        "files",
        "mail",
        "calculator"
      ]
    },
    {
      "id": "learn",
      "title": "學習探索",
      "subtitle": "閱讀與新知",
      "appIds": [
        "books",
        "podcasts",
        "translate",
        "browser",
        "stocks"
      ]
    }
  ];
  Data.HELP_TOPICS = [
    {
      "id": "help-0-use",
      "category": "使用指南",
      "title": "如何使用主畫面",
      "body": "開啟相關畫面後，依畫面提示操作即可使用主畫面。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "主畫面",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-0-custom",
      "category": "自訂",
      "title": "自訂主畫面",
      "body": "前往「設定」尋找主畫面相關選項，或在 Spotlight 搜尋「主畫面」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "主畫面",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-0-fix",
      "category": "疑難排解",
      "title": "主畫面沒有反應怎麼辦",
      "body": "先確認主畫面的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "主畫面",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-1-use",
      "category": "使用指南",
      "title": "如何使用Dock",
      "body": "開啟相關畫面後，依畫面提示操作即可使用Dock。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "Dock",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-1-custom",
      "category": "自訂",
      "title": "自訂Dock",
      "body": "前往「設定」尋找Dock相關選項，或在 Spotlight 搜尋「Dock」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "Dock",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-1-fix",
      "category": "疑難排解",
      "title": "Dock沒有反應怎麼辦",
      "body": "先確認Dock的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "Dock",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-2-use",
      "category": "使用指南",
      "title": "如何使用小工具",
      "body": "開啟相關畫面後，依畫面提示操作即可使用小工具。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "小工具",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-2-custom",
      "category": "自訂",
      "title": "自訂小工具",
      "body": "前往「設定」尋找小工具相關選項，或在 Spotlight 搜尋「小工具」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "小工具",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-2-fix",
      "category": "疑難排解",
      "title": "小工具沒有反應怎麼辦",
      "body": "先確認小工具的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "小工具",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-3-use",
      "category": "使用指南",
      "title": "如何使用Spotlight 搜尋",
      "body": "開啟相關畫面後，依畫面提示操作即可使用Spotlight 搜尋。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "Spotlight 搜尋",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-3-custom",
      "category": "自訂",
      "title": "自訂Spotlight 搜尋",
      "body": "前往「設定」尋找Spotlight 搜尋相關選項，或在 Spotlight 搜尋「Spotlight 搜尋」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "Spotlight 搜尋",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-3-fix",
      "category": "疑難排解",
      "title": "Spotlight 搜尋沒有反應怎麼辦",
      "body": "先確認Spotlight 搜尋的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "Spotlight 搜尋",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-4-use",
      "category": "使用指南",
      "title": "如何使用控制中心",
      "body": "開啟相關畫面後，依畫面提示操作即可使用控制中心。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "控制中心",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-4-custom",
      "category": "自訂",
      "title": "自訂控制中心",
      "body": "前往「設定」尋找控制中心相關選項，或在 Spotlight 搜尋「控制中心」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "控制中心",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-4-fix",
      "category": "疑難排解",
      "title": "控制中心沒有反應怎麼辦",
      "body": "先確認控制中心的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "控制中心",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-5-use",
      "category": "使用指南",
      "title": "如何使用通知中心",
      "body": "開啟相關畫面後，依畫面提示操作即可使用通知中心。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "通知中心",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-5-custom",
      "category": "自訂",
      "title": "自訂通知中心",
      "body": "前往「設定」尋找通知中心相關選項，或在 Spotlight 搜尋「通知中心」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "通知中心",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-5-fix",
      "category": "疑難排解",
      "title": "通知中心沒有反應怎麼辦",
      "body": "先確認通知中心的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "通知中心",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-6-use",
      "category": "使用指南",
      "title": "如何使用分割畫面",
      "body": "開啟相關畫面後，依畫面提示操作即可使用分割畫面。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "分割畫面",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-6-custom",
      "category": "自訂",
      "title": "自訂分割畫面",
      "body": "前往「設定」尋找分割畫面相關選項，或在 Spotlight 搜尋「分割畫面」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "分割畫面",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-6-fix",
      "category": "疑難排解",
      "title": "分割畫面沒有反應怎麼辦",
      "body": "先確認分割畫面的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "分割畫面",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-7-use",
      "category": "使用指南",
      "title": "如何使用App 切換器",
      "body": "開啟相關畫面後，依畫面提示操作即可使用App 切換器。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "App 切換器",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-7-custom",
      "category": "自訂",
      "title": "自訂App 切換器",
      "body": "前往「設定」尋找App 切換器相關選項，或在 Spotlight 搜尋「App 切換器」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "App 切換器",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-7-fix",
      "category": "疑難排解",
      "title": "App 切換器沒有反應怎麼辦",
      "body": "先確認App 切換器的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "App 切換器",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-8-use",
      "category": "使用指南",
      "title": "如何使用鎖定畫面",
      "body": "開啟相關畫面後，依畫面提示操作即可使用鎖定畫面。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "鎖定畫面",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-8-custom",
      "category": "自訂",
      "title": "自訂鎖定畫面",
      "body": "前往「設定」尋找鎖定畫面相關選項，或在 Spotlight 搜尋「鎖定畫面」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "鎖定畫面",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-8-fix",
      "category": "疑難排解",
      "title": "鎖定畫面沒有反應怎麼辦",
      "body": "先確認鎖定畫面的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "鎖定畫面",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-9-use",
      "category": "使用指南",
      "title": "如何使用密碼",
      "body": "開啟相關畫面後，依畫面提示操作即可使用密碼。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "密碼",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-9-custom",
      "category": "自訂",
      "title": "自訂密碼",
      "body": "前往「設定」尋找密碼相關選項，或在 Spotlight 搜尋「密碼」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "密碼",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-9-fix",
      "category": "疑難排解",
      "title": "密碼沒有反應怎麼辦",
      "body": "先確認密碼的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "密碼",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-10-use",
      "category": "使用指南",
      "title": "如何使用桌布",
      "body": "開啟相關畫面後，依畫面提示操作即可使用桌布。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "桌布",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-10-custom",
      "category": "自訂",
      "title": "自訂桌布",
      "body": "前往「設定」尋找桌布相關選項，或在 Spotlight 搜尋「桌布」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "桌布",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-10-fix",
      "category": "疑難排解",
      "title": "桌布沒有反應怎麼辦",
      "body": "先確認桌布的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "桌布",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-11-use",
      "category": "使用指南",
      "title": "如何使用深色模式",
      "body": "開啟相關畫面後，依畫面提示操作即可使用深色模式。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "深色模式",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-11-custom",
      "category": "自訂",
      "title": "自訂深色模式",
      "body": "前往「設定」尋找深色模式相關選項，或在 Spotlight 搜尋「深色模式」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "深色模式",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-11-fix",
      "category": "疑難排解",
      "title": "深色模式沒有反應怎麼辦",
      "body": "先確認深色模式的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "深色模式",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-12-use",
      "category": "使用指南",
      "title": "如何使用強調色",
      "body": "開啟相關畫面後，依畫面提示操作即可使用強調色。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "強調色",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-12-custom",
      "category": "自訂",
      "title": "自訂強調色",
      "body": "前往「設定」尋找強調色相關選項，或在 Spotlight 搜尋「強調色」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "強調色",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-12-fix",
      "category": "疑難排解",
      "title": "強調色沒有反應怎麼辦",
      "body": "先確認強調色的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "強調色",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-13-use",
      "category": "使用指南",
      "title": "如何使用亮度",
      "body": "開啟相關畫面後，依畫面提示操作即可使用亮度。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "亮度",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-13-custom",
      "category": "自訂",
      "title": "自訂亮度",
      "body": "前往「設定」尋找亮度相關選項，或在 Spotlight 搜尋「亮度」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "亮度",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-13-fix",
      "category": "疑難排解",
      "title": "亮度沒有反應怎麼辦",
      "body": "先確認亮度的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "亮度",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-14-use",
      "category": "使用指南",
      "title": "如何使用音量",
      "body": "開啟相關畫面後，依畫面提示操作即可使用音量。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "音量",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-14-custom",
      "category": "自訂",
      "title": "自訂音量",
      "body": "前往「設定」尋找音量相關選項，或在 Spotlight 搜尋「音量」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "音量",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-14-fix",
      "category": "疑難排解",
      "title": "音量沒有反應怎麼辦",
      "body": "先確認音量的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "音量",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-15-use",
      "category": "使用指南",
      "title": "如何使用手電筒",
      "body": "開啟相關畫面後，依畫面提示操作即可使用手電筒。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "手電筒",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-15-custom",
      "category": "自訂",
      "title": "自訂手電筒",
      "body": "前往「設定」尋找手電筒相關選項，或在 Spotlight 搜尋「手電筒」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "手電筒",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-15-fix",
      "category": "疑難排解",
      "title": "手電筒沒有反應怎麼辦",
      "body": "先確認手電筒的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "手電筒",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-16-use",
      "category": "使用指南",
      "title": "如何使用飛航模式",
      "body": "開啟相關畫面後，依畫面提示操作即可使用飛航模式。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "飛航模式",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-16-custom",
      "category": "自訂",
      "title": "自訂飛航模式",
      "body": "前往「設定」尋找飛航模式相關選項，或在 Spotlight 搜尋「飛航模式」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "飛航模式",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-16-fix",
      "category": "疑難排解",
      "title": "飛航模式沒有反應怎麼辦",
      "body": "先確認飛航模式的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "飛航模式",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-17-use",
      "category": "使用指南",
      "title": "如何使用Wi-Fi",
      "body": "開啟相關畫面後，依畫面提示操作即可使用Wi-Fi。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "Wi-Fi",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-17-custom",
      "category": "自訂",
      "title": "自訂Wi-Fi",
      "body": "前往「設定」尋找Wi-Fi相關選項，或在 Spotlight 搜尋「Wi-Fi」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "Wi-Fi",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-17-fix",
      "category": "疑難排解",
      "title": "Wi-Fi沒有反應怎麼辦",
      "body": "先確認Wi-Fi的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "Wi-Fi",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-18-use",
      "category": "使用指南",
      "title": "如何使用藍牙",
      "body": "開啟相關畫面後，依畫面提示操作即可使用藍牙。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "藍牙",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-18-custom",
      "category": "自訂",
      "title": "自訂藍牙",
      "body": "前往「設定」尋找藍牙相關選項，或在 Spotlight 搜尋「藍牙」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "藍牙",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-18-fix",
      "category": "疑難排解",
      "title": "藍牙沒有反應怎麼辦",
      "body": "先確認藍牙的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "藍牙",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-19-use",
      "category": "使用指南",
      "title": "如何使用專注模式",
      "body": "開啟相關畫面後，依畫面提示操作即可使用專注模式。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "專注模式",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-19-custom",
      "category": "自訂",
      "title": "自訂專注模式",
      "body": "前往「設定」尋找專注模式相關選項，或在 Spotlight 搜尋「專注模式」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "專注模式",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-19-fix",
      "category": "疑難排解",
      "title": "專注模式沒有反應怎麼辦",
      "body": "先確認專注模式的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "專注模式",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-20-use",
      "category": "使用指南",
      "title": "如何使用勿擾模式",
      "body": "開啟相關畫面後，依畫面提示操作即可使用勿擾模式。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "勿擾模式",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-20-custom",
      "category": "自訂",
      "title": "自訂勿擾模式",
      "body": "前往「設定」尋找勿擾模式相關選項，或在 Spotlight 搜尋「勿擾模式」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "勿擾模式",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-20-fix",
      "category": "疑難排解",
      "title": "勿擾模式沒有反應怎麼辦",
      "body": "先確認勿擾模式的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "勿擾模式",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-21-use",
      "category": "使用指南",
      "title": "如何使用電池",
      "body": "開啟相關畫面後，依畫面提示操作即可使用電池。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "電池",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-21-custom",
      "category": "自訂",
      "title": "自訂電池",
      "body": "前往「設定」尋找電池相關選項，或在 Spotlight 搜尋「電池」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "電池",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-21-fix",
      "category": "疑難排解",
      "title": "電池沒有反應怎麼辦",
      "body": "先確認電池的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "電池",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-22-use",
      "category": "使用指南",
      "title": "如何使用低耗電模式",
      "body": "開啟相關畫面後，依畫面提示操作即可使用低耗電模式。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "低耗電模式",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-22-custom",
      "category": "自訂",
      "title": "自訂低耗電模式",
      "body": "前往「設定」尋找低耗電模式相關選項，或在 Spotlight 搜尋「低耗電模式」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "低耗電模式",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-22-fix",
      "category": "疑難排解",
      "title": "低耗電模式沒有反應怎麼辦",
      "body": "先確認低耗電模式的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "低耗電模式",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-23-use",
      "category": "使用指南",
      "title": "如何使用儲存空間",
      "body": "開啟相關畫面後，依畫面提示操作即可使用儲存空間。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "儲存空間",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-23-custom",
      "category": "自訂",
      "title": "自訂儲存空間",
      "body": "前往「設定」尋找儲存空間相關選項，或在 Spotlight 搜尋「儲存空間」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "儲存空間",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-23-fix",
      "category": "疑難排解",
      "title": "儲存空間沒有反應怎麼辦",
      "body": "先確認儲存空間的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "儲存空間",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-24-use",
      "category": "使用指南",
      "title": "如何使用備份",
      "body": "開啟相關畫面後，依畫面提示操作即可使用備份。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "備份",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-24-custom",
      "category": "自訂",
      "title": "自訂備份",
      "body": "前往「設定」尋找備份相關選項，或在 Spotlight 搜尋「備份」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "備份",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-24-fix",
      "category": "疑難排解",
      "title": "備份沒有反應怎麼辦",
      "body": "先確認備份的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "備份",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-25-use",
      "category": "使用指南",
      "title": "如何使用重置",
      "body": "開啟相關畫面後，依畫面提示操作即可使用重置。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "重置",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-25-custom",
      "category": "自訂",
      "title": "自訂重置",
      "body": "前往「設定」尋找重置相關選項，或在 Spotlight 搜尋「重置」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "重置",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-25-fix",
      "category": "疑難排解",
      "title": "重置沒有反應怎麼辦",
      "body": "先確認重置的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "重置",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-26-use",
      "category": "使用指南",
      "title": "如何使用App Store",
      "body": "開啟相關畫面後，依畫面提示操作即可使用App Store。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "App Store",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-26-custom",
      "category": "自訂",
      "title": "自訂App Store",
      "body": "前往「設定」尋找App Store相關選項，或在 Spotlight 搜尋「App Store」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "App Store",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-26-fix",
      "category": "疑難排解",
      "title": "App Store沒有反應怎麼辦",
      "body": "先確認App Store的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "App Store",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-27-use",
      "category": "使用指南",
      "title": "如何使用隱藏 App",
      "body": "開啟相關畫面後，依畫面提示操作即可使用隱藏 App。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "隱藏 App",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-27-custom",
      "category": "自訂",
      "title": "自訂隱藏 App",
      "body": "前往「設定」尋找隱藏 App相關選項，或在 Spotlight 搜尋「隱藏 App」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "隱藏 App",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-27-fix",
      "category": "疑難排解",
      "title": "隱藏 App沒有反應怎麼辦",
      "body": "先確認隱藏 App的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "隱藏 App",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-28-use",
      "category": "使用指南",
      "title": "如何使用標記",
      "body": "開啟相關畫面後，依畫面提示操作即可使用標記。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "標記",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-28-custom",
      "category": "自訂",
      "title": "自訂標記",
      "body": "前往「設定」尋找標記相關選項，或在 Spotlight 搜尋「標記」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "標記",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-28-fix",
      "category": "疑難排解",
      "title": "標記沒有反應怎麼辦",
      "body": "先確認標記的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "標記",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-29-use",
      "category": "使用指南",
      "title": "如何使用手勢",
      "body": "開啟相關畫面後，依畫面提示操作即可使用手勢。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "手勢",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-29-custom",
      "category": "自訂",
      "title": "自訂手勢",
      "body": "前往「設定」尋找手勢相關選項，或在 Spotlight 搜尋「手勢」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "手勢",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-29-fix",
      "category": "疑難排解",
      "title": "手勢沒有反應怎麼辦",
      "body": "先確認手勢的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "手勢",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-30-use",
      "category": "使用指南",
      "title": "如何使用鍵盤快速鍵",
      "body": "開啟相關畫面後，依畫面提示操作即可使用鍵盤快速鍵。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "鍵盤快速鍵",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-30-custom",
      "category": "自訂",
      "title": "自訂鍵盤快速鍵",
      "body": "前往「設定」尋找鍵盤快速鍵相關選項，或在 Spotlight 搜尋「鍵盤快速鍵」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "鍵盤快速鍵",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-30-fix",
      "category": "疑難排解",
      "title": "鍵盤快速鍵沒有反應怎麼辦",
      "body": "先確認鍵盤快速鍵的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "鍵盤快速鍵",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-31-use",
      "category": "使用指南",
      "title": "如何使用長按編輯",
      "body": "開啟相關畫面後，依畫面提示操作即可使用長按編輯。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "長按編輯",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-31-custom",
      "category": "自訂",
      "title": "自訂長按編輯",
      "body": "前往「設定」尋找長按編輯相關選項，或在 Spotlight 搜尋「長按編輯」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "長按編輯",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-31-fix",
      "category": "疑難排解",
      "title": "長按編輯沒有反應怎麼辦",
      "body": "先確認長按編輯的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "長按編輯",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-32-use",
      "category": "使用指南",
      "title": "如何使用頁面管理",
      "body": "開啟相關畫面後，依畫面提示操作即可使用頁面管理。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "頁面管理",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-32-custom",
      "category": "自訂",
      "title": "自訂頁面管理",
      "body": "前往「設定」尋找頁面管理相關選項，或在 Spotlight 搜尋「頁面管理」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "頁面管理",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-32-fix",
      "category": "疑難排解",
      "title": "頁面管理沒有反應怎麼辦",
      "body": "先確認頁面管理的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "頁面管理",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-33-use",
      "category": "使用指南",
      "title": "如何使用搜尋檔案",
      "body": "開啟相關畫面後，依畫面提示操作即可使用搜尋檔案。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "搜尋檔案",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-33-custom",
      "category": "自訂",
      "title": "自訂搜尋檔案",
      "body": "前往「設定」尋找搜尋檔案相關選項，或在 Spotlight 搜尋「搜尋檔案」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "搜尋檔案",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-33-fix",
      "category": "疑難排解",
      "title": "搜尋檔案沒有反應怎麼辦",
      "body": "先確認搜尋檔案的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "搜尋檔案",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-34-use",
      "category": "使用指南",
      "title": "如何使用搜尋設定",
      "body": "開啟相關畫面後，依畫面提示操作即可使用搜尋設定。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "搜尋設定",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-34-custom",
      "category": "自訂",
      "title": "自訂搜尋設定",
      "body": "前往「設定」尋找搜尋設定相關選項，或在 Spotlight 搜尋「搜尋設定」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "搜尋設定",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-34-fix",
      "category": "疑難排解",
      "title": "搜尋設定沒有反應怎麼辦",
      "body": "先確認搜尋設定的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "搜尋設定",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-35-use",
      "category": "使用指南",
      "title": "如何使用輔助使用",
      "body": "開啟相關畫面後，依畫面提示操作即可使用輔助使用。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "輔助使用",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-35-custom",
      "category": "自訂",
      "title": "自訂輔助使用",
      "body": "前往「設定」尋找輔助使用相關選項，或在 Spotlight 搜尋「輔助使用」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "輔助使用",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-35-fix",
      "category": "疑難排解",
      "title": "輔助使用沒有反應怎麼辦",
      "body": "先確認輔助使用的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "輔助使用",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-36-use",
      "category": "使用指南",
      "title": "如何使用文字大小",
      "body": "開啟相關畫面後，依畫面提示操作即可使用文字大小。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "文字大小",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-36-custom",
      "category": "自訂",
      "title": "自訂文字大小",
      "body": "前往「設定」尋找文字大小相關選項，或在 Spotlight 搜尋「文字大小」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "文字大小",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-36-fix",
      "category": "疑難排解",
      "title": "文字大小沒有反應怎麼辦",
      "body": "先確認文字大小的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "文字大小",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-37-use",
      "category": "使用指南",
      "title": "如何使用減少動態效果",
      "body": "開啟相關畫面後，依畫面提示操作即可使用減少動態效果。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "減少動態效果",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-37-custom",
      "category": "自訂",
      "title": "自訂減少動態效果",
      "body": "前往「設定」尋找減少動態效果相關選項，或在 Spotlight 搜尋「減少動態效果」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "減少動態效果",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-37-fix",
      "category": "疑難排解",
      "title": "減少動態效果沒有反應怎麼辦",
      "body": "先確認減少動態效果的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "減少動態效果",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-38-use",
      "category": "使用指南",
      "title": "如何使用夜覽",
      "body": "開啟相關畫面後，依畫面提示操作即可使用夜覽。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "夜覽",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-38-custom",
      "category": "自訂",
      "title": "自訂夜覽",
      "body": "前往「設定」尋找夜覽相關選項，或在 Spotlight 搜尋「夜覽」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "夜覽",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-38-fix",
      "category": "疑難排解",
      "title": "夜覽沒有反應怎麼辦",
      "body": "先確認夜覽的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "夜覽",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-39-use",
      "category": "使用指南",
      "title": "如何使用原彩顯示",
      "body": "開啟相關畫面後，依畫面提示操作即可使用原彩顯示。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "原彩顯示",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-39-custom",
      "category": "自訂",
      "title": "自訂原彩顯示",
      "body": "前往「設定」尋找原彩顯示相關選項，或在 Spotlight 搜尋「原彩顯示」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "原彩顯示",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-39-fix",
      "category": "疑難排解",
      "title": "原彩顯示沒有反應怎麼辦",
      "body": "先確認原彩顯示的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "原彩顯示",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-40-use",
      "category": "使用指南",
      "title": "如何使用螢幕使用時間",
      "body": "開啟相關畫面後，依畫面提示操作即可使用螢幕使用時間。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "螢幕使用時間",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-40-custom",
      "category": "自訂",
      "title": "自訂螢幕使用時間",
      "body": "前往「設定」尋找螢幕使用時間相關選項，或在 Spotlight 搜尋「螢幕使用時間」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "螢幕使用時間",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-40-fix",
      "category": "疑難排解",
      "title": "螢幕使用時間沒有反應怎麼辦",
      "body": "先確認螢幕使用時間的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "螢幕使用時間",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-41-use",
      "category": "使用指南",
      "title": "如何使用隱私權限",
      "body": "開啟相關畫面後，依畫面提示操作即可使用隱私權限。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "隱私權限",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-41-custom",
      "category": "自訂",
      "title": "自訂隱私權限",
      "body": "前往「設定」尋找隱私權限相關選項，或在 Spotlight 搜尋「隱私權限」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "隱私權限",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-41-fix",
      "category": "疑難排解",
      "title": "隱私權限沒有反應怎麼辦",
      "body": "先確認隱私權限的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "隱私權限",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-42-use",
      "category": "使用指南",
      "title": "如何使用定位服務",
      "body": "開啟相關畫面後，依畫面提示操作即可使用定位服務。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "定位服務",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-42-custom",
      "category": "自訂",
      "title": "自訂定位服務",
      "body": "前往「設定」尋找定位服務相關選項，或在 Spotlight 搜尋「定位服務」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "定位服務",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-42-fix",
      "category": "疑難排解",
      "title": "定位服務沒有反應怎麼辦",
      "body": "先確認定位服務的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "定位服務",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-43-use",
      "category": "使用指南",
      "title": "如何使用通知預覽",
      "body": "開啟相關畫面後，依畫面提示操作即可使用通知預覽。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "通知預覽",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-43-custom",
      "category": "自訂",
      "title": "自訂通知預覽",
      "body": "前往「設定」尋找通知預覽相關選項，或在 Spotlight 搜尋「通知預覽」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "通知預覽",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-43-fix",
      "category": "疑難排解",
      "title": "通知預覽沒有反應怎麼辦",
      "body": "先確認通知預覽的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "通知預覽",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-44-use",
      "category": "使用指南",
      "title": "如何使用排程摘要",
      "body": "開啟相關畫面後，依畫面提示操作即可使用排程摘要。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "排程摘要",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-44-custom",
      "category": "自訂",
      "title": "自訂排程摘要",
      "body": "前往「設定」尋找排程摘要相關選項，或在 Spotlight 搜尋「排程摘要」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "排程摘要",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-44-fix",
      "category": "疑難排解",
      "title": "排程摘要沒有反應怎麼辦",
      "body": "先確認排程摘要的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "排程摘要",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-45-use",
      "category": "使用指南",
      "title": "如何使用背景更新",
      "body": "開啟相關畫面後，依畫面提示操作即可使用背景更新。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "背景更新",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-45-custom",
      "category": "自訂",
      "title": "自訂背景更新",
      "body": "前往「設定」尋找背景更新相關選項，或在 Spotlight 搜尋「背景更新」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "背景更新",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-45-fix",
      "category": "疑難排解",
      "title": "背景更新沒有反應怎麼辦",
      "body": "先確認背景更新的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "背景更新",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-46-use",
      "category": "使用指南",
      "title": "如何使用自動鎖定",
      "body": "開啟相關畫面後，依畫面提示操作即可使用自動鎖定。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "自動鎖定",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-46-custom",
      "category": "自訂",
      "title": "自訂自動鎖定",
      "body": "前往「設定」尋找自動鎖定相關選項，或在 Spotlight 搜尋「自動鎖定」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "自動鎖定",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-46-fix",
      "category": "疑難排解",
      "title": "自動鎖定沒有反應怎麼辦",
      "body": "先確認自動鎖定的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "自動鎖定",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-47-use",
      "category": "使用指南",
      "title": "如何使用生物辨識",
      "body": "開啟相關畫面後，依畫面提示操作即可使用生物辨識。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "生物辨識",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-47-custom",
      "category": "自訂",
      "title": "自訂生物辨識",
      "body": "前往「設定」尋找生物辨識相關選項，或在 Spotlight 搜尋「生物辨識」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "生物辨識",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-47-fix",
      "category": "疑難排解",
      "title": "生物辨識沒有反應怎麼辦",
      "body": "先確認生物辨識的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "生物辨識",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-48-use",
      "category": "使用指南",
      "title": "如何使用語言",
      "body": "開啟相關畫面後，依畫面提示操作即可使用語言。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "語言",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-48-custom",
      "category": "自訂",
      "title": "自訂語言",
      "body": "前往「設定」尋找語言相關選項，或在 Spotlight 搜尋「語言」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "語言",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-48-fix",
      "category": "疑難排解",
      "title": "語言沒有反應怎麼辦",
      "body": "先確認語言的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "語言",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-49-use",
      "category": "使用指南",
      "title": "如何使用地區",
      "body": "開啟相關畫面後，依畫面提示操作即可使用地區。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "地區",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-49-custom",
      "category": "自訂",
      "title": "自訂地區",
      "body": "前往「設定」尋找地區相關選項，或在 Spotlight 搜尋「地區」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "地區",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-49-fix",
      "category": "疑難排解",
      "title": "地區沒有反應怎麼辦",
      "body": "先確認地區的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "地區",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-50-use",
      "category": "使用指南",
      "title": "如何使用溫度單位",
      "body": "開啟相關畫面後，依畫面提示操作即可使用溫度單位。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "溫度單位",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-50-custom",
      "category": "自訂",
      "title": "自訂溫度單位",
      "body": "前往「設定」尋找溫度單位相關選項，或在 Spotlight 搜尋「溫度單位」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "溫度單位",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-50-fix",
      "category": "疑難排解",
      "title": "溫度單位沒有反應怎麼辦",
      "body": "先確認溫度單位的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "溫度單位",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-51-use",
      "category": "使用指南",
      "title": "如何使用貨幣",
      "body": "開啟相關畫面後，依畫面提示操作即可使用貨幣。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "貨幣",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-51-custom",
      "category": "自訂",
      "title": "自訂貨幣",
      "body": "前往「設定」尋找貨幣相關選項，或在 Spotlight 搜尋「貨幣」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "貨幣",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-51-fix",
      "category": "疑難排解",
      "title": "貨幣沒有反應怎麼辦",
      "body": "先確認貨幣的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "貨幣",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-52-use",
      "category": "使用指南",
      "title": "如何使用鍵盤",
      "body": "開啟相關畫面後，依畫面提示操作即可使用鍵盤。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "鍵盤",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-52-custom",
      "category": "自訂",
      "title": "自訂鍵盤",
      "body": "前往「設定」尋找鍵盤相關選項，或在 Spotlight 搜尋「鍵盤」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "鍵盤",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-52-fix",
      "category": "疑難排解",
      "title": "鍵盤沒有反應怎麼辦",
      "body": "先確認鍵盤的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "鍵盤",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-53-use",
      "category": "使用指南",
      "title": "如何使用聽寫",
      "body": "開啟相關畫面後，依畫面提示操作即可使用聽寫。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "聽寫",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-53-custom",
      "category": "自訂",
      "title": "自訂聽寫",
      "body": "前往「設定」尋找聽寫相關選項，或在 Spotlight 搜尋「聽寫」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "聽寫",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-53-fix",
      "category": "疑難排解",
      "title": "聽寫沒有反應怎麼辦",
      "body": "先確認聽寫的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "聽寫",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-54-use",
      "category": "使用指南",
      "title": "如何使用文字替代",
      "body": "開啟相關畫面後，依畫面提示操作即可使用文字替代。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "文字替代",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-54-custom",
      "category": "自訂",
      "title": "自訂文字替代",
      "body": "前往「設定」尋找文字替代相關選項，或在 Spotlight 搜尋「文字替代」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "文字替代",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-54-fix",
      "category": "疑難排解",
      "title": "文字替代沒有反應怎麼辦",
      "body": "先確認文字替代的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "文字替代",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-55-use",
      "category": "使用指南",
      "title": "如何使用子母畫面",
      "body": "開啟相關畫面後，依畫面提示操作即可使用子母畫面。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "子母畫面",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-55-custom",
      "category": "自訂",
      "title": "自訂子母畫面",
      "body": "前往「設定」尋找子母畫面相關選項，或在 Spotlight 搜尋「子母畫面」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "子母畫面",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-55-fix",
      "category": "疑難排解",
      "title": "子母畫面沒有反應怎麼辦",
      "body": "先確認子母畫面的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "子母畫面",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-56-use",
      "category": "使用指南",
      "title": "如何使用側拉 App",
      "body": "開啟相關畫面後，依畫面提示操作即可使用側拉 App。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "側拉 App",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-56-custom",
      "category": "自訂",
      "title": "自訂側拉 App",
      "body": "前往「設定」尋找側拉 App相關選項，或在 Spotlight 搜尋「側拉 App」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "側拉 App",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-56-fix",
      "category": "疑難排解",
      "title": "側拉 App沒有反應怎麼辦",
      "body": "先確認側拉 App的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "側拉 App",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-57-use",
      "category": "使用指南",
      "title": "如何使用角落手勢",
      "body": "開啟相關畫面後，依畫面提示操作即可使用角落手勢。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "角落手勢",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-57-custom",
      "category": "自訂",
      "title": "自訂角落手勢",
      "body": "前往「設定」尋找角落手勢相關選項，或在 Spotlight 搜尋「角落手勢」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "角落手勢",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-57-fix",
      "category": "疑難排解",
      "title": "角落手勢沒有反應怎麼辦",
      "body": "先確認角落手勢的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "角落手勢",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-58-use",
      "category": "使用指南",
      "title": "如何使用截圖",
      "body": "開啟相關畫面後，依畫面提示操作即可使用截圖。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "截圖",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-58-custom",
      "category": "自訂",
      "title": "自訂截圖",
      "body": "前往「設定」尋找截圖相關選項，或在 Spotlight 搜尋「截圖」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "截圖",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-58-fix",
      "category": "疑難排解",
      "title": "截圖沒有反應怎麼辦",
      "body": "先確認截圖的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "截圖",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-59-use",
      "category": "使用指南",
      "title": "如何使用快速筆記",
      "body": "開啟相關畫面後，依畫面提示操作即可使用快速筆記。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "快速筆記",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-59-custom",
      "category": "自訂",
      "title": "自訂快速筆記",
      "body": "前往「設定」尋找快速筆記相關選項，或在 Spotlight 搜尋「快速筆記」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "快速筆記",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-59-fix",
      "category": "疑難排解",
      "title": "快速筆記沒有反應怎麼辦",
      "body": "先確認快速筆記的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "快速筆記",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-60-use",
      "category": "使用指南",
      "title": "如何使用分享面板",
      "body": "開啟相關畫面後，依畫面提示操作即可使用分享面板。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "分享面板",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-60-custom",
      "category": "自訂",
      "title": "自訂分享面板",
      "body": "前往「設定」尋找分享面板相關選項，或在 Spotlight 搜尋「分享面板」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "分享面板",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-60-fix",
      "category": "疑難排解",
      "title": "分享面板沒有反應怎麼辦",
      "body": "先確認分享面板的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "分享面板",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-61-use",
      "category": "使用指南",
      "title": "如何使用檔案管理",
      "body": "開啟相關畫面後，依畫面提示操作即可使用檔案管理。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "檔案管理",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-61-custom",
      "category": "自訂",
      "title": "自訂檔案管理",
      "body": "前往「設定」尋找檔案管理相關選項，或在 Spotlight 搜尋「檔案管理」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "檔案管理",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-61-fix",
      "category": "疑難排解",
      "title": "檔案管理沒有反應怎麼辦",
      "body": "先確認檔案管理的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "檔案管理",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-62-use",
      "category": "使用指南",
      "title": "如何使用虛擬檔案系統",
      "body": "開啟相關畫面後，依畫面提示操作即可使用虛擬檔案系統。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "虛擬檔案系統",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-62-custom",
      "category": "自訂",
      "title": "自訂虛擬檔案系統",
      "body": "前往「設定」尋找虛擬檔案系統相關選項，或在 Spotlight 搜尋「虛擬檔案系統」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "虛擬檔案系統",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-62-fix",
      "category": "疑難排解",
      "title": "虛擬檔案系統沒有反應怎麼辦",
      "body": "先確認虛擬檔案系統的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "虛擬檔案系統",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-63-use",
      "category": "使用指南",
      "title": "如何使用匯出資料",
      "body": "開啟相關畫面後，依畫面提示操作即可使用匯出資料。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "匯出資料",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-63-custom",
      "category": "自訂",
      "title": "自訂匯出資料",
      "body": "前往「設定」尋找匯出資料相關選項，或在 Spotlight 搜尋「匯出資料」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "匯出資料",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-63-fix",
      "category": "疑難排解",
      "title": "匯出資料沒有反應怎麼辦",
      "body": "先確認匯出資料的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "匯出資料",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-64-use",
      "category": "使用指南",
      "title": "如何使用匯入資料",
      "body": "開啟相關畫面後，依畫面提示操作即可使用匯入資料。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "匯入資料",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-64-custom",
      "category": "自訂",
      "title": "自訂匯入資料",
      "body": "前往「設定」尋找匯入資料相關選項，或在 Spotlight 搜尋「匯入資料」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "匯入資料",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-64-fix",
      "category": "疑難排解",
      "title": "匯入資料沒有反應怎麼辦",
      "body": "先確認匯入資料的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "匯入資料",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-65-use",
      "category": "使用指南",
      "title": "如何使用軟體更新",
      "body": "開啟相關畫面後，依畫面提示操作即可使用軟體更新。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "軟體更新",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-65-custom",
      "category": "自訂",
      "title": "自訂軟體更新",
      "body": "前往「設定」尋找軟體更新相關選項，或在 Spotlight 搜尋「軟體更新」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "軟體更新",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-65-fix",
      "category": "疑難排解",
      "title": "軟體更新沒有反應怎麼辦",
      "body": "先確認軟體更新的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "軟體更新",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-66-use",
      "category": "使用指南",
      "title": "如何使用電池健康",
      "body": "開啟相關畫面後，依畫面提示操作即可使用電池健康。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "電池健康",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-66-custom",
      "category": "自訂",
      "title": "自訂電池健康",
      "body": "前往「設定」尋找電池健康相關選項，或在 Spotlight 搜尋「電池健康」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "電池健康",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-66-fix",
      "category": "疑難排解",
      "title": "電池健康沒有反應怎麼辦",
      "body": "先確認電池健康的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "電池健康",
        "故障",
        "修復",
        "troubleshoot"
      ]
    },
    {
      "id": "help-67-use",
      "category": "使用指南",
      "title": "如何使用充電上限",
      "body": "開啟相關畫面後，依畫面提示操作即可使用充電上限。多數設定會立即生效並自動儲存，下次開啟 WhiskyBossPad 時仍會保留。",
      "keywords": [
        "充電上限",
        "使用",
        "教學",
        "how to"
      ]
    },
    {
      "id": "help-67-custom",
      "category": "自訂",
      "title": "自訂充電上限",
      "body": "前往「設定」尋找充電上限相關選項，或在 Spotlight 搜尋「充電上限」直接跳到對應設定。變更會同步到控制中心與主畫面。",
      "keywords": [
        "充電上限",
        "設定",
        "自訂",
        "customize"
      ]
    },
    {
      "id": "help-67-fix",
      "category": "疑難排解",
      "title": "充電上限沒有反應怎麼辦",
      "body": "先確認充電上限的開關已啟用，再嘗試鎖定後重新解鎖。若仍異常，可在設定中重置相關偏好；資料儲存在瀏覽器本機，清除網站資料會一併移除。",
      "keywords": [
        "充電上限",
        "故障",
        "修復",
        "troubleshoot"
      ]
    }
  ];
  Data.SHORTCUTS = [
    {
      "keys": "Esc",
      "action": "回主畫面 / 關閉面板",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + K",
      "action": "Spotlight 搜尋",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + L",
      "action": "鎖定",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Tab",
      "action": "App 切換器",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + C",
      "action": "控制中心",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + N",
      "action": "通知中心",
      "category": "系統"
    },
    {
      "keys": "Alt + 1…8",
      "action": "開啟 Dock 第 N 個 App",
      "category": "系統"
    },
    {
      "keys": "← / →",
      "action": "主畫面換頁",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + \\",
      "action": "分割畫面",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + W",
      "action": "關閉目前 App",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + H",
      "action": "回主畫面",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + ,",
      "action": "開啟設定",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + S",
      "action": "開啟 App Store",
      "category": "系統"
    },
    {
      "keys": "F",
      "action": "手電筒開關（控制中心開啟時）",
      "category": "系統"
    },
    {
      "keys": "↑ / ↓",
      "action": "調整亮度（控制中心開啟時）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + D",
      "action": "切換深色模式",
      "category": "系統"
    },
    {
      "keys": "Alt + A",
      "action": "開啟設定",
      "category": "系統"
    },
    {
      "keys": "Alt + B",
      "action": "開啟App Store",
      "category": "系統"
    },
    {
      "keys": "Alt + C",
      "action": "開啟相機",
      "category": "系統"
    },
    {
      "keys": "Alt + D",
      "action": "開啟照片",
      "category": "系統"
    },
    {
      "keys": "Alt + E",
      "action": "開啟訊息",
      "category": "系統"
    },
    {
      "keys": "Alt + F",
      "action": "開啟郵件",
      "category": "系統"
    },
    {
      "keys": "Alt + G",
      "action": "開啟地圖",
      "category": "系統"
    },
    {
      "keys": "Alt + H",
      "action": "開啟天氣",
      "category": "系統"
    },
    {
      "keys": "Alt + I",
      "action": "開啟時鐘",
      "category": "系統"
    },
    {
      "keys": "Alt + J",
      "action": "開啟行事曆",
      "category": "系統"
    },
    {
      "keys": "Alt + K",
      "action": "開啟備忘錄",
      "category": "系統"
    },
    {
      "keys": "Alt + L",
      "action": "開啟音樂",
      "category": "系統"
    },
    {
      "keys": "Alt + M",
      "action": "開啟影片",
      "category": "系統"
    },
    {
      "keys": "Alt + N",
      "action": "開啟瀏覽器",
      "category": "系統"
    },
    {
      "keys": "Alt + O",
      "action": "開啟計算機",
      "category": "系統"
    },
    {
      "keys": "Alt + P",
      "action": "開啟健康",
      "category": "系統"
    },
    {
      "keys": "Alt + Q",
      "action": "開啟錢包",
      "category": "系統"
    },
    {
      "keys": "Alt + R",
      "action": "開啟檔案",
      "category": "系統"
    },
    {
      "keys": "Alt + S",
      "action": "開啟FaceTime",
      "category": "系統"
    },
    {
      "keys": "Alt + T",
      "action": "開啟語音備忘錄",
      "category": "系統"
    },
    {
      "keys": "Alt + U",
      "action": "開啟指南針",
      "category": "系統"
    },
    {
      "keys": "Alt + V",
      "action": "開啟股市",
      "category": "系統"
    },
    {
      "keys": "Alt + W",
      "action": "開啟圖書",
      "category": "系統"
    },
    {
      "keys": "Alt + X",
      "action": "開啟Podcasts",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 1",
      "action": "切換到主畫面第 1 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 2",
      "action": "切換到主畫面第 2 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 3",
      "action": "切換到主畫面第 3 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 4",
      "action": "切換到主畫面第 4 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 5",
      "action": "切換到主畫面第 5 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 6",
      "action": "切換到主畫面第 6 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 7",
      "action": "切換到主畫面第 7 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 8",
      "action": "切換到主畫面第 8 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 9",
      "action": "切換到主畫面第 9 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 10",
      "action": "切換到主畫面第 10 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 11",
      "action": "切換到主畫面第 11 頁（若存在）",
      "category": "系統"
    },
    {
      "keys": "Ctrl/⌘ + Shift + 12",
      "action": "切換到主畫面第 12 頁（若存在）",
      "category": "系統"
    }
  ];
  Data.WIDGET_CATALOG = [
    {
      "id": "clock-small",
      "type": "clock",
      "name": "時鐘",
      "size": "small",
      "description": "目前時間與日期",
      "refreshMinutes": 15
    },
    {
      "id": "clock-medium",
      "type": "clock",
      "name": "時鐘",
      "size": "medium",
      "description": "目前時間與日期",
      "refreshMinutes": 10
    },
    {
      "id": "clock-large",
      "type": "clock",
      "name": "時鐘",
      "size": "large",
      "description": "目前時間與日期",
      "refreshMinutes": 5
    },
    {
      "id": "weather-small",
      "type": "weather",
      "name": "天氣",
      "size": "small",
      "description": "模擬天氣摘要",
      "refreshMinutes": 15
    },
    {
      "id": "weather-medium",
      "type": "weather",
      "name": "天氣",
      "size": "medium",
      "description": "模擬天氣摘要",
      "refreshMinutes": 10
    },
    {
      "id": "weather-large",
      "type": "weather",
      "name": "天氣",
      "size": "large",
      "description": "模擬天氣摘要",
      "refreshMinutes": 5
    },
    {
      "id": "calendar-small",
      "type": "calendar",
      "name": "行事曆",
      "size": "small",
      "description": "今日行程與節日",
      "refreshMinutes": 15
    },
    {
      "id": "calendar-medium",
      "type": "calendar",
      "name": "行事曆",
      "size": "medium",
      "description": "今日行程與節日",
      "refreshMinutes": 10
    },
    {
      "id": "calendar-large",
      "type": "calendar",
      "name": "行事曆",
      "size": "large",
      "description": "今日行程與節日",
      "refreshMinutes": 5
    },
    {
      "id": "battery-small",
      "type": "battery",
      "name": "電池",
      "size": "small",
      "description": "電量與充電狀態",
      "refreshMinutes": 15
    },
    {
      "id": "battery-medium",
      "type": "battery",
      "name": "電池",
      "size": "medium",
      "description": "電量與充電狀態",
      "refreshMinutes": 10
    },
    {
      "id": "battery-large",
      "type": "battery",
      "name": "電池",
      "size": "large",
      "description": "電量與充電狀態",
      "refreshMinutes": 5
    },
    {
      "id": "worldclock-small",
      "type": "worldclock",
      "name": "世界時鐘",
      "size": "small",
      "description": "多城市時間",
      "refreshMinutes": 15
    },
    {
      "id": "worldclock-medium",
      "type": "worldclock",
      "name": "世界時鐘",
      "size": "medium",
      "description": "多城市時間",
      "refreshMinutes": 10
    },
    {
      "id": "worldclock-large",
      "type": "worldclock",
      "name": "世界時鐘",
      "size": "large",
      "description": "多城市時間",
      "refreshMinutes": 5
    },
    {
      "id": "photos-small",
      "type": "photos",
      "name": "照片",
      "size": "small",
      "description": "精選照片（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "photos-medium",
      "type": "photos",
      "name": "照片",
      "size": "medium",
      "description": "精選照片（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "photos-large",
      "type": "photos",
      "name": "照片",
      "size": "large",
      "description": "精選照片（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "music-small",
      "type": "music",
      "name": "音樂",
      "size": "small",
      "description": "正在播放",
      "refreshMinutes": 15
    },
    {
      "id": "music-medium",
      "type": "music",
      "name": "音樂",
      "size": "medium",
      "description": "正在播放",
      "refreshMinutes": 10
    },
    {
      "id": "music-large",
      "type": "music",
      "name": "音樂",
      "size": "large",
      "description": "正在播放",
      "refreshMinutes": 5
    },
    {
      "id": "notes-small",
      "type": "notes",
      "name": "備忘錄",
      "size": "small",
      "description": "最近筆記",
      "refreshMinutes": 15
    },
    {
      "id": "notes-medium",
      "type": "notes",
      "name": "備忘錄",
      "size": "medium",
      "description": "最近筆記",
      "refreshMinutes": 10
    },
    {
      "id": "notes-large",
      "type": "notes",
      "name": "備忘錄",
      "size": "large",
      "description": "最近筆記",
      "refreshMinutes": 5
    },
    {
      "id": "reminders-small",
      "type": "reminders",
      "name": "提醒事項",
      "size": "small",
      "description": "待辦清單",
      "refreshMinutes": 15
    },
    {
      "id": "reminders-medium",
      "type": "reminders",
      "name": "提醒事項",
      "size": "medium",
      "description": "待辦清單",
      "refreshMinutes": 10
    },
    {
      "id": "reminders-large",
      "type": "reminders",
      "name": "提醒事項",
      "size": "large",
      "description": "待辦清單",
      "refreshMinutes": 5
    },
    {
      "id": "stocks-small",
      "type": "stocks",
      "name": "股市",
      "size": "small",
      "description": "自選股（示意，非投資建議）",
      "refreshMinutes": 15
    },
    {
      "id": "stocks-medium",
      "type": "stocks",
      "name": "股市",
      "size": "medium",
      "description": "自選股（示意，非投資建議）",
      "refreshMinutes": 10
    },
    {
      "id": "stocks-large",
      "type": "stocks",
      "name": "股市",
      "size": "large",
      "description": "自選股（示意，非投資建議）",
      "refreshMinutes": 5
    },
    {
      "id": "health-small",
      "type": "health",
      "name": "健康",
      "size": "small",
      "description": "步數與心率（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "health-medium",
      "type": "health",
      "name": "健康",
      "size": "medium",
      "description": "步數與心率（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "health-large",
      "type": "health",
      "name": "健康",
      "size": "large",
      "description": "步數與心率（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "files-small",
      "type": "files",
      "name": "檔案",
      "size": "small",
      "description": "最近檔案",
      "refreshMinutes": 15
    },
    {
      "id": "files-medium",
      "type": "files",
      "name": "檔案",
      "size": "medium",
      "description": "最近檔案",
      "refreshMinutes": 10
    },
    {
      "id": "files-large",
      "type": "files",
      "name": "檔案",
      "size": "large",
      "description": "最近檔案",
      "refreshMinutes": 5
    },
    {
      "id": "mail-small",
      "type": "mail",
      "name": "郵件",
      "size": "small",
      "description": "未讀郵件",
      "refreshMinutes": 15
    },
    {
      "id": "mail-medium",
      "type": "mail",
      "name": "郵件",
      "size": "medium",
      "description": "未讀郵件",
      "refreshMinutes": 10
    },
    {
      "id": "mail-large",
      "type": "mail",
      "name": "郵件",
      "size": "large",
      "description": "未讀郵件",
      "refreshMinutes": 5
    },
    {
      "id": "messages-small",
      "type": "messages",
      "name": "訊息",
      "size": "small",
      "description": "最近對話",
      "refreshMinutes": 15
    },
    {
      "id": "messages-medium",
      "type": "messages",
      "name": "訊息",
      "size": "medium",
      "description": "最近對話",
      "refreshMinutes": 10
    },
    {
      "id": "messages-large",
      "type": "messages",
      "name": "訊息",
      "size": "large",
      "description": "最近對話",
      "refreshMinutes": 5
    },
    {
      "id": "maps-small",
      "type": "maps",
      "name": "地圖",
      "size": "small",
      "description": "附近地點（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "maps-medium",
      "type": "maps",
      "name": "地圖",
      "size": "medium",
      "description": "附近地點（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "maps-large",
      "type": "maps",
      "name": "地圖",
      "size": "large",
      "description": "附近地點（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "podcasts-small",
      "type": "podcasts",
      "name": "Podcasts",
      "size": "small",
      "description": "最新節目",
      "refreshMinutes": 15
    },
    {
      "id": "podcasts-medium",
      "type": "podcasts",
      "name": "Podcasts",
      "size": "medium",
      "description": "最新節目",
      "refreshMinutes": 10
    },
    {
      "id": "podcasts-large",
      "type": "podcasts",
      "name": "Podcasts",
      "size": "large",
      "description": "最新節目",
      "refreshMinutes": 5
    },
    {
      "id": "books-small",
      "type": "books",
      "name": "圖書",
      "size": "small",
      "description": "閱讀進度",
      "refreshMinutes": 15
    },
    {
      "id": "books-medium",
      "type": "books",
      "name": "圖書",
      "size": "medium",
      "description": "閱讀進度",
      "refreshMinutes": 10
    },
    {
      "id": "books-large",
      "type": "books",
      "name": "圖書",
      "size": "large",
      "description": "閱讀進度",
      "refreshMinutes": 5
    },
    {
      "id": "wallet-small",
      "type": "wallet",
      "name": "錢包",
      "size": "small",
      "description": "餘額與票券（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "wallet-medium",
      "type": "wallet",
      "name": "錢包",
      "size": "medium",
      "description": "餘額與票券（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "wallet-large",
      "type": "wallet",
      "name": "錢包",
      "size": "large",
      "description": "餘額與票券（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "timer-small",
      "type": "timer",
      "name": "計時器",
      "size": "small",
      "description": "倒數計時",
      "refreshMinutes": 15
    },
    {
      "id": "timer-medium",
      "type": "timer",
      "name": "計時器",
      "size": "medium",
      "description": "倒數計時",
      "refreshMinutes": 10
    },
    {
      "id": "timer-large",
      "type": "timer",
      "name": "計時器",
      "size": "large",
      "description": "倒數計時",
      "refreshMinutes": 5
    },
    {
      "id": "alarm-small",
      "type": "alarm",
      "name": "鬧鐘",
      "size": "small",
      "description": "下一個鬧鐘",
      "refreshMinutes": 15
    },
    {
      "id": "alarm-medium",
      "type": "alarm",
      "name": "鬧鐘",
      "size": "medium",
      "description": "下一個鬧鐘",
      "refreshMinutes": 10
    },
    {
      "id": "alarm-large",
      "type": "alarm",
      "name": "鬧鐘",
      "size": "large",
      "description": "下一個鬧鐘",
      "refreshMinutes": 5
    },
    {
      "id": "sun-small",
      "type": "sun",
      "name": "日出日落",
      "size": "small",
      "description": "太陽位置（模擬）",
      "refreshMinutes": 15
    },
    {
      "id": "sun-medium",
      "type": "sun",
      "name": "日出日落",
      "size": "medium",
      "description": "太陽位置（模擬）",
      "refreshMinutes": 10
    },
    {
      "id": "sun-large",
      "type": "sun",
      "name": "日出日落",
      "size": "large",
      "description": "太陽位置（模擬）",
      "refreshMinutes": 5
    },
    {
      "id": "moon-small",
      "type": "moon",
      "name": "月相",
      "size": "small",
      "description": "月亮盈虧（模擬）",
      "refreshMinutes": 15
    },
    {
      "id": "moon-medium",
      "type": "moon",
      "name": "月相",
      "size": "medium",
      "description": "月亮盈虧（模擬）",
      "refreshMinutes": 10
    },
    {
      "id": "moon-large",
      "type": "moon",
      "name": "月相",
      "size": "large",
      "description": "月亮盈虧（模擬）",
      "refreshMinutes": 5
    },
    {
      "id": "airquality-small",
      "type": "airquality",
      "name": "空氣品質",
      "size": "small",
      "description": "AQI（模擬）",
      "refreshMinutes": 15
    },
    {
      "id": "airquality-medium",
      "type": "airquality",
      "name": "空氣品質",
      "size": "medium",
      "description": "AQI（模擬）",
      "refreshMinutes": 10
    },
    {
      "id": "airquality-large",
      "type": "airquality",
      "name": "空氣品質",
      "size": "large",
      "description": "AQI（模擬）",
      "refreshMinutes": 5
    },
    {
      "id": "uv-small",
      "type": "uv",
      "name": "紫外線",
      "size": "small",
      "description": "UV 指數（模擬）",
      "refreshMinutes": 15
    },
    {
      "id": "uv-medium",
      "type": "uv",
      "name": "紫外線",
      "size": "medium",
      "description": "UV 指數（模擬）",
      "refreshMinutes": 10
    },
    {
      "id": "uv-large",
      "type": "uv",
      "name": "紫外線",
      "size": "large",
      "description": "UV 指數（模擬）",
      "refreshMinutes": 5
    },
    {
      "id": "storage-small",
      "type": "storage",
      "name": "儲存空間",
      "size": "small",
      "description": "容量使用量",
      "refreshMinutes": 15
    },
    {
      "id": "storage-medium",
      "type": "storage",
      "name": "儲存空間",
      "size": "medium",
      "description": "容量使用量",
      "refreshMinutes": 10
    },
    {
      "id": "storage-large",
      "type": "storage",
      "name": "儲存空間",
      "size": "large",
      "description": "容量使用量",
      "refreshMinutes": 5
    },
    {
      "id": "screentime-small",
      "type": "screentime",
      "name": "螢幕使用時間",
      "size": "small",
      "description": "今日使用量（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "screentime-medium",
      "type": "screentime",
      "name": "螢幕使用時間",
      "size": "medium",
      "description": "今日使用量（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "screentime-large",
      "type": "screentime",
      "name": "螢幕使用時間",
      "size": "large",
      "description": "今日使用量（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "focus-small",
      "type": "focus",
      "name": "專注模式",
      "size": "small",
      "description": "目前模式",
      "refreshMinutes": 15
    },
    {
      "id": "focus-medium",
      "type": "focus",
      "name": "專注模式",
      "size": "medium",
      "description": "目前模式",
      "refreshMinutes": 10
    },
    {
      "id": "focus-large",
      "type": "focus",
      "name": "專注模式",
      "size": "large",
      "description": "目前模式",
      "refreshMinutes": 5
    },
    {
      "id": "shortcuts-small",
      "type": "shortcuts",
      "name": "捷徑",
      "size": "small",
      "description": "快速動作",
      "refreshMinutes": 15
    },
    {
      "id": "shortcuts-medium",
      "type": "shortcuts",
      "name": "捷徑",
      "size": "medium",
      "description": "快速動作",
      "refreshMinutes": 10
    },
    {
      "id": "shortcuts-large",
      "type": "shortcuts",
      "name": "捷徑",
      "size": "large",
      "description": "快速動作",
      "refreshMinutes": 5
    },
    {
      "id": "translate-small",
      "type": "translate",
      "name": "翻譯",
      "size": "small",
      "description": "快速翻譯",
      "refreshMinutes": 15
    },
    {
      "id": "translate-medium",
      "type": "translate",
      "name": "翻譯",
      "size": "medium",
      "description": "快速翻譯",
      "refreshMinutes": 10
    },
    {
      "id": "translate-large",
      "type": "translate",
      "name": "翻譯",
      "size": "large",
      "description": "快速翻譯",
      "refreshMinutes": 5
    },
    {
      "id": "calculator-small",
      "type": "calculator",
      "name": "計算機",
      "size": "small",
      "description": "快速計算",
      "refreshMinutes": 15
    },
    {
      "id": "calculator-medium",
      "type": "calculator",
      "name": "計算機",
      "size": "medium",
      "description": "快速計算",
      "refreshMinutes": 10
    },
    {
      "id": "calculator-large",
      "type": "calculator",
      "name": "計算機",
      "size": "large",
      "description": "快速計算",
      "refreshMinutes": 5
    },
    {
      "id": "compass-small",
      "type": "compass",
      "name": "指南針",
      "size": "small",
      "description": "方位（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "compass-medium",
      "type": "compass",
      "name": "指南針",
      "size": "medium",
      "description": "方位（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "compass-large",
      "type": "compass",
      "name": "指南針",
      "size": "large",
      "description": "方位（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "voice-small",
      "type": "voice",
      "name": "語音備忘錄",
      "size": "small",
      "description": "快速錄音",
      "refreshMinutes": 15
    },
    {
      "id": "voice-medium",
      "type": "voice",
      "name": "語音備忘錄",
      "size": "medium",
      "description": "快速錄音",
      "refreshMinutes": 10
    },
    {
      "id": "voice-large",
      "type": "voice",
      "name": "語音備忘錄",
      "size": "large",
      "description": "快速錄音",
      "refreshMinutes": 5
    },
    {
      "id": "news-small",
      "type": "news",
      "name": "新聞",
      "size": "small",
      "description": "頭條（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "news-medium",
      "type": "news",
      "name": "新聞",
      "size": "medium",
      "description": "頭條（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "news-large",
      "type": "news",
      "name": "新聞",
      "size": "large",
      "description": "頭條（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "sports-small",
      "type": "sports",
      "name": "運動",
      "size": "small",
      "description": "賽事比分（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "sports-medium",
      "type": "sports",
      "name": "運動",
      "size": "medium",
      "description": "賽事比分（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "sports-large",
      "type": "sports",
      "name": "運動",
      "size": "large",
      "description": "賽事比分（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "travel-small",
      "type": "travel",
      "name": "旅行",
      "size": "small",
      "description": "下一趟行程（示意）",
      "refreshMinutes": 15
    },
    {
      "id": "travel-medium",
      "type": "travel",
      "name": "旅行",
      "size": "medium",
      "description": "下一趟行程（示意）",
      "refreshMinutes": 10
    },
    {
      "id": "travel-large",
      "type": "travel",
      "name": "旅行",
      "size": "large",
      "description": "下一趟行程（示意）",
      "refreshMinutes": 5
    },
    {
      "id": "countdown-small",
      "type": "countdown",
      "name": "倒數日",
      "size": "small",
      "description": "重要日期倒數",
      "refreshMinutes": 15
    },
    {
      "id": "countdown-medium",
      "type": "countdown",
      "name": "倒數日",
      "size": "medium",
      "description": "重要日期倒數",
      "refreshMinutes": 10
    },
    {
      "id": "countdown-large",
      "type": "countdown",
      "name": "倒數日",
      "size": "large",
      "description": "重要日期倒數",
      "refreshMinutes": 5
    }
  ];
  Data.TONES = [
    {
      "id": "chime",
      "name": "Chime",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-1",
      "name": "Bell 1",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-2",
      "name": "Marimba 1",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-3",
      "name": "Ping 1",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-4",
      "name": "Whistle 1",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-5",
      "name": "Aurora 1",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-6",
      "name": "Harbor 1",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-7",
      "name": "Meadow 1",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-8",
      "name": "Crystal 1",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-9",
      "name": "Echo 1",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-10",
      "name": "Drift 1",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-11",
      "name": "Pulse 1",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-12",
      "name": "Orbit 1",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-13",
      "name": "Rain 1",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-14",
      "name": "Forest 1",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-15",
      "name": "Ember 1",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-16",
      "name": "Chime 2",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-17",
      "name": "Bell 2",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-18",
      "name": "Marimba 2",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-19",
      "name": "Ping 2",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-20",
      "name": "Whistle 2",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-21",
      "name": "Aurora 2",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-22",
      "name": "Harbor 2",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-23",
      "name": "Meadow 2",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-24",
      "name": "Crystal 2",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-25",
      "name": "Echo 2",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-26",
      "name": "Drift 2",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-27",
      "name": "Pulse 2",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-28",
      "name": "Orbit 2",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-29",
      "name": "Rain 2",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-30",
      "name": "Forest 2",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-31",
      "name": "Ember 2",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-32",
      "name": "Chime 3",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-33",
      "name": "Bell 3",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-34",
      "name": "Marimba 3",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-35",
      "name": "Ping 3",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-36",
      "name": "Whistle 3",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-37",
      "name": "Aurora 3",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-38",
      "name": "Harbor 3",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-39",
      "name": "Meadow 3",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-40",
      "name": "Crystal 3",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-41",
      "name": "Echo 3",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-42",
      "name": "Drift 3",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-43",
      "name": "Pulse 3",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-44",
      "name": "Orbit 3",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-45",
      "name": "Rain 3",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-46",
      "name": "Forest 3",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-47",
      "name": "Ember 3",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-48",
      "name": "Chime 4",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-49",
      "name": "Bell 4",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-50",
      "name": "Marimba 4",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-51",
      "name": "Ping 4",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-52",
      "name": "Whistle 4",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-53",
      "name": "Aurora 4",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-54",
      "name": "Harbor 4",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-55",
      "name": "Meadow 4",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-56",
      "name": "Crystal 4",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-57",
      "name": "Echo 4",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-58",
      "name": "Drift 4",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-59",
      "name": "Pulse 4",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-60",
      "name": "Orbit 4",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-61",
      "name": "Rain 4",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-62",
      "name": "Forest 4",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-63",
      "name": "Ember 4",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-64",
      "name": "Chime 5",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-65",
      "name": "Bell 5",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-66",
      "name": "Marimba 5",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-67",
      "name": "Ping 5",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-68",
      "name": "Whistle 5",
      "notes": [
        440.0,
        523.25,
        659.26,
        783.99
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-69",
      "name": "Aurora 5",
      "notes": [
        1046.5,
        783.99,
        659.25,
        523.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-70",
      "name": "Harbor 5",
      "notes": [
        587.33,
        783.99,
        987.77,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-71",
      "name": "Meadow 5",
      "notes": [
        659.25,
        739.98,
        987.76,
        1244.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-72",
      "name": "Crystal 5",
      "notes": [
        440.0,
        554.37,
        659.26,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-73",
      "name": "Echo 5",
      "notes": [
        523.25,
        783.99,
        1046.5,
        1318.51
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-74",
      "name": "Drift 5",
      "notes": [
        587.33,
        698.46,
        880.0,
        1046.5
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-75",
      "name": "Pulse 5",
      "notes": [
        1318.5,
        987.76,
        830.6,
        659.25
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    },
    {
      "id": "tone-76",
      "name": "Orbit 5",
      "notes": [
        440.0,
        587.33,
        739.99,
        880.0
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-77",
      "name": "Rain 5",
      "notes": [
        523.25,
        587.33,
        783.99,
        987.76
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "triangle"
    },
    {
      "id": "tone-78",
      "name": "Forest 5",
      "notes": [
        587.33,
        739.99,
        880.0,
        1174.66
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "sine"
    },
    {
      "id": "tone-79",
      "name": "Ember 5",
      "notes": [
        659.25,
        987.76,
        1318.5,
        1661.21
      ],
      "durations": [
        0.16,
        0.16,
        0.16,
        0.32
      ],
      "wave": "square"
    }
  ];
  Data.FOCUS_MODES = [
    {
      "id": "off",
      "name": "關閉",
      "silenceNotifications": false,
      "allowCategories": [
        "Productivity",
        "Utilities"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": null
    },
    {
      "id": "work",
      "name": "工作",
      "silenceNotifications": true,
      "allowCategories": [
        "Social",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": true,
      "schedule": {
        "startHour": 8,
        "endHour": 16
      }
    },
    {
      "id": "personal",
      "name": "個人",
      "silenceNotifications": true,
      "allowCategories": [
        "Health & Fitness"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 9,
        "endHour": 17
      }
    },
    {
      "id": "sleep",
      "name": "睡眠",
      "silenceNotifications": true,
      "allowCategories": [
        "Games"
      ],
      "dimLockScreen": true,
      "autoReply": false,
      "schedule": {
        "startHour": 10,
        "endHour": 18
      }
    },
    {
      "id": "driving",
      "name": "駕駛",
      "silenceNotifications": true,
      "allowCategories": [
        "Books",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": true,
      "schedule": {
        "startHour": 11,
        "endHour": 19
      }
    },
    {
      "id": "reading",
      "name": "閱讀",
      "silenceNotifications": true,
      "allowCategories": [
        "Productivity",
        "Utilities"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 12,
        "endHour": 20
      }
    },
    {
      "id": "gaming",
      "name": "遊戲",
      "silenceNotifications": true,
      "allowCategories": [
        "Social",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 13,
        "endHour": 21
      }
    },
    {
      "id": "study",
      "name": "學習",
      "silenceNotifications": true,
      "allowCategories": [
        "Health & Fitness"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 14,
        "endHour": 22
      }
    },
    {
      "id": "meeting",
      "name": "會議",
      "silenceNotifications": true,
      "allowCategories": [
        "Games"
      ],
      "dimLockScreen": false,
      "autoReply": true,
      "schedule": {
        "startHour": 15,
        "endHour": 23
      }
    },
    {
      "id": "exercise",
      "name": "運動",
      "silenceNotifications": true,
      "allowCategories": [
        "Books",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 16,
        "endHour": 0
      }
    },
    {
      "id": "travel",
      "name": "旅行",
      "silenceNotifications": true,
      "allowCategories": [
        "Productivity",
        "Utilities"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 17,
        "endHour": 1
      }
    },
    {
      "id": "family",
      "name": "家庭",
      "silenceNotifications": true,
      "allowCategories": [
        "Social",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 18,
        "endHour": 2
      }
    },
    {
      "id": "creative",
      "name": "創作",
      "silenceNotifications": true,
      "allowCategories": [
        "Health & Fitness"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 19,
        "endHour": 3
      }
    },
    {
      "id": "coding",
      "name": "寫程式",
      "silenceNotifications": true,
      "allowCategories": [
        "Games"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 20,
        "endHour": 4
      }
    },
    {
      "id": "meditation",
      "name": "冥想",
      "silenceNotifications": true,
      "allowCategories": [
        "Books",
        "Music"
      ],
      "dimLockScreen": true,
      "autoReply": false,
      "schedule": {
        "startHour": 21,
        "endHour": 5
      }
    },
    {
      "id": "movie",
      "name": "觀影",
      "silenceNotifications": true,
      "allowCategories": [
        "Productivity",
        "Utilities"
      ],
      "dimLockScreen": true,
      "autoReply": false,
      "schedule": {
        "startHour": 22,
        "endHour": 6
      }
    },
    {
      "id": "music",
      "name": "音樂",
      "silenceNotifications": true,
      "allowCategories": [
        "Social",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 23,
        "endHour": 7
      }
    },
    {
      "id": "photo",
      "name": "攝影",
      "silenceNotifications": true,
      "allowCategories": [
        "Health & Fitness"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 0,
        "endHour": 8
      }
    },
    {
      "id": "shopping",
      "name": "購物",
      "silenceNotifications": true,
      "allowCategories": [
        "Games"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 1,
        "endHour": 9
      }
    },
    {
      "id": "cooking",
      "name": "烹飪",
      "silenceNotifications": true,
      "allowCategories": [
        "Books",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 2,
        "endHour": 10
      }
    },
    {
      "id": "garden",
      "name": "園藝",
      "silenceNotifications": true,
      "allowCategories": [
        "Productivity",
        "Utilities"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 3,
        "endHour": 11
      }
    },
    {
      "id": "pets",
      "name": "寵物",
      "silenceNotifications": true,
      "allowCategories": [
        "Social",
        "Music"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 4,
        "endHour": 12
      }
    },
    {
      "id": "kids",
      "name": "親子",
      "silenceNotifications": true,
      "allowCategories": [
        "Health & Fitness"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 5,
        "endHour": 13
      }
    },
    {
      "id": "quiet",
      "name": "安靜",
      "silenceNotifications": true,
      "allowCategories": [
        "Games"
      ],
      "dimLockScreen": false,
      "autoReply": false,
      "schedule": {
        "startHour": 6,
        "endHour": 14
      }
    }
  ];
  Data.PERMISSIONS = {
    "settings": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "store": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "camera": {
      "camera": true,
      "microphone": true,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": false,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "photos": {
      "camera": true,
      "microphone": true,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": false,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "messages": {
      "camera": true,
      "microphone": true,
      "location": false,
      "photos": false,
      "contacts": true,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "mail": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "maps": {
      "camera": false,
      "microphone": false,
      "location": true,
      "photos": false,
      "contacts": false,
      "notifications": false,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "weather": {
      "camera": false,
      "microphone": false,
      "location": true,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "clock": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "calendar": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "notes": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "music": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": true
    },
    "videos": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": true
    },
    "browser": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "calculator": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "health": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": true,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "wallet": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "files": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "facetime": {
      "camera": true,
      "microphone": true,
      "location": false,
      "photos": false,
      "contacts": true,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "voicememos": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "compass": {
      "camera": false,
      "microphone": false,
      "location": true,
      "photos": false,
      "contacts": false,
      "notifications": false,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "stocks": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "books": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": false,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "podcasts": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": true
    },
    "translate": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "measure": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "shortcuts": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": true,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": false,
      "localNetwork": false,
      "bluetooth": false
    },
    "gravity-painter": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "echo-cave": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "time-loop-chef": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "orbit-weaver": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "signal-lost": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "paper-plane": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "mushroom-kingdom": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "neon-samurai": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "deep-sea": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "word-alchemy": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "traffic-god": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "dream-jumper": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "castaway": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "metro-architect": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "crystal-oracle": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    },
    "bosscatch": {
      "camera": false,
      "microphone": false,
      "location": false,
      "photos": false,
      "contacts": false,
      "notifications": true,
      "health": false,
      "motion": true,
      "localNetwork": false,
      "bluetooth": false
    }
  };
  Data.PERMISSION_NAMES = [
    "camera",
    "microphone",
    "location",
    "photos",
    "contacts",
    "notifications",
    "health",
    "motion",
    "localNetwork",
    "bluetooth"
  ];
  Data.FONTS = [
    {
      "id": "system",
      "name": "System",
      "stack": "-apple-system, \"Segoe UI\", \"Noto Sans TC\", sans-serif"
    },
    {
      "id": "rounded",
      "name": "Rounded",
      "stack": "\"SF Pro Rounded\", \"Noto Sans TC\", sans-serif"
    },
    {
      "id": "serif",
      "name": "Serif",
      "stack": "Georgia, \"Noto Serif TC\", serif"
    },
    {
      "id": "mono",
      "name": "Mono",
      "stack": "\"SF Mono\", Consolas, monospace"
    },
    {
      "id": "humanist",
      "name": "Humanist",
      "stack": "Verdana, \"Noto Sans TC\", sans-serif"
    },
    {
      "id": "geometric",
      "name": "Geometric",
      "stack": "Futura, \"Century Gothic\", sans-serif"
    },
    {
      "id": "book",
      "name": "Book",
      "stack": "\"Palatino Linotype\", \"Book Antiqua\", serif"
    },
    {
      "id": "condensed",
      "name": "Condensed",
      "stack": "\"Arial Narrow\", sans-serif"
    },
    {
      "id": "typewriter",
      "name": "Typewriter",
      "stack": "\"Courier New\", monospace"
    },
    {
      "id": "elegant",
      "name": "Elegant",
      "stack": "Didot, \"Bodoni MT\", serif"
    }
  ];
  Data.KEYBOARDS = [
    {
      "id": "zhuyin",
      "name": "注音",
      "rows": [
        "ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏ",
        "ㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ",
        "ㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠ",
        "ㄡㄢㄣㄤㄥㄦˊˇˋ˙"
      ]
    },
    {
      "id": "english",
      "name": "English",
      "rows": [
        "qwertyuiop",
        "asdfghjkl",
        "zxcvbnm"
      ]
    },
    {
      "id": "cangjie",
      "name": "倉頡",
      "rows": [
        "手田水口廿卜山戈人心",
        "日尸木火土竹十大中",
        "重難金女月弓一"
      ]
    },
    {
      "id": "pinyin",
      "name": "拼音",
      "rows": [
        "qwertyuiop",
        "asdfghjkl",
        "zxcvbnm"
      ]
    },
    {
      "id": "japanese",
      "name": "日本語",
      "rows": [
        "あいうえお",
        "かきくけこ",
        "さしすせそ",
        "たちつてと"
      ]
    },
    {
      "id": "korean",
      "name": "한국어",
      "rows": [
        "ㅂㅈㄷㄱㅅㅛㅕㅑ",
        "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ",
        "ㅋㅌㅊㅍㅠㅜㅡ"
      ]
    },
    {
      "id": "numbers",
      "name": "數字",
      "rows": [
        "123",
        "456",
        "789",
        "0.⌫"
      ]
    },
    {
      "id": "symbols",
      "name": "符號",
      "rows": [
        "!@#$%^&*()",
        "-_=+[]{}|",
        ";:'\",.<>/?"
      ]
    }
  ];
  Data.CONTROL_TOGGLES = [
    {
      "id": "wifi",
      "label": "Wi-Fi",
      "glyph": "≋",
      "setting": "wifi"
    },
    {
      "id": "bluetooth",
      "label": "Bluetooth",
      "glyph": "ᛒ",
      "setting": "bluetooth"
    },
    {
      "id": "airplane",
      "label": "飛航模式",
      "glyph": "✈",
      "setting": "airplane"
    },
    {
      "id": "dark",
      "label": "深色模式",
      "glyph": "◐",
      "setting": "theme"
    },
    {
      "id": "flashlight",
      "label": "手電筒",
      "glyph": "⚡",
      "setting": "flashlight"
    },
    {
      "id": "focus",
      "label": "專注模式",
      "glyph": "☾",
      "setting": "focusMode"
    },
    {
      "id": "rotation",
      "label": "鎖定旋轉",
      "glyph": "⟳",
      "setting": "rotationLock"
    },
    {
      "id": "nightshift",
      "label": "夜覽",
      "glyph": "◑",
      "setting": "nightShift"
    },
    {
      "id": "battery",
      "label": "低耗電",
      "glyph": "▭",
      "setting": "batterySaver"
    },
    {
      "id": "charging",
      "label": "充電（模擬）",
      "glyph": "↯",
      "setting": "charging"
    },
    {
      "id": "hotspot",
      "label": "個人熱點",
      "glyph": "◎",
      "setting": "hotspot"
    },
    {
      "id": "vpn",
      "label": "VPN",
      "glyph": "⬢",
      "setting": "vpn"
    },
    {
      "id": "airdrop",
      "label": "AirDrop",
      "glyph": "◉",
      "setting": "airdropMode"
    },
    {
      "id": "cellular",
      "label": "行動數據",
      "glyph": "▂▄▆",
      "setting": "cellularData"
    },
    {
      "id": "haptics",
      "label": "觸覺回饋",
      "glyph": "≣",
      "setting": "haptics"
    },
    {
      "id": "sounds",
      "label": "音效",
      "glyph": "♪",
      "setting": "sounds"
    },
    {
      "id": "mic",
      "label": "麥克風",
      "glyph": "🎙",
      "setting": "microphone"
    },
    {
      "id": "camera",
      "label": "相機",
      "glyph": "◍",
      "setting": "camera"
    },
    {
      "id": "screenmirror",
      "label": "螢幕鏡像（示意）",
      "glyph": "▭",
      "setting": "mirror"
    },
    {
      "id": "qr",
      "label": "掃描 QR（示意）",
      "glyph": "▦",
      "setting": "qr"
    },
    {
      "id": "magnifier",
      "label": "放大鏡",
      "glyph": "⌕",
      "setting": "magnifier"
    },
    {
      "id": "voicememo",
      "label": "語音備忘錄",
      "glyph": "●",
      "setting": "voicememo"
    },
    {
      "id": "calculator",
      "label": "計算機",
      "glyph": "±",
      "setting": "calculator"
    },
    {
      "id": "timer",
      "label": "計時器",
      "glyph": "◷",
      "setting": "timer"
    },
    {
      "id": "wallet",
      "label": "錢包",
      "glyph": "▤",
      "setting": "wallet"
    },
    {
      "id": "notes",
      "label": "快速筆記",
      "glyph": "✎",
      "setting": "notes"
    },
    {
      "id": "darkroom",
      "label": "暗房模式",
      "glyph": "■",
      "setting": "darkroom"
    },
    {
      "id": "reading",
      "label": "閱讀模式",
      "glyph": "☰",
      "setting": "reading"
    },
    {
      "id": "game",
      "label": "遊戲模式",
      "glyph": "♟",
      "setting": "gaming"
    },
    {
      "id": "quiet",
      "label": "安靜模式",
      "glyph": "∅",
      "setting": "quiet"
    }
  ];
  Data.GESTURES = [
    {
      "id": "swipe-up-home",
      "name": "上滑回主畫面",
      "description": "從底部上滑回到主畫面"
    },
    {
      "id": "swipe-up-hold",
      "name": "上滑停留開切換器",
      "description": "上滑後停留開啟 App 切換器"
    },
    {
      "id": "swipe-down-cc",
      "name": "右上下滑開控制中心",
      "description": "從右上角下滑開啟控制中心"
    },
    {
      "id": "swipe-down-nc",
      "name": "左上下滑開通知中心",
      "description": "從左上角下滑開啟通知中心"
    },
    {
      "id": "long-press-icon",
      "name": "長按圖示編輯",
      "description": "長按主畫面圖示進入編輯模式"
    },
    {
      "id": "pinch-home",
      "name": "捏合回主畫面",
      "description": "五指捏合回到主畫面（示意）"
    },
    {
      "id": "edge-swipe",
      "name": "邊緣滑動切換 App",
      "description": "沿底部邊緣滑動切換最近 App"
    },
    {
      "id": "corner-swipe",
      "name": "角落滑入",
      "description": "從角落滑入快速筆記或截圖"
    }
  ];
  Data.TIPS = [
    {
      "id": "tip-0",
      "text": "長按圖示可以隱藏 App",
      "category": "主畫面"
    },
    {
      "id": "tip-1",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "搜尋"
    },
    {
      "id": "tip-2",
      "text": "分割畫面可同時開兩個 App",
      "category": "多工"
    },
    {
      "id": "tip-3",
      "text": "控制中心可調整亮度與音量",
      "category": "控制"
    },
    {
      "id": "tip-4",
      "text": "通知中心可一鍵清除全部",
      "category": "通知"
    },
    {
      "id": "tip-5",
      "text": "Dock 放最常用的 App",
      "category": "主畫面"
    },
    {
      "id": "tip-6",
      "text": "小工具顯示天氣與行事曆",
      "category": "搜尋"
    },
    {
      "id": "tip-7",
      "text": "專注模式減少通知干擾",
      "category": "多工"
    },
    {
      "id": "tip-8",
      "text": "低耗電模式延長續航",
      "category": "控制"
    },
    {
      "id": "tip-9",
      "text": "設定中可更換桌布與強調色",
      "category": "通知"
    },
    {
      "id": "tip-10",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "主畫面"
    },
    {
      "id": "tip-11",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "搜尋"
    },
    {
      "id": "tip-12",
      "text": "上滑回主畫面",
      "category": "多工"
    },
    {
      "id": "tip-13",
      "text": "密碼保護鎖定畫面",
      "category": "控制"
    },
    {
      "id": "tip-14",
      "text": "儲存空間頁面查看容量",
      "category": "通知"
    },
    {
      "id": "tip-15",
      "text": "備份可匯出全部資料",
      "category": "主畫面"
    },
    {
      "id": "tip-16",
      "text": "長按圖示可以隱藏 App",
      "category": "搜尋"
    },
    {
      "id": "tip-17",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "多工"
    },
    {
      "id": "tip-18",
      "text": "分割畫面可同時開兩個 App",
      "category": "控制"
    },
    {
      "id": "tip-19",
      "text": "控制中心可調整亮度與音量",
      "category": "通知"
    },
    {
      "id": "tip-20",
      "text": "通知中心可一鍵清除全部",
      "category": "主畫面"
    },
    {
      "id": "tip-21",
      "text": "Dock 放最常用的 App",
      "category": "搜尋"
    },
    {
      "id": "tip-22",
      "text": "小工具顯示天氣與行事曆",
      "category": "多工"
    },
    {
      "id": "tip-23",
      "text": "專注模式減少通知干擾",
      "category": "控制"
    },
    {
      "id": "tip-24",
      "text": "低耗電模式延長續航",
      "category": "通知"
    },
    {
      "id": "tip-25",
      "text": "設定中可更換桌布與強調色",
      "category": "主畫面"
    },
    {
      "id": "tip-26",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "搜尋"
    },
    {
      "id": "tip-27",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "多工"
    },
    {
      "id": "tip-28",
      "text": "上滑回主畫面",
      "category": "控制"
    },
    {
      "id": "tip-29",
      "text": "密碼保護鎖定畫面",
      "category": "通知"
    },
    {
      "id": "tip-30",
      "text": "儲存空間頁面查看容量",
      "category": "主畫面"
    },
    {
      "id": "tip-31",
      "text": "備份可匯出全部資料",
      "category": "搜尋"
    },
    {
      "id": "tip-32",
      "text": "長按圖示可以隱藏 App",
      "category": "多工"
    },
    {
      "id": "tip-33",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "控制"
    },
    {
      "id": "tip-34",
      "text": "分割畫面可同時開兩個 App",
      "category": "通知"
    },
    {
      "id": "tip-35",
      "text": "控制中心可調整亮度與音量",
      "category": "主畫面"
    },
    {
      "id": "tip-36",
      "text": "通知中心可一鍵清除全部",
      "category": "搜尋"
    },
    {
      "id": "tip-37",
      "text": "Dock 放最常用的 App",
      "category": "多工"
    },
    {
      "id": "tip-38",
      "text": "小工具顯示天氣與行事曆",
      "category": "控制"
    },
    {
      "id": "tip-39",
      "text": "專注模式減少通知干擾",
      "category": "通知"
    },
    {
      "id": "tip-40",
      "text": "低耗電模式延長續航",
      "category": "主畫面"
    },
    {
      "id": "tip-41",
      "text": "設定中可更換桌布與強調色",
      "category": "搜尋"
    },
    {
      "id": "tip-42",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "多工"
    },
    {
      "id": "tip-43",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "控制"
    },
    {
      "id": "tip-44",
      "text": "上滑回主畫面",
      "category": "通知"
    },
    {
      "id": "tip-45",
      "text": "密碼保護鎖定畫面",
      "category": "主畫面"
    },
    {
      "id": "tip-46",
      "text": "儲存空間頁面查看容量",
      "category": "搜尋"
    },
    {
      "id": "tip-47",
      "text": "備份可匯出全部資料",
      "category": "多工"
    },
    {
      "id": "tip-48",
      "text": "長按圖示可以隱藏 App",
      "category": "控制"
    },
    {
      "id": "tip-49",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "通知"
    },
    {
      "id": "tip-50",
      "text": "分割畫面可同時開兩個 App",
      "category": "主畫面"
    },
    {
      "id": "tip-51",
      "text": "控制中心可調整亮度與音量",
      "category": "搜尋"
    },
    {
      "id": "tip-52",
      "text": "通知中心可一鍵清除全部",
      "category": "多工"
    },
    {
      "id": "tip-53",
      "text": "Dock 放最常用的 App",
      "category": "控制"
    },
    {
      "id": "tip-54",
      "text": "小工具顯示天氣與行事曆",
      "category": "通知"
    },
    {
      "id": "tip-55",
      "text": "專注模式減少通知干擾",
      "category": "主畫面"
    },
    {
      "id": "tip-56",
      "text": "低耗電模式延長續航",
      "category": "搜尋"
    },
    {
      "id": "tip-57",
      "text": "設定中可更換桌布與強調色",
      "category": "多工"
    },
    {
      "id": "tip-58",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "控制"
    },
    {
      "id": "tip-59",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "通知"
    },
    {
      "id": "tip-60",
      "text": "上滑回主畫面",
      "category": "主畫面"
    },
    {
      "id": "tip-61",
      "text": "密碼保護鎖定畫面",
      "category": "搜尋"
    },
    {
      "id": "tip-62",
      "text": "儲存空間頁面查看容量",
      "category": "多工"
    },
    {
      "id": "tip-63",
      "text": "備份可匯出全部資料",
      "category": "控制"
    },
    {
      "id": "tip-64",
      "text": "長按圖示可以隱藏 App",
      "category": "通知"
    },
    {
      "id": "tip-65",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "主畫面"
    },
    {
      "id": "tip-66",
      "text": "分割畫面可同時開兩個 App",
      "category": "搜尋"
    },
    {
      "id": "tip-67",
      "text": "控制中心可調整亮度與音量",
      "category": "多工"
    },
    {
      "id": "tip-68",
      "text": "通知中心可一鍵清除全部",
      "category": "控制"
    },
    {
      "id": "tip-69",
      "text": "Dock 放最常用的 App",
      "category": "通知"
    },
    {
      "id": "tip-70",
      "text": "小工具顯示天氣與行事曆",
      "category": "主畫面"
    },
    {
      "id": "tip-71",
      "text": "專注模式減少通知干擾",
      "category": "搜尋"
    },
    {
      "id": "tip-72",
      "text": "低耗電模式延長續航",
      "category": "多工"
    },
    {
      "id": "tip-73",
      "text": "設定中可更換桌布與強調色",
      "category": "控制"
    },
    {
      "id": "tip-74",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "通知"
    },
    {
      "id": "tip-75",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "主畫面"
    },
    {
      "id": "tip-76",
      "text": "上滑回主畫面",
      "category": "搜尋"
    },
    {
      "id": "tip-77",
      "text": "密碼保護鎖定畫面",
      "category": "多工"
    },
    {
      "id": "tip-78",
      "text": "儲存空間頁面查看容量",
      "category": "控制"
    },
    {
      "id": "tip-79",
      "text": "備份可匯出全部資料",
      "category": "通知"
    },
    {
      "id": "tip-80",
      "text": "長按圖示可以隱藏 App",
      "category": "主畫面"
    },
    {
      "id": "tip-81",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "搜尋"
    },
    {
      "id": "tip-82",
      "text": "分割畫面可同時開兩個 App",
      "category": "多工"
    },
    {
      "id": "tip-83",
      "text": "控制中心可調整亮度與音量",
      "category": "控制"
    },
    {
      "id": "tip-84",
      "text": "通知中心可一鍵清除全部",
      "category": "通知"
    },
    {
      "id": "tip-85",
      "text": "Dock 放最常用的 App",
      "category": "主畫面"
    },
    {
      "id": "tip-86",
      "text": "小工具顯示天氣與行事曆",
      "category": "搜尋"
    },
    {
      "id": "tip-87",
      "text": "專注模式減少通知干擾",
      "category": "多工"
    },
    {
      "id": "tip-88",
      "text": "低耗電模式延長續航",
      "category": "控制"
    },
    {
      "id": "tip-89",
      "text": "設定中可更換桌布與強調色",
      "category": "通知"
    },
    {
      "id": "tip-90",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "主畫面"
    },
    {
      "id": "tip-91",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "搜尋"
    },
    {
      "id": "tip-92",
      "text": "上滑回主畫面",
      "category": "多工"
    },
    {
      "id": "tip-93",
      "text": "密碼保護鎖定畫面",
      "category": "控制"
    },
    {
      "id": "tip-94",
      "text": "儲存空間頁面查看容量",
      "category": "通知"
    },
    {
      "id": "tip-95",
      "text": "備份可匯出全部資料",
      "category": "主畫面"
    },
    {
      "id": "tip-96",
      "text": "長按圖示可以隱藏 App",
      "category": "搜尋"
    },
    {
      "id": "tip-97",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "多工"
    },
    {
      "id": "tip-98",
      "text": "分割畫面可同時開兩個 App",
      "category": "控制"
    },
    {
      "id": "tip-99",
      "text": "控制中心可調整亮度與音量",
      "category": "通知"
    },
    {
      "id": "tip-100",
      "text": "通知中心可一鍵清除全部",
      "category": "主畫面"
    },
    {
      "id": "tip-101",
      "text": "Dock 放最常用的 App",
      "category": "搜尋"
    },
    {
      "id": "tip-102",
      "text": "小工具顯示天氣與行事曆",
      "category": "多工"
    },
    {
      "id": "tip-103",
      "text": "專注模式減少通知干擾",
      "category": "控制"
    },
    {
      "id": "tip-104",
      "text": "低耗電模式延長續航",
      "category": "通知"
    },
    {
      "id": "tip-105",
      "text": "設定中可更換桌布與強調色",
      "category": "主畫面"
    },
    {
      "id": "tip-106",
      "text": "App Store 可重新顯示隱藏的 App",
      "category": "搜尋"
    },
    {
      "id": "tip-107",
      "text": "鍵盤快速鍵 Ctrl+K 開搜尋",
      "category": "多工"
    },
    {
      "id": "tip-108",
      "text": "上滑回主畫面",
      "category": "控制"
    },
    {
      "id": "tip-109",
      "text": "密碼保護鎖定畫面",
      "category": "通知"
    },
    {
      "id": "tip-110",
      "text": "儲存空間頁面查看容量",
      "category": "主畫面"
    },
    {
      "id": "tip-111",
      "text": "備份可匯出全部資料",
      "category": "搜尋"
    },
    {
      "id": "tip-112",
      "text": "長按圖示可以隱藏 App",
      "category": "多工"
    },
    {
      "id": "tip-113",
      "text": "Spotlight 可以搜尋檔案與設定",
      "category": "控制"
    },
    {
      "id": "tip-114",
      "text": "分割畫面可同時開兩個 App",
      "category": "通知"
    },
    {
      "id": "tip-115",
      "text": "控制中心可調整亮度與音量",
      "category": "主畫面"
    },
    {
      "id": "tip-116",
      "text": "通知中心可一鍵清除全部",
      "category": "搜尋"
    },
    {
      "id": "tip-117",
      "text": "Dock 放最常用的 App",
      "category": "多工"
    },
    {
      "id": "tip-118",
      "text": "小工具顯示天氣與行事曆",
      "category": "控制"
    },
    {
      "id": "tip-119",
      "text": "專注模式減少通知干擾",
      "category": "通知"
    }
  ];
  Data.CHANGELOG = [
    {
      "version": "1.0.0",
      "daysAgo": 490,
      "changes": [
        "主畫面與小工具改善（第 1 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.1.0",
      "daysAgo": 476,
      "changes": [
        "主畫面與小工具改善（第 2 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.2.0",
      "daysAgo": 462,
      "changes": [
        "主畫面與小工具改善（第 3 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.3.0",
      "daysAgo": 448,
      "changes": [
        "主畫面與小工具改善（第 4 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.4.0",
      "daysAgo": 434,
      "changes": [
        "主畫面與小工具改善（第 5 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.5.0",
      "daysAgo": 420,
      "changes": [
        "主畫面與小工具改善（第 6 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.6.0",
      "daysAgo": 406,
      "changes": [
        "主畫面與小工具改善（第 7 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.7.0",
      "daysAgo": 392,
      "changes": [
        "主畫面與小工具改善（第 8 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.8.0",
      "daysAgo": 378,
      "changes": [
        "主畫面與小工具改善（第 9 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.9.0",
      "daysAgo": 364,
      "changes": [
        "主畫面與小工具改善（第 10 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.10.0",
      "daysAgo": 350,
      "changes": [
        "主畫面與小工具改善（第 11 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.11.0",
      "daysAgo": 336,
      "changes": [
        "主畫面與小工具改善（第 12 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.12.0",
      "daysAgo": 322,
      "changes": [
        "主畫面與小工具改善（第 13 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.13.0",
      "daysAgo": 308,
      "changes": [
        "主畫面與小工具改善（第 14 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.14.0",
      "daysAgo": 294,
      "changes": [
        "主畫面與小工具改善（第 15 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.15.0",
      "daysAgo": 280,
      "changes": [
        "主畫面與小工具改善（第 16 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.16.0",
      "daysAgo": 266,
      "changes": [
        "主畫面與小工具改善（第 17 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.17.0",
      "daysAgo": 252,
      "changes": [
        "主畫面與小工具改善（第 18 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.18.0",
      "daysAgo": 238,
      "changes": [
        "主畫面與小工具改善（第 19 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.19.0",
      "daysAgo": 224,
      "changes": [
        "主畫面與小工具改善（第 20 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.20.0",
      "daysAgo": 210,
      "changes": [
        "主畫面與小工具改善（第 21 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.21.0",
      "daysAgo": 196,
      "changes": [
        "主畫面與小工具改善（第 22 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.22.0",
      "daysAgo": 182,
      "changes": [
        "主畫面與小工具改善（第 23 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.23.0",
      "daysAgo": 168,
      "changes": [
        "主畫面與小工具改善（第 24 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.24.0",
      "daysAgo": 154,
      "changes": [
        "主畫面與小工具改善（第 25 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.25.0",
      "daysAgo": 140,
      "changes": [
        "主畫面與小工具改善（第 26 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.26.0",
      "daysAgo": 126,
      "changes": [
        "主畫面與小工具改善（第 27 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.27.0",
      "daysAgo": 112,
      "changes": [
        "主畫面與小工具改善（第 28 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.28.0",
      "daysAgo": 98,
      "changes": [
        "主畫面與小工具改善（第 29 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.29.0",
      "daysAgo": 84,
      "changes": [
        "主畫面與小工具改善（第 30 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.30.0",
      "daysAgo": 70,
      "changes": [
        "主畫面與小工具改善（第 31 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.31.0",
      "daysAgo": 56,
      "changes": [
        "主畫面與小工具改善（第 32 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.32.0",
      "daysAgo": 42,
      "changes": [
        "主畫面與小工具改善（第 33 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.33.0",
      "daysAgo": 28,
      "changes": [
        "主畫面與小工具改善（第 34 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.34.0",
      "daysAgo": 14,
      "changes": [
        "主畫面與小工具改善（第 35 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    },
    {
      "version": "1.35.0",
      "daysAgo": 0,
      "changes": [
        "主畫面與小工具改善（第 36 次迭代）",
        "控制中心與通知中心穩定性提升",
        "新增桌布與強調色選項",
        "分割畫面手勢優化"
      ]
    }
  ];
  Data.BATTERY_PROFILES = {
    "settings": {
      "drainPerHour": 4.1,
      "category": "Utilities"
    },
    "store": {
      "drainPerHour": 5.6,
      "category": "Utilities"
    },
    "camera": {
      "drainPerHour": 8.4,
      "category": "Photo & Video"
    },
    "photos": {
      "drainPerHour": 8.3,
      "category": "Photo & Video"
    },
    "messages": {
      "drainPerHour": 6.8,
      "category": "Social"
    },
    "mail": {
      "drainPerHour": 4.1,
      "category": "Productivity"
    },
    "maps": {
      "drainPerHour": 8.7,
      "category": "Navigation"
    },
    "weather": {
      "drainPerHour": 5.3,
      "category": "Weather"
    },
    "clock": {
      "drainPerHour": 4.1,
      "category": "Utilities"
    },
    "calendar": {
      "drainPerHour": 4.5,
      "category": "Productivity"
    },
    "notes": {
      "drainPerHour": 5.2,
      "category": "Productivity"
    },
    "music": {
      "drainPerHour": 3.7,
      "category": "Music"
    },
    "videos": {
      "drainPerHour": 4.0,
      "category": "Entertainment"
    },
    "browser": {
      "drainPerHour": 5.2,
      "category": "Utilities"
    },
    "calculator": {
      "drainPerHour": 5.4,
      "category": "Utilities"
    },
    "health": {
      "drainPerHour": 4.0,
      "category": "Health & Fitness"
    },
    "wallet": {
      "drainPerHour": 4.9,
      "category": "Finance"
    },
    "files": {
      "drainPerHour": 5.1,
      "category": "Productivity"
    },
    "facetime": {
      "drainPerHour": 6.8,
      "category": "Social"
    },
    "voicememos": {
      "drainPerHour": 5.1,
      "category": "Utilities"
    },
    "compass": {
      "drainPerHour": 9.4,
      "category": "Navigation"
    },
    "stocks": {
      "drainPerHour": 5.9,
      "category": "Finance"
    },
    "books": {
      "drainPerHour": 5.8,
      "category": "Books"
    },
    "podcasts": {
      "drainPerHour": 5.1,
      "category": "Entertainment"
    },
    "translate": {
      "drainPerHour": 4.1,
      "category": "Utilities"
    },
    "measure": {
      "drainPerHour": 5.7,
      "category": "Utilities"
    },
    "shortcuts": {
      "drainPerHour": 5.2,
      "category": "Productivity"
    },
    "gravity-painter": {
      "drainPerHour": 10.2,
      "category": "Games"
    },
    "echo-cave": {
      "drainPerHour": 9.6,
      "category": "Games"
    },
    "time-loop-chef": {
      "drainPerHour": 11.2,
      "category": "Games"
    },
    "orbit-weaver": {
      "drainPerHour": 10.1,
      "category": "Games"
    },
    "signal-lost": {
      "drainPerHour": 10.8,
      "category": "Games"
    },
    "paper-plane": {
      "drainPerHour": 10.4,
      "category": "Games"
    },
    "mushroom-kingdom": {
      "drainPerHour": 10.2,
      "category": "Games"
    },
    "neon-samurai": {
      "drainPerHour": 11.4,
      "category": "Games"
    },
    "deep-sea": {
      "drainPerHour": 9.6,
      "category": "Games"
    },
    "word-alchemy": {
      "drainPerHour": 10.2,
      "category": "Games"
    },
    "traffic-god": {
      "drainPerHour": 9.6,
      "category": "Games"
    },
    "dream-jumper": {
      "drainPerHour": 11.2,
      "category": "Games"
    },
    "castaway": {
      "drainPerHour": 10.1,
      "category": "Games"
    },
    "metro-architect": {
      "drainPerHour": 11.4,
      "category": "Games"
    },
    "crystal-oracle": {
      "drainPerHour": 10.9,
      "category": "Games"
    },
    "bosscatch": {
      "drainPerHour": 10.4,
      "category": "Games"
    }
  };
  Data.SEARCH_SYNONYMS = {
    "設定": "settings",
    "settings": "settings",
    "app store": "store",
    "store": "store",
    "相機": "camera",
    "camera": "camera",
    "照片": "photos",
    "photos": "photos",
    "訊息": "messages",
    "messages": "messages",
    "郵件": "mail",
    "mail": "mail",
    "地圖": "maps",
    "maps": "maps",
    "天氣": "weather",
    "weather": "weather",
    "時鐘": "clock",
    "clock": "clock",
    "行事曆": "calendar",
    "calendar": "calendar",
    "備忘錄": "notes",
    "notes": "notes",
    "音樂": "music",
    "music": "music",
    "影片": "videos",
    "videos": "videos",
    "瀏覽器": "browser",
    "browser": "browser",
    "計算機": "calculator",
    "calculator": "calculator",
    "健康": "health",
    "health": "health",
    "錢包": "wallet",
    "wallet": "wallet",
    "檔案": "files",
    "files": "files",
    "facetime": "facetime",
    "語音備忘錄": "voicememos",
    "voicememos": "voicememos",
    "指南針": "compass",
    "compass": "compass",
    "股市": "stocks",
    "stocks": "stocks",
    "圖書": "books",
    "books": "books",
    "podcasts": "podcasts",
    "翻譯": "translate",
    "translate": "translate",
    "測距儀": "measure",
    "measure": "measure",
    "捷徑": "shortcuts",
    "shortcuts": "shortcuts",
    "gravity painter": "gravity-painter",
    "gravity-painter": "gravity-painter",
    "echo cave": "echo-cave",
    "echo-cave": "echo-cave",
    "time loop chef": "time-loop-chef",
    "time-loop-chef": "time-loop-chef",
    "orbit weaver": "orbit-weaver",
    "orbit-weaver": "orbit-weaver",
    "signal lost": "signal-lost",
    "signal-lost": "signal-lost",
    "paper plane post": "paper-plane",
    "paper-plane": "paper-plane",
    "mushroom kingdom sim": "mushroom-kingdom",
    "mushroom-kingdom": "mushroom-kingdom",
    "neon samurai rhythm": "neon-samurai",
    "neon-samurai": "neon-samurai",
    "deep sea pressure": "deep-sea",
    "deep-sea": "deep-sea",
    "word alchemy": "word-alchemy",
    "word-alchemy": "word-alchemy",
    "traffic god": "traffic-god",
    "traffic-god": "traffic-god",
    "dream jumper": "dream-jumper",
    "dream-jumper": "dream-jumper",
    "castaway": "castaway",
    "metro architect": "metro-architect",
    "metro-architect": "metro-architect",
    "crystal oracle": "crystal-oracle",
    "crystal-oracle": "crystal-oracle",
    "bosscatch": "bosscatch",
    "wifi": "settings",
    "藍牙": "settings",
    "桌布": "settings",
    "wallpaper": "settings",
    "電池": "settings",
    "通知": "settings",
    "隱私": "settings",
    "商店": "store",
    "下載": "store",
    "安裝": "store",
    "筆記": "notes",
    "鬧鐘": "clock",
    "股票": "stocks",
    "遊戲": "store",
    "抓怪": "bosscatch",
    "怪獸": "bosscatch"
  };
  Data.FS_SEED_RAW = [
    {
      "path": "/Documents/使用手冊-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-1.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（1）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-2.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（2）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-3.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（3）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-4.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（4）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-5.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（5）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-6.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（6）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-7.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（7）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/記帳原則-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 記帳原則（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「記帳原則」的第 1 個重點，並記錄結果。",
        "2. 檢查「記帳原則」的第 2 個重點，並記錄結果。",
        "3. 規劃「記帳原則」的第 3 個重點，並記錄結果。",
        "4. 練習「記帳原則」的第 4 個重點，並記錄結果。",
        "5. 回顧「記帳原則」的第 5 個重點，並記錄結果。",
        "6. 更新「記帳原則」的第 6 個重點，並記錄結果。",
        "7. 分享「記帳原則」的第 7 個重點，並記錄結果。",
        "8. 備份「記帳原則」的第 8 個重點，並記錄結果。",
        "9. 確認「記帳原則」的第 9 個重點，並記錄結果。",
        "10. 整理「記帳原則」的第 10 個重點，並記錄結果。",
        "11. 記錄「記帳原則」的第 11 個重點，並記錄結果。",
        "12. 檢查「記帳原則」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/投資筆記（非投資建議）-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 投資筆記（非投資建議）（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「投資筆記（非投資建議）」的第 1 個重點，並記錄結果。",
        "2. 規劃「投資筆記（非投資建議）」的第 2 個重點，並記錄結果。",
        "3. 練習「投資筆記（非投資建議）」的第 3 個重點，並記錄結果。",
        "4. 回顧「投資筆記（非投資建議）」的第 4 個重點，並記錄結果。",
        "5. 更新「投資筆記（非投資建議）」的第 5 個重點，並記錄結果。",
        "6. 分享「投資筆記（非投資建議）」的第 6 個重點，並記錄結果。",
        "7. 備份「投資筆記（非投資建議）」的第 7 個重點，並記錄結果。",
        "8. 確認「投資筆記（非投資建議）」的第 8 個重點，並記錄結果。",
        "9. 整理「投資筆記（非投資建議）」的第 9 個重點，並記錄結果。",
        "10. 記錄「投資筆記（非投資建議）」的第 10 個重點，並記錄結果。",
        "11. 檢查「投資筆記（非投資建議）」的第 11 個重點，並記錄結果。",
        "12. 規劃「投資筆記（非投資建議）」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/威士忌品飲筆記-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 威士忌品飲筆記（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「威士忌品飲筆記」的第 1 個重點，並記錄結果。",
        "2. 練習「威士忌品飲筆記」的第 2 個重點，並記錄結果。",
        "3. 回顧「威士忌品飲筆記」的第 3 個重點，並記錄結果。",
        "4. 更新「威士忌品飲筆記」的第 4 個重點，並記錄結果。",
        "5. 分享「威士忌品飲筆記」的第 5 個重點，並記錄結果。",
        "6. 備份「威士忌品飲筆記」的第 6 個重點，並記錄結果。",
        "7. 確認「威士忌品飲筆記」的第 7 個重點，並記錄結果。",
        "8. 整理「威士忌品飲筆記」的第 8 個重點，並記錄結果。",
        "9. 記錄「威士忌品飲筆記」的第 9 個重點，並記錄結果。",
        "10. 檢查「威士忌品飲筆記」的第 10 個重點，並記錄結果。",
        "11. 規劃「威士忌品飲筆記」的第 11 個重點，並記錄結果。",
        "12. 練習「威士忌品飲筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/咖啡沖煮紀錄-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 咖啡沖煮紀錄（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「咖啡沖煮紀錄」的第 1 個重點，並記錄結果。",
        "2. 回顧「咖啡沖煮紀錄」的第 2 個重點，並記錄結果。",
        "3. 更新「咖啡沖煮紀錄」的第 3 個重點，並記錄結果。",
        "4. 分享「咖啡沖煮紀錄」的第 4 個重點，並記錄結果。",
        "5. 備份「咖啡沖煮紀錄」的第 5 個重點，並記錄結果。",
        "6. 確認「咖啡沖煮紀錄」的第 6 個重點，並記錄結果。",
        "7. 整理「咖啡沖煮紀錄」的第 7 個重點，並記錄結果。",
        "8. 記錄「咖啡沖煮紀錄」的第 8 個重點，並記錄結果。",
        "9. 檢查「咖啡沖煮紀錄」的第 9 個重點，並記錄結果。",
        "10. 規劃「咖啡沖煮紀錄」的第 10 個重點，並記錄結果。",
        "11. 練習「咖啡沖煮紀錄」的第 11 個重點，並記錄結果。",
        "12. 回顧「咖啡沖煮紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/茶藝筆記-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 茶藝筆記（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「茶藝筆記」的第 1 個重點，並記錄結果。",
        "2. 更新「茶藝筆記」的第 2 個重點，並記錄結果。",
        "3. 分享「茶藝筆記」的第 3 個重點，並記錄結果。",
        "4. 備份「茶藝筆記」的第 4 個重點，並記錄結果。",
        "5. 確認「茶藝筆記」的第 5 個重點，並記錄結果。",
        "6. 整理「茶藝筆記」的第 6 個重點，並記錄結果。",
        "7. 記錄「茶藝筆記」的第 7 個重點，並記錄結果。",
        "8. 檢查「茶藝筆記」的第 8 個重點，並記錄結果。",
        "9. 規劃「茶藝筆記」的第 9 個重點，並記錄結果。",
        "10. 練習「茶藝筆記」的第 10 個重點，並記錄結果。",
        "11. 回顧「茶藝筆記」的第 11 個重點，並記錄結果。",
        "12. 更新「茶藝筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/攝影參數-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 攝影參數（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「攝影參數」的第 1 個重點，並記錄結果。",
        "2. 分享「攝影參數」的第 2 個重點，並記錄結果。",
        "3. 備份「攝影參數」的第 3 個重點，並記錄結果。",
        "4. 確認「攝影參數」的第 4 個重點，並記錄結果。",
        "5. 整理「攝影參數」的第 5 個重點，並記錄結果。",
        "6. 記錄「攝影參數」的第 6 個重點，並記錄結果。",
        "7. 檢查「攝影參數」的第 7 個重點，並記錄結果。",
        "8. 規劃「攝影參數」的第 8 個重點，並記錄結果。",
        "9. 練習「攝影參數」的第 9 個重點，並記錄結果。",
        "10. 回顧「攝影參數」的第 10 個重點，並記錄結果。",
        "11. 更新「攝影參數」的第 11 個重點，並記錄結果。",
        "12. 分享「攝影參數」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/登山裝備-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 登山裝備（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「登山裝備」的第 1 個重點，並記錄結果。",
        "2. 備份「登山裝備」的第 2 個重點，並記錄結果。",
        "3. 確認「登山裝備」的第 3 個重點，並記錄結果。",
        "4. 整理「登山裝備」的第 4 個重點，並記錄結果。",
        "5. 記錄「登山裝備」的第 5 個重點，並記錄結果。",
        "6. 檢查「登山裝備」的第 6 個重點，並記錄結果。",
        "7. 規劃「登山裝備」的第 7 個重點，並記錄結果。",
        "8. 練習「登山裝備」的第 8 個重點，並記錄結果。",
        "9. 回顧「登山裝備」的第 9 個重點，並記錄結果。",
        "10. 更新「登山裝備」的第 10 個重點，並記錄結果。",
        "11. 分享「登山裝備」的第 11 個重點，並記錄結果。",
        "12. 備份「登山裝備」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/露營清單-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 露營清單（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「露營清單」的第 1 個重點，並記錄結果。",
        "2. 確認「露營清單」的第 2 個重點，並記錄結果。",
        "3. 整理「露營清單」的第 3 個重點，並記錄結果。",
        "4. 記錄「露營清單」的第 4 個重點，並記錄結果。",
        "5. 檢查「露營清單」的第 5 個重點，並記錄結果。",
        "6. 規劃「露營清單」的第 6 個重點，並記錄結果。",
        "7. 練習「露營清單」的第 7 個重點，並記錄結果。",
        "8. 回顧「露營清單」的第 8 個重點，並記錄結果。",
        "9. 更新「露營清單」的第 9 個重點，並記錄結果。",
        "10. 分享「露營清單」的第 10 個重點，並記錄結果。",
        "11. 備份「露營清單」的第 11 個重點，並記錄結果。",
        "12. 確認「露營清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/程式學習路線-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 程式學習路線（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「程式學習路線」的第 1 個重點，並記錄結果。",
        "2. 整理「程式學習路線」的第 2 個重點，並記錄結果。",
        "3. 記錄「程式學習路線」的第 3 個重點，並記錄結果。",
        "4. 檢查「程式學習路線」的第 4 個重點，並記錄結果。",
        "5. 規劃「程式學習路線」的第 5 個重點，並記錄結果。",
        "6. 練習「程式學習路線」的第 6 個重點，並記錄結果。",
        "7. 回顧「程式學習路線」的第 7 個重點，並記錄結果。",
        "8. 更新「程式學習路線」的第 8 個重點，並記錄結果。",
        "9. 分享「程式學習路線」的第 9 個重點，並記錄結果。",
        "10. 備份「程式學習路線」的第 10 個重點，並記錄結果。",
        "11. 確認「程式學習路線」的第 11 個重點，並記錄結果。",
        "12. 整理「程式學習路線」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/英文單字表-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 英文單字表（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「英文單字表」的第 1 個重點，並記錄結果。",
        "2. 記錄「英文單字表」的第 2 個重點，並記錄結果。",
        "3. 檢查「英文單字表」的第 3 個重點，並記錄結果。",
        "4. 規劃「英文單字表」的第 4 個重點，並記錄結果。",
        "5. 練習「英文單字表」的第 5 個重點，並記錄結果。",
        "6. 回顧「英文單字表」的第 6 個重點，並記錄結果。",
        "7. 更新「英文單字表」的第 7 個重點，並記錄結果。",
        "8. 分享「英文單字表」的第 8 個重點，並記錄結果。",
        "9. 備份「英文單字表」的第 9 個重點，並記錄結果。",
        "10. 確認「英文單字表」的第 10 個重點，並記錄結果。",
        "11. 整理「英文單字表」的第 11 個重點，並記錄結果。",
        "12. 記錄「英文單字表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/日文五十音-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 日文五十音（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「日文五十音」的第 1 個重點，並記錄結果。",
        "2. 檢查「日文五十音」的第 2 個重點，並記錄結果。",
        "3. 規劃「日文五十音」的第 3 個重點，並記錄結果。",
        "4. 練習「日文五十音」的第 4 個重點，並記錄結果。",
        "5. 回顧「日文五十音」的第 5 個重點，並記錄結果。",
        "6. 更新「日文五十音」的第 6 個重點，並記錄結果。",
        "7. 分享「日文五十音」的第 7 個重點，並記錄結果。",
        "8. 備份「日文五十音」的第 8 個重點，並記錄結果。",
        "9. 確認「日文五十音」的第 9 個重點，並記錄結果。",
        "10. 整理「日文五十音」的第 10 個重點，並記錄結果。",
        "11. 記錄「日文五十音」的第 11 個重點，並記錄結果。",
        "12. 檢查「日文五十音」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/韓文入門-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 韓文入門（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「韓文入門」的第 1 個重點，並記錄結果。",
        "2. 規劃「韓文入門」的第 2 個重點，並記錄結果。",
        "3. 練習「韓文入門」的第 3 個重點，並記錄結果。",
        "4. 回顧「韓文入門」的第 4 個重點，並記錄結果。",
        "5. 更新「韓文入門」的第 5 個重點，並記錄結果。",
        "6. 分享「韓文入門」的第 6 個重點，並記錄結果。",
        "7. 備份「韓文入門」的第 7 個重點，並記錄結果。",
        "8. 確認「韓文入門」的第 8 個重點，並記錄結果。",
        "9. 整理「韓文入門」的第 9 個重點，並記錄結果。",
        "10. 記錄「韓文入門」的第 10 個重點，並記錄結果。",
        "11. 檢查「韓文入門」的第 11 個重點，並記錄結果。",
        "12. 規劃「韓文入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/歷史年表-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 歷史年表（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「歷史年表」的第 1 個重點，並記錄結果。",
        "2. 練習「歷史年表」的第 2 個重點，並記錄結果。",
        "3. 回顧「歷史年表」的第 3 個重點，並記錄結果。",
        "4. 更新「歷史年表」的第 4 個重點，並記錄結果。",
        "5. 分享「歷史年表」的第 5 個重點，並記錄結果。",
        "6. 備份「歷史年表」的第 6 個重點，並記錄結果。",
        "7. 確認「歷史年表」的第 7 個重點，並記錄結果。",
        "8. 整理「歷史年表」的第 8 個重點，並記錄結果。",
        "9. 記錄「歷史年表」的第 9 個重點，並記錄結果。",
        "10. 檢查「歷史年表」的第 10 個重點，並記錄結果。",
        "11. 規劃「歷史年表」的第 11 個重點，並記錄結果。",
        "12. 練習「歷史年表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/地理常識-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 地理常識（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「地理常識」的第 1 個重點，並記錄結果。",
        "2. 回顧「地理常識」的第 2 個重點，並記錄結果。",
        "3. 更新「地理常識」的第 3 個重點，並記錄結果。",
        "4. 分享「地理常識」的第 4 個重點，並記錄結果。",
        "5. 備份「地理常識」的第 5 個重點，並記錄結果。",
        "6. 確認「地理常識」的第 6 個重點，並記錄結果。",
        "7. 整理「地理常識」的第 7 個重點，並記錄結果。",
        "8. 記錄「地理常識」的第 8 個重點，並記錄結果。",
        "9. 檢查「地理常識」的第 9 個重點，並記錄結果。",
        "10. 規劃「地理常識」的第 10 個重點，並記錄結果。",
        "11. 練習「地理常識」的第 11 個重點，並記錄結果。",
        "12. 回顧「地理常識」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/天文觀測-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 天文觀測（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「天文觀測」的第 1 個重點，並記錄結果。",
        "2. 更新「天文觀測」的第 2 個重點，並記錄結果。",
        "3. 分享「天文觀測」的第 3 個重點，並記錄結果。",
        "4. 備份「天文觀測」的第 4 個重點，並記錄結果。",
        "5. 確認「天文觀測」的第 5 個重點，並記錄結果。",
        "6. 整理「天文觀測」的第 6 個重點，並記錄結果。",
        "7. 記錄「天文觀測」的第 7 個重點，並記錄結果。",
        "8. 檢查「天文觀測」的第 8 個重點，並記錄結果。",
        "9. 規劃「天文觀測」的第 9 個重點，並記錄結果。",
        "10. 練習「天文觀測」的第 10 個重點，並記錄結果。",
        "11. 回顧「天文觀測」的第 11 個重點，並記錄結果。",
        "12. 更新「天文觀測」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/植物照護-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 植物照護（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「植物照護」的第 1 個重點，並記錄結果。",
        "2. 分享「植物照護」的第 2 個重點，並記錄結果。",
        "3. 備份「植物照護」的第 3 個重點，並記錄結果。",
        "4. 確認「植物照護」的第 4 個重點，並記錄結果。",
        "5. 整理「植物照護」的第 5 個重點，並記錄結果。",
        "6. 記錄「植物照護」的第 6 個重點，並記錄結果。",
        "7. 檢查「植物照護」的第 7 個重點，並記錄結果。",
        "8. 規劃「植物照護」的第 8 個重點，並記錄結果。",
        "9. 練習「植物照護」的第 9 個重點，並記錄結果。",
        "10. 回顧「植物照護」的第 10 個重點，並記錄結果。",
        "11. 更新「植物照護」的第 11 個重點，並記錄結果。",
        "12. 分享「植物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/寵物照護-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 寵物照護（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「寵物照護」的第 1 個重點，並記錄結果。",
        "2. 備份「寵物照護」的第 2 個重點，並記錄結果。",
        "3. 確認「寵物照護」的第 3 個重點，並記錄結果。",
        "4. 整理「寵物照護」的第 4 個重點，並記錄結果。",
        "5. 記錄「寵物照護」的第 5 個重點，並記錄結果。",
        "6. 檢查「寵物照護」的第 6 個重點，並記錄結果。",
        "7. 規劃「寵物照護」的第 7 個重點，並記錄結果。",
        "8. 練習「寵物照護」的第 8 個重點，並記錄結果。",
        "9. 回顧「寵物照護」的第 9 個重點，並記錄結果。",
        "10. 更新「寵物照護」的第 10 個重點，並記錄結果。",
        "11. 分享「寵物照護」的第 11 個重點，並記錄結果。",
        "12. 備份「寵物照護」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/居家維修-8.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 居家維修（8）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「居家維修」的第 1 個重點，並記錄結果。",
        "2. 確認「居家維修」的第 2 個重點，並記錄結果。",
        "3. 整理「居家維修」的第 3 個重點，並記錄結果。",
        "4. 記錄「居家維修」的第 4 個重點，並記錄結果。",
        "5. 檢查「居家維修」的第 5 個重點，並記錄結果。",
        "6. 規劃「居家維修」的第 6 個重點，並記錄結果。",
        "7. 練習「居家維修」的第 7 個重點，並記錄結果。",
        "8. 回顧「居家維修」的第 8 個重點，並記錄結果。",
        "9. 更新「居家維修」的第 9 個重點，並記錄結果。",
        "10. 分享「居家維修」的第 10 個重點，並記錄結果。",
        "11. 備份「居家維修」的第 11 個重點，並記錄結果。",
        "12. 確認「居家維修」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/使用手冊-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 使用手冊（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「使用手冊」的第 1 個重點，並記錄結果。",
        "2. 整理「使用手冊」的第 2 個重點，並記錄結果。",
        "3. 記錄「使用手冊」的第 3 個重點，並記錄結果。",
        "4. 檢查「使用手冊」的第 4 個重點，並記錄結果。",
        "5. 規劃「使用手冊」的第 5 個重點，並記錄結果。",
        "6. 練習「使用手冊」的第 6 個重點，並記錄結果。",
        "7. 回顧「使用手冊」的第 7 個重點，並記錄結果。",
        "8. 更新「使用手冊」的第 8 個重點，並記錄結果。",
        "9. 分享「使用手冊」的第 9 個重點，並記錄結果。",
        "10. 備份「使用手冊」的第 10 個重點，並記錄結果。",
        "11. 確認「使用手冊」的第 11 個重點，並記錄結果。",
        "12. 整理「使用手冊」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/快速入門-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 快速入門（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「快速入門」的第 1 個重點，並記錄結果。",
        "2. 記錄「快速入門」的第 2 個重點，並記錄結果。",
        "3. 檢查「快速入門」的第 3 個重點，並記錄結果。",
        "4. 規劃「快速入門」的第 4 個重點，並記錄結果。",
        "5. 練習「快速入門」的第 5 個重點，並記錄結果。",
        "6. 回顧「快速入門」的第 6 個重點，並記錄結果。",
        "7. 更新「快速入門」的第 7 個重點，並記錄結果。",
        "8. 分享「快速入門」的第 8 個重點，並記錄結果。",
        "9. 備份「快速入門」的第 9 個重點，並記錄結果。",
        "10. 確認「快速入門」的第 10 個重點，並記錄結果。",
        "11. 整理「快速入門」的第 11 個重點，並記錄結果。",
        "12. 記錄「快速入門」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/鍵盤快速鍵表-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 鍵盤快速鍵表（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「鍵盤快速鍵表」的第 1 個重點，並記錄結果。",
        "2. 檢查「鍵盤快速鍵表」的第 2 個重點，並記錄結果。",
        "3. 規劃「鍵盤快速鍵表」的第 3 個重點，並記錄結果。",
        "4. 練習「鍵盤快速鍵表」的第 4 個重點，並記錄結果。",
        "5. 回顧「鍵盤快速鍵表」的第 5 個重點，並記錄結果。",
        "6. 更新「鍵盤快速鍵表」的第 6 個重點，並記錄結果。",
        "7. 分享「鍵盤快速鍵表」的第 7 個重點，並記錄結果。",
        "8. 備份「鍵盤快速鍵表」的第 8 個重點，並記錄結果。",
        "9. 確認「鍵盤快速鍵表」的第 9 個重點，並記錄結果。",
        "10. 整理「鍵盤快速鍵表」的第 10 個重點，並記錄結果。",
        "11. 記錄「鍵盤快速鍵表」的第 11 個重點，並記錄結果。",
        "12. 檢查「鍵盤快速鍵表」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/手勢指南-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 手勢指南（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「手勢指南」的第 1 個重點，並記錄結果。",
        "2. 規劃「手勢指南」的第 2 個重點，並記錄結果。",
        "3. 練習「手勢指南」的第 3 個重點，並記錄結果。",
        "4. 回顧「手勢指南」的第 4 個重點，並記錄結果。",
        "5. 更新「手勢指南」的第 5 個重點，並記錄結果。",
        "6. 分享「手勢指南」的第 6 個重點，並記錄結果。",
        "7. 備份「手勢指南」的第 7 個重點，並記錄結果。",
        "8. 確認「手勢指南」的第 8 個重點，並記錄結果。",
        "9. 整理「手勢指南」的第 9 個重點，並記錄結果。",
        "10. 記錄「手勢指南」的第 10 個重點，並記錄結果。",
        "11. 檢查「手勢指南」的第 11 個重點，並記錄結果。",
        "12. 規劃「手勢指南」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/主畫面整理術-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 主畫面整理術（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「主畫面整理術」的第 1 個重點，並記錄結果。",
        "2. 練習「主畫面整理術」的第 2 個重點，並記錄結果。",
        "3. 回顧「主畫面整理術」的第 3 個重點，並記錄結果。",
        "4. 更新「主畫面整理術」的第 4 個重點，並記錄結果。",
        "5. 分享「主畫面整理術」的第 5 個重點，並記錄結果。",
        "6. 備份「主畫面整理術」的第 6 個重點，並記錄結果。",
        "7. 確認「主畫面整理術」的第 7 個重點，並記錄結果。",
        "8. 整理「主畫面整理術」的第 8 個重點，並記錄結果。",
        "9. 記錄「主畫面整理術」的第 9 個重點，並記錄結果。",
        "10. 檢查「主畫面整理術」的第 10 個重點，並記錄結果。",
        "11. 規劃「主畫面整理術」的第 11 個重點，並記錄結果。",
        "12. 練習「主畫面整理術」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/小工具推薦-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 小工具推薦（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「小工具推薦」的第 1 個重點，並記錄結果。",
        "2. 回顧「小工具推薦」的第 2 個重點，並記錄結果。",
        "3. 更新「小工具推薦」的第 3 個重點，並記錄結果。",
        "4. 分享「小工具推薦」的第 4 個重點，並記錄結果。",
        "5. 備份「小工具推薦」的第 5 個重點，並記錄結果。",
        "6. 確認「小工具推薦」的第 6 個重點，並記錄結果。",
        "7. 整理「小工具推薦」的第 7 個重點，並記錄結果。",
        "8. 記錄「小工具推薦」的第 8 個重點，並記錄結果。",
        "9. 檢查「小工具推薦」的第 9 個重點，並記錄結果。",
        "10. 規劃「小工具推薦」的第 10 個重點，並記錄結果。",
        "11. 練習「小工具推薦」的第 11 個重點，並記錄結果。",
        "12. 回顧「小工具推薦」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/專注模式設定-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專注模式設定（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「專注模式設定」的第 1 個重點，並記錄結果。",
        "2. 更新「專注模式設定」的第 2 個重點，並記錄結果。",
        "3. 分享「專注模式設定」的第 3 個重點，並記錄結果。",
        "4. 備份「專注模式設定」的第 4 個重點，並記錄結果。",
        "5. 確認「專注模式設定」的第 5 個重點，並記錄結果。",
        "6. 整理「專注模式設定」的第 6 個重點，並記錄結果。",
        "7. 記錄「專注模式設定」的第 7 個重點，並記錄結果。",
        "8. 檢查「專注模式設定」的第 8 個重點，並記錄結果。",
        "9. 規劃「專注模式設定」的第 9 個重點，並記錄結果。",
        "10. 練習「專注模式設定」的第 10 個重點，並記錄結果。",
        "11. 回顧「專注模式設定」的第 11 個重點，並記錄結果。",
        "12. 更新「專注模式設定」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/備份與還原-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 備份與還原（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「備份與還原」的第 1 個重點，並記錄結果。",
        "2. 分享「備份與還原」的第 2 個重點，並記錄結果。",
        "3. 備份「備份與還原」的第 3 個重點，並記錄結果。",
        "4. 確認「備份與還原」的第 4 個重點，並記錄結果。",
        "5. 整理「備份與還原」的第 5 個重點，並記錄結果。",
        "6. 記錄「備份與還原」的第 6 個重點，並記錄結果。",
        "7. 檢查「備份與還原」的第 7 個重點，並記錄結果。",
        "8. 規劃「備份與還原」的第 8 個重點，並記錄結果。",
        "9. 練習「備份與還原」的第 9 個重點，並記錄結果。",
        "10. 回顧「備份與還原」的第 10 個重點，並記錄結果。",
        "11. 更新「備份與還原」的第 11 個重點，並記錄結果。",
        "12. 分享「備份與還原」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/隱私檢查清單-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 隱私檢查清單（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「隱私檢查清單」的第 1 個重點，並記錄結果。",
        "2. 備份「隱私檢查清單」的第 2 個重點，並記錄結果。",
        "3. 確認「隱私檢查清單」的第 3 個重點，並記錄結果。",
        "4. 整理「隱私檢查清單」的第 4 個重點，並記錄結果。",
        "5. 記錄「隱私檢查清單」的第 5 個重點，並記錄結果。",
        "6. 檢查「隱私檢查清單」的第 6 個重點，並記錄結果。",
        "7. 規劃「隱私檢查清單」的第 7 個重點，並記錄結果。",
        "8. 練習「隱私檢查清單」的第 8 個重點，並記錄結果。",
        "9. 回顧「隱私檢查清單」的第 9 個重點，並記錄結果。",
        "10. 更新「隱私檢查清單」的第 10 個重點，並記錄結果。",
        "11. 分享「隱私檢查清單」的第 11 個重點，並記錄結果。",
        "12. 備份「隱私檢查清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/電池保養-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 電池保養（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「電池保養」的第 1 個重點，並記錄結果。",
        "2. 確認「電池保養」的第 2 個重點，並記錄結果。",
        "3. 整理「電池保養」的第 3 個重點，並記錄結果。",
        "4. 記錄「電池保養」的第 4 個重點，並記錄結果。",
        "5. 檢查「電池保養」的第 5 個重點，並記錄結果。",
        "6. 規劃「電池保養」的第 6 個重點，並記錄結果。",
        "7. 練習「電池保養」的第 7 個重點，並記錄結果。",
        "8. 回顧「電池保養」的第 8 個重點，並記錄結果。",
        "9. 更新「電池保養」的第 9 個重點，並記錄結果。",
        "10. 分享「電池保養」的第 10 個重點，並記錄結果。",
        "11. 備份「電池保養」的第 11 個重點，並記錄結果。",
        "12. 確認「電池保養」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/旅行打包清單-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 旅行打包清單（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「旅行打包清單」的第 1 個重點，並記錄結果。",
        "2. 整理「旅行打包清單」的第 2 個重點，並記錄結果。",
        "3. 記錄「旅行打包清單」的第 3 個重點，並記錄結果。",
        "4. 檢查「旅行打包清單」的第 4 個重點，並記錄結果。",
        "5. 規劃「旅行打包清單」的第 5 個重點，並記錄結果。",
        "6. 練習「旅行打包清單」的第 6 個重點，並記錄結果。",
        "7. 回顧「旅行打包清單」的第 7 個重點，並記錄結果。",
        "8. 更新「旅行打包清單」的第 8 個重點，並記錄結果。",
        "9. 分享「旅行打包清單」的第 9 個重點，並記錄結果。",
        "10. 備份「旅行打包清單」的第 10 個重點，並記錄結果。",
        "11. 確認「旅行打包清單」的第 11 個重點，並記錄結果。",
        "12. 整理「旅行打包清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/會議筆記範本-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 會議筆記範本（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「會議筆記範本」的第 1 個重點，並記錄結果。",
        "2. 記錄「會議筆記範本」的第 2 個重點，並記錄結果。",
        "3. 檢查「會議筆記範本」的第 3 個重點，並記錄結果。",
        "4. 規劃「會議筆記範本」的第 4 個重點，並記錄結果。",
        "5. 練習「會議筆記範本」的第 5 個重點，並記錄結果。",
        "6. 回顧「會議筆記範本」的第 6 個重點，並記錄結果。",
        "7. 更新「會議筆記範本」的第 7 個重點，並記錄結果。",
        "8. 分享「會議筆記範本」的第 8 個重點，並記錄結果。",
        "9. 備份「會議筆記範本」的第 9 個重點，並記錄結果。",
        "10. 確認「會議筆記範本」的第 10 個重點，並記錄結果。",
        "11. 整理「會議筆記範本」的第 11 個重點，並記錄結果。",
        "12. 記錄「會議筆記範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/讀書計畫-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 讀書計畫（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 記錄「讀書計畫」的第 1 個重點，並記錄結果。",
        "2. 檢查「讀書計畫」的第 2 個重點，並記錄結果。",
        "3. 規劃「讀書計畫」的第 3 個重點，並記錄結果。",
        "4. 練習「讀書計畫」的第 4 個重點，並記錄結果。",
        "5. 回顧「讀書計畫」的第 5 個重點，並記錄結果。",
        "6. 更新「讀書計畫」的第 6 個重點，並記錄結果。",
        "7. 分享「讀書計畫」的第 7 個重點，並記錄結果。",
        "8. 備份「讀書計畫」的第 8 個重點，並記錄結果。",
        "9. 確認「讀書計畫」的第 9 個重點，並記錄結果。",
        "10. 整理「讀書計畫」的第 10 個重點，並記錄結果。",
        "11. 記錄「讀書計畫」的第 11 個重點，並記錄結果。",
        "12. 檢查「讀書計畫」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/健身紀錄-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 健身紀錄（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 檢查「健身紀錄」的第 1 個重點，並記錄結果。",
        "2. 規劃「健身紀錄」的第 2 個重點，並記錄結果。",
        "3. 練習「健身紀錄」的第 3 個重點，並記錄結果。",
        "4. 回顧「健身紀錄」的第 4 個重點，並記錄結果。",
        "5. 更新「健身紀錄」的第 5 個重點，並記錄結果。",
        "6. 分享「健身紀錄」的第 6 個重點，並記錄結果。",
        "7. 備份「健身紀錄」的第 7 個重點，並記錄結果。",
        "8. 確認「健身紀錄」的第 8 個重點，並記錄結果。",
        "9. 整理「健身紀錄」的第 9 個重點，並記錄結果。",
        "10. 記錄「健身紀錄」的第 10 個重點，並記錄結果。",
        "11. 檢查「健身紀錄」的第 11 個重點，並記錄結果。",
        "12. 規劃「健身紀錄」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/食譜收藏-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 食譜收藏（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 規劃「食譜收藏」的第 1 個重點，並記錄結果。",
        "2. 練習「食譜收藏」的第 2 個重點，並記錄結果。",
        "3. 回顧「食譜收藏」的第 3 個重點，並記錄結果。",
        "4. 更新「食譜收藏」的第 4 個重點，並記錄結果。",
        "5. 分享「食譜收藏」的第 5 個重點，並記錄結果。",
        "6. 備份「食譜收藏」的第 6 個重點，並記錄結果。",
        "7. 確認「食譜收藏」的第 7 個重點，並記錄結果。",
        "8. 整理「食譜收藏」的第 8 個重點，並記錄結果。",
        "9. 記錄「食譜收藏」的第 9 個重點，並記錄結果。",
        "10. 檢查「食譜收藏」的第 10 個重點，並記錄結果。",
        "11. 規劃「食譜收藏」的第 11 個重點，並記錄結果。",
        "12. 練習「食譜收藏」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/購物清單-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 購物清單（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 練習「購物清單」的第 1 個重點，並記錄結果。",
        "2. 回顧「購物清單」的第 2 個重點，並記錄結果。",
        "3. 更新「購物清單」的第 3 個重點，並記錄結果。",
        "4. 分享「購物清單」的第 4 個重點，並記錄結果。",
        "5. 備份「購物清單」的第 5 個重點，並記錄結果。",
        "6. 確認「購物清單」的第 6 個重點，並記錄結果。",
        "7. 整理「購物清單」的第 7 個重點，並記錄結果。",
        "8. 記錄「購物清單」的第 8 個重點，並記錄結果。",
        "9. 檢查「購物清單」的第 9 個重點，並記錄結果。",
        "10. 規劃「購物清單」的第 10 個重點，並記錄結果。",
        "11. 練習「購物清單」的第 11 個重點，並記錄結果。",
        "12. 回顧「購物清單」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/生日提醒-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 生日提醒（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 回顧「生日提醒」的第 1 個重點，並記錄結果。",
        "2. 更新「生日提醒」的第 2 個重點，並記錄結果。",
        "3. 分享「生日提醒」的第 3 個重點，並記錄結果。",
        "4. 備份「生日提醒」的第 4 個重點，並記錄結果。",
        "5. 確認「生日提醒」的第 5 個重點，並記錄結果。",
        "6. 整理「生日提醒」的第 6 個重點，並記錄結果。",
        "7. 記錄「生日提醒」的第 7 個重點，並記錄結果。",
        "8. 檢查「生日提醒」的第 8 個重點，並記錄結果。",
        "9. 規劃「生日提醒」的第 9 個重點，並記錄結果。",
        "10. 練習「生日提醒」的第 10 個重點，並記錄結果。",
        "11. 回顧「生日提醒」的第 11 個重點，並記錄結果。",
        "12. 更新「生日提醒」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Guides/專案規劃-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 專案規劃（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 更新「專案規劃」的第 1 個重點，並記錄結果。",
        "2. 分享「專案規劃」的第 2 個重點，並記錄結果。",
        "3. 備份「專案規劃」的第 3 個重點，並記錄結果。",
        "4. 確認「專案規劃」的第 4 個重點，並記錄結果。",
        "5. 整理「專案規劃」的第 5 個重點，並記錄結果。",
        "6. 記錄「專案規劃」的第 6 個重點，並記錄結果。",
        "7. 檢查「專案規劃」的第 7 個重點，並記錄結果。",
        "8. 規劃「專案規劃」的第 8 個重點，並記錄結果。",
        "9. 練習「專案規劃」的第 9 個重點，並記錄結果。",
        "10. 回顧「專案規劃」的第 10 個重點，並記錄結果。",
        "11. 更新「專案規劃」的第 11 個重點，並記錄結果。",
        "12. 分享「專案規劃」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Lists/學習筆記-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 學習筆記（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 分享「學習筆記」的第 1 個重點，並記錄結果。",
        "2. 備份「學習筆記」的第 2 個重點，並記錄結果。",
        "3. 確認「學習筆記」的第 3 個重點，並記錄結果。",
        "4. 整理「學習筆記」的第 4 個重點，並記錄結果。",
        "5. 記錄「學習筆記」的第 5 個重點，並記錄結果。",
        "6. 檢查「學習筆記」的第 6 個重點，並記錄結果。",
        "7. 規劃「學習筆記」的第 7 個重點，並記錄結果。",
        "8. 練習「學習筆記」的第 8 個重點，並記錄結果。",
        "9. 回顧「學習筆記」的第 9 個重點，並記錄結果。",
        "10. 更新「學習筆記」的第 10 個重點，並記錄結果。",
        "11. 分享「學習筆記」的第 11 個重點，並記錄結果。",
        "12. 備份「學習筆記」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Downloads/工作日報-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 工作日報（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 備份「工作日報」的第 1 個重點，並記錄結果。",
        "2. 確認「工作日報」的第 2 個重點，並記錄結果。",
        "3. 整理「工作日報」的第 3 個重點，並記錄結果。",
        "4. 記錄「工作日報」的第 4 個重點，並記錄結果。",
        "5. 檢查「工作日報」的第 5 個重點，並記錄結果。",
        "6. 規劃「工作日報」的第 6 個重點，並記錄結果。",
        "7. 練習「工作日報」的第 7 個重點，並記錄結果。",
        "8. 回顧「工作日報」的第 8 個重點，並記錄結果。",
        "9. 更新「工作日報」的第 9 個重點，並記錄結果。",
        "10. 分享「工作日報」的第 10 個重點，並記錄結果。",
        "11. 備份「工作日報」的第 11 個重點，並記錄結果。",
        "12. 確認「工作日報」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/週報範本-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 週報範本（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 確認「週報範本」的第 1 個重點，並記錄結果。",
        "2. 整理「週報範本」的第 2 個重點，並記錄結果。",
        "3. 記錄「週報範本」的第 3 個重點，並記錄結果。",
        "4. 檢查「週報範本」的第 4 個重點，並記錄結果。",
        "5. 規劃「週報範本」的第 5 個重點，並記錄結果。",
        "6. 練習「週報範本」的第 6 個重點，並記錄結果。",
        "7. 回顧「週報範本」的第 7 個重點，並記錄結果。",
        "8. 更新「週報範本」的第 8 個重點，並記錄結果。",
        "9. 分享「週報範本」的第 9 個重點，並記錄結果。",
        "10. 備份「週報範本」的第 10 個重點，並記錄結果。",
        "11. 確認「週報範本」的第 11 個重點，並記錄結果。",
        "12. 整理「週報範本」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Notes/財務預算-9.txt",
      "mime": "text/plain",
      "contentLines": [
        "# 財務預算（9）",
        "",
        "這份文件屬於 WhiskyBossPad 內建範例，內容為示意資料。",
        "",
        "1. 整理「財務預算」的第 1 個重點，並記錄結果。",
        "2. 記錄「財務預算」的第 2 個重點，並記錄結果。",
        "3. 檢查「財務預算」的第 3 個重點，並記錄結果。",
        "4. 規劃「財務預算」的第 4 個重點，並記錄結果。",
        "5. 練習「財務預算」的第 5 個重點，並記錄結果。",
        "6. 回顧「財務預算」的第 6 個重點，並記錄結果。",
        "7. 更新「財務預算」的第 7 個重點，並記錄結果。",
        "8. 分享「財務預算」的第 8 個重點，並記錄結果。",
        "9. 備份「財務預算」的第 9 個重點，並記錄結果。",
        "10. 確認「財務預算」的第 10 個重點，並記錄結果。",
        "11. 整理「財務預算」的第 11 個重點，並記錄結果。",
        "12. 記錄「財務預算」的第 12 個重點，並記錄結果。",
        "",
        "備註：可在「檔案」App 中編輯、移動或刪除這份文件。",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    },
    {
      "path": "/Documents/Welcome.txt",
      "mime": "text/plain",
      "contentLines": [
        "歡迎使用 WhiskyBossPad！",
        "",
        "向上滑動解鎖，長按圖示編輯主畫面。",
        "Ctrl/⌘+K 開啟 Spotlight，右上角開啟控制中心。",
        "分割畫面可同時使用兩個 App。",
        "",
        "© 2026 WhiskyBoss. All Rights Reserved."
      ]
    }
  ];
  Data.CATEGORY_META = {
    "Books": {
      "color": "#0a84ff",
      "glyph": "▦"
    },
    "Entertainment": {
      "color": "#30d158",
      "glyph": "♪"
    },
    "Finance": {
      "color": "#ff9f0a",
      "glyph": "✎"
    },
    "Games": {
      "color": "#ff453a",
      "glyph": "◉"
    },
    "Health & Fitness": {
      "color": "#bf5af2",
      "glyph": "⬢"
    },
    "Music": {
      "color": "#64d2ff",
      "glyph": "♟"
    },
    "Navigation": {
      "color": "#ffd60a",
      "glyph": "✈"
    },
    "Photo & Video": {
      "color": "#ff6482",
      "glyph": "☀"
    },
    "Productivity": {
      "color": "#0a84ff",
      "glyph": "♥"
    },
    "Social": {
      "color": "#30d158",
      "glyph": "⚖"
    },
    "Utilities": {
      "color": "#ff9f0a",
      "glyph": "▦"
    },
    "Weather": {
      "color": "#ff453a",
      "glyph": "♪"
    }
  };

  Data.FS_SEED = Data.FS_SEED_RAW.map(function (e) {
    return { path: e.path, mime: e.mime, content: e.contentLines.join('\n') };
  });
  Data.wallpaperById = function (id) {
    for (var i = 0; i < Data.WALLPAPERS.length; i++) {
      if (Data.WALLPAPERS[i].id === id) return Data.WALLPAPERS[i];
    }
    return Data.WALLPAPERS[0];
  };
  Data.accentById = function (id) {
    for (var i = 0; i < Data.ACCENTS.length; i++) {
      if (Data.ACCENTS[i].id === id) return Data.ACCENTS[i];
    }
    return Data.ACCENTS[0];
  };
  Data.cityByName = function (name) {
    for (var i = 0; i < Data.CITIES.length; i++) {
      if (Data.CITIES[i].name === name) return Data.CITIES[i];
    }
    return Data.CITIES[0];
  };
  Data.storeMetaFor = function (app) {
    var meta = Data.STORE_META[app.id];
    if (meta) return meta;
    return {
      id: app.id, name: app.name, category: app.category || 'Utilities',
      blurb: app.description || 'WhiskyBossPad App（示意資料）。',
      developer: 'WhiskyBoss', sizeMB: 24.5, rating: 4.6, ratingCount: 1024,
      ageRating: '4+', version: app.version || '1.0', updatedDaysAgo: 7,
      features: ['離線可用', '深色模式支援', '小工具支援', '分割畫面支援'],
      screenshots: [app.name + ' 主畫面（示意）'],
      versionHistory: [{ version: '1.0.0', daysAgo: 30, notes: '首次發布。' }],
      reviews: [{ author: '小庭', stars: 5, text: '介面順暢，分割畫面很好用。' }],
      privacy: ['不追蹤你', '資料留在裝置上（示意）'],
      languages: ['繁體中文', 'English'], simulated: true
    };
  };
  Data.schemaFor = function (key) {
    for (var i = 0; i < Data.SETTINGS_SCHEMA.length; i++) {
      if (Data.SETTINGS_SCHEMA[i].key === key) return Data.SETTINGS_SCHEMA[i];
    }
    return null;
  };
  Data.schemaByCategory = function (category) {
    return Data.SETTINGS_SCHEMA.filter(function (s) { return s.category === category; });
  };
  Data.helpSearch = function (query) {
    var q = String(query || '').toLowerCase();
    if (!q) return [];
    return Data.HELP_TOPICS.filter(function (h) {
      return h.title.toLowerCase().indexOf(q) >= 0 ||
        h.keywords.join(' ').toLowerCase().indexOf(q) >= 0;
    });
  };
  Data.holidaysOn = function (month, day, region) {
    var key = month + '-' + day;
    return Data.HOLIDAYS.filter(function (h) {
      return h.date === key && (!region || h.regions.indexOf(region) >= 0 || h.regions.indexOf('GLOBAL') >= 0);
    });
  };
  Data.toneById = function (id) {
    for (var i = 0; i < Data.TONES.length; i++) {
      if (Data.TONES[i].id === id) return Data.TONES[i];
    }
    return Data.TONES[0];
  };
  Data.focusById = function (id) {
    for (var i = 0; i < Data.FOCUS_MODES.length; i++) {
      if (Data.FOCUS_MODES[i].id === id) return Data.FOCUS_MODES[i];
    }
    return Data.FOCUS_MODES[0];
  };
  Data.widgetById = function (id) {
    for (var i = 0; i < Data.WIDGET_CATALOG.length; i++) {
      if (Data.WIDGET_CATALOG[i].id === id) return Data.WIDGET_CATALOG[i];
    }
    return null;
  };
  if (WBP.settings && WBP.settings.registerDefaults) {
    var defaults = {};
    Data.SETTINGS_SCHEMA.forEach(function (s) { defaults[s.key] = s.default; });
    WBP.settings.registerDefaults(defaults);
  }
  if (WBP.fs && WBP.fs._seed) {
    var usage = WBP.fs.usage();
    if (usage.files === 0) { WBP.fs.reset(); }
  }
})(typeof window !== 'undefined' ? window : globalThis);

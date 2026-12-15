/* WhiskyBossPad Shortcuts — automation builder & runner.
   Copyright (c) WhiskyBoss, All Rights Reserved. */
(function () {
  'use strict';
  if (typeof WBP === 'undefined') { globalThis.WBP = {}; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var ACTIONS = [
    {"id": "notify", "zh": "顯示通知", "cat": "系統", "icon": "🔔", "params": [{"key": "title", "label": "標題", "type": "text", "default": "提醒"}, {"key": "body", "label": "內容", "type": "text", "default": "捷徑執行完成"}], "desc": "送出系統通知"},
    {"id": "wait", "zh": "等待", "cat": "流程", "icon": "⏳", "params": [{"key": "seconds", "label": "秒數", "type": "number", "default": "1"}], "desc": "暫停指定秒數"},
    {"id": "openApp", "zh": "開啟 App", "cat": "系統", "icon": "📱", "params": [{"key": "app", "label": "App ID", "type": "app", "default": "stocks"}], "desc": "開啟指定的 App"},
    {"id": "setBrightness", "zh": "設定亮度", "cat": "設定", "icon": "☀️", "params": [{"key": "value", "label": "亮度 0-100", "type": "number", "default": "70"}], "desc": "調整螢幕亮度設定"},
    {"id": "setVolume", "zh": "設定音量", "cat": "設定", "icon": "🔊", "params": [{"key": "value", "label": "音量 0-100", "type": "number", "default": "50"}], "desc": "調整音量設定"},
    {"id": "setWifi", "zh": "Wi-Fi 開關", "cat": "設定", "icon": "📶", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "切換 Wi-Fi"},
    {"id": "setBluetooth", "zh": "藍牙開關", "cat": "設定", "icon": "🔵", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "切換藍牙"},
    {"id": "setAirplane", "zh": "飛航模式", "cat": "設定", "icon": "✈️", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "false"}], "desc": "切換飛航模式"},
    {"id": "setDnd", "zh": "勿擾模式", "cat": "設定", "icon": "🌙", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "切換勿擾模式"},
    {"id": "setDarkMode", "zh": "深色模式", "cat": "設定", "icon": "🌑", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "切換深色模式"},
    {"id": "setTheme", "zh": "設定主題色", "cat": "設定", "icon": "🎨", "params": [{"key": "theme", "label": "主題", "type": "text", "default": "blue"}], "desc": "設定系統主題"},
    {"id": "tone", "zh": "播放提示音", "cat": "聲音", "icon": "🎵", "params": [{"key": "note", "label": "音高 MIDI", "type": "number", "default": "72"}, {"key": "count", "label": "次數", "type": "number", "default": "1"}], "desc": "播放提示音"},
    {"id": "melody", "zh": "播放旋律", "cat": "聲音", "icon": "🎶", "params": [{"key": "name", "label": "旋律", "type": "text", "default": "morning"}], "desc": "播放內建旋律"},
    {"id": "speak", "zh": "朗讀文字", "cat": "聲音", "icon": "🗣️", "params": [{"key": "text", "label": "文字", "type": "text", "default": "你好"}], "desc": "用語音朗讀"},
    {"id": "vibrate", "zh": "震動（模擬）", "cat": "系統", "icon": "📳", "params": [{"key": "count", "label": "次數", "type": "number", "default": "2"}], "desc": "模擬震動回饋"},
    {"id": "flashlight", "zh": "手電筒（模擬）", "cat": "系統", "icon": "🔦", "params": [{"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "切換手電筒狀態"},
    {"id": "setVariable", "zh": "設定變數", "cat": "變數", "icon": "📦", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "x"}, {"key": "value", "label": "值", "type": "text", "default": "0"}], "desc": "設定變數值"},
    {"id": "mathAdd", "zh": "變數加法", "cat": "變數", "icon": "➕", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "x"}, {"key": "amount", "label": "加多少", "type": "number", "default": "1"}], "desc": "變數加上數值"},
    {"id": "mathMultiply", "zh": "變數乘法", "cat": "變數", "icon": "✖️", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "x"}, {"key": "amount", "label": "乘多少", "type": "number", "default": "2"}], "desc": "變數乘上數值"},
    {"id": "randomNumber", "zh": "隨機數字", "cat": "變數", "icon": "🎲", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "rand"}, {"key": "min", "label": "最小", "type": "number", "default": "1"}, {"key": "max", "label": "最大", "type": "number", "default": "100"}], "desc": "產生隨機數存入變數"},
    {"id": "textUpper", "zh": "文字轉大寫", "cat": "文字", "icon": "🔠", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "text"}], "desc": "將變數文字轉大寫"},
    {"id": "textLower", "zh": "文字轉小寫", "cat": "文字", "icon": "🔡", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "text"}], "desc": "將變數文字轉小寫"},
    {"id": "textAppend", "zh": "文字附加", "cat": "文字", "icon": "📝", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "text"}, {"key": "suffix", "label": "附加內容", "type": "text", "default": "！"}], "desc": "在變數文字後附加"},
    {"id": "copyText", "zh": "複製文字", "cat": "文字", "icon": "📋", "params": [{"key": "text", "label": "文字", "type": "text", "default": "Hello"}], "desc": "複製到剪貼簿"},
    {"id": "condition", "zh": "條件判斷", "cat": "流程", "icon": "🔀", "params": [{"key": "variable", "label": "變數名", "type": "text", "default": "x"}, {"key": "operator", "label": "運算子", "type": "text", "default": ">"}, {"key": "value", "label": "比較值", "type": "text", "default": "10"}], "desc": "若條件不成立跳過下一步"},
    {"id": "repeatStart", "zh": "重複開始", "cat": "流程", "icon": "🔁", "params": [{"key": "count", "label": "次數", "type": "number", "default": "3"}], "desc": "重複執行到重複結束"},
    {"id": "repeatEnd", "zh": "重複結束", "cat": "流程", "icon": "⏹️", "params": [], "desc": "標記重複區塊結束"},
    {"id": "comment", "zh": "註解", "cat": "流程", "icon": "💬", "params": [{"key": "text", "label": "註解", "type": "text", "default": "說明"}], "desc": "不執行，僅供閱讀"},
    {"id": "getTime", "zh": "取得目前時間", "cat": "資訊", "icon": "🕐", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "time"}], "desc": "把目前時間存入變數"},
    {"id": "getDate", "zh": "取得目前日期", "cat": "資訊", "icon": "📅", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "date"}], "desc": "把目前日期存入變數"},
    {"id": "battery", "zh": "電池狀態（模擬）", "cat": "資訊", "icon": "🔋", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "battery"}], "desc": "模擬電池百分比"},
    {"id": "weather", "zh": "天氣資訊（模擬）", "cat": "資訊", "icon": "🌤️", "params": [{"key": "city", "label": "城市", "type": "text", "default": "台北"}], "desc": "模擬天氣通知"},
    {"id": "timer", "zh": "計時器", "cat": "時間", "icon": "⏱️", "params": [{"key": "minutes", "label": "分鐘", "type": "number", "default": "5"}, {"key": "label", "label": "標籤", "type": "text", "default": "計時完成"}], "desc": "設定倒數計時通知"},
    {"id": "alarm", "zh": "鬧鐘（模擬）", "cat": "時間", "icon": "⏰", "params": [{"key": "time", "label": "時間", "type": "text", "default": "07:00"}, {"key": "label", "label": "標籤", "type": "text", "default": "起床"}], "desc": "設定鬧鐘"},
    {"id": "saveNote", "zh": "儲存筆記", "cat": "檔案", "icon": "🗒️", "params": [{"key": "title", "label": "標題", "type": "text", "default": "筆記"}, {"key": "content", "label": "內容", "type": "text", "default": ""}], "desc": "存入捷徑筆記庫"},
    {"id": "appendLog", "zh": "寫入日誌", "cat": "檔案", "icon": "📓", "params": [{"key": "text", "label": "內容", "type": "text", "default": "已執行"}], "desc": "寫入執行日誌"},
    {"id": "openUrl", "zh": "開啟網站（模擬）", "cat": "系統", "icon": "🌐", "params": [{"key": "url", "label": "網址", "type": "text", "default": "示意網站"}], "desc": "模擬開啟網站"},
    {"id": "screenshot", "zh": "截圖（模擬）", "cat": "系統", "icon": "📸", "params": [], "desc": "模擬截圖通知"},
    {"id": "lockScreen", "zh": "鎖定螢幕（模擬）", "cat": "系統", "icon": "🔒", "params": [], "desc": "模擬鎖定"},
    {"id": "focusMode", "zh": "專注模式", "cat": "設定", "icon": "🎯", "params": [{"key": "minutes", "label": "分鐘", "type": "number", "default": "25"}], "desc": "開啟勿擾並計時"},
    {"id": "pomodoro", "zh": "番茄鐘", "cat": "時間", "icon": "🍅", "params": [{"key": "minutes", "label": "分鐘", "type": "number", "default": "25"}], "desc": "番茄工作法計時"},
    {"id": "breathing", "zh": "呼吸練習", "cat": "健康", "icon": "🧘", "params": [{"key": "cycles", "label": "循環次數", "type": "number", "default": "4"}], "desc": "引導呼吸節奏"},
    {"id": "waterReminder", "zh": "喝水提醒", "cat": "健康", "icon": "💧", "params": [{"key": "ml", "label": "毫升", "type": "number", "default": "250"}], "desc": "提醒喝水"},
    {"id": "stretch", "zh": "伸展提醒", "cat": "健康", "icon": "🤸", "params": [{"key": "minutes", "label": "分鐘", "type": "number", "default": "5"}], "desc": "伸展運動提醒"},
    {"id": "translateText", "zh": "翻譯文字", "cat": "文字", "icon": "🌐", "params": [{"key": "text", "label": "文字", "type": "text", "default": "hello"}], "desc": "呼叫翻譯字典"},
    {"id": "calculate", "zh": "計算機", "cat": "變數", "icon": "🧮", "params": [{"key": "expression", "label": "算式", "type": "text", "default": "1+2*3"}, {"key": "name", "label": "變數名", "type": "text", "default": "result"}], "desc": "計算算式存入變數"},
    {"id": "countdown", "zh": "倒數顯示", "cat": "時間", "icon": "🔢", "params": [{"key": "from", "label": "從幾開始", "type": "number", "default": "5"}], "desc": "倒數通知"},
    {"id": "greeting", "zh": "依時間問候", "cat": "資訊", "icon": "👋", "params": [{"key": "name", "label": "稱呼", "type": "text", "default": "朋友"}], "desc": "依時段送出問候"},
    {"id": "dailyQuote", "zh": "每日一句", "cat": "資訊", "icon": "✒️", "params": [], "desc": "隨機勵志語錄通知"},
    {"id": "coinFlip", "zh": "擲硬幣", "cat": "變數", "icon": "🪙", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "coin"}], "desc": "正反面存入變數"},
    {"id": "diceRoll", "zh": "擲骰子", "cat": "變數", "icon": "🎲", "params": [{"key": "name", "label": "變數名", "type": "text", "default": "dice"}, {"key": "sides", "label": "面數", "type": "number", "default": "6"}], "desc": "骰子點數存入變數"},
    {"id": "passwordGen", "zh": "產生密碼", "cat": "安全", "icon": "🔑", "params": [{"key": "length", "label": "長度", "type": "number", "default": "12"}, {"key": "name", "label": "變數名", "type": "text", "default": "password"}], "desc": "產生隨機密碼"},
    {"id": "qrText", "zh": "文字轉 QR（模擬）", "cat": "文字", "icon": "🔳", "params": [{"key": "text", "label": "文字", "type": "text", "default": "Hello"}], "desc": "模擬 QR 產生"},
    {"id": "shareText", "zh": "分享文字（模擬）", "cat": "文字", "icon": "📤", "params": [{"key": "text", "label": "文字", "type": "text", "default": "分享內容"}], "desc": "模擬分享"},
    {"id": "musicPlay", "zh": "播放音樂（模擬）", "cat": "聲音", "icon": "🎧", "params": [{"key": "playlist", "label": "播放清單", "type": "text", "default": "放鬆"}], "desc": "模擬播放音樂"},
    {"id": "podcastPlay", "zh": "播放 Podcast", "cat": "聲音", "icon": "🎙️", "params": [{"key": "show", "label": "節目", "type": "text", "default": "科技早餐"}], "desc": "開啟 Podcast App"},
    {"id": "stockCheck", "zh": "查看股市（模擬）", "cat": "資訊", "icon": "📈", "params": [], "desc": "開啟股市 App"},
    {"id": "compassOpen", "zh": "開啟指南針", "cat": "資訊", "icon": "🧭", "params": [], "desc": "開啟指南針 App"},
    {"id": "bookOpen", "zh": "開啟書庫", "cat": "資訊", "icon": "📚", "params": [], "desc": "開啟書庫 App"},
    {"id": "cameraOpen", "zh": "開啟相機（模擬）", "cat": "系統", "icon": "📷", "params": [], "desc": "模擬開啟相機"},
    {"id": "messageSend", "zh": "傳訊息（模擬）", "cat": "通訊", "icon": "💬", "params": [{"key": "to", "label": "收件人", "type": "text", "default": "朋友"}, {"key": "text", "label": "內容", "type": "text", "default": "你好"}], "desc": "模擬傳送訊息"},
    {"id": "emailDraft", "zh": "撰寫郵件（模擬）", "cat": "通訊", "icon": "✉️", "params": [{"key": "to", "label": "收件人", "type": "text", "default": ""}, {"key": "subject", "label": "主旨", "type": "text", "default": ""}], "desc": "模擬郵件草稿"},
    {"id": "calendarEvent", "zh": "新增行程（模擬）", "cat": "時間", "icon": "🗓️", "params": [{"key": "title", "label": "標題", "type": "text", "default": "會議"}, {"key": "time", "label": "時間", "type": "text", "default": "10:00"}], "desc": "模擬新增行程"},
    {"id": "reminderAdd", "zh": "新增提醒（模擬）", "cat": "時間", "icon": "🔔", "params": [{"key": "title", "label": "標題", "type": "text", "default": "提醒事項"}], "desc": "模擬新增提醒"},
    {"id": "homeLights", "zh": "智慧燈光（模擬）", "cat": "家居", "icon": "💡", "params": [{"key": "room", "label": "房間", "type": "text", "default": "客廳"}, {"key": "on", "label": "開啟", "type": "bool", "default": "true"}], "desc": "模擬智慧家居燈光"},
    {"id": "homeTemp", "zh": "空調溫度（模擬）", "cat": "家居", "icon": "🌡️", "params": [{"key": "temp", "label": "溫度", "type": "number", "default": "26"}], "desc": "模擬空調設定"},
    {"id": "coffeeOrder", "zh": "咖啡訂購（模擬）", "cat": "生活", "icon": "☕", "params": [{"key": "drink", "label": "飲品", "type": "text", "default": "拿鐵"}], "desc": "模擬訂購咖啡"},
    {"id": "taxiCall", "zh": "叫車（模擬）", "cat": "生活", "icon": "🚕", "params": [{"key": "destination", "label": "目的地", "type": "text", "default": "車站"}], "desc": "模擬叫車"},
    {"id": "foodOrder", "zh": "訂餐（模擬）", "cat": "生活", "icon": "🍱", "params": [{"key": "food", "label": "餐點", "type": "text", "default": "便當"}], "desc": "模擬訂餐"},
    {"id": "shoppingList", "zh": "購物清單", "cat": "生活", "icon": "🛒", "params": [{"key": "item", "label": "物品", "type": "text", "default": "牛奶"}], "desc": "加入購物清單"},
    {"id": "expenseLog", "zh": "記帳", "cat": "生活", "icon": "💰", "params": [{"key": "amount", "label": "金額", "type": "number", "default": "100"}, {"key": "category", "label": "類別", "type": "text", "default": "飲食"}], "desc": "記錄一筆支出"},
    {"id": "moodLog", "zh": "心情記錄", "cat": "健康", "icon": "😊", "params": [{"key": "mood", "label": "心情", "type": "text", "default": "開心"}], "desc": "記錄心情"},
    {"id": "sleepLog", "zh": "睡眠記錄", "cat": "健康", "icon": "😴", "params": [{"key": "hours", "label": "時數", "type": "number", "default": "7"}], "desc": "記錄睡眠"},
    {"id": "workoutLog", "zh": "運動記錄", "cat": "健康", "icon": "🏃", "params": [{"key": "type", "label": "運動", "type": "text", "default": "跑步"}, {"key": "minutes", "label": "分鐘", "type": "number", "default": "30"}], "desc": "記錄運動"},
    {"id": "readLog", "zh": "閱讀記錄", "cat": "學習", "icon": "📖", "params": [{"key": "book", "label": "書名", "type": "text", "default": ""}, {"key": "pages", "label": "頁數", "type": "number", "default": "20"}], "desc": "記錄閱讀進度"},
    {"id": "studyTimer", "zh": "讀書計時", "cat": "學習", "icon": "📚", "params": [{"key": "subject", "label": "科目", "type": "text", "default": "英文"}, {"key": "minutes", "label": "分鐘", "type": "number", "default": "45"}], "desc": "讀書計時器"},
    {"id": "languagePractice", "zh": "語言練習", "cat": "學習", "icon": "🗣️", "params": [{"key": "language", "label": "語言", "type": "text", "default": "英文"}], "desc": "開啟翻譯練習"},
    {"id": "meditation", "zh": "冥想引導", "cat": "健康", "icon": "🕯️", "params": [{"key": "minutes", "label": "分鐘", "type": "number", "default": "10"}], "desc": "冥想計時與提示音"},
    {"id": "gratitude", "zh": "感恩日記", "cat": "健康", "icon": "🙏", "params": [{"key": "text", "label": "感恩的事", "type": "text", "default": "今天的陽光"}], "desc": "記錄感恩事項"},
    {"id": "ideaCapture", "zh": "靈感捕捉", "cat": "創意", "icon": "💡", "params": [{"key": "idea", "label": "靈感", "type": "text", "default": ""}], "desc": "快速記錄靈感"},
    {"id": "photoFilter", "zh": "照片濾鏡（模擬）", "cat": "創意", "icon": "🖼️", "params": [{"key": "filter", "label": "濾鏡", "type": "text", "default": "復古"}], "desc": "模擬套用濾鏡"},
    {"id": "gameLaunch", "zh": "啟動遊戲（模擬）", "cat": "娛樂", "icon": "🎮", "params": [{"key": "game", "label": "遊戲", "type": "text", "default": "BossCatch"}], "desc": "模擬啟動遊戲"},
    {"id": "videoPlay", "zh": "播放影片（模擬）", "cat": "娛樂", "icon": "🎬", "params": [{"key": "title", "label": "標題", "type": "text", "default": ""}], "desc": "模擬播放影片"},
    {"id": "newsBrief", "zh": "新聞簡報（模擬）", "cat": "資訊", "icon": "📰", "params": [{"key": "topic", "label": "主題", "type": "text", "default": "科技"}], "desc": "模擬新聞摘要"},
    {"id": "exchangeRate", "zh": "匯率查詢（模擬）", "cat": "資訊", "icon": "💱", "params": [{"key": "currency", "label": "貨幣", "type": "text", "default": "USD"}], "desc": "模擬匯率資訊"},
    {"id": "unitConvert", "zh": "單位換算", "cat": "資訊", "icon": "📐", "params": [{"key": "value", "label": "數值", "type": "number", "default": "100"}, {"key": "from", "label": "從", "type": "text", "default": "cm"}, {"key": "to", "label": "到", "type": "text", "default": "in"}], "desc": "呼叫測量換算"},
    {"id": "backupData", "zh": "備份資料（模擬）", "cat": "系統", "icon": "💾", "params": [], "desc": "模擬備份"},
    {"id": "cleanStorage", "zh": "清理空間（模擬）", "cat": "系統", "icon": "🧹", "params": [], "desc": "模擬清理"},
  ];
  var TRIGGERS = [
    {"id": "manual", "zh": "手動執行", "icon": "👆"},
    {"id": "time", "zh": "特定時間", "icon": "🕐"},
    {"id": "sunrise", "zh": "日出時", "icon": "🌅"},
    {"id": "sunset", "zh": "日落時", "icon": "🌇"},
    {"id": "arriveHome", "zh": "抵達家裡", "icon": "🏠"},
    {"id": "leaveHome", "zh": "離開家裡", "icon": "🚪"},
    {"id": "arriveWork", "zh": "抵達公司", "icon": "🏢"},
    {"id": "wifiConnect", "zh": "連上 Wi-Fi", "icon": "📶"},
    {"id": "batteryLow", "zh": "電量低於 20%", "icon": "🪫"},
    {"id": "charging", "zh": "開始充電", "icon": "🔌"},
    {"id": "alarmStop", "zh": "鬧鐘停止時", "icon": "⏰"},
    {"id": "appOpen", "zh": "開啟 App 時", "icon": "📱"},
    {"id": "workoutStart", "zh": "開始運動", "icon": "🏃"},
    {"id": "sleepTime", "zh": "就寢時間", "icon": "😴"},
    {"id": "wakeUp", "zh": "起床時", "icon": "🌞"},
  ];
  var PRESETS = [
    { id: "preset-0-0", name: "晨間喚醒", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "76"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
    ] },
    { id: "preset-0-1", name: "晨間喚醒 Pro", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（進階版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "78"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
    ] },
    { id: "preset-0-2", name: "晨間喚醒 Lite", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（輕量版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "80"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
    ] },
    { id: "preset-0-3", name: "晨間喚醒 Plus", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（加強版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "82"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
    ] },
    { id: "preset-0-4", name: "晨間喚醒 每日版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（每日版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "84"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
    ] },
    { id: "preset-0-5", name: "晨間喚醒 週末版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（週末版）：依序執行 6 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "86"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "晨間喚醒 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-0-6", name: "晨間喚醒 快速版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（快速版）：依序執行 6 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "88"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "晨間喚醒 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-0-7", name: "晨間喚醒 完整版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（完整版）：依序執行 6 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "90"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "晨間喚醒 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-0-8", name: "晨間喚醒 智慧版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（智慧版）：依序執行 7 個動作。", steps: [
      {"action": "comment", "params": {"text": "晨間喚醒 智慧版自動化"}},
      {"action": "setBrightness", "params": {"value": "92"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "晨間喚醒 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-0-9", name: "晨間喚醒 極簡版", cat: "生活", icon: "🌅", trigger: "wakeUp", desc: "晨間喚醒自動化（極簡版）：依序執行 7 個動作。", steps: [
      {"action": "comment", "params": {"text": "晨間喚醒 極簡版自動化"}},
      {"action": "setBrightness", "params": {"value": "94"}},
      {"action": "greeting", "params": {"name": "主人"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "早安", "body": "新的一天開始了！"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "晨間喚醒 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-1-0", name: "專注工作", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "61"}},
      {"action": "pomodoro", "params": {"minutes": "21"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
    ] },
    { id: "preset-1-1", name: "專注工作 Pro", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "63"}},
      {"action": "pomodoro", "params": {"minutes": "23"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
    ] },
    { id: "preset-1-2", name: "專注工作 Lite", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "65"}},
      {"action": "pomodoro", "params": {"minutes": "25"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
    ] },
    { id: "preset-1-3", name: "專注工作 Plus", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "67"}},
      {"action": "pomodoro", "params": {"minutes": "27"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
    ] },
    { id: "preset-1-4", name: "專注工作 每日版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "69"}},
      {"action": "pomodoro", "params": {"minutes": "29"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
    ] },
    { id: "preset-1-5", name: "專注工作 週末版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "71"}},
      {"action": "pomodoro", "params": {"minutes": "31"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
      {"action": "notify", "params": {"title": "專注工作 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-1-6", name: "專注工作 快速版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "73"}},
      {"action": "pomodoro", "params": {"minutes": "33"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
      {"action": "notify", "params": {"title": "專注工作 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-1-7", name: "專注工作 完整版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "pomodoro", "params": {"minutes": "35"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
      {"action": "notify", "params": {"title": "專注工作 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-1-8", name: "專注工作 智慧版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "專注工作 智慧版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "77"}},
      {"action": "pomodoro", "params": {"minutes": "37"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
      {"action": "notify", "params": {"title": "專注工作 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-1-9", name: "專注工作 極簡版", cat: "工作", icon: "🎯", trigger: "manual", desc: "專注工作自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "專注工作 極簡版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "79"}},
      {"action": "pomodoro", "params": {"minutes": "39"}},
      {"action": "notify", "params": {"title": "專注模式", "body": "25 分鐘專注開始"}},
      {"action": "notify", "params": {"title": "專注工作 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-2-0", name: "睡前放鬆", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "16"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "10"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
    ] },
    { id: "preset-2-1", name: "睡前放鬆 Pro", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "18"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "11"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
    ] },
    { id: "preset-2-2", name: "睡前放鬆 Lite", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "20"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "12"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
    ] },
    { id: "preset-2-3", name: "睡前放鬆 Plus", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "22"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "10"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
    ] },
    { id: "preset-2-4", name: "睡前放鬆 每日版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "24"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "11"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
    ] },
    { id: "preset-2-5", name: "睡前放鬆 週末版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "26"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "12"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
      {"action": "notify", "params": {"title": "睡前放鬆 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-2-6", name: "睡前放鬆 快速版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "28"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "10"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
      {"action": "notify", "params": {"title": "睡前放鬆 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-2-7", name: "睡前放鬆 完整版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "30"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "11"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
      {"action": "notify", "params": {"title": "睡前放鬆 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-2-8", name: "睡前放鬆 智慧版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "睡前放鬆 智慧版自動化"}},
      {"action": "setBrightness", "params": {"value": "32"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "12"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
      {"action": "notify", "params": {"title": "睡前放鬆 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-2-9", name: "睡前放鬆 極簡版", cat: "健康", icon: "🌙", trigger: "sleepTime", desc: "睡前放鬆自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "睡前放鬆 極簡版自動化"}},
      {"action": "setBrightness", "params": {"value": "34"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "meditation", "params": {"minutes": "10"}},
      {"action": "notify", "params": {"title": "晚安", "body": "放下手機，好好休息"}},
      {"action": "notify", "params": {"title": "睡前放鬆 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-3-0", name: "出門檢查", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化：依序執行 3 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
    ] },
    { id: "preset-3-1", name: "出門檢查 Pro", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
    ] },
    { id: "preset-3-2", name: "出門檢查 Lite", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
    ] },
    { id: "preset-3-3", name: "出門檢查 Plus", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
    ] },
    { id: "preset-3-4", name: "出門檢查 每日版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
    ] },
    { id: "preset-3-5", name: "出門檢查 週末版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "出門檢查 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-3-6", name: "出門檢查 快速版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "出門檢查 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-3-7", name: "出門檢查 完整版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "出門檢查 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-3-8", name: "出門檢查 智慧版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "出門檢查 智慧版自動化"}},
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "出門檢查 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-3-9", name: "出門檢查 極簡版", cat: "生活", icon: "🚪", trigger: "leaveHome", desc: "出門檢查自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "出門檢查 極簡版自動化"}},
      {"action": "setWifi", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "出門提醒", "body": "鑰匙、錢包、手機都帶了嗎？"}},
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "notify", "params": {"title": "出門檢查 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-4-0", name: "回家模式", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化：依序執行 3 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
    ] },
    { id: "preset-4-1", name: "回家模式 Pro", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
    ] },
    { id: "preset-4-2", name: "回家模式 Lite", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
    ] },
    { id: "preset-4-3", name: "回家模式 Plus", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
    ] },
    { id: "preset-4-4", name: "回家模式 每日版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
    ] },
    { id: "preset-4-5", name: "回家模式 週末版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
      {"action": "notify", "params": {"title": "回家模式 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-4-6", name: "回家模式 快速版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
      {"action": "notify", "params": {"title": "回家模式 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-4-7", name: "回家模式 完整版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
      {"action": "notify", "params": {"title": "回家模式 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-4-8", name: "回家模式 智慧版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "回家模式 智慧版自動化"}},
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
      {"action": "notify", "params": {"title": "回家模式 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-4-9", name: "回家模式 極簡版", cat: "家居", icon: "🏠", trigger: "arriveHome", desc: "回家模式自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "回家模式 極簡版自動化"}},
      {"action": "homeLights", "params": {"room": "客廳", "on": "true"}},
      {"action": "setWifi", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "歡迎回家", "body": "燈光已開啟"}},
      {"action": "notify", "params": {"title": "回家模式 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-5-0", name: "會議準備", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "0"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
    ] },
    { id: "preset-5-1", name: "會議準備 Pro", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "1"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
    ] },
    { id: "preset-5-2", name: "會議準備 Lite", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "2"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
    ] },
    { id: "preset-5-3", name: "會議準備 Plus", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "0"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
    ] },
    { id: "preset-5-4", name: "會議準備 每日版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "1"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
    ] },
    { id: "preset-5-5", name: "會議準備 週末版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "2"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
      {"action": "notify", "params": {"title": "會議準備 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-5-6", name: "會議準備 快速版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "0"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
      {"action": "notify", "params": {"title": "會議準備 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-5-7", name: "會議準備 完整版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "1"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
      {"action": "notify", "params": {"title": "會議準備 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-5-8", name: "會議準備 智慧版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "會議準備 智慧版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "2"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
      {"action": "notify", "params": {"title": "會議準備 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-5-9", name: "會議準備 極簡版", cat: "工作", icon: "💼", trigger: "manual", desc: "會議準備自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "會議準備 極簡版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setVolume", "params": {"value": "0"}},
      {"action": "notify", "params": {"title": "會議模式", "body": "已靜音並開啟勿擾"}},
      {"action": "saveNote", "params": {"title": "會議筆記", "content": ""}},
      {"action": "notify", "params": {"title": "會議準備 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-6-0", name: "運動開始", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "86"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "26", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "496"}},
    ] },
    { id: "preset-6-1", name: "運動開始 Pro", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "88"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "28", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "498"}},
    ] },
    { id: "preset-6-2", name: "運動開始 Lite", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "90"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "30", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "500"}},
    ] },
    { id: "preset-6-3", name: "運動開始 Plus", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "92"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "32", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "502"}},
    ] },
    { id: "preset-6-4", name: "運動開始 每日版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "94"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "34", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "504"}},
    ] },
    { id: "preset-6-5", name: "運動開始 週末版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "96"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "36", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "506"}},
      {"action": "notify", "params": {"title": "運動開始 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-6-6", name: "運動開始 快速版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "98"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "38", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "508"}},
      {"action": "notify", "params": {"title": "運動開始 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-6-7", name: "運動開始 完整版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "100"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "40", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "510"}},
      {"action": "notify", "params": {"title": "運動開始 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-6-8", name: "運動開始 智慧版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "運動開始 智慧版自動化"}},
      {"action": "setBrightness", "params": {"value": "102"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "42", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "512"}},
      {"action": "notify", "params": {"title": "運動開始 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-6-9", name: "運動開始 極簡版", cat: "健康", icon: "🏃", trigger: "workoutStart", desc: "運動開始自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "運動開始 極簡版自動化"}},
      {"action": "setBrightness", "params": {"value": "104"}},
      {"action": "musicPlay", "params": {"playlist": "運動"}},
      {"action": "timer", "params": {"minutes": "44", "label": "運動完成"}},
      {"action": "waterReminder", "params": {"ml": "514"}},
      {"action": "notify", "params": {"title": "運動開始 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-7-0", name: "旅行模式", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化：依序執行 4 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
    ] },
    { id: "preset-7-1", name: "旅行模式 Pro", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
    ] },
    { id: "preset-7-2", name: "旅行模式 Lite", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
    ] },
    { id: "preset-7-3", name: "旅行模式 Plus", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
    ] },
    { id: "preset-7-4", name: "旅行模式 每日版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
    ] },
    { id: "preset-7-5", name: "旅行模式 週末版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "旅行模式 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-7-6", name: "旅行模式 快速版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "旅行模式 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-7-7", name: "旅行模式 完整版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "旅行模式 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-7-8", name: "旅行模式 智慧版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "旅行模式 智慧版自動化"}},
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "旅行模式 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-7-9", name: "旅行模式 極簡版", cat: "旅行", icon: "✈️", trigger: "manual", desc: "旅行模式自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "旅行模式 極簡版自動化"}},
      {"action": "setAirplane", "params": {"on": "true"}},
      {"action": "notify", "params": {"title": "旅行模式", "body": "飛航模式已開啟"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "旅行模式 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-8-0", name: "閱讀時光", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "51"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "41"}},
    ] },
    { id: "preset-8-1", name: "閱讀時光 Pro", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（進階版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "53"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "43"}},
    ] },
    { id: "preset-8-2", name: "閱讀時光 Lite", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（輕量版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "55"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "45"}},
    ] },
    { id: "preset-8-3", name: "閱讀時光 Plus", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（加強版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "57"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "47"}},
    ] },
    { id: "preset-8-4", name: "閱讀時光 每日版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（每日版）：依序執行 4 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "59"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "49"}},
    ] },
    { id: "preset-8-5", name: "閱讀時光 週末版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（週末版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "61"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "51"}},
      {"action": "notify", "params": {"title": "閱讀時光 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-8-6", name: "閱讀時光 快速版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（快速版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "63"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "53"}},
      {"action": "notify", "params": {"title": "閱讀時光 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-8-7", name: "閱讀時光 完整版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（完整版）：依序執行 5 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "65"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "55"}},
      {"action": "notify", "params": {"title": "閱讀時光 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-8-8", name: "閱讀時光 智慧版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（智慧版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "閱讀時光 智慧版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "67"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "57"}},
      {"action": "notify", "params": {"title": "閱讀時光 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-8-9", name: "閱讀時光 極簡版", cat: "學習", icon: "📚", trigger: "manual", desc: "閱讀時光自動化（極簡版）：依序執行 6 個動作。", steps: [
      {"action": "comment", "params": {"text": "閱讀時光 極簡版自動化"}},
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "setBrightness", "params": {"value": "69"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "59"}},
      {"action": "notify", "params": {"title": "閱讀時光 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-9-0", name: "股市晨報", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
    ] },
    { id: "preset-9-1", name: "股市晨報 Pro", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
    ] },
    { id: "preset-9-2", name: "股市晨報 Lite", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
    ] },
    { id: "preset-9-3", name: "股市晨報 Plus", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
    ] },
    { id: "preset-9-4", name: "股市晨報 每日版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
    ] },
    { id: "preset-9-5", name: "股市晨報 週末版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
      {"action": "notify", "params": {"title": "股市晨報 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-9-6", name: "股市晨報 快速版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
      {"action": "notify", "params": {"title": "股市晨報 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-9-7", name: "股市晨報 完整版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
      {"action": "notify", "params": {"title": "股市晨報 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-9-8", name: "股市晨報 智慧版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "股市晨報 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
      {"action": "notify", "params": {"title": "股市晨報 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-9-9", name: "股市晨報 極簡版", cat: "財經", icon: "📈", trigger: "time", desc: "股市晨報自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "股市晨報 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "股市晨報", "body": "查看模擬市場走勢（非投資建議）"}},
      {"action": "notify", "params": {"title": "股市晨報 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-10-0", name: "Podcast 通勤", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "56"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
    ] },
    { id: "preset-10-1", name: "Podcast 通勤 Pro", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "58"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
    ] },
    { id: "preset-10-2", name: "Podcast 通勤 Lite", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "60"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
    ] },
    { id: "preset-10-3", name: "Podcast 通勤 Plus", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "62"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
    ] },
    { id: "preset-10-4", name: "Podcast 通勤 每日版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "64"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
    ] },
    { id: "preset-10-5", name: "Podcast 通勤 週末版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "66"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
      {"action": "notify", "params": {"title": "Podcast 通勤 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-10-6", name: "Podcast 通勤 快速版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "68"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
      {"action": "notify", "params": {"title": "Podcast 通勤 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-10-7", name: "Podcast 通勤 完整版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "70"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
      {"action": "notify", "params": {"title": "Podcast 通勤 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-10-8", name: "Podcast 通勤 智慧版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "Podcast 通勤 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "72"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
      {"action": "notify", "params": {"title": "Podcast 通勤 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-10-9", name: "Podcast 通勤 極簡版", cat: "娛樂", icon: "🎧", trigger: "leaveHome", desc: "Podcast 通勤自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "Podcast 通勤 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "setVolume", "params": {"value": "74"}},
      {"action": "notify", "params": {"title": "通勤時間", "body": "繼續收聽你的節目"}},
      {"action": "notify", "params": {"title": "Podcast 通勤 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-11-0", name: "視訊家人", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
    ] },
    { id: "preset-11-1", name: "視訊家人 Pro", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
    ] },
    { id: "preset-11-2", name: "視訊家人 Lite", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
    ] },
    { id: "preset-11-3", name: "視訊家人 Plus", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
    ] },
    { id: "preset-11-4", name: "視訊家人 每日版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
    ] },
    { id: "preset-11-5", name: "視訊家人 週末版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
      {"action": "notify", "params": {"title": "視訊家人 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-11-6", name: "視訊家人 快速版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
      {"action": "notify", "params": {"title": "視訊家人 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-11-7", name: "視訊家人 完整版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
      {"action": "notify", "params": {"title": "視訊家人 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-11-8", name: "視訊家人 智慧版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "視訊家人 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
      {"action": "notify", "params": {"title": "視訊家人 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-11-9", name: "視訊家人 極簡版", cat: "通訊", icon: "📹", trigger: "time", desc: "視訊家人自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "視訊家人 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "視訊時間", "body": "和家人聊聊天吧"}},
      {"action": "notify", "params": {"title": "視訊家人 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-12-0", name: "錄音靈感", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
    ] },
    { id: "preset-12-1", name: "錄音靈感 Pro", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
    ] },
    { id: "preset-12-2", name: "錄音靈感 Lite", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
    ] },
    { id: "preset-12-3", name: "錄音靈感 Plus", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
    ] },
    { id: "preset-12-4", name: "錄音靈感 每日版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
    ] },
    { id: "preset-12-5", name: "錄音靈感 週末版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
      {"action": "notify", "params": {"title": "錄音靈感 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-12-6", name: "錄音靈感 快速版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
      {"action": "notify", "params": {"title": "錄音靈感 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-12-7", name: "錄音靈感 完整版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
      {"action": "notify", "params": {"title": "錄音靈感 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-12-8", name: "錄音靈感 智慧版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "錄音靈感 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
      {"action": "notify", "params": {"title": "錄音靈感 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-12-9", name: "錄音靈感 極簡版", cat: "創意", icon: "🎙️", trigger: "manual", desc: "錄音靈感自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "錄音靈感 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "ideaCapture", "params": {"idea": "新靈感"}},
      {"action": "notify", "params": {"title": "錄音靈感 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-13-0", name: "量測助手", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
    ] },
    { id: "preset-13-1", name: "量測助手 Pro", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
    ] },
    { id: "preset-13-2", name: "量測助手 Lite", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
    ] },
    { id: "preset-13-3", name: "量測助手 Plus", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
    ] },
    { id: "preset-13-4", name: "量測助手 每日版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
    ] },
    { id: "preset-13-5", name: "量測助手 週末版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
      {"action": "notify", "params": {"title": "量測助手 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-13-6", name: "量測助手 快速版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
      {"action": "notify", "params": {"title": "量測助手 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-13-7", name: "量測助手 完整版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
      {"action": "notify", "params": {"title": "量測助手 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-13-8", name: "量測助手 智慧版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "量測助手 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
      {"action": "notify", "params": {"title": "量測助手 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-13-9", name: "量測助手 極簡版", cat: "工具", icon: "📏", trigger: "manual", desc: "量測助手自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "量測助手 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "測量工具", "body": "AR 尺與單位換算已就緒"}},
      {"action": "notify", "params": {"title": "量測助手 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-14-0", name: "翻譯練習", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "16"}},
    ] },
    { id: "preset-14-1", name: "翻譯練習 Pro", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "18"}},
    ] },
    { id: "preset-14-2", name: "翻譯練習 Lite", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "20"}},
    ] },
    { id: "preset-14-3", name: "翻譯練習 Plus", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "22"}},
    ] },
    { id: "preset-14-4", name: "翻譯練習 每日版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "24"}},
    ] },
    { id: "preset-14-5", name: "翻譯練習 週末版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "26"}},
      {"action": "notify", "params": {"title": "翻譯練習 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-14-6", name: "翻譯練習 快速版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "28"}},
      {"action": "notify", "params": {"title": "翻譯練習 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-14-7", name: "翻譯練習 完整版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "30"}},
      {"action": "notify", "params": {"title": "翻譯練習 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-14-8", name: "翻譯練習 智慧版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "翻譯練習 智慧版自動化"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "32"}},
      {"action": "notify", "params": {"title": "翻譯練習 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-14-9", name: "翻譯練習 極簡版", cat: "學習", icon: "🌐", trigger: "manual", desc: "翻譯練習自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "翻譯練習 極簡版自動化"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "languagePractice", "params": {"language": "英文"}},
      {"action": "studyTimer", "params": {"subject": "英文", "minutes": "34"}},
      {"action": "notify", "params": {"title": "翻譯練習 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-15-0", name: "省電模式", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "26"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
    ] },
    { id: "preset-15-1", name: "省電模式 Pro", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "28"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
    ] },
    { id: "preset-15-2", name: "省電模式 Lite", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "30"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
    ] },
    { id: "preset-15-3", name: "省電模式 Plus", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "32"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
    ] },
    { id: "preset-15-4", name: "省電模式 每日版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "34"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
    ] },
    { id: "preset-15-5", name: "省電模式 週末版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "36"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
      {"action": "notify", "params": {"title": "省電模式 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-15-6", name: "省電模式 快速版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "38"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
      {"action": "notify", "params": {"title": "省電模式 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-15-7", name: "省電模式 完整版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "40"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
      {"action": "notify", "params": {"title": "省電模式 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-15-8", name: "省電模式 智慧版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "省電模式 智慧版自動化"}},
      {"action": "setBrightness", "params": {"value": "42"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
      {"action": "notify", "params": {"title": "省電模式 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-15-9", name: "省電模式 極簡版", cat: "系統", icon: "🪫", trigger: "batteryLow", desc: "省電模式自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "省電模式 極簡版自動化"}},
      {"action": "setBrightness", "params": {"value": "44"}},
      {"action": "setBluetooth", "params": {"on": "false"}},
      {"action": "notify", "params": {"title": "省電模式", "body": "已降低亮度並關閉藍牙"}},
      {"action": "notify", "params": {"title": "省電模式 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-16-0", name: "充電完成", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化：依序執行 2 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
    ] },
    { id: "preset-16-1", name: "充電完成 Pro", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
    ] },
    { id: "preset-16-2", name: "充電完成 Lite", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
    ] },
    { id: "preset-16-3", name: "充電完成 Plus", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
    ] },
    { id: "preset-16-4", name: "充電完成 每日版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
    ] },
    { id: "preset-16-5", name: "充電完成 週末版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
      {"action": "notify", "params": {"title": "充電完成 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-16-6", name: "充電完成 快速版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
      {"action": "notify", "params": {"title": "充電完成 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-16-7", name: "充電完成 完整版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
      {"action": "notify", "params": {"title": "充電完成 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-16-8", name: "充電完成 智慧版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "充電完成 智慧版自動化"}},
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
      {"action": "notify", "params": {"title": "充電完成 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-16-9", name: "充電完成 極簡版", cat: "系統", icon: "🔌", trigger: "charging", desc: "充電完成自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "充電完成 極簡版自動化"}},
      {"action": "notify", "params": {"title": "充電中", "body": "裝置正在充電"}},
      {"action": "battery", "params": {"name": "battery"}},
      {"action": "notify", "params": {"title": "充電完成 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-17-0", name: "咖啡時間", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化：依序執行 3 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "10", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
    ] },
    { id: "preset-17-1", name: "咖啡時間 Pro", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（進階版）：依序執行 3 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "11", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
    ] },
    { id: "preset-17-2", name: "咖啡時間 Lite", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（輕量版）：依序執行 3 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "12", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
    ] },
    { id: "preset-17-3", name: "咖啡時間 Plus", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（加強版）：依序執行 3 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "10", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
    ] },
    { id: "preset-17-4", name: "咖啡時間 每日版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（每日版）：依序執行 3 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "11", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
    ] },
    { id: "preset-17-5", name: "咖啡時間 週末版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（週末版）：依序執行 4 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "12", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
      {"action": "notify", "params": {"title": "咖啡時間 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-17-6", name: "咖啡時間 快速版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（快速版）：依序執行 4 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "10", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
      {"action": "notify", "params": {"title": "咖啡時間 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-17-7", name: "咖啡時間 完整版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（完整版）：依序執行 4 個動作。", steps: [
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "11", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
      {"action": "notify", "params": {"title": "咖啡時間 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-17-8", name: "咖啡時間 智慧版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（智慧版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "咖啡時間 智慧版自動化"}},
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "12", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
      {"action": "notify", "params": {"title": "咖啡時間 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-17-9", name: "咖啡時間 極簡版", cat: "生活", icon: "☕", trigger: "manual", desc: "咖啡時間自動化（極簡版）：依序執行 5 個動作。", steps: [
      {"action": "comment", "params": {"text": "咖啡時間 極簡版自動化"}},
      {"action": "coffeeOrder", "params": {"drink": "拿鐵"}},
      {"action": "timer", "params": {"minutes": "10", "label": "咖啡好了"}},
      {"action": "notify", "params": {"title": "咖啡時間", "body": "休息一下"}},
      {"action": "notify", "params": {"title": "咖啡時間 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-18-0", name: "喝水提醒", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化：依序執行 2 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "246"}},
      {"action": "tone", "params": {"note": "72", "count": "2"}},
    ] },
    { id: "preset-18-1", name: "喝水提醒 Pro", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "248"}},
      {"action": "tone", "params": {"note": "74", "count": "3"}},
    ] },
    { id: "preset-18-2", name: "喝水提醒 Lite", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "250"}},
      {"action": "tone", "params": {"note": "76", "count": "4"}},
    ] },
    { id: "preset-18-3", name: "喝水提醒 Plus", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "252"}},
      {"action": "tone", "params": {"note": "78", "count": "2"}},
    ] },
    { id: "preset-18-4", name: "喝水提醒 每日版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "254"}},
      {"action": "tone", "params": {"note": "80", "count": "3"}},
    ] },
    { id: "preset-18-5", name: "喝水提醒 週末版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "256"}},
      {"action": "tone", "params": {"note": "82", "count": "4"}},
      {"action": "notify", "params": {"title": "喝水提醒 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-18-6", name: "喝水提醒 快速版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "258"}},
      {"action": "tone", "params": {"note": "84", "count": "2"}},
      {"action": "notify", "params": {"title": "喝水提醒 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-18-7", name: "喝水提醒 完整版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "260"}},
      {"action": "tone", "params": {"note": "86", "count": "3"}},
      {"action": "notify", "params": {"title": "喝水提醒 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-18-8", name: "喝水提醒 智慧版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "喝水提醒 智慧版自動化"}},
      {"action": "waterReminder", "params": {"ml": "262"}},
      {"action": "tone", "params": {"note": "88", "count": "4"}},
      {"action": "notify", "params": {"title": "喝水提醒 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-18-9", name: "喝水提醒 極簡版", cat: "健康", icon: "💧", trigger: "time", desc: "喝水提醒自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "喝水提醒 極簡版自動化"}},
      {"action": "waterReminder", "params": {"ml": "264"}},
      {"action": "tone", "params": {"note": "90", "count": "2"}},
      {"action": "notify", "params": {"title": "喝水提醒 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "preset-19-0", name: "伸展一下", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化：依序執行 2 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "5"}},
      {"action": "breathing", "params": {"cycles": "4"}},
    ] },
    { id: "preset-19-1", name: "伸展一下 Pro", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（進階版）：依序執行 2 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "6"}},
      {"action": "breathing", "params": {"cycles": "5"}},
    ] },
    { id: "preset-19-2", name: "伸展一下 Lite", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（輕量版）：依序執行 2 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "7"}},
      {"action": "breathing", "params": {"cycles": "6"}},
    ] },
    { id: "preset-19-3", name: "伸展一下 Plus", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（加強版）：依序執行 2 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "5"}},
      {"action": "breathing", "params": {"cycles": "4"}},
    ] },
    { id: "preset-19-4", name: "伸展一下 每日版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（每日版）：依序執行 2 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "6"}},
      {"action": "breathing", "params": {"cycles": "5"}},
    ] },
    { id: "preset-19-5", name: "伸展一下 週末版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（週末版）：依序執行 3 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "7"}},
      {"action": "breathing", "params": {"cycles": "6"}},
      {"action": "notify", "params": {"title": "伸展一下 週末版", "body": "執行完成（週末版）"}},
    ] },
    { id: "preset-19-6", name: "伸展一下 快速版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（快速版）：依序執行 3 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "5"}},
      {"action": "breathing", "params": {"cycles": "4"}},
      {"action": "notify", "params": {"title": "伸展一下 快速版", "body": "執行完成（快速版）"}},
    ] },
    { id: "preset-19-7", name: "伸展一下 完整版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（完整版）：依序執行 3 個動作。", steps: [
      {"action": "stretch", "params": {"minutes": "6"}},
      {"action": "breathing", "params": {"cycles": "5"}},
      {"action": "notify", "params": {"title": "伸展一下 完整版", "body": "執行完成（完整版）"}},
    ] },
    { id: "preset-19-8", name: "伸展一下 智慧版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（智慧版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "伸展一下 智慧版自動化"}},
      {"action": "stretch", "params": {"minutes": "7"}},
      {"action": "breathing", "params": {"cycles": "6"}},
      {"action": "notify", "params": {"title": "伸展一下 智慧版", "body": "執行完成（智慧版）"}},
    ] },
    { id: "preset-19-9", name: "伸展一下 極簡版", cat: "健康", icon: "🤸", trigger: "time", desc: "伸展一下自動化（極簡版）：依序執行 4 個動作。", steps: [
      {"action": "comment", "params": {"text": "伸展一下 極簡版自動化"}},
      {"action": "stretch", "params": {"minutes": "5"}},
      {"action": "breathing", "params": {"cycles": "4"}},
      {"action": "notify", "params": {"title": "伸展一下 極簡版", "body": "執行完成（極簡版）"}},
    ] },
    { id: "combo-facetime-0", name: "開啟facetime並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 facetime 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "facetime 已就緒"}},
    ] },
    { id: "combo-facetime-1", name: "facetime專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 facetime 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "facetime"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-voicememos-0", name: "開啟voicememos並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 voicememos 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "voicememos 已就緒"}},
    ] },
    { id: "combo-voicememos-1", name: "voicememos專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 voicememos 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "voicememos"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-compass-0", name: "開啟compass並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 compass 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "compass 已就緒"}},
    ] },
    { id: "combo-compass-1", name: "compass專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 compass 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "compass"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-stocks-0", name: "開啟stocks並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 stocks 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "stocks 已就緒"}},
    ] },
    { id: "combo-stocks-1", name: "stocks專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 stocks 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "stocks"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-books-0", name: "開啟books並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 books 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "books 已就緒"}},
    ] },
    { id: "combo-books-1", name: "books專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 books 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-podcasts-0", name: "開啟podcasts並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 podcasts 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "podcasts 已就緒"}},
    ] },
    { id: "combo-podcasts-1", name: "podcasts專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 podcasts 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "podcasts"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-translate-0", name: "開啟translate並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 translate 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "translate 已就緒"}},
    ] },
    { id: "combo-translate-1", name: "translate專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 translate 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "translate"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-measure-0", name: "開啟measure並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 measure 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "measure 已就緒"}},
    ] },
    { id: "combo-measure-1", name: "measure專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 measure 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "measure"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-shortcuts-0", name: "開啟shortcuts並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 shortcuts 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "shortcuts"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "shortcuts 已就緒"}},
    ] },
    { id: "combo-shortcuts-1", name: "shortcuts專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 shortcuts 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "shortcuts"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-settings-0", name: "開啟settings並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 settings 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "settings"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "settings 已就緒"}},
    ] },
    { id: "combo-settings-1", name: "settings專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 settings 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "settings"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "combo-store-0", name: "開啟store並通知", cat: "工具", icon: "📱", trigger: "manual", desc: "開啟 store 的快捷自動化。", steps: [
      {"action": "openApp", "params": {"app": "store"}},
      {"action": "notify", "params": {"title": "已開啟", "body": "store 已就緒"}},
    ] },
    { id: "combo-store-1", name: "store專注模式", cat: "工作", icon: "🎯", trigger: "manual", desc: "開啟 store 的快捷自動化。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "openApp", "params": {"app": "store"}},
      {"action": "timer", "params": {"minutes": "25", "label": "專注結束"}},
    ] },
    { id: "preset-x0", name: "日常自動化 1 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 1 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x1", name: "日常自動化 2 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 2 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x2", name: "日常自動化 3 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 3 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x3", name: "日常自動化 4 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 4 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x4", name: "日常自動化 5 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 5 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x5", name: "日常自動化 6 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 6 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x6", name: "日常自動化 7 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 7 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x7", name: "日常自動化 8 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 8 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x8", name: "日常自動化 9 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 9 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x9", name: "日常自動化 10 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 10 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x10", name: "日常自動化 11 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 11 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x11", name: "日常自動化 12 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 12 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x12", name: "日常自動化 13 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 13 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x13", name: "日常自動化 14 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 14 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x14", name: "日常自動化 15 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 15 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x15", name: "日常自動化 16 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 16 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x16", name: "日常自動化 17 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 17 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x17", name: "日常自動化 18 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 18 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x18", name: "日常自動化 19 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 19 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x19", name: "日常自動化 20 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 20 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x20", name: "日常自動化 21 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 21 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x21", name: "日常自動化 22 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 22 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x22", name: "日常自動化 23 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 23 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x23", name: "日常自動化 24 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 24 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x24", name: "日常自動化 25 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 25 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x25", name: "日常自動化 26 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 26 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x26", name: "日常自動化 27 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 27 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x27", name: "日常自動化 28 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 28 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x28", name: "日常自動化 29 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 29 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x29", name: "日常自動化 30 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 30 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x30", name: "日常自動化 31 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 31 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x31", name: "日常自動化 32 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 32 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x32", name: "日常自動化 33 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 33 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x33", name: "日常自動化 34 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 34 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x34", name: "日常自動化 35 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 35 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x35", name: "日常自動化 36 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 36 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x36", name: "日常自動化 37 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 37 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x37", name: "日常自動化 38 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 38 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x38", name: "日常自動化 39 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 39 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x39", name: "日常自動化 40 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 40 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x40", name: "日常自動化 41 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 41 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x41", name: "日常自動化 42 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 42 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x42", name: "日常自動化 43 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 43 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x43", name: "日常自動化 44 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 44 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x44", name: "日常自動化 45 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 45 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x45", name: "日常自動化 46 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 46 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x46", name: "日常自動化 47 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 47 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x47", name: "日常自動化 48 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 48 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x48", name: "日常自動化 49 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 49 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x49", name: "日常自動化 50 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 50 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x50", name: "日常自動化 51 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 51 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x51", name: "日常自動化 52 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 52 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x52", name: "日常自動化 53 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 53 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x53", name: "日常自動化 54 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 54 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x54", name: "日常自動化 55 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 55 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x55", name: "日常自動化 56 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 56 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x56", name: "日常自動化 57 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 57 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x57", name: "日常自動化 58 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 58 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x58", name: "日常自動化 59 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 59 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x59", name: "日常自動化 60 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 60 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x60", name: "日常自動化 61 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 61 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x61", name: "日常自動化 62 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 62 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x62", name: "日常自動化 63 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 63 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x63", name: "日常自動化 64 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 64 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x64", name: "日常自動化 65 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 65 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x65", name: "日常自動化 66 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 66 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x66", name: "日常自動化 67 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 67 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x67", name: "日常自動化 68 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 68 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x68", name: "日常自動化 69 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 69 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x69", name: "日常自動化 70 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 70 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x70", name: "日常自動化 71 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 71 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x71", name: "日常自動化 72 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 72 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x72", name: "日常自動化 73 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 73 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x73", name: "日常自動化 74 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 74 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x74", name: "日常自動化 75 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 75 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x75", name: "日常自動化 76 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 76 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x76", name: "日常自動化 77 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 77 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x77", name: "日常自動化 78 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 78 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x78", name: "日常自動化 79 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 79 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x79", name: "日常自動化 80 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 80 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x80", name: "日常自動化 81 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 81 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x81", name: "日常自動化 82 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 82 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x82", name: "日常自動化 83 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 83 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x83", name: "日常自動化 84 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 84 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x84", name: "日常自動化 85 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 85 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x85", name: "日常自動化 86 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 86 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x86", name: "日常自動化 87 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 87 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x87", name: "日常自動化 88 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 88 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x88", name: "日常自動化 89 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 89 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x89", name: "日常自動化 90 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 90 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x90", name: "日常自動化 91 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 91 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x91", name: "日常自動化 92 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 92 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x92", name: "日常自動化 93 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 93 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x93", name: "日常自動化 94 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 94 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x94", name: "日常自動化 95 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 95 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x95", name: "日常自動化 96 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 96 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x96", name: "日常自動化 97 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 97 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x97", name: "日常自動化 98 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 98 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x98", name: "日常自動化 99 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 99 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x99", name: "日常自動化 100 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 100 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x100", name: "日常自動化 101 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 101 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x101", name: "日常自動化 102 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 102 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x102", name: "日常自動化 103 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 103 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x103", name: "日常自動化 104 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 104 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x104", name: "日常自動化 105 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 105 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x105", name: "日常自動化 106 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 106 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x106", name: "日常自動化 107 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 107 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x107", name: "日常自動化 108 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 108 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x108", name: "日常自動化 109 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 109 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x109", name: "日常自動化 110 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 110 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x110", name: "日常自動化 111 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 111 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x111", name: "日常自動化 112 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 112 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x112", name: "日常自動化 113 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 113 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x113", name: "日常自動化 114 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 114 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x114", name: "日常自動化 115 號", cat: "生活", icon: "⚡", trigger: "manual", desc: "日常自動化 115 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-x115", name: "日常自動化 116 號", cat: "工作", icon: "⚡", trigger: "manual", desc: "日常自動化 116 號：依序執行 3 個動作。", steps: [
      {"action": "setBrightness", "params": {"value": "75"}},
      {"action": "notify", "params": {"title": "完成", "body": "已執行"}},
      {"action": "tone", "params": {"note": "76", "count": "2"}},
    ] },
    { id: "preset-x116", name: "日常自動化 117 號", cat: "健康", icon: "⚡", trigger: "manual", desc: "日常自動化 117 號：依序執行 3 個動作。", steps: [
      {"action": "setDnd", "params": {"on": "true"}},
      {"action": "timer", "params": {"minutes": "20", "label": "時間到"}},
      {"action": "notify", "params": {"title": "開始", "body": "專注中"}},
    ] },
    { id: "preset-x117", name: "日常自動化 118 號", cat: "學習", icon: "⚡", trigger: "manual", desc: "日常自動化 118 號：依序執行 3 個動作。", steps: [
      {"action": "weather", "params": {"city": "台北"}},
      {"action": "greeting", "params": {"name": "朋友"}},
      {"action": "dailyQuote", "params": {}},
    ] },
    { id: "preset-x118", name: "日常自動化 119 號", cat: "娛樂", icon: "⚡", trigger: "manual", desc: "日常自動化 119 號：依序執行 2 個動作。", steps: [
      {"action": "openApp", "params": {"app": "books"}},
      {"action": "studyTimer", "params": {"subject": "閱讀", "minutes": "30"}},
    ] },
    { id: "preset-x119", name: "日常自動化 120 號", cat: "工具", icon: "⚡", trigger: "manual", desc: "日常自動化 120 號：依序執行 3 個動作。", steps: [
      {"action": "waterReminder", "params": {"ml": "300"}},
      {"action": "stretch", "params": {"minutes": "3"}},
      {"action": "breathing", "params": {"cycles": "3"}},
    ] },
    { id: "preset-y0", name: "提醒自動化 1 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 1 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 1", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "64", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 1 號自動化完成"}},
    ] },
    { id: "preset-y1", name: "提醒自動化 2 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 2 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 2", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "65", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 2 號自動化完成"}},
    ] },
    { id: "preset-y2", name: "提醒自動化 3 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 3 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 3", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "66", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 3 號自動化完成"}},
    ] },
    { id: "preset-y3", name: "提醒自動化 4 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 4 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 4", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "67", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 4 號自動化完成"}},
    ] },
    { id: "preset-y4", name: "提醒自動化 5 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 5 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 5", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "68", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 5 號自動化完成"}},
    ] },
    { id: "preset-y5", name: "提醒自動化 6 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 6 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 6", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "69", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 6 號自動化完成"}},
    ] },
    { id: "preset-y6", name: "提醒自動化 7 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 7 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 7", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "70", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 7 號自動化完成"}},
    ] },
    { id: "preset-y7", name: "提醒自動化 8 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 8 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 8", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "71", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 8 號自動化完成"}},
    ] },
    { id: "preset-y8", name: "提醒自動化 9 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 9 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 9", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "72", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 9 號自動化完成"}},
    ] },
    { id: "preset-y9", name: "提醒自動化 10 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 10 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 10", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "73", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 10 號自動化完成"}},
    ] },
    { id: "preset-y10", name: "提醒自動化 11 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 11 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 11", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "74", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 11 號自動化完成"}},
    ] },
    { id: "preset-y11", name: "提醒自動化 12 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 12 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 12", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "75", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 12 號自動化完成"}},
    ] },
    { id: "preset-y12", name: "提醒自動化 13 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 13 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 13", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "76", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 13 號自動化完成"}},
    ] },
    { id: "preset-y13", name: "提醒自動化 14 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 14 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 14", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "77", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 14 號自動化完成"}},
    ] },
    { id: "preset-y14", name: "提醒自動化 15 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 15 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 15", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "78", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 15 號自動化完成"}},
    ] },
    { id: "preset-y15", name: "提醒自動化 16 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 16 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 16", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "79", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 16 號自動化完成"}},
    ] },
    { id: "preset-y16", name: "提醒自動化 17 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 17 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 17", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "64", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 17 號自動化完成"}},
    ] },
    { id: "preset-y17", name: "提醒自動化 18 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 18 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 18", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "65", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 18 號自動化完成"}},
    ] },
    { id: "preset-y18", name: "提醒自動化 19 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 19 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 19", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "66", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 19 號自動化完成"}},
    ] },
    { id: "preset-y19", name: "提醒自動化 20 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 20 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 20", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "67", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 20 號自動化完成"}},
    ] },
    { id: "preset-y20", name: "提醒自動化 21 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 21 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 21", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "68", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 21 號自動化完成"}},
    ] },
    { id: "preset-y21", name: "提醒自動化 22 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 22 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 22", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "69", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 22 號自動化完成"}},
    ] },
    { id: "preset-y22", name: "提醒自動化 23 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 23 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 23", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "70", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 23 號自動化完成"}},
    ] },
    { id: "preset-y23", name: "提醒自動化 24 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 24 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 24", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "71", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 24 號自動化完成"}},
    ] },
    { id: "preset-y24", name: "提醒自動化 25 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 25 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 25", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "72", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 25 號自動化完成"}},
    ] },
    { id: "preset-y25", name: "提醒自動化 26 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 26 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 26", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "73", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 26 號自動化完成"}},
    ] },
    { id: "preset-y26", name: "提醒自動化 27 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 27 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 27", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "74", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 27 號自動化完成"}},
    ] },
    { id: "preset-y27", name: "提醒自動化 28 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 28 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 28", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "75", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 28 號自動化完成"}},
    ] },
    { id: "preset-y28", name: "提醒自動化 29 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 29 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 29", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "76", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 29 號自動化完成"}},
    ] },
    { id: "preset-y29", name: "提醒自動化 30 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 30 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 30", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "77", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 30 號自動化完成"}},
    ] },
    { id: "preset-y30", name: "提醒自動化 31 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 31 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 31", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "78", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 31 號自動化完成"}},
    ] },
    { id: "preset-y31", name: "提醒自動化 32 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 32 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 32", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "79", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 32 號自動化完成"}},
    ] },
    { id: "preset-y32", name: "提醒自動化 33 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 33 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 33", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "64", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 33 號自動化完成"}},
    ] },
    { id: "preset-y33", name: "提醒自動化 34 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 34 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 34", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "65", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 34 號自動化完成"}},
    ] },
    { id: "preset-y34", name: "提醒自動化 35 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 35 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 35", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "66", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 35 號自動化完成"}},
    ] },
    { id: "preset-y35", name: "提醒自動化 36 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 36 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 36", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "67", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 36 號自動化完成"}},
    ] },
    { id: "preset-y36", name: "提醒自動化 37 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 37 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 37", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "68", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 37 號自動化完成"}},
    ] },
    { id: "preset-y37", name: "提醒自動化 38 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 38 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 38", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "69", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 38 號自動化完成"}},
    ] },
    { id: "preset-y38", name: "提醒自動化 39 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 39 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 39", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "70", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 39 號自動化完成"}},
    ] },
    { id: "preset-y39", name: "提醒自動化 40 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 40 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 40", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "71", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 40 號自動化完成"}},
    ] },
    { id: "preset-y40", name: "提醒自動化 41 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 41 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 41", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "72", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 41 號自動化完成"}},
    ] },
    { id: "preset-y41", name: "提醒自動化 42 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 42 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 42", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "73", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 42 號自動化完成"}},
    ] },
    { id: "preset-y42", name: "提醒自動化 43 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 43 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 43", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "74", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 43 號自動化完成"}},
    ] },
    { id: "preset-y43", name: "提醒自動化 44 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 44 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 44", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "75", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 44 號自動化完成"}},
    ] },
    { id: "preset-y44", name: "提醒自動化 45 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 45 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 45", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "76", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 45 號自動化完成"}},
    ] },
    { id: "preset-y45", name: "提醒自動化 46 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 46 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 46", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "77", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 46 號自動化完成"}},
    ] },
    { id: "preset-y46", name: "提醒自動化 47 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 47 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 47", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "78", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 47 號自動化完成"}},
    ] },
    { id: "preset-y47", name: "提醒自動化 48 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 48 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 48", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "79", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 48 號自動化完成"}},
    ] },
    { id: "preset-y48", name: "提醒自動化 49 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 49 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 49", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "64", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 49 號自動化完成"}},
    ] },
    { id: "preset-y49", name: "提醒自動化 50 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 50 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 50", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "65", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 50 號自動化完成"}},
    ] },
    { id: "preset-y50", name: "提醒自動化 51 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 51 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 51", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "66", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 51 號自動化完成"}},
    ] },
    { id: "preset-y51", name: "提醒自動化 52 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 52 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 52", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "67", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 52 號自動化完成"}},
    ] },
    { id: "preset-y52", name: "提醒自動化 53 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 53 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 53", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "68", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 53 號自動化完成"}},
    ] },
    { id: "preset-y53", name: "提醒自動化 54 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 54 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 54", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "69", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 54 號自動化完成"}},
    ] },
    { id: "preset-y54", name: "提醒自動化 55 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 55 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 55", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "70", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 55 號自動化完成"}},
    ] },
    { id: "preset-y55", name: "提醒自動化 56 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 56 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 56", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "71", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 56 號自動化完成"}},
    ] },
    { id: "preset-y56", name: "提醒自動化 57 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 57 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 57", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "72", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 57 號自動化完成"}},
    ] },
    { id: "preset-y57", name: "提醒自動化 58 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 58 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 58", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "73", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 58 號自動化完成"}},
    ] },
    { id: "preset-y58", name: "提醒自動化 59 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 59 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 59", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "74", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 59 號自動化完成"}},
    ] },
    { id: "preset-y59", name: "提醒自動化 60 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 60 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 60", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "75", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 60 號自動化完成"}},
    ] },
    { id: "preset-y60", name: "提醒自動化 61 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 61 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 61", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "76", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 61 號自動化完成"}},
    ] },
    { id: "preset-y61", name: "提醒自動化 62 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 62 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 62", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "77", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 62 號自動化完成"}},
    ] },
    { id: "preset-y62", name: "提醒自動化 63 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 63 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 63", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "78", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 63 號自動化完成"}},
    ] },
    { id: "preset-y63", name: "提醒自動化 64 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 64 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 64", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "79", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 64 號自動化完成"}},
    ] },
    { id: "preset-y64", name: "提醒自動化 65 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 65 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 65", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "64", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 65 號自動化完成"}},
    ] },
    { id: "preset-y65", name: "提醒自動化 66 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 66 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 66", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "65", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 66 號自動化完成"}},
    ] },
    { id: "preset-y66", name: "提醒自動化 67 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 67 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 67", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "66", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 67 號自動化完成"}},
    ] },
    { id: "preset-y67", name: "提醒自動化 68 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 68 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 68", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "67", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 68 號自動化完成"}},
    ] },
    { id: "preset-y68", name: "提醒自動化 69 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 69 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 69", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "68", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 69 號自動化完成"}},
    ] },
    { id: "preset-y69", name: "提醒自動化 70 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 70 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 70", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "69", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 70 號自動化完成"}},
    ] },
    { id: "preset-y70", name: "提醒自動化 71 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 71 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 71", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "70", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 71 號自動化完成"}},
    ] },
    { id: "preset-y71", name: "提醒自動化 72 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 72 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 72", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "71", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 72 號自動化完成"}},
    ] },
    { id: "preset-y72", name: "提醒自動化 73 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 73 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 73", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "72", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 73 號自動化完成"}},
    ] },
    { id: "preset-y73", name: "提醒自動化 74 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 74 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 74", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "73", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 74 號自動化完成"}},
    ] },
    { id: "preset-y74", name: "提醒自動化 75 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 75 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 75", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "74", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 75 號自動化完成"}},
    ] },
    { id: "preset-y75", name: "提醒自動化 76 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 76 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 76", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "75", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 76 號自動化完成"}},
    ] },
    { id: "preset-y76", name: "提醒自動化 77 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 77 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 77", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "76", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 77 號自動化完成"}},
    ] },
    { id: "preset-y77", name: "提醒自動化 78 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 78 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 78", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "77", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 78 號自動化完成"}},
    ] },
    { id: "preset-y78", name: "提醒自動化 79 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 79 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 79", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "78", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 79 號自動化完成"}},
    ] },
    { id: "preset-y79", name: "提醒自動化 80 號", cat: "生活", icon: "🔔", trigger: "manual", desc: "提醒自動化 80 號：通知、提示音與等待的組合。", steps: [
      {"action": "notify", "params": {"title": "提醒 80", "body": "捷徑執行中"}},
      {"action": "tone", "params": {"note": "79", "count": "1"}},
      {"action": "wait", "params": {"seconds": "1"}},
      {"action": "notify", "params": {"title": "完成", "body": "第 80 號自動化完成"}},
    ] },
  ];
  var QUOTES = [
    "今天也要全力以赴。",
    "小步前進也是前進。",
    "專注當下，享受過程。",
    "學習永遠不嫌晚。",
    "保持好奇心。",
    "休息是為了走更長遠的路。",
    "相信自己，你做得到。",
    "每一天都是新的開始。",
    "耐心是成功的關鍵。",
    "微笑面對挑戰。",
    "行動勝於空想。",
    "感恩生活中的小事。",
  ];
  var actionById = {}, actionsByCat = {};
  ACTIONS.forEach(function (a) {
    actionById[a.id] = a;
    if (!actionsByCat[a.cat]) actionsByCat[a.cat] = [];
    actionsByCat[a.cat].push(a);
  });
  var ACTION_CATS = Object.keys(actionsByCat);
  var PRESET_CATS = [];
  PRESETS.forEach(function (p) { if (PRESET_CATS.indexOf(p.cat) < 0) PRESET_CATS.push(p.cat); });
  var APP_IDS = ['facetime', 'voicememos', 'compass', 'stocks', 'books', 'podcasts',
    'translate', 'measure', 'shortcuts', 'settings', 'store'];
  function defaultParams(actionId) {
    var action = actionById[actionId];
    var params = {};
    if (action) action.params.forEach(function (p) { params[p.key] = p.default; });
    return params;
  }
  function makeStep(actionId, params) {
    return { action: actionId, params: Object.assign(defaultParams(actionId), params || {}) };
  }
  function validateShortcut(shortcut) {
    var errors = [];
    if (!shortcut || !String(shortcut.name || '').trim()) errors.push('捷徑需要名稱');
    if (!shortcut || !Array.isArray(shortcut.steps) || !shortcut.steps.length) {
      errors.push('捷徑至少需要一個動作');
      return { ok: false, errors: errors };
    }
    var repeatDepth = 0;
    shortcut.steps.forEach(function (step, i) {
      if (!actionById[step.action]) {
        errors.push('第 ' + (i + 1) + ' 步：未知動作 ' + step.action);
        return;
      }
      if (step.action === 'repeatStart') repeatDepth++;
      if (step.action === 'repeatEnd') {
        repeatDepth--;
        if (repeatDepth < 0) errors.push('第 ' + (i + 1) + ' 步：重複結束沒有對應的開始');
      }
      var action = actionById[step.action];
      action.params.forEach(function (p) {
        var v = step.params ? step.params[p.key] : undefined;
        if (p.type === 'number' && v !== '' && v != null && isNaN(parseFloat(v))) {
          errors.push('第 ' + (i + 1) + ' 步：' + p.label + ' 必須是數字');
        }
      });
    });
    if (repeatDepth > 0) errors.push('有 ' + repeatDepth + ' 個重複開始沒有對應的結束');
    if (shortcut.steps.length > 100) errors.push('動作太多（最多 100 步）');
    return { ok: errors.length === 0, errors: errors };
  }
  function interpolate(text, variables) {
    return String(text == null ? '' : text).replace(/\{\{(\w+)\}\}/g, function (_, name) {
      return variables && variables[name] != null ? String(variables[name]) : '';
    });
  }
  function evalExpression(expr, variables) {
    var tokens = String(expr).match(/\d+(?:\.\d+)?|[a-zA-Z_]\w*|[+\-*/%()]/g);
    if (!tokens) throw new Error('算式格式錯誤');
    var pos = 0;
    function peek() { return tokens[pos]; }
    function consume() { return tokens[pos++]; }
    function parseExpr() {
      var value = parseTerm();
      while (peek() === '+' || peek() === '-') {
        var op = consume();
        var rhs = parseTerm();
        value = op === '+' ? value + rhs : value - rhs;
      }
      return value;
    }
    function parseTerm() {
      var value = parseFactor();
      while (peek() === '*' || peek() === '/' || peek() === '%') {
        var op = consume();
        var rhs = parseFactor();
        if (op === '*') value *= rhs;
        else if (op === '/') value /= rhs;
        else value %= rhs;
      }
      return value;
    }
    function parseFactor() {
      var tok = consume();
      if (tok === '(') {
        var value = parseExpr();
        if (consume() !== ')') throw new Error('括號不對稱');
        return value;
      }
      if (tok === '-') return -parseFactor();
      if (tok === '+') return parseFactor();
      if (/^\d/.test(tok)) return parseFloat(tok);
      if (/^[a-zA-Z_]/.test(tok)) {
        var v = variables ? variables[tok] : undefined;
        var num = parseFloat(v);
        if (isNaN(num)) throw new Error('變數 ' + tok + ' 不是數字');
        return num;
      }
      throw new Error('算式格式錯誤：' + tok);
    }
    var result = parseExpr();
    if (pos !== tokens.length) throw new Error('算式有多餘內容');
    return result;
  }
  function compareValues(left, operator, right) {
    var lNum = parseFloat(left), rNum = parseFloat(right);
    var numeric = !isNaN(lNum) && !isNaN(rNum);
    var l = numeric ? lNum : String(left);
    var r = numeric ? rNum : String(right);
    switch (operator) {
      case '>': return l > r;
      case '<': return l < r;
      case '>=': return l >= r;
      case '<=': return l <= r;
      case '==': return String(left) === String(right);
      case '!=': return String(left) !== String(right);
      case 'contains': return String(left).indexOf(String(right)) >= 0;
      default: return false;
    }
  }
  function greetingForHour(hour) {
    if (hour < 5) return '夜深了';
    if (hour < 11) return '早安';
    if (hour < 14) return '午安';
    if (hour < 18) return '下午好';
    if (hour < 22) return '晚安';
    return '夜深了';
  }
  function generatePassword(length, rngFn) {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    var rand = rngFn || Math.random;
    var out = '';
    for (var i = 0; i < clamp(length || 12, 4, 64); i++) {
      out += chars[Math.floor(rand() * chars.length)];
    }
    return out;
  }
  /* Runner. env: {notify, settings:{get,set}, openApp, log, tone, speak, copy, now}
     opts: {instant: skip real waits, maxSteps, onStep} */
  function runShortcut(shortcut, env, opts) {
    env = env || {};
    opts = opts || {};
    var validation = validateShortcut(shortcut);
    if (!validation.ok) {
      return Promise.resolve({ ok: false, errors: validation.errors, log: [], variables: {} });
    }
    var variables = Object.assign({}, opts.variables || {});
    var log = [];
    var settingsState = {};
    function notify(title, body) {
      log.push({ type: 'notify', title: title, body: body });
      if (env.notify) env.notify(title, body);
    }
    function setSetting(key, value) {
      settingsState[key] = value;
      log.push({ type: 'setting', key: key, value: value });
      try {
        if (env.settings && env.settings.set) env.settings.set(key, value);
      } catch (e) { /* ignore */ }
    }
    function waitMs(ms) {
      if (opts.instant || ms <= 0) return Promise.resolve();
      return new Promise(function (resolve) { setTimeout(resolve, Math.min(ms, 30000)); });
    }
    function param(step, key) {
      var raw = step.params ? step.params[key] : '';
      return interpolate(raw, variables);
    }
    function numParam(step, key, def) {
      var v = parseFloat(param(step, key));
      return isNaN(v) ? (def || 0) : v;
    }
    function boolParam(step, key) {
      var v = param(step, key);
      return v === true || v === 'true' || v === '1' || v === 'yes';
    }
    var steps = shortcut.steps;
    var maxExec = opts.maxSteps || 500;
    var execCount = 0;
    var skipNext = false;
    function executeStep(step, index) {
      var action = actionById[step.action];
      log.push({ type: 'step', index: index, action: step.action,
        label: action ? action.zh : step.action });
      if (opts.onStep) opts.onStep(step, index, variables);
      switch (step.action) {
        case 'comment':
          log.push({ type: 'comment', text: param(step, 'text') });
          return Promise.resolve();
        case 'notify':
          notify(param(step, 'title') || '捷徑', param(step, 'body'));
          return Promise.resolve();
        case 'wait':
          return waitMs(numParam(step, 'seconds', 1) * 1000);
        case 'openApp': {
          var app = param(step, 'app');
          log.push({ type: 'openApp', app: app });
          if (env.openApp) env.openApp(app);
          return Promise.resolve();
        }
        case 'setBrightness':
          setSetting('brightness', clamp(numParam(step, 'value', 70), 0, 100));
          return Promise.resolve();
        case 'setVolume':
          setSetting('volume', clamp(numParam(step, 'value', 50), 0, 100));
          return Promise.resolve();
        case 'setWifi': setSetting('wifi', boolParam(step, 'on')); return Promise.resolve();
        case 'setBluetooth': setSetting('bluetooth', boolParam(step, 'on')); return Promise.resolve();
        case 'setAirplane': setSetting('airplaneMode', boolParam(step, 'on')); return Promise.resolve();
        case 'setDnd': setSetting('doNotDisturb', boolParam(step, 'on')); return Promise.resolve();
        case 'setDarkMode': setSetting('darkMode', boolParam(step, 'on')); return Promise.resolve();
        case 'setTheme': setSetting('theme', param(step, 'theme')); return Promise.resolve();
        case 'flashlight': setSetting('flashlight', boolParam(step, 'on')); return Promise.resolve();
        case 'tone': {
          var count = clamp(Math.round(numParam(step, 'count', 1)), 1, 10);
          log.push({ type: 'tone', note: numParam(step, 'note', 72), count: count });
          if (env.tone) env.tone(numParam(step, 'note', 72), count);
          return waitMs(count * 220);
        }
        case 'melody':
          log.push({ type: 'melody', name: param(step, 'name') });
          if (env.melody) env.melody(param(step, 'name'));
          return waitMs(900);
        case 'speak': {
          var text = param(step, 'text');
          log.push({ type: 'speak', text: text });
          if (env.speak) env.speak(text);
          return Promise.resolve();
        }
        case 'vibrate':
          log.push({ type: 'vibrate', count: numParam(step, 'count', 1) });
          if (env.vibrate) env.vibrate(numParam(step, 'count', 1));
          return waitMs(200);
        case 'setVariable':
          variables[param(step, 'name')] = param(step, 'value');
          return Promise.resolve();
        case 'mathAdd': {
          var name1 = param(step, 'name');
          variables[name1] = (parseFloat(variables[name1]) || 0) + numParam(step, 'amount', 1);
          return Promise.resolve();
        }
        case 'mathMultiply': {
          var name2 = param(step, 'name');
          variables[name2] = (parseFloat(variables[name2]) || 0) * numParam(step, 'amount', 2);
          return Promise.resolve();
        }
        case 'randomNumber': {
          var min = numParam(step, 'min', 1), max = numParam(step, 'max', 100);
          variables[param(step, 'name')] = Math.floor(min + Math.random() * (max - min + 1));
          return Promise.resolve();
        }
        case 'textUpper': {
          var n3 = param(step, 'name');
          variables[n3] = String(variables[n3] || '').toUpperCase();
          return Promise.resolve();
        }
        case 'textLower': {
          var n4 = param(step, 'name');
          variables[n4] = String(variables[n4] || '').toLowerCase();
          return Promise.resolve();
        }
        case 'textAppend': {
          var n5 = param(step, 'name');
          variables[n5] = String(variables[n5] || '') + param(step, 'suffix');
          return Promise.resolve();
        }
        case 'copyText': {
          var copy = param(step, 'text');
          log.push({ type: 'copy', text: copy });
          if (env.copy) env.copy(copy);
          return Promise.resolve();
        }
        case 'condition': {
          var result = compareValues(variables[param(step, 'variable')],
            param(step, 'operator'), param(step, 'value'));
          log.push({ type: 'condition', result: result });
          if (!result) skipNext = true;
          return Promise.resolve();
        }
        case 'getTime': {
          var now = env.now ? env.now() : new Date();
          variables[param(step, 'name')] =
            String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
          return Promise.resolve();
        }
        case 'getDate': {
          var d = env.now ? env.now() : new Date();
          variables[param(step, 'name')] = d.getFullYear() + '/' +
            String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0');
          return Promise.resolve();
        }
        case 'battery':
          variables[param(step, 'name')] = 40 + Math.floor(Math.random() * 55);
          log.push({ type: 'info', text: '電池（模擬）' + variables[param(step, 'name')] + '%' });
          return Promise.resolve();
        case 'weather': {
          var city = param(step, 'city');
          var temp = 18 + Math.floor(Math.random() * 14);
          var cond = ['晴朗', '多雲', '陰天', '午後雷陣雨', '微風'][Math.floor(Math.random() * 5)];
          notify('🌤️ ' + city + '天氣（模擬）', cond + '，' + temp + '°C');
          return Promise.resolve();
        }
        case 'timer':
        case 'pomodoro':
        case 'studyTimer': {
          var minutes = numParam(step, 'minutes', 5);
          var label = step.action === 'timer' ? param(step, 'label')
            : step.action === 'pomodoro' ? '番茄鐘完成，休息一下'
            : param(step, 'subject') + '讀書時間結束';
          log.push({ type: 'timer', minutes: minutes, label: label });
          notify('⏱️ 計時開始', minutes + ' 分鐘 · ' + label);
          if (env.timer) env.timer(minutes, label);
          return Promise.resolve();
        }
        case 'alarm':
          log.push({ type: 'alarm', time: param(step, 'time'), label: param(step, 'label') });
          notify('⏰ 鬧鐘已設定', param(step, 'time') + ' ' + param(step, 'label'));
          return Promise.resolve();
        case 'saveNote':
          log.push({ type: 'note', title: param(step, 'title'), content: param(step, 'content') });
          if (env.saveNote) env.saveNote(param(step, 'title'), param(step, 'content'));
          return Promise.resolve();
        case 'appendLog':
          log.push({ type: 'userLog', text: param(step, 'text') });
          return Promise.resolve();
        case 'openUrl':
          log.push({ type: 'url', url: param(step, 'url') });
          notify('🌐 開啟網站（模擬）', param(step, 'url'));
          return Promise.resolve();
        case 'screenshot':
          notify('📸 截圖（模擬）', '畫面已擷取');
          return Promise.resolve();
        case 'lockScreen':
          setSetting('locked', true);
          notify('🔒 已鎖定（模擬）', '');
          return Promise.resolve();
        case 'focusMode':
          setSetting('doNotDisturb', true);
          notify('🎯 專注模式', numParam(step, 'minutes', 25) + ' 分鐘專注開始');
          return Promise.resolve();
        case 'breathing': {
          var cycles = clamp(Math.round(numParam(step, 'cycles', 4)), 1, 20);
          log.push({ type: 'breathing', cycles: cycles });
          notify('🧘 呼吸練習', cycles + ' 個循環：吸氣 4 秒、屏息 4 秒、吐氣 6 秒');
          return waitMs(opts.instant ? 0 : cycles * 600);
        }
        case 'waterReminder':
          notify('💧 喝水提醒', '喝 ' + numParam(step, 'ml', 250) + ' ml 水吧');
          return Promise.resolve();
        case 'stretch':
          notify('🤸 伸展提醒', '站起來伸展 ' + numParam(step, 'minutes', 5) + ' 分鐘');
          return Promise.resolve();
        case 'translateText': {
          var src = param(step, 'text');
          var translated = src;
          if (env.translate) translated = env.translate(src);
          log.push({ type: 'translate', source: src, result: translated });
          notify('🌐 翻譯', src + ' → ' + translated);
          return Promise.resolve();
        }
        case 'calculate': {
          try {
            var value = evalExpression(param(step, 'expression'), variables);
            variables[param(step, 'name')] = Math.round(value * 10000) / 10000;
            log.push({ type: 'calculate', expression: param(step, 'expression'), value: variables[param(step, 'name')] });
          } catch (e) {
            log.push({ type: 'error', text: '計算錯誤：' + e.message });
          }
          return Promise.resolve();
        }
        case 'countdown': {
          var from = clamp(Math.round(numParam(step, 'from', 5)), 1, 30);
          log.push({ type: 'countdown', from: from });
          notify('🔢 倒數', from + '…');
          return waitMs(from * 300);
        }
        case 'greeting': {
          var hour = (env.now ? env.now() : new Date()).getHours();
          notify('👋 ' + greetingForHour(hour), param(step, 'name') + '，祝你有美好的一天！');
          return Promise.resolve();
        }
        case 'dailyQuote':
          notify('✒️ 每日一句', QUOTES[Math.floor(Math.random() * QUOTES.length)]);
          return Promise.resolve();
        case 'coinFlip':
          variables[param(step, 'name')] = Math.random() < 0.5 ? '正面' : '反面';
          log.push({ type: 'coin', result: variables[param(step, 'name')] });
          return Promise.resolve();
        case 'diceRoll': {
          var sides = clamp(Math.round(numParam(step, 'sides', 6)), 2, 100);
          variables[param(step, 'name')] = 1 + Math.floor(Math.random() * sides);
          log.push({ type: 'dice', result: variables[param(step, 'name')] });
          return Promise.resolve();
        }
        case 'passwordGen':
          variables[param(step, 'name')] = generatePassword(numParam(step, 'length', 12));
          log.push({ type: 'password', length: numParam(step, 'length', 12) });
          return Promise.resolve();
        case 'qrText':
          notify('🔳 QR Code（模擬）', param(step, 'text'));
          return Promise.resolve();
        case 'shareText':
          log.push({ type: 'share', text: param(step, 'text') });
          notify('📤 分享（模擬）', param(step, 'text'));
          return Promise.resolve();
        case 'musicPlay':
          log.push({ type: 'music', playlist: param(step, 'playlist') });
          notify('🎧 播放音樂（模擬）', param(step, 'playlist'));
          if (env.melody) env.melody('music');
          return Promise.resolve();
        case 'podcastPlay':
          if (env.openApp) env.openApp('podcasts');
          notify('🎙️ Podcast', param(step, 'show'));
          return Promise.resolve();
        case 'stockCheck':
          if (env.openApp) env.openApp('stocks');
          return Promise.resolve();
        case 'compassOpen':
          if (env.openApp) env.openApp('compass');
          return Promise.resolve();
        case 'bookOpen':
          if (env.openApp) env.openApp('books');
          return Promise.resolve();
        case 'cameraOpen':
          notify('📷 相機（模擬）', '相機已開啟');
          return Promise.resolve();
        case 'messageSend':
          log.push({ type: 'message', to: param(step, 'to'), text: param(step, 'text') });
          notify('💬 訊息已傳送（模擬）', '給 ' + param(step, 'to') + '：' + param(step, 'text'));
          return Promise.resolve();
        case 'emailDraft':
          notify('✉️ 郵件草稿（模擬）', param(step, 'subject'));
          return Promise.resolve();
        case 'calendarEvent':
          log.push({ type: 'calendar', title: param(step, 'title'), time: param(step, 'time') });
          notify('🗓️ 行程已新增（模擬）', param(step, 'time') + ' ' + param(step, 'title'));
          return Promise.resolve();
        case 'reminderAdd':
          notify('🔔 提醒已新增（模擬）', param(step, 'title'));
          return Promise.resolve();
        case 'homeLights':
          setSetting('lights:' + param(step, 'room'), boolParam(step, 'on'));
          notify('💡 智慧燈光（模擬）', param(step, 'room') + (boolParam(step, 'on') ? ' 已開啟' : ' 已關閉'));
          return Promise.resolve();
        case 'homeTemp':
          setSetting('airconTemp', numParam(step, 'temp', 26));
          notify('🌡️ 空調（模擬）', '設定為 ' + numParam(step, 'temp', 26) + '°C');
          return Promise.resolve();
        case 'coffeeOrder':
          notify('☕ 咖啡訂購（模擬）', param(step, 'drink') + ' 準備中');
          return Promise.resolve();
        case 'taxiCall':
          notify('🚕 叫車（模擬）', '前往 ' + param(step, 'destination'));
          return Promise.resolve();
        case 'foodOrder':
          notify('🍱 訂餐（模擬）', param(step, 'food') + ' 已下單');
          return Promise.resolve();
        case 'shoppingList':
          log.push({ type: 'shopping', item: param(step, 'item') });
          notify('🛒 購物清單', '已加入：' + param(step, 'item'));
          return Promise.resolve();
        case 'expenseLog':
          log.push({ type: 'expense', amount: numParam(step, 'amount'), category: param(step, 'category') });
          notify('💰 記帳', param(step, 'category') + ' NT$' + numParam(step, 'amount'));
          return Promise.resolve();
        case 'moodLog':
          log.push({ type: 'mood', mood: param(step, 'mood') });
          notify('😊 心情記錄', param(step, 'mood'));
          return Promise.resolve();
        case 'sleepLog':
          notify('😴 睡眠記錄', numParam(step, 'hours', 7) + ' 小時');
          return Promise.resolve();
        case 'workoutLog':
          notify('🏃 運動記錄', param(step, 'type') + ' ' + numParam(step, 'minutes', 30) + ' 分鐘');
          return Promise.resolve();
        case 'readLog':
          notify('📖 閱讀記錄', param(step, 'book') + ' ' + numParam(step, 'pages', 20) + ' 頁');
          return Promise.resolve();
        case 'languagePractice':
          if (env.openApp) env.openApp('translate');
          notify('🗣️ 語言練習', param(step, 'language'));
          return Promise.resolve();
        case 'meditation':
          setSetting('doNotDisturb', true);
          notify('🕯️ 冥想開始', numParam(step, 'minutes', 10) + ' 分鐘');
          if (env.tone) env.tone(60, 1);
          return Promise.resolve();
        case 'gratitude':
          log.push({ type: 'gratitude', text: param(step, 'text') });
          notify('🙏 感恩日記', param(step, 'text'));
          return Promise.resolve();
        case 'ideaCapture':
          log.push({ type: 'idea', text: param(step, 'idea') });
          notify('💡 靈感已記錄', param(step, 'idea'));
          return Promise.resolve();
        case 'photoFilter':
          notify('🖼️ 照片濾鏡（模擬）', param(step, 'filter'));
          return Promise.resolve();
        case 'gameLaunch':
          notify('🎮 遊戲（模擬）', param(step, 'game') + ' 啟動中');
          return Promise.resolve();
        case 'videoPlay':
          notify('🎬 影片（模擬）', param(step, 'title'));
          return Promise.resolve();
        case 'newsBrief':
          notify('📰 新聞簡報（模擬）', param(step, 'topic') + ' 最新消息整理中');
          return Promise.resolve();
        case 'exchangeRate': {
          var rates = { USD: 31.5, JPY: 0.21, EUR: 34.2, CNY: 4.35, KRW: 0.023, GBP: 40.1 };
          var cur = param(step, 'currency').toUpperCase();
          notify('💱 匯率（模擬）', '1 ' + cur + ' ≈ NT$' + (rates[cur] || '—'));
          return Promise.resolve();
        }
        case 'unitConvert': {
          var converted = param(step, 'value');
          if (env.convert) converted = env.convert(numParam(step, 'value'), param(step, 'from'), param(step, 'to'));
          notify('📐 單位換算', param(step, 'value') + ' ' + param(step, 'from') +
            ' = ' + converted + ' ' + param(step, 'to'));
          return Promise.resolve();
        }
        case 'backupData':
          notify('💾 備份（模擬）', '資料備份完成');
          return Promise.resolve();
        case 'cleanStorage':
          notify('🧹 清理（模擬）', '已釋放暫存空間');
          return Promise.resolve();
        default:
          log.push({ type: 'unknown', action: step.action });
          return Promise.resolve();
      }
    }
    function runFrom(index, repeatStack) {
      if (index >= steps.length) return Promise.resolve();
      if (++execCount > maxExec) {
        log.push({ type: 'error', text: '執行步數超過上限，已停止' });
        return Promise.resolve();
      }
      var step = steps[index];
      if (skipNext && step.action !== 'repeatEnd') {
        skipNext = false;
        log.push({ type: 'skipped', index: index, action: step.action });
        return runFrom(index + 1, repeatStack);
      }
      if (step.action === 'repeatStart') {
        var count = clamp(Math.round(parseFloat(interpolate(
          step.params ? step.params.count : 1, variables)) || 1), 0, 50);
        log.push({ type: 'repeatStart', count: count });
        repeatStack.push({ startIndex: index, remaining: count });
        return runFrom(index + 1, repeatStack);
      }
      if (step.action === 'repeatEnd') {
        var top = repeatStack[repeatStack.length - 1];
        if (top) {
          top.remaining--;
          if (top.remaining > 0) {
            return runFrom(top.startIndex + 1, repeatStack);
          }
          repeatStack.pop();
        }
        return runFrom(index + 1, repeatStack);
      }
      return executeStep(step, index).then(function () {
        return runFrom(index + 1, repeatStack);
      });
    }
    return runFrom(0, []).then(function () {
      return { ok: true, log: log, variables: variables, settings: settingsState };
    }).catch(function (err) {
      log.push({ type: 'error', text: String(err && err.message || err) });
      return { ok: false, log: log, variables: variables, settings: settingsState };
    });
  }
  function searchPresets(query, cat) {
    var q = String(query || '').trim().toLowerCase();
    return PRESETS.filter(function (p) {
      if (cat && p.cat !== cat) return false;
      return !q || p.name.toLowerCase().indexOf(q) >= 0 || p.desc.indexOf(q) >= 0 ||
        p.cat.indexOf(q) >= 0;
    });
  }
  function cloneShortcut(shortcut, newId) {
    return {
      id: newId || ('shortcut-' + Date.now().toString(36)),
      name: shortcut.name, icon: shortcut.icon || '⚡', cat: shortcut.cat || '自訂',
      trigger: shortcut.trigger || 'manual', desc: shortcut.desc || '',
      steps: (shortcut.steps || []).map(function (s) {
        return { action: s.action, params: Object.assign({}, s.params) };
      })
    };
  }
  function exportShortcut(shortcut) {
    return JSON.stringify(shortcut, null, 2);
  }
  function importShortcut(text) {
    try {
      var parsed = JSON.parse(text);
      if (Array.isArray(parsed)) parsed = parsed[0];
      var check = validateShortcut(parsed);
      if (!check.ok) return { ok: false, errors: check.errors };
      return { ok: true, shortcut: cloneShortcut(parsed) };
    } catch (e) {
      return { ok: false, errors: ['JSON 格式錯誤：' + e.message] };
    }
  }
  var Shortcuts = {
    ACTIONS: ACTIONS, TRIGGERS: TRIGGERS, PRESETS: PRESETS, QUOTES: QUOTES,
    ACTION_CATS: ACTION_CATS, PRESET_CATS: PRESET_CATS, APP_IDS: APP_IDS,
    actionById: actionById, actionsByCat: actionsByCat,
    defaultParams: defaultParams, makeStep: makeStep,
    validateShortcut: validateShortcut, interpolate: interpolate,
    evalExpression: evalExpression, compareValues: compareValues,
    greetingForHour: greetingForHour, generatePassword: generatePassword,
    runShortcut: runShortcut, searchPresets: searchPresets,
    cloneShortcut: cloneShortcut, exportShortcut: exportShortcut,
    importShortcut: importShortcut
  };
  WBP.Shortcuts = Shortcuts;
  /* ================= UI ================= */
  var ICONS = ['⚡', '🌅', '🎯', '🌙', '🏠', '💼', '🏃', '✈️', '📚', '🎧', '📹', '🎙️',
    '📏', '🌐', '☕', '💧', '🧘', '🎵', '📈', '🧭', '💡', '🔔', '⏰', '🎮'];
  function openShortcuts(el, ctx) {
    var S = WBP.AppsCShared;
    var store = S.storage(ctx, 'shortcuts');
    var state = {
      view: store.get('view', 'gallery'),
      mine: store.get('mine', []),
      runHistory: store.get('runHistory', []),
      editing: null,
      query: '', cat: '',
      running: false, lastLog: [], lastVariables: {}
    };
    var layout = S.layout('ac-shortcuts');
    el.appendChild(layout.root);
    var side = layout.side, main = layout.main;
    function persist() {
      store.set('view', state.view);
      store.set('mine', state.mine);
      store.set('runHistory', state.runHistory.slice(0, 40));
    }
    function env() {
      return {
        notify: function (title, body) { S.ctxNotify(ctx, title, body); },
        settings: ctx && ctx.settings ? ctx.settings : null,
        openApp: function (id) {
          if (ctx && ctx.openApp) ctx.openApp(id);
          else if (WBP.openApp) WBP.openApp(id);
        },
        tone: function (note, count) {
          for (var i = 0; i < count; i++) {
            S.tone(S.noteFreq(note), 0.24, { type: 'sine', volume: 0.14, delay: i * 0.26 });
          }
        },
        melody: function (name) {
          var scales = {
            morning: [72, 76, 79, 84, 79, 76],
            music: [60, 64, 67, 72, 67, 64],
            focus: [69, 72, 76, 72]
          };
          S.melody(scales[name] || scales.morning, 0.24, { type: 'triangle', volume: 0.13 });
        },
        speak: function (text) { S.speak(text, 'zh-TW', 0.98); },
        copy: function (text) { S.copyText(text); },
        vibrate: function () {
          if (navigator.vibrate) navigator.vibrate([80, 60, 80]);
        },
        timer: function (minutes, label) {
          setTimeout(function () {
            S.ctxNotify(ctx, '⏱️ 計時完成', label);
            S.toast(layout.root, '⏱️ ' + label);
            S.melody([76, 79, 84], 0.22, { type: 'sine', volume: 0.15 });
          }, Math.min(minutes, 120) * 60000);
        },
        saveNote: function (title, content) {
          var notes = store.get('notes', []);
          notes.unshift({ title: title, content: content, ts: Date.now() });
          store.set('notes', notes.slice(0, 50));
        },
        translate: function (text) {
          if (WBP.Translate) return WBP.Translate.translate(text).text;
          return text;
        },
        convert: function (value, from, to) {
          if (WBP.Measure) {
            var result = WBP.Measure.convert(value, from, to);
            return WBP.Measure.formatValue(result);
          }
          return value;
        }
      };
    }
    function renderSide() {
      S.clear(side);
      side.appendChild(S.header('捷徑', PRESETS.length + ' 個預設 · ' + ACTIONS.length + ' 種動作'));
      var nav = S.h('div', 'ac-nav');
      [['gallery', '🖼️ 捷徑藝廊'], ['mine', '⚡ 我的捷徑'], ['history', '🕘 執行紀錄'],
       ['actions', '🧩 動作目錄']
      ].forEach(function (item) {
        nav.appendChild(S.btn(item[1] + (item[0] === 'mine' && state.mine.length
          ? ' (' + state.mine.length + ')' : ''), function () {
          state.view = item[0]; state.editing = null; persist(); renderSide(); renderMain();
        }, 'ac-nav-item' + (state.view === item[0] && !state.editing ? ' ac-nav-active' : '')));
      });
      side.appendChild(nav);
      side.appendChild(S.btn('＋ 建立新捷徑', function () {
        state.editing = {
          id: S.uid('shortcut'), name: '我的捷徑', icon: '⚡', cat: '自訂',
          trigger: 'manual', desc: '', steps: [makeStep('notify')]
        };
        renderSide(); renderMain();
      }, 'ac-btn-primary ac-btn-block'));
      var card = S.card();
      card.appendChild(S.sectionTitle('使用說明'));
      ['從藝廊挑選預設，點「加入我的捷徑」後可編輯。',
       '編輯器中可新增、刪除、排序動作並設定參數。',
       '文字參數可用 {{變數名}} 插入變數值。',
       '條件判斷不成立時跳過下一個動作。',
       '重複開始/結束之間的動作會重複執行。'].forEach(function (tip) {
        card.appendChild(S.h('div', 'ac-tip-line', '• ' + tip));
      });
      side.appendChild(card);
      var stats = S.card();
      stats.appendChild(S.sectionTitle('統計'));
      stats.appendChild(S.kv('我的捷徑', state.mine.length + ' 個'));
      stats.appendChild(S.kv('執行次數', state.runHistory.length + ' 次'));
      stats.appendChild(S.kv('預設捷徑', PRESETS.length + ' 個'));
      stats.appendChild(S.kv('可用動作', ACTIONS.length + ' 種'));
      side.appendChild(stats);
    }
    function renderMain() {
      S.clear(main);
      if (state.editing) { renderEditor(); return; }
      if (state.view === 'gallery') renderGallery();
      else if (state.view === 'mine') renderMine();
      else if (state.view === 'history') renderHistory();
      else if (state.view === 'actions') renderActions();
      if (state.lastLog.length) renderRunLog(main);
    }
    function shortcutCard(shortcut, opts) {
      opts = opts || {};
      var card = S.card('ac-shortcut-card');
      var head = S.h('div', 'ac-shortcut-head');
      var icon = S.h('span', 'ac-shortcut-icon', shortcut.icon || '⚡');
      var body = S.h('div', 'ac-shortcut-body');
      var trigger = TRIGGERS.filter(function (t) { return t.id === shortcut.trigger; })[0];
      S.add(body,
        S.h('div', 'ac-shortcut-name', shortcut.name),
        S.h('div', 'ac-muted', shortcut.cat + ' · ' + shortcut.steps.length + ' 個動作' +
          (trigger ? ' · ' + trigger.icon + ' ' + trigger.zh : '')),
        S.h('div', 'ac-shortcut-desc', shortcut.desc || ''));
      S.add(head, icon, body);
      card.appendChild(head);
      var stepsPreview = S.h('div', 'ac-steps-preview');
      shortcut.steps.slice(0, 6).forEach(function (step) {
        var action = actionById[step.action];
        stepsPreview.appendChild(S.badge(
          (action ? action.icon + ' ' + action.zh : step.action), 'ac-badge-soft'));
      });
      if (shortcut.steps.length > 6) {
        stepsPreview.appendChild(S.badge('+' + (shortcut.steps.length - 6)));
      }
      card.appendChild(stepsPreview);
      var row = S.h('div', 'ac-btn-row');
      row.appendChild(S.btn(state.running ? '執行中…' : '▶ 執行', function () {
        runAndShow(shortcut);
      }, 'ac-btn-primary'));
      if (opts.preset) {
        row.appendChild(S.btn('＋ 加入我的捷徑', function () {
          var copy = cloneShortcut(shortcut, S.uid('shortcut'));
          state.mine.unshift(copy);
          persist(); renderSide();
          S.toast(layout.root, '⚡ 已加入：' + copy.name);
        }));
        row.appendChild(S.btn('✏️ 自訂', function () {
          state.editing = cloneShortcut(shortcut, S.uid('shortcut'));
          renderSide(); renderMain();
        }, 'ac-btn-ghost'));
      } else {
        row.appendChild(S.btn('✏️ 編輯', function () {
          state.editing = cloneShortcut(shortcut, shortcut.id);
          renderSide(); renderMain();
        }));
        row.appendChild(S.btn('📋 複製', function () {
          var copy = cloneShortcut(shortcut, S.uid('shortcut'));
          copy.name += ' 副本';
          state.mine.unshift(copy);
          persist(); renderSide(); renderMain();
        }, 'ac-btn-ghost'));
        row.appendChild(S.btn('📤 匯出', function () {
          S.download(shortcut.name + '.json', exportShortcut(shortcut), 'application/json');
        }, 'ac-btn-ghost'));
        row.appendChild(S.btn('🗑️ 刪除', function () {
          S.confirm(layout.root, '刪除捷徑', '確定刪除「' + shortcut.name + '」？', '刪除', function () {
            state.mine = state.mine.filter(function (s) { return s.id !== shortcut.id; });
            persist(); renderSide(); renderMain();
          });
        }, 'ac-btn-danger'));
      }
      card.appendChild(row);
      return card;
    }
    function renderGallery() {
      main.appendChild(S.header('捷徑藝廊', PRESETS.length + ' 個預設自動化'));
      var search = S.searchInput('搜尋預設捷徑', function (q) {
        state.query = q; draw();
      });
      main.appendChild(search);
      var catRow = S.h('div', 'ac-chip-row');
      catRow.appendChild(S.chip('全部', function () {
        state.cat = ''; renderMain();
      }, !state.cat));
      PRESET_CATS.forEach(function (cat) {
        catRow.appendChild(S.chip(cat, function () {
          state.cat = cat; renderMain();
        }, state.cat === cat));
      });
      main.appendChild(catRow);
      var box = S.h('div', 'ac-shortcut-grid');
      main.appendChild(box);
      function draw() {
        S.clear(box);
        var list = searchPresets(state.query, state.cat).slice(0, 60);
        if (!list.length) { box.appendChild(S.empty('🖼️', '找不到預設捷徑')); return; }
        list.forEach(function (preset) {
          box.appendChild(shortcutCard(preset, { preset: true }));
        });
      }
      draw();
    }
    function renderMine() {
      main.appendChild(S.header('我的捷徑', state.mine.length + ' 個',
        [S.btn('📥 匯入 JSON', showImport, 'ac-btn-ghost'),
         S.btn('＋ 新建', function () {
           state.editing = {
             id: S.uid('shortcut'), name: '我的捷徑', icon: '⚡', cat: '自訂',
             trigger: 'manual', desc: '', steps: [makeStep('notify')]
           };
           renderSide(); renderMain();
         }, 'ac-btn-primary')]));
      if (!state.mine.length) {
        main.appendChild(S.empty('⚡', '尚無捷徑', '從藝廊加入預設，或建立自己的自動化'));
        return;
      }
      var grid = S.h('div', 'ac-shortcut-grid');
      state.mine.forEach(function (shortcut) {
        grid.appendChild(shortcutCard(shortcut, {}));
      });
      main.appendChild(grid);
    }
    function showImport() {
      S.modal(layout.root, '匯入捷徑 JSON', function (body, close) {
        var textarea = S.h('textarea', 'ac-translate-input');
        textarea.rows = 8;
        textarea.placeholder = '貼上捷徑 JSON…';
        body.appendChild(textarea);
        var row = S.h('div', 'ac-btn-row');
        S.add(row, S.btn('取消', close, 'ac-btn-ghost'),
          S.btn('匯入', function () {
            var result = importShortcut(textarea.value);
            if (!result.ok) {
              S.toast(layout.root, '⚠️ ' + result.errors.join('；'));
              return;
            }
            state.mine.unshift(result.shortcut);
            persist(); close(); renderSide(); renderMain();
            S.toast(layout.root, '⚡ 已匯入：' + result.shortcut.name);
          }, 'ac-btn-primary'));
        body.appendChild(row);
      });
    }
    function renderHistory() {
      main.appendChild(S.header('執行紀錄', state.runHistory.length + ' 次',
        [S.btn('清除紀錄', function () {
           state.runHistory = []; persist(); renderSide(); renderMain();
         }, 'ac-btn-ghost')]));
      if (!state.runHistory.length) {
        main.appendChild(S.empty('🕘', '尚無執行紀錄', '執行一個捷徑後會記錄在這裡'));
        return;
      }
      state.runHistory.forEach(function (h) {
        var card = S.card('ac-history-card');
        S.add(card,
          S.h('div', 'ac-history-title', (h.ok ? '✅ ' : '⚠️ ') + h.name),
          S.h('div', 'ac-muted', S.fmtDateTime(h.ts) + ' · ' + h.steps + ' 個動作 · ' +
            h.logCount + ' 筆日誌'));
        main.appendChild(card);
      });
    }
    function renderActions() {
      main.appendChild(S.header('動作目錄', ACTIONS.length + ' 種可用動作'));
      ACTION_CATS.forEach(function (cat) {
        main.appendChild(S.sectionTitle(cat));
        var grid = S.h('div', 'ac-action-grid');
        actionsByCat[cat].forEach(function (action) {
          var cell = S.h('div', 'ac-action-cell');
          S.add(cell,
            S.h('span', 'ac-action-icon', action.icon),
            S.h('span', 'ac-action-name', action.zh),
            S.h('span', 'ac-muted', action.desc));
          grid.appendChild(cell);
        });
        main.appendChild(grid);
      });
    }
    function renderEditor() {
      var shortcut = state.editing;
      main.appendChild(S.header('編輯捷徑', shortcut.steps.length + ' 個動作',
        [S.btn('← 返回', function () {
           state.editing = null; renderSide(); renderMain();
         }, 'ac-btn-ghost'),
         S.btn('▶ 試執行', function () { runAndShow(shortcut); }),
         S.btn('💾 儲存', saveEditing, 'ac-btn-primary')]));
      var meta = S.card();
      var nameInput = S.input('捷徑名稱', shortcut.name);
      nameInput.addEventListener('input', function () { shortcut.name = nameInput.value; });
      meta.appendChild(S.field('名稱', nameInput));
      var descInput = S.input('描述（選填）', shortcut.desc || '');
      descInput.addEventListener('input', function () { shortcut.desc = descInput.value; });
      meta.appendChild(S.field('描述', descInput));
      var iconRow = S.h('div', 'ac-chip-row');
      ICONS.forEach(function (icon) {
        iconRow.appendChild(S.chip(icon, function () {
          shortcut.icon = icon; renderMain();
        }, shortcut.icon === icon));
      });
      meta.appendChild(S.field('圖示', iconRow));
      meta.appendChild(S.field('觸發方式', S.select(
        TRIGGERS.map(function (t) { return { value: t.id, label: t.icon + ' ' + t.zh }; }),
        shortcut.trigger, function (v) { shortcut.trigger = v; })));
      main.appendChild(meta);
      var stepsBox = S.h('div', 'ac-steps-editor');
      shortcut.steps.forEach(function (step, index) {
        stepsBox.appendChild(stepEditor(shortcut, step, index));
      });
      main.appendChild(stepsBox);
      var addCard = S.card();
      addCard.appendChild(S.sectionTitle('新增動作'));
      ACTION_CATS.forEach(function (cat) {
        addCard.appendChild(S.h('div', 'ac-subhead', cat));
        var row = S.h('div', 'ac-chip-row');
        actionsByCat[cat].forEach(function (action) {
          row.appendChild(S.chip(action.icon + ' ' + action.zh, function () {
            shortcut.steps.push(makeStep(action.id));
            renderMain();
          }));
        });
        addCard.appendChild(row);
      });
      main.appendChild(addCard);
      var validation = validateShortcut(shortcut);
      if (!validation.ok) {
        var warn = S.card('ac-warn-card');
        warn.appendChild(S.sectionTitle('⚠️ 需要修正'));
        validation.errors.forEach(function (e) {
          warn.appendChild(S.h('div', 'ac-tip-line', '• ' + e));
        });
        main.appendChild(warn);
      }
      if (state.lastLog.length) renderRunLog(main);
    }
    function stepEditor(shortcut, step, index) {
      var action = actionById[step.action];
      var card = S.card('ac-step-card');
      var head = S.h('div', 'ac-step-head');
      S.add(head,
        S.h('span', 'ac-step-number', String(index + 1)),
        S.h('span', 'ac-step-icon', action ? action.icon : '❓'),
        S.h('span', 'ac-step-name', action ? action.zh : step.action),
        S.h('span', 'ac-muted', action ? action.desc : ''));
      var tools = S.h('div', 'ac-step-tools');
      S.add(tools,
        S.iconBtn('↑', '上移', function () {
          if (index === 0) return;
          var tmp = shortcut.steps[index - 1];
          shortcut.steps[index - 1] = step;
          shortcut.steps[index] = tmp;
          renderMain();
        }),
        S.iconBtn('↓', '下移', function () {
          if (index >= shortcut.steps.length - 1) return;
          var tmp = shortcut.steps[index + 1];
          shortcut.steps[index + 1] = step;
          shortcut.steps[index] = tmp;
          renderMain();
        }),
        S.iconBtn('📋', '複製步驟', function () {
          shortcut.steps.splice(index + 1, 0,
            { action: step.action, params: Object.assign({}, step.params) });
          renderMain();
        }),
        S.iconBtn('✕', '刪除步驟', function () {
          shortcut.steps.splice(index, 1);
          renderMain();
        }));
      head.appendChild(tools);
      card.appendChild(head);
      if (action && action.params.length) {
        var form = S.h('div', 'ac-form-grid');
        action.params.forEach(function (param) {
          var control;
          if (param.type === 'bool') {
            control = S.select([
              { value: 'true', label: '開啟' }, { value: 'false', label: '關閉' }
            ], String(step.params[param.key]), function (v) {
              step.params[param.key] = v;
            });
          } else if (param.type === 'app') {
            control = S.select(APP_IDS.map(function (id) {
              return { value: id, label: id };
            }), step.params[param.key], function (v) {
              step.params[param.key] = v;
            });
          } else {
            control = S.input(param.label, step.params[param.key]);
            if (param.type === 'number') control.type = 'number';
            control.addEventListener('input', function () {
              step.params[param.key] = control.value;
            });
          }
          form.appendChild(S.field(param.label, control));
        });
        card.appendChild(form);
      }
      return card;
    }
    function saveEditing() {
      var shortcut = state.editing;
      var validation = validateShortcut(shortcut);
      if (!validation.ok) {
        S.toast(layout.root, '⚠️ ' + validation.errors[0]);
        renderMain();
        return;
      }
      var idx = state.mine.findIndex(function (s) { return s.id === shortcut.id; });
      if (idx >= 0) state.mine[idx] = cloneShortcut(shortcut, shortcut.id);
      else state.mine.unshift(cloneShortcut(shortcut, shortcut.id));
      state.editing = null;
      state.view = 'mine';
      persist(); renderSide(); renderMain();
      S.toast(layout.root, '💾 已儲存：' + shortcut.name);
    }
    function runAndShow(shortcut) {
      if (state.running) {
        S.toast(layout.root, '捷徑執行中，請稍候');
        return;
      }
      state.running = true;
      state.lastLog = [{ type: 'info', text: '▶ 開始執行「' + shortcut.name + '」…' }];
      renderMain();
      runShortcut(shortcut, env(), {}).then(function (result) {
        state.running = false;
        state.lastLog = result.log;
        state.lastVariables = result.variables;
        state.runHistory.unshift({
          name: shortcut.name, ok: result.ok, ts: Date.now(),
          steps: shortcut.steps.length, logCount: result.log.length
        });
        persist();
        S.ctxNotify(ctx, result.ok ? '⚡ 捷徑執行完成' : '⚠️ 捷徑執行失敗', shortcut.name);
        renderSide(); renderMain();
      });
    }
    function renderRunLog(container) {
      var card = S.card('ac-run-log');
      card.appendChild(S.sectionTitle(state.running ? '執行中…' : '執行日誌',
        S.badge(state.lastLog.length + ' 筆')));
      state.lastLog.forEach(function (entry) {
        var text = '';
        if (entry.type === 'step') text = '▸ ' + (entry.index + 1) + '. ' + entry.label;
        else if (entry.type === 'notify') text = '🔔 ' + entry.title + (entry.body ? '：' + entry.body : '');
        else if (entry.type === 'setting') text = '⚙️ 設定 ' + entry.key + ' = ' + entry.value;
        else if (entry.type === 'openApp') text = '📱 開啟 App：' + entry.app;
        else if (entry.type === 'comment') text = '💬 ' + entry.text;
        else if (entry.type === 'condition') text = '🔀 條件判斷：' + (entry.result ? '成立' : '不成立，跳過下一步');
        else if (entry.type === 'skipped') text = '⏭️ 跳過第 ' + (entry.index + 1) + ' 步';
        else if (entry.type === 'repeatStart') text = '🔁 重複 ' + entry.count + ' 次';
        else if (entry.type === 'error') text = '⚠️ ' + entry.text;
        else if (entry.type === 'info') text = entry.text;
        else if (entry.type === 'calculate') text = '🧮 ' + entry.expression + ' = ' + entry.value;
        else if (entry.type === 'coin') text = '🪙 硬幣：' + entry.result;
        else if (entry.type === 'dice') text = '🎲 骰子：' + entry.result;
        else if (entry.type === 'translate') text = '🌐 ' + entry.source + ' → ' + entry.result;
        else text = '• ' + entry.type + (entry.text ? '：' + entry.text : '');
        card.appendChild(S.h('div', 'ac-log-line' +
          (entry.type === 'error' ? ' ac-log-error' : ''), text));
      });
      var varKeys = Object.keys(state.lastVariables);
      if (varKeys.length) {
        card.appendChild(S.h('div', 'ac-subhead', '變數'));
        varKeys.forEach(function (key) {
          card.appendChild(S.kv(key, String(state.lastVariables[key])));
        });
      }
      container.appendChild(card);
    }
    renderSide();
    renderMain();
    return { destroy: function () { persist(); } };
  }
  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({
      id: 'shortcuts', name: '捷徑', icon: '⚡', category: 'Utilities',
      open: function (el, ctx) { return openShortcuts(el, ctx); }
    });
  }
})();

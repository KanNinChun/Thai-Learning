# 泰語單字與會話學習工坊（Thai Learning Workshop）專案完整技術與維護文件

本文件根據目前專案的實際程式碼（`index.html`、`thai-data.js`、`app.js`）完整盤點與編寫，涵蓋**專案定位與檔案架構**、**四大核心分頁與功能細節**、**底層演算法與技術實作原理**、**DOM 與儲存狀態設計**，以及**日後自行擴充單字、句型、對話、俚語與詞典的完整操作指南**。

---

## 一、 專案檔案架構與職責分工

本專案採用純前端、零建置工具（No-Build）的輕量化架構，將**頁面骨架與樣式**、**學習與詞典資料庫**、**核心互動與渲染邏輯**分離，直接透過瀏覽器開啟 `index.html` 即可完整運作（建議搭配本地 HTTP 伺服器以確保 `window.open` 與語音／音訊播放正常）：

| 檔案名稱 | 職責說明 | 關鍵內容與技術 |
| :--- | :--- | :--- |
| **`index.html`** | 頁面骨架、版面配置、深淺色樣式掛鉤與 UI 元件容器 | 載入 Tailwind CSS CDN（啟用 `darkMode: 'class'`）、在 `<head>` 早期同步深淺色主題避免閃爍與位移、定義 Sticky 頁首、四大導覽分頁（`vocab`、`sentences`、`dialogues`、`slang`）、五聲調參考區塊（`#toneDrawer`）、搜尋與收藏／隱藏中文控制列、預留高度的分類列（`min-h-[42px]`）與主內容區（`min-h-screen`）、Toast 提示元件（`#toast`），並依序引入 `thai-data.js` 與 `app.js`。 |
| **`thai-data.js`** | 學習資料庫、分類映射與泰語詞典模組 | 採用嚴格模式（`'use strict'`）與 IIFE 封裝，將資料掛載至 `window.THAI_WORKSHOP_DATA`。包含 `CHANGELOG_ENTRIES`、**20 個主分類（含「全部」）**、`REFINED_CATEGORY_BY_TH`、`SUBCATEGORY_BY_TH`、`TONE_GUIDE`、`MASSAGE_VOCAB`、`BODY_PARTS_VOCAB`、`CONNECTOR_VOCAB`、`BASE_VOCAB_BY_CATEGORY`、`EXTRA_VOCAB_BY_CATEGORY`、`EXTRA_PRACTICAL_SENTENCES`、`PRACTICAL_SENTENCES`、`SITUATIONAL_DIALOGUES`、`SLANG_ENTRIES` 與 `THAI_DICTIONARY`。 |
| **`app.js`** | 核心業務邏輯、排序與分詞引擎、快取與索引層、語音引擎與動態渲染引擎 | 採用嚴格模式（`'use strict'`）與 IIFE 封裝，讀取 `window.THAI_WORKSHOP_DATA`。實作單字整合去重與多維度排序、分類計數與分組預先索引、帶記憶體快取的最長優先匹配逐詞拆解（`segmentThaiText`）、雙層備援語音系統（`audioController`）、`localStorage` 狀態管理、四大分頁渲染，以及延後排程的待補詞段偵測器與深色報告視窗。 |

---

## 二、 核心功能總覽

### 1. 四大學習分頁與分批載入機制
為避免大量卡片一次渲染造成頁面過長與捲動疲勞，各分頁皆實作了「分批載入（Load More）」與「全部顯示」機制：

* **單字卡分頁（`vocab` / `#panel-vocab`，預設每批 `PAGE_SIZE = 12` 張）**
  * **主分類篩選（`CATEGORIES`）**：包含 `全部`、`日常寒暄`、`數字時間`、`餐飲美食`、`飲料飲品`、`口味與忌口`、`餐具與用餐`、`交通旅遊`、`問路與乘車`、`購物議價`、`付款與找零`、`感情社交`、`情緒狀態`、`按摩用語`、`身體部位`、`工作生活`、`高頻動詞`、`常用形容詞`、`連接詞`、`常用否定`。
  * **雙層「細分面向」篩選（`SUBCATEGORY_BY_TH`）**：點選任一主分類（非「全部」）時，動態展開第二層「細分面向」標籤列（`#subCategoryRow` / `#subCategoryBar`），並即時統計該面向下的卡片數量（例如在 `餐飲美食` 下細分為 `食物名字 -> 肉類`、`食物名字 -> 蛋類`、`食物名字 -> 麵條`、`食物名字 -> 水果`、`街頭小吃與烤串`、`單點飯麵與湯品`、`餐廳點餐與甜點`；在 `常用否定` 下細分為 `拒絕與有無`、`理解與狀態`、`購物餐飲感受`）。
  * **單字卡片資訊結構**：每張卡片包含主分類徽章、細分面向徽章、單字朗讀按鈕（`🔊`）、星號收藏按鈕（`★` / `☆`）、泰文大字、羅馬拼音、中文釋義，以及獨立的「例句區塊」與「逐詞拆解小卡」。
* **實用句型分頁（`sentences` / `#panel-sentences`，預設每批 `SENTENCE_PAGE_SIZE = 10` 句）**
  * 依場景主題篩選（`點餐飲食`、`日常交流`、`購物議價`、`交通旅遊`），收錄實地高頻句子（包含 `PRACTICAL_SENTENCES` 與 `EXTRA_PRACTICAL_SENTENCES`，例如要 Line/IG、調整甜辣度、試吃／試聞／試用、問站點下車、掃碼付款等），支援整句朗讀、收藏與逐詞拆解。
* **情景對話分頁（`dialogues` / `#panel-dialogues`，預設每批 `DIALOGUE_PAGE_SIZE = 2` 篇）**
  * 模擬真實多輪對話（如夜市點餐調整辣度、詢問路線與確認在哪站下車、超商買水與掃碼結帳），每句話清楚標示說話角色（如 `A（顧客）`、`B（老闆）`），支援逐句朗讀、單句收藏與逐詞拆解。
* **俚語髒話分頁（`slang` / `#panel-slang`，預設每批 `SLANG_PAGE_SIZE = 6` 則）**
  * 依冒犯與語氣程度分為三級（以不同顏色徽章區隔）：
    1. `日常俚語`（翡翠綠徽章，如 `ชิลๆ`、`ปังมาก`、`งงมาก`、`โคตร`）
    2. `輕度粗口`（琥珀色徽章，如 `บ้าเอ๊ย`、`เวรแล้ว`、`เหี้ยไรเนี่ย`、`เชี่ยเอ๊ย`、`ซวยชิบหาย`）
    3. `中高度粗口`（玫瑰紅徽章，如 `ไอ้เหี้ย`、`สัส`、`ควาย`、`ไอ้ควาย`、`เย็ด`、`เย็ดแม่`、`ห่า`、`ชิบหาย`、`ตอแหล`）
  * 每則除拼音與中文外，額外提供「字面／由來」與「使用提醒」，幫助學習者聽懂本地口語並避開社交風險。

### 2. 全域學習輔助工具列
* **即時跨欄位關鍵字搜尋（`#searchInput`）**：同時比對分類、細分面向、泰文、羅馬拼音、中文釋義與例句／對話／俚語內容；輸入時搭配 90ms 防抖（Debounce）機制重算分頁結果並重置分批計數，避免連續打字造成主執行緒阻塞。
* **只看收藏模式（`#favoritesOnlyBtn`）**：徽章（`#favoritesCountBadge` / `#favoritesCount`）即時顯示已收藏總數，開啟後僅篩選已加入星號的單字、句型、對話句子與俚語。
* **隱藏中文練習模式（`#hideChineseBtn`）**：切換 `body.hide-chinese`，將所有 `.cn-text` 元素的 `opacity` 設為 `0`；**滑鼠游標懸停（`:hover`）於該行中文時會暫時浮現（`opacity: 1`）**，適合自我測驗聽力與泰文閱讀能力。
* **雙段語速切換（`#rateToggle`）**：可一鍵在「正常語速（`0.92x`）」與「慢速朗讀（`0.68x`）」之間切換。
* **泰語五聲調速查抽屜（`#toneGuideBtn` / `#toneDrawer`）**：可隨時展開／收合，列出泰語五聲調（中平調、低音調、降音調、高音調、揚音調）的符號規則、音高描述與可點擊試聽的代表單字（`มา`、`ใหม่`、`ม้า`、`โต๊ะ`、`หมา`）。
* **深色／淺色主題切換（`#themeToggle`）**：預設為深色模式（`dark`），可隨時切換並保存偏好。
* **待補詞段自動偵測與深色報告視窗（`#openMissingReportBtn`）**：在 `app.js` 初始化與每次渲染分頁時透過 `requestAnimationFrame` 排程呼叫 `syncMissingDetectorButtonVisibility()`（避免阻塞分頁切換當下的繪製），將按鈕掛載至頁首工具列（若曾誤置於 `#categoryBar` 內會自動移出）。當 `collectMissingSegments().length > 0` 時顯示 `待補詞段 (N)` 按鈕（為 `0` 時自動隱藏）；點擊後會透過 `window.open` 開啟深色模式獨立視窗，提供「一、待補詞段清單」與「二、詞典補字模板（`MISSING_DICTIONARY_ENTRIES`）」及雙一鍵複製按鈕。

---

## 三、 關鍵技術與底層演算法實作原理

### 1. 資料整合、自動歸類與去重管線（`buildAllVocabCards`）
在 `thai-data.js` 中，會先將 `EXTRA_VOCAB_BY_CATEGORY` 合併進 `BASE_VOCAB_BY_CATEGORY`；隨後 `app.js` 啟動時會讀取 `window.THAI_WORKSHOP_DATA` 與可選掛載的 `window.EXTENDED_VOCAB_SEEDS` 建立 `VOCAB_CARDS`，並同步建立分類計數索引（`CATEGORY_COUNTS`）與分類卡片分組索引（`VOCAB_BY_CATEGORY`）：
1. **雙重去重機制**：
   * 使用 `seenTh`（`Set`）確保相同的泰文單字（`cleanTh`）不會重複建立卡片。
   * 使用 `seenRomCn`（`Set`）比對 `羅馬拼音||正規化中文`（經 `normalizeMeaningKey` 去除 `（日常延伸）`、前後空白與轉小寫）組合鍵，防止同義同音詞重複出現。
2. **分類精準重映射（`REFINED_CATEGORY_BY_TH`）**：
   * 將原本放在大分類中的特定詞彙，自動重新分配至更細緻的主分類（如 `飲料飲品`、`口味與忌口`、`餐具與用餐`、`問路與乘車`、`付款與找零`、`常用否定`、`情緒狀態`）。
3. **子分類自動推導（`getCardSubCategory`）**：
   * 優先查詢 `SUBCATEGORY_BY_TH` 對照表；若未手動指定，則針對 `數字時間` 依數值排序權重分為 `1～10 基礎數字`、`位數與大數字`、`日期與時間單位`，針對 `情緒狀態` 自動區分為 `正向與鼓勵` 與 `疲憊／壓力／情緒起伏`，其餘預設為 `一般常用`。

### 2. 多維度群組與程度排序引擎（`getAttributeSortKey` & `getNumberSortRank`）
為了讓學習者背單字時具備邏輯連貫性，系統為每一張單字卡計算 `{ groupRank, itemRank }`：
* **數字專屬排序（`getNumberSortRank`）**：確保 `หนึ่ง`（1）到 `สิบ`（10）、`ยี่สิบ`（20）、`ร้อย`（百）、`พัน`（千）、`หมื่น`（萬）、`แสน`（十萬）、`ล้าน`（百萬）、`ศูนย์`（零）依數值大小排列，其餘數字與時間單位則排在其後。
* **語意屬性群組（`getAttributeSortKey`）**：涵蓋辣度（`groupRank: 10`）、甜度（`groupRank: 20`）、鹹淡（`groupRank: 30`）、忌口不加料（`groupRank: 40`）、蛋類料理（`groupRank: 50`）、肉類與海鮮（`groupRank: 60`）、麵條種類（`groupRank: 70`）、單點飯麵與湯品（`groupRank: 80`）、街頭小吃與烤串（`groupRank: 90`）、水果（`groupRank: 100`）、水溫與冰塊（`groupRank: 110`）、茶類／咖啡／氣泡酒精／果汁冰沙／奶類飲品（`groupRank: 120～160`）、餐具（`groupRank: 170`）、方向與站點搭車（`groupRank: 180～190`）、價格議價／付款裝袋／看款試穿（`groupRank: 200～220`）、快慢多寡對比（`groupRank: 230`）、按摩力道與按摩類型（`groupRank: 240～250`）、身體部位（`groupRank: 260`）、連接詞（`groupRank: 270`）、常用否定（`groupRank: 280`），以及字面屬性兜底（`groupRank: 300`）與其餘詞彙（`groupRank: 900`）。

### 3. 最長優先匹配逐詞拆解演算法與快取層（`segmentThaiText`）
泰文書寫時詞與詞之間通常不留空格，本專案透過以下流程與記憶體快取（`segmentCache`、`breakdownHtmlCache`）將整句拆解為可點擊的詞段小卡：
1. **標點與空白預切分**：利用正則表達式 `/(\s+|[·、，。！？：；「」『』（）()\[\]"'.,!?:/\\-]+)/` 先將句子切分，保留含泰文字元（`[\u0E00-\u0E7F]`）的區塊，並將非泰文詞彙標記為 `cn: '外來詞／標記'`。
2. **詞典長度降序快取（Greedy Longest-Match）**：透過 `getSortedDictKeys()` 將 `THAI_DICTIONARY` 的鍵值依字串長度由長到短排序並快取於 `cachedSortedDictKeys`，避免每次拆詞重複排序整份詞典。
3. **滑動游標與前導母音防斷裂處理**：從索引 `idx = 0` 開始掃描泰文字串，優先比對最長的已知詞組；若匹配後緊接著單獨的前導母音（`เ`、`แ`、`โ`、`ใ`、`ไ`）且 `THAI_DICTIONARY[key + nextChar]` 存在，則優先合併匹配；若當前位置無任何詞典鍵值符合，則將字元累積至 `unknownBuffer`，並在 `flushUnknown()` 時若尾端帶有前導母音則回退索引留給下一詞節，若查無詞典則標記為 `cn: '待補詞義'`，供 `collectMissingSegments()` 彙整；拆解與渲染結果皆寫入 `Map` 快取以加速二次切換。

### 4. 雙層備援泰語語音引擎（`audioController`）
`audioController.speak()` 設計了兩層發音機制與逾時保護：
1. **第一層（原生 Web Speech API）**：偵測 `window.speechSynthesis.getVoices()` 中 `lang` 以 `th` 開頭或名稱含 `thai` 的語音引擎，套用當前語速（`0.68` 或 `0.92`）發音，並設定 `2600ms` 守衛計時器（`guardTimer`）防止部分環境卡住無聲。
2. **第二層（HTML5 Audio TTS 備援）**：若找不到泰語系統語音、拋出例外或 `speechSynthesis` 發生錯誤／逾時，自動改用 `new Audio()` 請求 `https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=...` 播放泰語發音，並在失敗或受阻時透過 `showToast()` 提示。
3. **互動防重疊控制**：點擊同一個正在朗讀的按鈕（`.is-speaking`）會立即 `stop()`；點擊另一個按鈕則會先停止前一段語音再播放新內容。

### 5. 瀏覽器本地儲存狀態（`STORAGE_KEYS` & `safeStorage`）
透過 `try / catch` 包裝 `window.localStorage`，在無痕模式或受限環境下也能安全降級而不拋出例外。儲存鍵值如下：

| Key 常數名稱 | 實際 `localStorage` 鍵名 | 儲存內容與預設值 |
| :--- | :--- | :--- |
| `theme` | `thai_workshop_theme_v1` | `'dark'`（預設）或 `'light'` |
| `tab` | `thai_workshop_tab_v1` | `'vocab'`（預設）、`'sentences'`、`'dialogues'`、`'slang'` |
| `favorites` | `thai_workshop_favorites_v1` | JSON 陣列字串，記錄所有已收藏項目的 `id`（如 `["vocab-1", "sen-5", "dlg-1-line-0"]`） |
| `hideCn` | `thai_workshop_hide_cn_v1` | `'1'`（開啟隱藏中文）或 `'0'`（關閉） |
| `slowRate` | `thai_workshop_slow_rate_v1` | `'1'`（慢速 `0.68x`）或 `'0'`（正常 `0.92x`） |
| `category` | `thai_workshop_category_v1` | 目前選取的單字主分類名稱（預設 `'全部'`） |
| `subCategory` | `thai_workshop_sub_category_v1` | 目前選取的細分面向名稱（預設 `'全部'`） |
| `sentenceTopic` | `thai_workshop_sentence_topic_v1` | 實用句型分頁選取的主題（預設 `'全部'`） |
| `slangSeverity` | `thai_workshop_slang_severity_v1` | 俚語髒話分頁選取的分級（預設 `'全部'`） |

---

## 四、 後期自行維護與擴充操作指南

目前專案將學習資料與詞典集中於 `thai-data.js`（掛載至 `window.THAI_WORKSHOP_DATA`），核心互動與渲染邏輯位於 `app.js`，頁面結構位於 `index.html`。日後擴充內容主要編輯 `thai-data.js`（若需調整排序群組或分詞／渲染行為則編輯 `app.js`）。

### 1. 新增單字卡（Vocab Cards）
前往 `thai-data.js` 中對應分類的陣列（例如 `BASE_VOCAB_BY_CATEGORY['餐飲美食']`、`BASE_VOCAB_BY_CATEGORY['常用否定']`、`MASSAGE_VOCAB`、`BODY_PARTS_VOCAB`、`CONNECTOR_VOCAB` 或 `EXTRA_VOCAB_BY_CATEGORY`），依以下格式加入物件：

```javascript
{
  th: '泰文單字',
  rom: 'luo-ma-pin-yin',
  cn: '中文意思',
  exTh: '包含該單字的泰文例句',
  exRom: '例句羅馬拼音',
  exCn: '例句中文翻譯'
}
```

> **最佳實踐建議**：
> 1. **指定細分面向**：在 `thai-data.js` 的 `SUBCATEGORY_BY_TH` 物件中新增 `'泰文單字': '你的細分面向名稱'`，並視需要將該子分類名稱加入 `app.js` 中 `getSubCategoryOptionsForCurrentCategory()` 的 `preferredOrder` 陣列以控制顯示順序。
> 2. **指定排序位置**：若該詞屬於特定屬性群組（如蛋類、肉類、麵條、水果、連接詞、常用否定、按摩項目等），前往 `app.js` 的 `getAttributeSortKey()` 內對應的 `*Order` 對照表補上順序編號。
> 3. **檢查詞典拆解**：儲存後重新整理網頁，若頁首右上角出現 `待補詞段 (N)` 按鈕，代表單字或例句中有尚未收錄於 `THAI_DICTIONARY` 的新詞段。

### 2. 新增「細分面向」或「全新主分類」
* **在既有主分類下新增細分面向**：
  * 在 `thai-data.js` 的 `SUBCATEGORY_BY_TH` 中將目標單字對應到新的子分類名稱即可（例如 `'ชานมเผือก': '茶類與奶茶'`），畫面上的「細分面向」列會自動生成新按鈕並計算筆數。
* **新增全新的主分類**：
  1. 在 `thai-data.js` 的 `CATEGORIES` 陣列中加入新分類名稱（建議加在 `'全部'` 之後）。
  2. 在 `thai-data.js` 的 `BASE_VOCAB_BY_CATEGORY` 物件中新增同名的鍵值與單字陣列（或透過獨立陣列展開 `...NEW_VOCAB`）。
  3. （選填）若有從其他分類搬移過來的單字，在 `REFINED_CATEGORY_BY_TH` 中將其指向新分類名稱。

### 3. 新增實用句型（`PRACTICAL_SENTENCES` / `EXTRA_PRACTICAL_SENTENCES`）
在 `thai-data.js` 的 `EXTRA_PRACTICAL_SENTENCES` 或 `PRACTICAL_SENTENCES` 陣列中加入一筆物件，確保 `id` 不重複：

```javascript
{
  id: 'sen-ext-19',
  topic: '點餐飲食', // 可填：點餐飲食、日常交流、購物議價、交通旅遊，或自訂新主題
  th: 'ขอแยกน้ำแข็งนะครับ',
  rom: 'khǎw yâek náam-khǎeng ná khráp',
  cn: '請幫我把冰塊分開裝喔。'
}
```

### 4. 新增情景對話（`SITUATIONAL_DIALOGUES`）
在 `thai-data.js` 的 `SITUATIONAL_DIALOGUES` 陣列中加入一篇對話物件，`lines` 陣列可包含任意輪數的對話：

```javascript
{
  id: 'dlg-8',
  title: '泰式按摩溝通力道',
  scene: '曼谷按摩店 · 開始按摩與調整手勁',
  lines: [
    {
      speaker: 'A（顧客）',
      th: 'ขอนวดบ่าไหล่เน้นๆ หน่อยครับ',
      rom: 'khǎw nûat bàa lǎi nén-nén nòi khráp',
      cn: '請幫我加強按一下肩頸。'
    },
    {
      speaker: 'B（按摩師）',
      th: 'ได้เลยค่ะ น้ำหนักมือประมาณนี้โอเคไหมคะ',
      rom: 'dâi loei khâ · nám-nàk muue prà-maan née oo-khee mǎi khá',
      cn: '沒問題，這樣的力道還可以嗎？'
    }
  ]
}
```

### 5. 新增俚語或口語解析（`SLANG_ENTRIES`）
在 `thai-data.js` 的 `SLANG_ENTRIES` 陣列中加入物件，`severity` 建議使用 `'日常俚語'`、`'輕度粗口'` 或 `'中高度粗口'` 以套用對應的視覺警示徽章：

```javascript
{
  id: 'slang-19',
  severity: '日常俚語',
  th: 'ฟินมาก',
  rom: 'fin mâak',
  cn: '超享受、超滿足、爽翻了',
  literal: '源自英文 finale（高潮／滿足感）',
  usage: '常用來形容吃到美食、做完按摩或追星追劇時心情極度滿足。',
  exTh: 'ได้นวดไทยแล้วฟินมากเลย',
  exRom: 'dâi nûat thai láew fin mâak loei',
  exCn: '按完泰式按摩真的超享受的啦。'
}
```

### 6. 補齊 `THAI_DICTIONARY` 詞典詞段（消除待補詞段）
1. 重新整理網頁，觀察頁首右上角是否出現 **`待補詞段 (N)`** 按鈕。
2. 點擊該按鈕開啟深色模式報告視窗，在「二、詞典補字模板」區塊點擊 **「一鍵複製全部」**。
3. 填入每個詞段的羅馬拼音（`rom`）與繁體中文釋義（`cn`），貼入 `thai-data.js` 的 `THAI_DICTIONARY` 物件中：
   ```javascript
   'ฟิน': { rom: 'fin', cn: '享受、滿足（俚語）' },
   ```
4. 儲存並重新整理頁面，當 `待補詞段 (0)` 達成時，該按鈕會自動隱藏，代表全站所有泰文例句、對話與俚語皆已具備完整逐詞拆解與拼音釋義覆蓋率。

---

## 五、 專案版本演進摘要（CHANGELOG）

* **2026-11-24**：
  * 清除重複的單字與句型，補充日常聽說與旅遊溝通詞彙、句型及第 7 篇超商結帳對話。
  * 細分單字主分類，新增「飲料飲品」、「口味與忌口」、「問路與乘車」、「付款與找零」。
  * 補充常見餐具名稱（湯匙、叉子、筷子、吸管、碗、盤）、少甜／不甜與少辣點餐詞彙。
* **2026-11-25**：
  * 新增「連接詞」主分類、5 大連接詞細分面向（並列遞進、轉折對比、因果推論、條件假設、時間與選擇）、23 張常用連接詞單字卡與完整詞典詞段。
* **2026-11-26**：
  * 新增「常用否定（ไม่...）」主分類、3 大細分面向（拒絕與有無、理解與狀態、購物餐飲感受）、28 組常用ไม่詞語與例句，並補齊對應詞典詞段。
  * 拆分資料層（`thai-data.js`）與應用邏輯層（`app.js`），透過 `window.THAI_WORKSHOP_DATA` 整合資料與動態排序、分詞與詞典查詢。
  * **前端渲染與載入效能最佳化（INP / CLS）**：快取詞典長度排序與逐詞拆解結果、預先建立分類計數索引、以 `requestAnimationFrame` 延後執行待補詞段偵測並加入搜尋 90ms 防抖；同時在 `<head>` 提前同步深淺色主題並為分類列與主區塊預留最小高度，大幅降低版面位移（CLS）。
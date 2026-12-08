# 泰語單字與會話學習工坊（Thai Learning Workshop）

> 最後更新：2026-12-08  
> **線上試用（Live Demo）：** <https://learnthai.ccwu.cc/>  
> 純前端泰語學習專案：主程式是單頁式學習工坊，另附 12 單元 0 基礎課程。所有資料、UI、驗證工具都在這個資料夾內，不需要後端、不需要 npm、不需要 bundler 就能執行。

---

## 目錄

1. [專案簡介](#1-專案簡介)
2. [快速開始](#2-快速開始)
3. [目前規模與分類](#3-目前規模與分類)
4. [功能介紹](#4-功能介紹)
5. [專案結構](#5-專案結構)
6. [架構與資料流](#6-架構與資料流)
7. [資料模型與 ID 規則](#7-資料模型與-id-規則)
8. [自己動手修改](#8-自己動手修改)
9. [樣式與 Tailwind](#9-樣式與-tailwind)
10. [PWA 與離線快取](#10-pwa-與離線快取)
11. [驗證與測試](#11-驗證與測試)
12. [版本與快取規則](#12-版本與快取規則)
13. [localStorage 狀態](#13-localstorage-狀態)
14. [疑難排解](#14-疑難排解)
15. [已知限制](#15-已知限制)
16. [近期變更](#16-近期變更)
17. [文件維護與 AI agent](#17-文件維護與-ai-agent)

---

## 1. 專案簡介

這是一個以「本地人日常高頻用法」為核心的泰語學習工具，內容以繁體中文解釋，泰文旁附羅馬拼音。設計目標是：

- **線上試用**：<https://learnthai.ccwu.cc/> 可直接開啟，體驗主程式與 12 單元課程。
- **打開就能學**：主程式提供單字卡、實用句型、情景對話、俚語與歌詞。
- **從 0 開始**：`course.html` 提供 12 單元課程、發音、核心詞、句型、對話、測驗與複習附錄。
- **資料與 UI 分離**：資料放在 `thai-*.js`，畫面邏輯放在 `js/` 模組，`app.js` 只負責入口。
- **本機優先**：收藏、進度、主題、篩選狀態都存在瀏覽器；沒有帳號、沒有後端。
- **可離線**：以 `start.bat` 啟動後可安裝為 PWA，第一次載入後可離線閱讀已快取內容。
- **可驗證**：資料驗證、互動 E2E、無障礙、PWA 預快取與視覺回歸都有命令可跑。

### 技術基底

| 項目 | 說明 |
| :--- | :--- |
| 前端 | 原生 HTML／CSS／JavaScript（ES Modules） |
| 樣式 | Tailwind CSS v3 編譯版 `assets/tailwind.css`（不使用 CDN） |
| 伺服器 | `tools/serve.ps1` 內建靜態 HTTP 伺服器；`start.bat` 一鍵啟動 |
| 測試 | PowerShell + 無頭 Chrome；無 npm、無測試框架 |
| PWA | `manifest.webmanifest` + `sw.js` + `js/pwa-register.js` |
| 資料 | 七個 `thai-*.js` 資料模組，由 `thai-data.js` 組裝 |

---

## 2. 快速開始

### 2.1 需求

- 任何支援 ES Modules 的現代瀏覽器（Chrome／Edge／Safari／Firefox）。
- Windows PowerShell 5.1（執行 `start.bat` 與驗證腳本）。
- Chrome（執行無頭驗證與視覺回歸；預設路徑 `C:\Program Files\Google\Chrome\Application\chrome.exe`）。
- **不需要** Node.js、npm、bundler 或後端。
- 第一次重新編譯 Tailwind CSS 時需要網路下載 standalone CLI；平常執行不需要。

### 2.2 啟動

最簡單的方式：

1. 雙擊專案根目錄的 **`start.bat`**。
2. 它會呼叫 `tools/serve.ps1`，啟動 `http://127.0.0.1:5500` 並自動開啟瀏覽器。
3. 若 5500 被占用，會自動嘗試 5501–5510。

也可以手動啟動：

```powershell
powershell -ExecutionPolicy Bypass -File "tools\serve.ps1"
```

或用 VS Code Live Server 服務專案根目錄。

### 2.3 常用網址

| 頁面 | 網址 |
| :--- | :--- |
| 主程式 | `http://127.0.0.1:5500/index.html` |
| 新手課程 | `http://127.0.0.1:5500/course.html?v=22` |
| 口語實戰（課程附錄 B） | `http://127.0.0.1:5500/course.html?v=22#colloquial-resource` |
| 更新記錄 | `http://127.0.0.1:5500/updates.html` |
| 資料驗證 | `http://127.0.0.1:5500/tools/validate.html` |
| 無障礙檢查 | `http://127.0.0.1:5500/tools/a11y-check.html` |
| PWA runtime 檢查 | `http://127.0.0.1:5500/tools/pwa-check.html` |
| 課程共用覆蓋診斷 | `http://127.0.0.1:5500/tools/course-sharing-check.html` |

### 2.4 為什麼不能直接雙擊 `index.html`？

本專案使用 ES Modules，瀏覽器基於安全限制不允許 `file://` 載入模組。直接開啟 `index.html` 時，`js/file-protocol-guard.js` 會顯示提示，請改用 `start.bat` 或任何靜態 HTTP 伺服器。

### 2.5 安裝為 PWA／離線使用

1. 用 `start.bat` 啟動並開啟主程式。
2. 第一次載入後，Service Worker 會預快取 app shell、模組、CSS 與圖示。
3. 在支援的瀏覽器選擇「安裝應用程式」或「加到主畫面」。
4. 之後即使離線，仍可開啟 index／course 與已快取內容。
5. 若要看快取是否建立，可用真實瀏覽器開 `tools/pwa-check.html`，應顯示 `OK pwa cache`。

> 注意：離線 TTS 仍需要裝置有泰語語音；沒有泰語語音時，線上會使用 Google Translate TTS 備援，離線則無法朗讀。

### 2.6 更新後看不到新版？

- 按 `Ctrl + F5`（Mac：`Cmd + Shift + R`）強制重新整理。
- DevTools → Network 勾選 Disable cache。
- `tools/serve.ps1` 會送 `Cache-Control: no-store`；ES Module 子檔沒有逐一加 `?v=`，用 Live Server 時務必停用快取。
- 若使用 PWA，修改任何預快取檔案後要把 `sw.js` 的 `CACHE_NAME` 升版，否則可能拿到舊快取。
- 確認主程式版本：`index.html` 的 `app.js?v=46`、課程連結 `course.html?v=22`、CSS `assets/tailwind.css?v=9`。

---

## 3. 目前規模與分類

### 3.1 資料統計

| 內容 | 數量 | 說明 |
| :--- | ---: | :--- |
| 單字卡 | 961 張 | 40 個主分類（含「全部」）、零重複 |
| 詞典詞段 | 1,626 個 | `THAI_DICTIONARY`，待補詞段 0（含口語資源與歌詞補充詞） |
| 實用句型 | 265 句 | 13 個主題，含情侶細分 |
| 情景對話 | 25 篇 | 每篇 4–6 輪 |
| 俚語／粗口 | 45 則 | 俚語 25、粗口 20 |
| 歌曲歌詞 | 3 首 / 152 行 | 〈ดอกไม้ที่รอฝน (spring)〉、〈ยิ้มอันตราย (Dangerous Smile)〉、〈หากฉันเป็นนก (Bird Hymns)〉 |
| 新手課程 | 12 單元 | 0 基礎到日常交流 |
| 課程核心詞 | 60 個 | 由 `js/course-data.js` 產生 |
| 救命句型 | 30 句 | 由 `js/course-data.js` 產生 |
| 課程 TTS | 300+（目前 313） | 詞表、句型、測驗與附錄 |
| 課程口語實戰（附錄 B） | 23 分類 / 214 列 | 由 `js/colloquial-data.js` 讀取；已自動略過 94 筆重複 |
| PWA 預快取 | 38 個檔案 | 由 `sw.js` 定義 |

### 3.2 單字分類群組

| 群組 | 分類 |
| :--- | :--- |
| 常用 | 日常寒暄、數字時間、高頻功能詞、高頻動詞、常用形容詞、常用否定、連接詞、量詞與單位 |
| 飲食購物 | 餐飲美食、飲料飲品、口味與忌口、購物議價、食材與調味 |
| 生活日常 | 生活雜事、星期與季節、顏色、家庭稱謂、國家與國籍、個人資料、健康與醫療、數位生活、金融金錢、天氣、自然與動物、家居用品、語言 |
| 出行 | 交通旅遊、問路與乘車、緊急求助 |
| 人際 | 感情社交、情緒狀態、情侶用語、按摩用語、身體部位 |
| 工作 | 工作生活、職業 |
| 口語實戰 | 口語語氣與稱呼、口語生活與社交、口語高頻與流行 |
| 全部 | 所有分類 |

### 3.3 句型主題

| 主題 | 數量 |
| :--- | ---: |
| 情侶互動 | 54 |
| 日常交流 | 41 |
| 點餐飲食 | 25 |
| 購物議價 | 20 |
| 交通旅遊 | 11 |
| 工作職場 | 4 |
| 銀行金錢 | 4 |
| 醫療健康 | 4 |
| 手機網路 | 4 |
| 飯店住宿 | 4 |
| 機場交通 | 4 |
| 緊急求助 | 4 |

---

## 4. 功能介紹

### 4.1 主程式：五大分頁

#### 單字卡（`#panel-vocab`）

- **三層篩選**：分類群組 → 主分類 → 細分面向。
- **口語實戰群組**：語氣與稱呼、生活與社交、高頻與流行 3 個分類，共 198 張口語詞卡；原本 7 個分類已合併。
- **搜尋**：支援泰文、羅馬拼音、中文與例句；輸入後 90ms debounce。
- **收藏**：只存在瀏覽器，可只看收藏；單字卡 id 為穩定 `vocab-<hash>`（由泰文生成），舊 `vocab-N` 收藏會自動遷移。
- **隱藏中文**：滑鼠移入或觸控按住可暫時顯示中文。
- **慢速語音**：TTS 語速切換，設定會記住。
- **語尾切換**：男 `ครับ/ผม`、女 `ค่ะ/ฉัน`；套用到單字例句與句型。
- **自我介紹產生器**：選名字、國家、興趣、喜歡的食物，產生 6 句（名字、來自哪裡、哪國人、喜歡什麼、喜歡吃什麼、很高興認識你），每句含泰文、拼音、中文與朗讀。
- **逐詞拆解**：以 `THAI_DICTIONARY` 做最長匹配，點擊小卡可朗讀。
- **待補詞段報告**：若字典有缺，會顯示按鈕並列出詞段與來源；正常狀態應為 0。
- **分批載入**：第一次 12 張，「再顯示」每次 +50；可全部顯示。
- **聲調指南**：頁首按鈕開啟，內容來自 `TONE_GUIDE`。

#### 實用句型（`#panel-sentences`）

- 265 句，依主題與細分面向篩選。
- 情侶互動另有細分：讚美外貌、晚安好夢、關心照顧、親親撒嬌、溝通磨合、約會互動、甜言蜜語。
- 每句含泰文、拼音、中文、整句朗讀、收藏、逐詞拆解。
- 語尾切換會套用到句型。
- 每批 10 句。

#### 情景對話（`#panel-dialogues`）

- 25 篇，每篇 4–6 輪，角色清楚標示。
- 預設收合，只顯示標題、場景、句數；點標題展開。
- 每句含泰文、拼音、中文、朗讀、收藏、拆詞。
- 展開底部有「收合對話」，收合後捲回標題。
- 每批 2 篇，可全部顯示。

#### 俚語髒話（`#panel-slang`）

- 45 則，只分「俚語」25 與「粗口」20。
- 每則含泰文、拼音、中文、字面／由來、使用提醒、真實例句（泰文／拼音／中文）。
- 粗口明確標示可能冒犯，僅供聽懂與理解，不鼓勵對人使用。
- 每批 6 則。

#### 歌曲歌詞（`#panel-lyrics`）

- 目前 3 首、152 行；預設收合，點曲名展開。
- 逐句朗讀、收藏、逐詞拆解。
- 底部有「收合歌詞」並捲回曲名。
- 重複副歌保留，符合實際歌曲結構。
- 每批 8 行。

### 4.2 共用工具與設定

| 功能 | 行為 |
| :--- | :--- |
| 深／淺色 | 主程式預設深色；設定存在 localStorage |
| 搜尋 | 泰文／拼音／中文；90ms debounce |
| 收藏 | 依 id 儲存；可只看收藏 |
| 隱藏中文 |  hover／按住顯示 |
| 慢速語音 | 影響所有 TTS |
| 語尾 | 男／女；影響單字例句與句型，不影響對話角色與歌詞 |
| 朗讀 | 優先瀏覽器 `speechSynthesis` 的泰語 voice；失敗時用 Google Translate TTS 備援 |
| 無障礙 | `aria-label`／`aria-pressed`、tab 語意、skip link、泰文 `lang="th"` |
| 響應式 | 手機與桌面；篩選列可橫向滑動，避免水平溢出 |

### 4.3 新手課程 `course.html`

| 單元 | 主題 |
| :--- | :--- |
| UNIT 01 | 發音、聲調與拼音 |
| UNIT 02 | 問候、感謝與禮貌 |
| UNIT 03 | 自我介紹與數字 0–10 |
| UNIT 04 | 大數字、金錢與購物 |
| UNIT 05 | 時間、星期、月份與年份 |
| UNIT 06 | 點餐、口味與飲食需求 |
| UNIT 07 | 交通、問路與方向 |
| UNIT 08 | 住宿、機場與緊急求助 |
| UNIT 09 | 動詞、時態與句子擴充 |
| UNIT 10 | 問句、連接詞與長句 |
| UNIT 11 | 日常聊天、朋友與情侶 |
| UNIT 12 | 60 核心詞與結業測驗 |

課程功能：

- 每單元含核心詞表、句型、例句、迷你對話、聽力提示、練習與答案。
- 全頁泰文都有羅馬拼音；對話／例句拼音在泰文下方，清單與表格保留欄位或行內拼音。
- 所有對話都有中文翻譯。
- 10 題新手選擇測驗：題目中文，選項只顯示泰文＋羅馬拼音，可即時批改與重設。
- 單元進度存於 `localStorage`（`thai_course_progress_v1`）。
- 附錄：44 輔音、聲調規則、分類詞、新手常見錯誤、12 週計畫。
- 60 核心詞由 `js/course-data.js` 產生；新增單字卡加 `courseCore: true` 會自動納入核心詞。30 個救命句型已分散在 UNIT 2–11，不再於 UNIT 12 重複列表。
- 課程內文若與共用詞典／句型完全相符，拼音會優先使用共用資料；課程專用句子的 fallback 集中在 `js/course-data.js`。

### 4.4 PWA 與離線

- `manifest.webmanifest`：standalone、主題色、192／512 圖示。
- `sw.js`：預快取 index／course、ES Modules、資料模組、CSS 與圖示；同源 GET 採 cache-first。
- `js/pwa-register.js`：HTTP(S) 下註冊；`file://` 不註冊。
- 離線時閱讀、搜尋、篩選與測驗可用；TTS 需裝置泰語語音或連線備援。
- 修改預快取檔案後要升 `CACHE_NAME`，詳見 [PWA 與離線快取](#10-pwa-與離線快取)。

### 4.5 無障礙

- 自動檢查：`tools/a11y-check.html`，涵蓋 index 與 course（含口語實戰附錄）。
- 已檢查：`lang`、landmark、skip link、表單標籤、按鈕／連結名稱、tab 語意、重複 id、`aria-*` 參照、`tabindex`、`aria-hidden` 內可聚焦元素、`th scope`、標題層級、泰文 `lang`、600px 重排。
- `js/a11y.js` 會自動替泰文葉節點補 `lang="th"`；口語實戰附錄的表格泰文由渲染器直接加 `lang="th"`。
- 手動 WCAG／螢幕閱讀器清單見 `ACCESSIBILITY.md`。

### 4.6 課程附錄 B：口語實戰資源

- 內容已整合在 `course.html` 的「口語實戰資源」附錄，不是獨立頁面。
- 口語資料集中在 `js/colloquial-data.js`（ES Module 常數），已預先整理成 23 個可展開分類（sections → blocks），由 `js/colloquial.js` 直接渲染成可搜尋、可朗讀的內容；執行期不抓取也不解析任何 Markdown。
- 加入方式不是把全部內容複製進主資料層，而是集中在 `js/colloquial-data.js` 單一來源；主程式資料不會因此增加重複卡片或句型。渲染時會自動略過重複列，目前顯示 214 列（20 句速查表、地區對照與敬語變體保留）。
- 資源中的單詞已補進 `THAI_DICTIONARY`（1,329 → 1,501），待補詞段仍為 0；完整句子／句型留在附錄，避免重複建立單字卡。
- `tools/colloquial-audit.html` 會檢查資源分詞；目前只剩 1 個聲調／元音殘段，依詞典規則不加入。
- 與主程式（單字卡／句型／對話／俚語／歌詞）完全相同的泰文列會自動略過，不重複顯示。
- 每列泰文有 `lang="th"` 與 🔊 朗讀按鈕；支援搜尋泰文、拼音、中文與英文。
- 適合補充街頭、議價、便利商店、叫車、LINE、辦公室、交友、家族群組、夜生活、緊急醫療與地區變體。

---

## 5. 專案結構

```text
test/
├─ .github/workflows/release.yml 推送 v*／V* 標籤自動建立 Release
├─ .gitignore                    排除 .kilo/、*.zip、系統暫存檔
├─ index.html                    主程式 HTML 骨架
├─ course.html                   12 單元新手課程＋口語實戰附錄
├─ updates.html                  更新記錄頁
├─ app.js                        主程式入口（ES Module）
├─ thai-dictionary.js            詞典資料
├─ thai-core.js                  分類、群組、聲調指南、CHANGELOG
├─ thai-vocab.js                 單字卡與細分
├─ thai-sentences.js             實用句型
├─ thai-dialogues.js             情景對話
├─ thai-slang.js                 俚語／粗口
├─ thai-lyrics.js                歌詞
├─ thai-data.js                  七個資料模組的組裝層
├─ js/
│  ├─ derived.js                 由資料建構 VOCAB_CARDS、計數、排序
│  ├─ dom.js                     狀態、DOM 快取、storage、Toast、主題
│  ├─ audio.js                   TTS 與備援音訊
│  ├─ tts.js                     朗讀語速設定（主程式與課程共用）
│  ├─ dictionary.js              分詞、逐詞拆解、待補詞段
│  ├─ filters.js                 三層篩選、篩選列、統計、聲調指南
│  ├─ controls.js                載入更多、全部顯示、無障礙補強
│  ├─ render-vocab.js            單字卡渲染
│  ├─ render-sentences.js        句型渲染
│  ├─ render-dialogues.js        對話渲染
│  ├─ render-slang.js            俚語渲染
│  ├─ render-lyrics.js           歌詞渲染
│  ├─ tabs.js                    分頁切換、目前分頁渲染、重設
│  ├─ events.js                  事件綁定
│  ├─ self-intro.js              自我介紹產生器
│  ├─ a11y.js                    自動補泰文 lang
│  ├─ course-data.js             課程核心詞、拼音解析與 fallback
│  ├─ colloquial-data.js         課程附錄 B：口語資源資料（ES Module 常數）
│  ├─ colloquial.js              課程附錄 B：解析、搜尋、朗讀、重複標記
│  ├─ pwa-register.js            Service Worker 註冊
│  └─ file-protocol-guard.js     file:// 提示
├─ assets/
│  ├─ tailwind.css               Tailwind 編譯版（正式使用）
│  ├─ tailwind.input.css         Tailwind 輸入檔
│  ├─ icon-192.png               PWA 圖示
│  └─ icon-512.png               PWA 圖示
├─ tools/
│  ├─ validate.html              資料驗證頁
│  ├─ run-validation.ps1         命令列資料驗證
│  ├─ run-e2e.ps1                完整 E2E（含 UI／CSS／a11y／PWA／視覺）
│  ├─ run-all.ps1                一鍵資料驗證＋E2E
│  ├─ ui-check.html              五分頁／搜尋／收藏／載入更多互動檢查
│  ├─ css-check.html             編譯版 CSS 實際套用檢查
│  ├─ a11y-check.html            自動無障礙檢查
│  ├─ visual-check.ps1           視覺回歸比對
│  ├─ baselines/                 視覺基準圖（4 張）
│  ├─ validate-pwa.ps1           PWA 靜態驗證
│  ├─ pwa-check.html             手動 runtime SW 快取檢查
│  ├─ course-sharing-check.html  課程共用覆蓋診斷
│  ├─ colloquial-check.html      口語資源搜尋／隱藏重複／TTS 檢查
│  ├─ colloquial-audit.html      口語資源重複與分類統計診斷
│  ├─ serve.ps1                  內建靜態 HTTP 伺服器
│  ├─ build-css.ps1              重新編譯 Tailwind
│  └─ build-icons.ps1            產生 PWA 圖示
├─ manifest.webmanifest          PWA manifest
├─ sw.js                         Service Worker
├─ start.bat                     一鍵啟動伺服器
├─ README.md                     本文件
├─ AGENTS.md                     AI agent／維護者工作規則
└─ ACCESSIBILITY.md              無障礙自動範圍與手動清單
```

### 5.1 檔案責任

| 類別 | 檔案 | 責任 |
| :--- | :--- | :--- |
| 入口 | `index.html`、`course.html`、`app.js` | DOM 骨架、課程頁、初始化 |
| 資料 | `thai-dictionary.js` | `THAI_DICTIONARY` 與補充詞段 |
| 資料 | `thai-core.js` | `CHANGELOG_ENTRIES`、`CATEGORIES`、`CATEGORY_GROUPS`、`TONE_GUIDE` |
| 資料 | `thai-vocab.js` | `BASE_VOCAB_BY_CATEGORY`、`EXTRA_VOCAB_BY_CATEGORY`、`SUBCATEGORY_BY_TH` |
| 資料 | `thai-sentences.js` | `PRACTICAL_SENTENCES`、`SENTENCE_SUBTOPIC_RANGES` |
| 資料 | `thai-dialogues.js` | `SITUATIONAL_DIALOGUES` |
| 資料 | `thai-slang.js` | `SLANG_ENTRIES` |
| 資料 | `thai-lyrics.js` | `SONG_LYRICS` |
| 組裝 | `thai-data.js` | `import` 七個資料模組，`export THAI_WORKSHOP_DATA` |
| 衍生 | `js/derived.js` | `VOCAB_CARDS`、`CATEGORY_COUNTS`、`VOCAB_BY_CATEGORY`、排序 |
| 狀態 | `js/dom.js` | `state`、`els`、storage、Toast、主題／語速／語尾 |
| 音訊 | `js/audio.js` | `audioController`、泰語 voice、Google TTS 備援 |
| 語速 | `js/tts.js` | 跨主程式／課程的朗讀語速設定與儲存 |
| 詞典 | `js/dictionary.js` | `segmentThaiText`、`renderWordBreakdownHtml`、待補詞段 |
| 篩選 | `js/filters.js` | `getFiltered*`、分類列、統計、聲調指南 |
| 控制 | `js/controls.js` | `renderLoadMoreControls`、`enhanceRenderedControls` |
| 渲染 | `js/render-*.js` | 各分頁 HTML 產生 |
| 分頁 | `js/tabs.js` | `renderCurrentTab`、`applyActiveTab`、`resetAllFilters` |
| 事件 | `js/events.js` | `bindEvents` |
| 課程 | `js/course-data.js` | 核心詞、拼音解析、課程 fallback 與渲染 |
| 口語 | `course.html`（附錄 B）、`js/colloquial.js` | 解析、分類、搜尋、朗讀、重複標記 |
| 口語 | `js/colloquial-data.js` | 口語資源資料（單一來源，ES Module 常數） |
| 更新 | `updates.html` | 新增／改寫／移除內容與目前總數 |
| 輔助 | `js/a11y.js` | 自動補泰文 `lang="th"` |
| PWA | `manifest.webmanifest`、`sw.js`、`js/pwa-register.js` | 安裝、預快取、離線 |
| 樣式 | `assets/tailwind.css`、`tailwind.config.js` | 編譯版樣式與掃描設定 |
| 驗證 | `tools/*.ps1`、`tools/*.html` | 資料、E2E、無障礙、PWA、口語資源、視覺回歸 |
| 文件 | `README.md`、`AGENTS.md`、`ACCESSIBILITY.md` | 使用、維護、無障礙 |

---

## 6. 架構與資料流

### 6.1 主程式載入流程

```text
index.html
  └─ <script type="module" src="app.js?v=46">
       └─ app.js
            ├─ import js/derived.js
            │    └─ import thai-data.js
            │         ├─ import thai-dictionary.js
            │         ├─ import thai-core.js
            │         ├─ import thai-vocab.js
            │         ├─ import thai-sentences.js
            │         ├─ import thai-dialogues.js
            │         ├─ import thai-slang.js
            │         └─ import thai-lyrics.js
            ├─ import js/dom.js / audio.js / dictionary.js / filters.js
            ├─ import js/controls.js / render-*.js / tabs.js / events.js
            ├─ import js/self-intro.js
            └─ init()
```

- **不需要**在 `index.html` 手動排七個資料 script 的順序；import graph 會處理。
- `thai-data.js` 不操作 DOM，只負責組裝資料。
- `app.js` 只做初始化，不硬編大量資料或渲染邏輯。
- 資料變更會經過 `js/derived.js` 轉成 `VOCAB_CARDS`、分類計數與排序。

### 6.2 課程載入流程

```text
course.html
  └─ <script type="module">
       ├─ import js/course-data.js
       │    ├─ import thai-dictionary.js
       │    ├─ import thai-vocab.js
       │    └─ import thai-sentences.js
       ├─ import js/a11y.js
       ├─ renderCourseCoreWords()
       ├─ 課程 TTS／進度／測驗／目錄
       └─ applyThaiLanguageTags()
```

- 課程核心詞與拼音優先使用共用資料。
- 課程專用句子的拼音 fallback 在 `js/course-data.js` 的 `COURSE_TEXT_FALLBACK`。
- 課程頁不載入主程式 `js/` 的 render 模組，避免把主程式 UI 邏輯複製進來。

### 6.3 狀態與儲存

- `js/dom.js` 的 `state` 保存目前分頁、篩選、搜尋、收藏、主題、語速、語尾等。
- 需要跨重新整理保存的值寫入 `localStorage`。
- 收藏用 id 儲存；單字卡 id 已改為泰文 hash 的穩定 id，分類調整不再錯位，舊 `vocab-N` 會自動遷移。

### 6.4 TTS 流程

1. 優先找瀏覽器 `speechSynthesis` 的泰語 voice（`th-TH` 或 `th`）。
2. 有泰語 voice：直接用 `SpeechSynthesisUtterance`，可套用慢速。
3. 沒有泰語 voice 或播放失敗：使用 Google Translate TTS 備援（需要網路）。
4. 離線且沒有裝置泰語語音：無法朗讀，會顯示提示。
5. 所有朗讀按鈕都有 `aria-label`，可從鍵盤操作。

### 6.5 PWA 流程

```text
index.html / course.html
  └─ js/pwa-register.js
       └─ navigator.serviceWorker.register("sw.js")
            └─ sw.js install
                 ├─ cache.addAll(PRECACHE)
                 └─ skipWaiting / clients.claim
fetch:
  ├─ 同源 GET：cache-first，網路成功時回填快取
  ├─ 導覽請求：快取失敗時回退 index.html / course.html
  └─ Google Fonts：cache-first runtime 快取
```

### 6.6 口語資源流程

```text
course.html（附錄 B：口語實戰資源）
  └─ js/colloquial.js
       ├─ import thai-vocab.js / thai-sentences.js / thai-dialogues.js
       ├─ import thai-slang.js / thai-lyrics.js（只用來建重複比對集合）
       ├─ import js/colloquial-data.js（結構化 sections／blocks）
       ├─ 直接渲染章節、表格與段落（不再解析 Markdown）
       ├─ 表格列加 lang="th"、🔊 朗讀、重複標記
       └─ 搜尋、隱藏已收錄、目錄 scroll spy
```

- 口語資源 **不寫入** `THAI_WORKSHOP_DATA`，也不新增單字卡或句型 id；Markdown 是唯一來源。
- 若某個口語項目要升級成正式單字卡／句型，才依第 8 節流程加入資料層，並先確認不重複。
- 課程頁與 `.md` 都列入 `sw.js` 預快取，離線可用。

---

## 7. 資料模型與 ID 規則

### 7.1 單字卡

```js
{
  th: "อายุ",
  rom: "aa-yú",
  cn: "年齡",
  exTh: "คุณอายุเท่าไหร่ครับ",
  exRom: "khun aa-yú thâo-rài khráp",
  exCn: "你幾歲？"
}
```

- 必填：`th`、`rom`、`cn`、`exTh`、`exRom`、`exCn`。
- 可選：`courseCore: true`，會自動納入課程核心詞。
- 分類來自 `BASE_VOCAB_BY_CATEGORY` 的鍵，或 `REFINED_CATEGORY_BY_TH` 的映射。
- 細分來自 `SUBCATEGORY_BY_TH` 的泰文鍵。

### 7.2 句型

```js
{
  id: "sen-life-1",
  topic: "工作職場",
  subTopic: "時間與安排",
  th: "…",
  rom: "…",
  cn: "…"
}
```

- 必填：`id`、`topic`、`th`、`rom`、`cn`。
- `subTopic` 可選；情侶主題由 `SENTENCE_SUBTOPIC_RANGES` 套用。

### 7.3 對話

```js
{
  id: "dlg-19",
  title: "…",
  scene: "…",
  lines: [{ speaker: "A", th: "…", rom: "…", cn: "…" }]
}
```

- 必填：`id`、`title`、`scene`、`lines[]`；每行 `speaker`、`th`、`rom`、`cn`。

### 7.4 俚語／粗口

```js
{
  id: "slang-1",
  severity: "俚語", // 只能是「俚語」或「粗口」
  th: "…",
  rom: "…",
  cn: "…",
  literal: "…",
  usage: "…",
  exTh: "…",
  exRom: "…",
  exCn: "…"
}
```

- 粗口必須有清楚的使用提醒與冒犯程度。
- 例句要自然，並盡量包含目標詞。
- **中文翻譯要自然口語、意思對得上**：先用中文理解泰文原意，再改寫成日常會講的中文，不要逐字直譯或課本腔（例：`非常好吃`→`超好吃`、`您是否要一起前往`→`要不要一起去`）。名詞、動作與語氣（禮貌／撒嬌／抱怨）都要和原文一致；句子要完整，能同時學單詞與整句用法。

### 7.5 歌詞

```js
{
  id: "song-1",
  title: "…",
  artist: "…",
  lines: [{ th: "…", rom: "…", cn: "…" }]
}
```

### 7.6 課程資料

`js/course-data.js` 匯出：

| 名稱 | 用途 |
| :--- | :--- |
| `COURSE_CORE_WORDS` | 60 個核心詞（含 `courseCore` 自動加入者） |
| `MISSING_COURSE_WORDS` | 缺拼音／中文的核心詞；驗證須為 0 |
| `COURSE_TEXT_FALLBACK` | 課程專用句子的拼音 fallback |
| `resolveCourseRom(th)` | 先查詞典／句型，再查 fallback |
| `renderCourseCoreWords(container)` | 產生核心詞格 |

核心詞解析順序：

1. `BASE_VOCAB_BY_CATEGORY` 中同泰文單字卡的 `rom`／`cn`。
2. `THAI_DICTIONARY` 的精確條目。
3. `CORE_WORD_FALLBACK`。
4. `待補詞義`（驗證會抓到）。

### 7.7 ID 穩定性（重要）

- 單字卡 id 由泰文 hash 生成（`vocab-<hash>`），分類／順序改變不影響收藏。
- 每張卡另有 `legacyId`（舊 `vocab-N`），只用於載入時遷移舊收藏。
- 仍避免在既有分類中間插入，以維持顯示順序與 `legacyId` 對應。
- 新增分類請加在 `CATEGORIES` 與 `BASE_VOCAB_BY_CATEGORY` 的**末端**。
- 若一定要在既有分類新增卡片，請預期該分類之後的 id 會位移；發佈後避免這樣做。
- 句型／對話／俚語／歌詞的 `id` 必須唯一；新增請用未使用過的 id。

### 7.8 詞典規則

- 所有泰文（單字、例句、句型、對話、俚語例句、歌詞）都必須被 `THAI_DICTIONARY` 覆蓋。
- `tools/validate.html` 的 `missingDictionaryCount` 必須為 0。
- 不要加入 `ย`、`ง`、`ก`、`ป`、`เพ`、`งดัง` 這類單字殘段鍵；會破壞最長匹配。
- 縮寫含句點（`พ.ศ.`、`ค.ศ.`）不要當卡片主詞；用完整詞。
- 新增例句後，補齊缺的完整詞或複合詞，不要用單字母補丁。
- 詞典鍵不要重複宣告；保留最完整的中文釋義。

---

## 8. 自己動手修改

### 修改前必讀

- 不要在既有分類中間插入單字卡；會影響顯示順序（收藏已用穩定 id，不會錯位）。
- 新增泰文一定要補 `THAI_DICTIONARY`，`missingDictionaryCount` 必須為 0。
- 不要用單字母殘段補詞典（`ย`、`ง`、`ก`、`ป` 等）。
- 改 JS／課程／CSS／PWA 預快取檔案時，要升對應版本。
- 改版面後，確認畫面再更新視覺基準。

### 8.1 快速索引：我要做什麼 → 改哪裡

| 我想… | 先改這裡 | 還要檢查 |
| :--- | :--- | :--- |
| 新增單字卡 | `thai-vocab.js` | `thai-dictionary.js`、分類群組、README 統計 |
| 新增分類 | `thai-core.js`（`CATEGORIES`）＋`thai-vocab.js`（`BASE_VOCAB_BY_CATEGORY`） | `CATEGORY_GROUPS`、細分、詞典 |
| 新增句型 | `thai-sentences.js` | `topic`／`subTopic`、詞典、統計 |
| 新增對話 | `thai-dialogues.js` | 每句 `th/rom/cn`、詞典 |
| 新增俚語／粗口 | `thai-slang.js` | `severity`、`literal`、`usage`、詞典 |
| 新增歌詞 | `thai-lyrics.js` | 每行 `th/rom/cn`、詞典 |
| 新增詞典詞 | `thai-dictionary.js` | `missingDictionaryCount=0` |
| 讓新單字進課程核心詞 | 卡片加 `courseCore: true` | `missingCourseWords=0` |
| 改課程核心詞／拼音解析 | `js/course-data.js` | 課程頁、驗證 |
| 改主程式 UI | `index.html`＋`js/render-*.js`／`js/filters.js` | 重新編譯 CSS、視覺基準 |
| 改 TTS | `js/audio.js` | 手動聽、無障礙名稱 |
| 改搜尋／篩選 | `js/filters.js`、`js/events.js` | `ui-check` |
| 改課程 | `course.html`、`js/course-data.js` | 課程版本、視覺基準 |
| 新增口語例子 | `js/colloquial-data.js` | 課程附錄 B 會自動讀取；重複列會自動略過 |
| 改口語實戰附錄 UI／解析 | `course.html`、`js/colloquial.js` | 重編 CSS、課程版本、視覺基準 |
| 改 PWA | `manifest.webmanifest`、`sw.js`、`js/pwa-register.js` | 升 `CACHE_NAME`、`validate-pwa` |
| 改無障礙 | `js/a11y.js`、`ACCESSIBILITY.md` | `a11y-check` |
| 改樣式 | HTML／JS 的 Tailwind class | `tools/build-css.ps1`、CSS 版本 |

### 8.2 新增單字卡

1. 在 `thai-vocab.js` 找到對應分類的陣列；**加在陣列末端**（不要中間插入）。
2. 填入 `th/rom/cn/exTh/exRom/exCn`。
3. 若需要細分，在 `thai-vocab.js` 的 `SUBCATEGORY_BY_TH` 加入泰文鍵。
4. 在 `thai-dictionary.js` 補齊卡片與例句中所有泰文詞段。
5. 若要進課程核心詞，加 `courseCore: true`。
6. 跑 `tools/validate.html`，確認 `missingDictionaryCount=0`、`missingCourseWords=0`、無重複。
7. 更新 README 統計（卡片數、詞典數、必要時分類數）。
8. 升 `app.js?v=N` 與 `sw.js` 的 `CACHE_NAME`。
9. 跑 `tools/run-all.ps1`。

### 8.3 新增分類

1. 在 `thai-core.js` 的 `CATEGORIES` **末端**加入分類名稱。
2. 在 `thai-vocab.js` 的 `BASE_VOCAB_BY_CATEGORY` **末端**加入同名鍵與卡片陣列。
3. 在 `thai-core.js` 的 `CATEGORY_GROUPS` 把新分類放進適合的群組。
4. 在 `thai-vocab.js` 的 `SUBCATEGORY_BY_TH` 加入細分。
5. 在 `js/filters.js` 的 `preferredOrder` 加入新的細分名稱（可選）。
6. 補詞典直到 `missingDictionaryCount=0`。
7. 更新 README 統計、版本、PWA 快取與驗證。

> 分類只加資料沒加群組，會讓新分類不出現在群組列；`tools/validate.html` 的 `ungroupedCats` 必須為 0。

### 8.4 新增句型

1. 在 `thai-sentences.js` 的 `PRACTICAL_SENTENCES` 加入物件，`id` 不重複。
2. `topic` 可用既有主題或新主題；細分用 `SENTENCE_SUBTOPIC_RANGES` 或直接在物件加 `subTopic`。
3. 每句都要 `th/rom/cn`。
4. 補詞典；跑驗證。
5. 更新 README 統計與版本。

### 8.5 新增對話

1. 在 `thai-dialogues.js` 的 `SITUATIONAL_DIALOGUES` 末端加入，`id` 不重複。
2. 每篇 4–6 輪；每句 `speaker/th/rom/cn`。
3. 補詞典；跑驗證。
4. 更新統計與版本。

### 8.6 新增俚語／粗口

1. 在 `thai-slang.js` 的 `SLANG_ENTRIES` 加入。
2. `severity` 只能是 `俚語` 或 `粗口`。
3. 一定要有 `literal` 與 `usage`，明確標示冒犯程度。
4. 例句要自然，且盡量包含目標詞。
5. 補詞典；跑驗證；更新統計與版本。

### 8.7 新增歌詞

1. 在 `thai-lyrics.js` 的 `SONG_LYRICS` 加入歌曲與行。
2. 每行 `th/rom/cn`；重複副歌可保留。
3. 補詞典；跑驗證；更新統計與版本。

### 8.8 新增課程核心詞或句型

- **核心詞**：在 `js/course-data.js` 的 `CORE_WORD_TH` 加入泰文，或在單字卡加 `courseCore: true`。
- **課程句型**：在 `js/course-data.js` 的 `PHRASE_DEFINITIONS` 加入 `[泰文, 中文, 拼音]`。
- 若共用詞典／句型已有，`resolveCourseRom()` 會優先使用；否則用 fallback。
- 跑 `tools/validate.html`，確認 `courseCoreWords=60`、`missingCourseWords=0`（數量會依你新增而變）。
- 課程版本升 `course.html?v=N`；更新視覺基準。

### 8.9 修改 UI／Tailwind

1. 沿用現有 Tailwind 與卡片樣式。
2. 篩選列要有：手機橫向滑動、桌面換行、active 狀態、count。
3. 空狀態要有「清除篩選」。
4. 按鈕要有 `aria-label`／`aria-pressed`；泰文加 `lang="th"`。
5. 不要讓手機出現水平溢出。
6. 若有新 Tailwind class，執行：
   ```powershell
   powershell -ExecutionPolicy Bypass -File "tools\build-css.ps1"
   ```
7. 把 `assets/tailwind.css?v=9` 升版。
8. 跑 `tools/css-check.html`、`tools/ui-check.html`、`tools/a11y-check.html`。
9. 確認畫面後更新視覺基準（見 8.11）。

### 8.10 修改 PWA

- 新增／移除預快取檔案：更新 `sw.js` 的 `PRECACHE`。
- 修改任何預快取檔案後：把 `sw.js` 的 `CACHE_NAME` 升版（例如 `thai-workshop-v6`）。
- 修改 manifest 或圖示：跑 `tools/validate-pwa.ps1`。
- 修改註冊邏輯：改 `js/pwa-register.js`，不要在 `file://` 註冊。
- 更新圖示：改 `tools/build-icons.ps1` 後執行。
- 跑 `tools/run-e2e.ps1`，確認 `PWA PASS`。

### 8.11 更新視覺回歸基準

只在你確認畫面正確時更新：

```powershell
powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1" -UpdateBaselines
powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1"
```

基準圖在 `tools/baselines/`：

- `index-desktop.png`（1280×900）
- `index-mobile.png`（600×1000）
- `course-desktop.png`（1280×900）
- `course-mobile.png`（600×1000）

> 基準圖與字型／作業系統有關；換機器時可重新產生。

### 8.12 新增口語資源條目

1. 編輯 `js/colloquial-data.js` 的 `COLLOQUIAL_RESOURCE_SECTIONS`：找到對應章節（`heading`）的 `blocks`，新增 `table` 區塊與 `rows` 陣列列。
2. 表格 `header` 沿用既有欄位（Thai／Romanization／Literal／Natural English／Context 或 泰文／拼音／中文／備註）；渲染時會把英文欄轉中文並隱藏 Literal。
3. `course.html` 的附錄 B 會自動重新渲染；不需要把內容複製到 `thai-vocab.js` 或 `thai-sentences.js`。
4. 若該泰文已存在主程式（單字卡／句型／對話／俚語／歌詞），頁面會自動略過，不重複顯示。
5. 執行：
   ```powershell
   powershell -ExecutionPolicy Bypass -File "tools\validate-pwa.ps1"
   powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1"
   ```
6. 若你希望它變成主程式的正式卡片／句型，才依 8.2–8.4 的流程加入資料層，並先確認 `th` 不重複。
7. 課程版本升 `course.html?v=N`；若 `.md` 或 `js/colloquial.js` 在 `sw.js` 預快取中，升 `CACHE_NAME`。

### 8.13 版本與收尾檢查

每次變更完成前：

- [ ] 更新 `index.html` 的 `app.js?v=N`（目前 45；modulepreload 也要同步）。
- [ ] 更新課程連結與課程頁版本（目前 22）。
- [ ] 若改 Tailwind class，重新編譯並升 `assets/tailwind.css?v=N`（目前 9）。
- [ ] 若改預快取檔案，升 `sw.js` 的 `CACHE_NAME`（目前 `thai-workshop-v41`）。
- [ ] 更新 README 統計與日期。
- [ ] 資料變更時更新 `CHANGELOG_ENTRIES`（`thai-core.js`）。
- [ ] 跑 `tools/run-all.ps1`。
- [ ] 若版面有變，更新視覺基準。

---

## 9. 樣式與 Tailwind

- 正式頁面只載入 `assets/tailwind.css?v=9`，不再使用 CDN。
- Tailwind 設定在 `tailwind.config.js`：
  - `darkMode: "class"`
  - content：`index.html`、`course.html`、`app.js`、`js/**/*.js`
  - 字型：Noto Sans TC／Noto Sans Thai／system-ui
- 重新編譯：
  ```powershell
  powershell -ExecutionPolicy Bypass -File "tools\build-css.ps1"
  ```
- 腳本第一次會下載 Tailwind standalone CLI 到 `tools/.cache/`，輸出壓縮版 `assets/tailwind.css`。
- 若新增 HTML／JS 檔且其中有 Tailwind class，記得把新檔加入 `tailwind.config.js` 的 `content`。
- 若動態組合 class 名稱，Tailwind 掃描不到；請改成完整 class 字串或加 safelist。

---

## 10. PWA 與離線快取

### 10.1 檔案

| 檔案 | 用途 |
| :--- | :--- |
| `manifest.webmanifest` | 名稱、start_url、standalone、主題色、192／512 圖示 |
| `sw.js` | Service Worker、`PRECACHE`、`CACHE_NAME`、fetch 策略 |
| `js/colloquial-data.js` | 課程口語實戰附錄的資料模組，列入預快取 |
| `updates.html` | 更新記錄頁，列入預快取 |
| `js/pwa-register.js` | 在 HTTP(S) 註冊 Service Worker |
| `assets/icon-192.png`、`assets/icon-512.png` | 安裝圖示 |
| `tools/validate-pwa.ps1` | 靜態驗證 manifest／預快取／頁面連結 |
| `tools/pwa-check.html` | 手動 runtime 快取檢查 |

### 10.2 快取策略

- 同源 GET：cache-first；若快取沒有，向網路要，成功後回填。
- 導覽請求：快取優先；失敗時回退 `index.html` 或 `course.html`；口語實戰 Markdown 也在預快取中。
- Google Fonts：cache-first runtime 快取；離線時若沒快取，使用系統字型。
- `sw.js` 目前預快取 38 個檔案；`validate-pwa.ps1` 會檢查所有 `js/*.js`、`thai-*.js`、`app.js` 是否都在清單中。

### 10.3 更新 PWA

1. 修改任何預快取檔案。
2. 把 `sw.js` 的 `CACHE_NAME` 升版（例：`thai-workshop-v6`）。
3. 若有版本查詢字串，升 `app.js?v=N`／`course.html?v=N`／CSS `?v=N`。
4. 跑：
   ```powershell
   powershell -ExecutionPolicy Bypass -File "tools\validate-pwa.ps1"
   powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1"
   ```
5. 用真實瀏覽器開 `tools/pwa-check.html` 確認 runtime 快取（此頁需要非同步等待，不放入 `--dump-dom` E2E）。

### 10.4 離線限制

- 離線閱讀、搜尋、篩選、測驗可用（已快取頁面與資料）。
- TTS 需要裝置泰語語音；沒有裝置語音時，線上會用 Google Translate TTS，離線無法朗讀。
- Google Fonts 若未快取，離線會退回系統字型，不影響功能。
- Service Worker 只在 HTTP(S) 生效，`file://` 不註冊。

---

## 11. 驗證與測試

### 11.1 先啟動伺服器

所有命令列驗證都預設連 `http://127.0.0.1:5500`。請先雙擊 `start.bat` 或執行 `tools\serve.ps1`。

### 11.2 命令

| 命令 | 用途 | 成功輸出 |
| :--- | :--- | :--- |
| `powershell -ExecutionPolicy Bypass -File "tools\run-validation.ps1"` | 資料驗證 | `PASS` |
| `powershell -ExecutionPolicy Bypass -File "tools\validate-pwa.ps1"` | PWA 靜態驗證 | `PWA PASS precache=38` |
| `powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1"` | E2E：頁面／課程／互動／CSS／a11y／PWA／視覺 | `PASS` |
| `powershell -ExecutionPolicy Bypass -File "tools\run-all.ps1"` | 資料驗證＋E2E | 全部 `PASS` |
| `powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1"` | 只跑視覺比對 | `Visual regression passed.` |
| `powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1" -UpdateBaselines` | 更新視覺基準 | `BASELINE ...` |
| `powershell -ExecutionPolicy Bypass -File "tools\build-css.ps1"` | 重新編譯 Tailwind | `Built ...` |
| `powershell -ExecutionPolicy Bypass -File "tools\build-icons.ps1"` | 產生 PWA 圖示 | `Wrote ...` |

可自訂參數：

```powershell
powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1" -BaseUrl "http://127.0.0.1:5501"
powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1" -ChromePath "D:\Chrome\chrome.exe"
```

### 11.3 資料驗證頁

開啟 `http://127.0.0.1:5500/tools/validate.html`，應看到：

```text
PASS
dupeCards=0
duplicateIds=0
dupeSentences=0 sentenceVocabOverlap=0 dupeMeanings=0
badCards=0 badSentences=0 badDialogues=0 badSlang=0
missingDictionaryCount=0
slangSeverities=俚語 / 粗口
categoryGroups=8 unknownGroupCats=0 ungroupedCats=0
courseCoreWords=60 missingCourseWords=0
```

> 目前基準是 60 個核心詞、38 個預快取檔案；若你新增 `courseCore: true` 或新的預快取檔案，數字會增加，只要 `missingCourseWords=0` 且 `PWA PASS` 即可。

### 11.4 E2E 內容

`tools/run-e2e.ps1` 會檢查：

- index 頁尾統計、8 個分類群組、自我介紹、課程入口。
- course 標題、TTS 數量（>=300）、10 題測驗、版本。
- course 口語實戰附錄：分類數、表格列數、TTS 數量、重複標記。
- `updates.html`：標題、更新區塊數量、總數 961。
- `tools/colloquial-check.html`：口語資源搜尋與重複略過。
- `tools/ui-check.html`：五分頁、搜尋、分類群組、收藏、載入更多、開關、聲調指南。
- `tools/css-check.html`：編譯版 CSS 實際套用。
- `tools/a11y-check.html`：`a11yErrors=0`、600px 無溢出。
- `tools/validate-pwa.ps1`：manifest、預快取清單、頁面連結。
- `tools/visual-check.ps1`：4 張截圖像素比對。

### 11.5 手動檢查頁

| 頁面 | 用途 |
| :--- | :--- |
| `tools/validate.html` | 資料完整性 |
| `tools/ui-check.html` | 互動 smoke test |
| `tools/css-check.html` | 編譯 CSS 是否套用 |
| `tools/a11y-check.html` | 自動無障礙 |
| `tools/pwa-check.html` | PWA runtime 快取（需真實瀏覽器） |
| `tools/colloquial-check.html` | 口語資源搜尋／隱藏重複／TTS |
| `tools/colloquial-audit.html` | 口語資源重複與分類統計診斷 |
| `tools/course-sharing-check.html` | 課程詞彙共用覆蓋診斷（非正式驗證） |

### 11.6 無障礙手動檢查

自動檢查不能取代人工 WCAG 稽核。請依 `ACCESSIBILITY.md` 的鍵盤、NVDA／VoiceOver、縮放、對比與離線清單實測。

---

## 12. 版本與快取規則

### 12.1 目前版本（2026-12-08）

| 項目 | 目前值 | 位置 |
| :--- | :--- | :--- |
| 主程式模組 | `app.js?v=46` | `index.html` |
| 課程頁（含口語實戰附錄） | `course.html?v=22` | `index.html` 連結、`course.html` 頁首 |
| Tailwind CSS | `assets/tailwind.css?v=9` | `index.html`、`course.html` |
| Service Worker 快取 | `thai-workshop-v41` | `sw.js` |

### 12.2 什麼時候要升版？

| 變更 | 要做什麼 |
| :--- | :--- |
| 改 `app.js`、`js/*.js`、`thai-*.js` | 升 `app.js?v=N` |
| 改 `course.html`、`js/course-data.js` | 升課程 `?v=N`（首頁／頁尾連結與頁首版本） |
| 改 Tailwind class | 重新編譯 CSS，升 `assets/tailwind.css?v=N` |
| 改任何 `sw.js` 預快取檔案 | 升 `sw.js` 的 `CACHE_NAME` |
| 只改文件 | 更新 README 最後更新日期 |

> 本機伺服器會送 `Cache-Control: no-store`；用 Live Server 時請 `Ctrl+F5` 或停用快取。ES Module 子檔沒有逐一加 `?v=`。

### 12.3 GitHub Release 自動化

- 工作流程：`.github/workflows/release.yml`。
- 觸發：推送 `v*` 或 `V*` 標籤（例如 `git push origin v6`）。
- 動作：自動建立 GitHub Release、產生 release notes，並附上 `thai-workshop-<tag>.zip`（排除 `.git`、`.github`、`.kilo`、`.vscode`、`tools/`、`start.bat`、`*.zip`、`*.md`；網站資料全部是 HTML／JS，不需任何 `.md` 檔；同一標籤重複推送會覆蓋既有 Release，只保留一份 zip）。
- 手動發佈流程：

  ```powershell
  git tag v6
  git push origin v6
  ```

- 遠端標籤已到 `v5`；新版本請延續編號（`v6`、`v7`…）。只 push commit 不會觸發 Release，必須 push 標籤。

### 12.4 Git 與 GitHub 工作流程

| 項目 | 值 |
| :--- | :--- |
| Remote 網址 | `https://github.com/KanNinChun/Thai-Learning.git` |
| 主分支 | `main`（追蹤 `origin/main`） |
| Release 工作流程 | `.github/workflows/release.yml` |
| 既有標籤 | `V1`–`v5` |

- 本機 repo 在專案根目錄；`.kilo/`、`*.zip`、Windows 暫存檔已列入 `.gitignore`。
- `git` 安裝在 `C:\Program Files\Git\cmd\git.exe`。若 VS Code 終端機找不到 `git`，代表 VS Code 在 Git 加入 PATH 前就啟動；完整重啟 VS Code 即可，或在當前 PowerShell 臨時刷新：

  ```powershell
  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  ```

- 查看狀態與日常提交：

  ```powershell
  git status
  git add -A
  git commit -m "說明"
  git push
  ```

- 分支與 PR（較大或實驗性改動）：

  ```powershell
  git switch -c feature/xxx
  git add -A
  git commit -m "說明"
  git push -u origin feature/xxx
  ```

  到 GitHub 開 PR、合併後：

  ```powershell
  git switch main
  git pull
  ```

- Release 由標籤觸發（詳見 12.3）：

  ```powershell
  git tag v6
  git push origin v6
  ```

- Release 工作流程只打包網站，不會執行 `tools/run-all.ps1`；發佈前仍請在本機跑驗證。

---

## 13. localStorage 狀態

| 鍵 | 用途 | 預設 |
| :--- | :--- | :--- |
| `thai_workshop_theme_v1` | 深／淺色 | `dark`（主程式） |
| `thai_workshop_tab_v1` | 目前分頁 | `vocab` |
| `thai_workshop_favorites_v1` | 收藏 id | `[]` |
| `thai_workshop_hide_cn_v1` | 隱藏中文 | 關 |
| `thai_workshop_slow_rate_v1` | 慢速語音 | 關 |
| `thai_workshop_speaker_gender_v1` | 語尾示範性別 | `male` |
| `thai_workshop_category_group_v1` | 分類群組 | `常用` |
| `thai_workshop_category_v1` | 主分類 | `全部` |
| `thai_workshop_sub_category_v1` | 細分面向 | `全部` |
| `thai_workshop_sentence_topic_v1` | 句型主題 | `全部` |
| `thai_workshop_sentence_subtopic_v1` | 句型細分 | `全部` |
| `thai_workshop_slang_severity_v1` | 俚語／粗口 | `全部` |
| `thai_course_progress_v1` | 課程單元進度 | `[]` |

- 清除瀏覽器網站資料會重設所有狀態。
- 收藏依 id 儲存；單字卡使用穩定 hash id，分類合併不會再讓收藏錯位。

---

## 14. 疑難排解

| 症狀 | 原因 | 解決 |
| :--- | :--- | :--- |
| 開啟 index 只看到提示 | 使用 `file://`，ES Modules 被阻擋 | 用 `start.bat` 或 HTTP 伺服器 |
| 修改後看到舊版 | 瀏覽器或 PWA 快取 | `Ctrl+F5`；確認 `?v=`；升 `CACHE_NAME` |
| Tailwind 新 class 沒生效 | 沒重新編譯 CSS | 跑 `tools/build-css.ps1`，升 CSS 版本 |
| 分類不出現在群組 | 只加分類沒加 `CATEGORY_GROUPS` | 在 `thai-core.js` 補群組 |
| 待補詞段增加 | 新泰文沒進詞典 | 補完整詞，跑 validate 到 0 |
| 課程核心詞數量不對 | `courseCore` 或 fallback 問題 | 跑 `tools/validate.html` 看 `missingCourseWords` |
| E2E 說課程 TTS 太少 | 課程 JS 可能拋錯 | 開 DevTools Console 或檢查 `course.html` 語法 |
| PWA 不更新 | `sw.js` 快取名稱沒升 | 升 `CACHE_NAME`，必要時清除網站資料 |
| PWA 檢查頁一直 running | `--dump-dom` 不等待非同步 | 用真實瀏覽器開 `tools/pwa-check.html` |
| 視覺比對失敗 | 有意改版面或字型不同 | 確認畫面後 `visual-check.ps1 -UpdateBaselines` |
| 連接埠被占用 | 5500 已有伺服器 | `serve.ps1` 會自動換埠，或手動 `-Port 5501` |
| 沒有泰語聲音 | 裝置沒有泰語 voice | 安裝系統泰語語音；線上會用 Google TTS |
| 驗證腳本找不到 Chrome | Chrome 路徑不同 | 傳 `-ChromePath` |

---

## 15. 已知限制

- **離線 TTS**：PWA 可離線閱讀，但 TTS 仍需裝置泰語語音；沒有裝置語音時，線上備援需要網路。
- **無障礙人工稽核**：自動檢查已涵蓋可規則化項目；NVDA／VoiceOver 實測與完整 WCAG 2.1 AA 稽核仍待人工執行，清單見 `ACCESSIBILITY.md`。
- **`file://` 限制**：ES Modules 需 HTTP 伺服器；已提供 `start.bat` 與提示，但不支援直接雙擊 `index.html`。
- **課程教學文案**：單元例句、對話、測驗仍是課程專用；詞彙拼音優先取自共用詞典，核心詞完全共用，其他句型拼音優先取自共用資料。
- **Google Fonts**：離線若未快取會退回系統字型，不影響功能。
- **PWA runtime 驗證**：E2E 驗證 manifest 與預快取清單；Service Worker runtime 快取需用 `tools/pwa-check.html` 在真實瀏覽器確認。
- **視覺基準**：與字型／作業系統有關，換機器需重新產生。
- **隱私**：沒有後端與分析；收藏與進度只存在 localStorage。沒有裝置泰語語音時，朗讀會把泰文送到 Google Translate TTS。

---

## 16. 近期變更

### 2026-12-08

- 歌曲歌詞新增 Par-T 的〈หากฉันเป็นนก (Bird Hymns)〉，根據 Genius 補齊完整 62 行歌詞；每行含泰文、羅馬拼音與優化後的詩意中文翻譯。歌詞總計 3 首 / 152 行。
- 詞典補齊歌詞用詞（1,585 → 1,626 詞段），待補詞段維持 0；另補 `ปีก่อน` 以維持既有歌詞與詞彙的長詞優先拆解。
- 版本：`app.js?v=47`、Service Worker 快取 `thai-workshop-v42`。

### 2026-12-01

- 課程：新增附錄 B「口語實戰資源」，由 `js/colloquial-data.js` 讀取，分成 23 個可展開分類；英文欄位轉為中文、重複列自動略過（308 → 214 列）。
- 詞彙：新增「口語實戰」分類群組、3 個口語分類與 198 張口語詞卡（654 → 852）。
- 例句：全面檢查單字例句，改寫 15 個仍偏書面的例句為日常口語；155 張新卡全部附自然口語例句（含口語高頻補充與進階補充各 50 張）。
- 詞典：補齊 172 個口語、地區用語與生活詞典詞段（1,329 → 1,501），待補詞段仍為 0。
- PWA：新增 `manifest.webmanifest`、`sw.js`、`js/pwa-register.js`、192／512 圖示與 `tools/validate-pwa.ps1`。
- 無障礙：新增 `tools/a11y-check.html`、`js/a11y.js`、skip link、600px 重排檢查、標題層級與 `th scope` 檢查。
- 手動無障礙清單：新增 `ACCESSIBILITY.md`（NVDA／VoiceOver、WCAG、縮放、對比）。
- 啟動器：新增 `start.bat`、`tools/serve.ps1`、`js/file-protocol-guard.js`。
- 視覺回歸：新增 `tools/visual-check.ps1` 與 `tools/baselines/`。
- 課程資料：課程專用拼音 fallback 移到 `js/course-data.js`，課程泰文優先使用共用詞典／句型。
- 資料架構：七個資料模組改 ES Modules；`app.js` 拆成 `js/` 模組；Tailwind 改編譯版 CSS。
- 版本控制：初始化 git repo、同步 GitHub `KanNinChun/Thai-Learning`，新增 `.gitignore`；`.github/workflows/release.yml` 在推送 `v*`／`V*` 標籤時自動建立 Release（含 `thai-workshop-<tag>.zip`）。已發佈 `v5`。

### 2026-11-27

- 建立 654 張單字卡、1,329 個詞典詞段，待補詞段 0。
- 完成三層分類與自我介紹產生器。
- 重寫 179 句句型、25 篇對話、45 則俚語。
- 新增 12 單元新手課程、全頁拼音、300+ TTS、10 題測驗。

---

## 17. 文件維護與 AI agent

### 17.1 給 AI agent

請先讀 `AGENTS.md`。它包含：

- 不可違反的資料／ID／詞典規則。
- 新增單字、句型、對話、俚語、課程的逐步流程。
- PWA、無障礙、視覺回歸與版本規則。
- 驗證命令與 Definition of Done。
- 常見錯誤。

### 17.2 維護這份 README

修改功能後，請同步更新：

- [ ] 本文件最後更新日期。
- [ ] 第 3 節統計數字（卡片、詞典、句型、對話、俚語、課程、TTS、PWA 預快取）。
- [ ] 第 4 節功能描述（若新增／移除功能）。
- [ ] 第 8 節修改指南（若新增檔案或流程）。
- [ ] 第 11 節驗證命令與預期輸出。
- [ ] 第 12 節版本號碼。
- [ ] 第 16 節近期變更。
- [ ] 若改版面，更新 `tools/baselines/`。
- [ ] 若改預快取檔案，更新 `sw.js` 的 `CACHE_NAME`。

> 文件中的版本與統計以 2026-12-01 為準；實際數值請以 `tools/validate.html` 與 `tools/validate-pwa.ps1` 輸出為準。

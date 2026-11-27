# 泰語單字與會話學習工坊（Thai Learning Workshop）

> 最後更新：2026-11-27  
> 這是一份以「本地人日常高頻用語」為核心的純前端泰語學習專案。主程式是單頁式學習工坊，另附一份 0 基礎到日常交流的獨立課程 `course.html`。

---

## 0. 快速開始

### 需求
- 任何現代瀏覽器（Chrome / Edge / Safari / Firefox）。
- 建議用 VS Code Live Server 或任何靜態 HTTP 伺服器開啟；不建議直接雙擊 `file://`，以免語音與快取行為不一致。
- 不需 Node.js、不需建置、不需安裝套件。

### 啟動
1. 用 Live Server 服務專案根目錄（例：`http://127.0.0.1:5500`）。
2. 開啟主程式：`http://127.0.0.1:5500/index.html`
3. 開啟新手課程：`http://127.0.0.1:5500/course.html?v=6`
4. 開發驗證頁：`http://127.0.0.1:5500/tools/validate.html`

### 更新後看不到新版？
`index.html` 的 `thai-data.js` / `app.js` 已加版本參數（目前 `?v=12`）。若仍看到舊內容：
- 按 `Ctrl + F5`（Mac：`Cmd + Shift + R`）強制重新整理。
- DevTools → Network 勾選 Disable cache。
- 確認 Live Server 根目錄是 `C:\Users\User\OneDrive\桌面\IIQE資料\test`。
- 重新啟動 Live Server。

---

## 1. 專案現況

| 內容 | 數量 | 說明 |
| :--- | ---: | :--- |
| 單字卡 | 654 張 | 36 個主分類（含「全部」）、零重複 |
| 詞典詞段 | 1,329 個 | `THAI_DICTIONARY`，待補詞段 0 |
| 實用句型 | 179 句 | 含情侶互動 54 句與細分面向 |
| 情景對話 | 25 篇 | 每篇 4–6 輪，預設收合 |
| 俚語解析 | 45 則 | 只分「俚語 25」「粗口 20」 |
| 歌曲歌詞 | 1 首 / 49 行 | 〈ดอกไม้ที่รอฝน (spring)〉 |
| 新手課程 | 12 單元 | 發音到日常對話、10 題測驗、進度儲存 |

---

## 2. 檔案架構

| 檔案 | 職責 |
| :--- | :--- |
| `index.html` | 主程式骨架：頁首、五大分頁、搜尋／收藏／隱藏中文、自我介紹產生器、分類群組列、Toast、課程入口。 |
| `thai-data.js` | 全部學習資料：單字、句型、對話、俚語、歌詞、詞典、分類映射與 CHANGELOG。掛載至 `window.THAI_WORKSHOP_DATA`。 |
| `app.js` | 主程式邏輯：去重、排序、三層篩選、分詞、TTS、收藏、分頁、缺失偵測、渲染與 localStorage。 |
| `course.html` | 獨立 0 基礎課程：12 單元、300+ TTS、全頁泰文羅馬拼音、對話中文翻譯、10 題新手測驗、44 輔音附錄。 |
| `tools/validate.html` | 開發／AI agent 驗證頁：必填欄位、重複 id、重複單字、俚語分類、詞典覆蓋率。 |
| `README.md` | 本文件。 |
| `AGENTS.md` | 給 AI agent 的工作流程、禁止事項、驗證命令與功能列表。 |

資料與 UI 完全分離；`thai-data.js` 不操作 DOM，`app.js` 只讀取 `window.THAI_WORKSHOP_DATA`。

---

## 3. 五大核心分頁

### 3.1 單字卡（`vocab` / `#panel-vocab`）

**三層篩選**
1. **分類群組**（`#categoryGroupBar` / `CATEGORY_GROUPS`）：
   - `常用`：日常寒暄、數字時間、高頻功能詞、高頻動詞、常用形容詞、常用否定、連接詞。
   - `飲食購物`：餐飲美食、飲料飲品、口味與忌口、餐具與用餐、購物議價、付款與找零、食材與調味。
   - `生活日常`：生活雜事、星期與季節、顏色、家庭稱謂、國家與國籍、個人資料、健康與醫療、數位生活、金融金錢、天氣、自然與動物。
   - `出行`：交通旅遊、問路與乘車。
   - `人際`：感情社交、情緒狀態、情侶用語、按摩用語、身體部位。
   - `工作`：工作生活、職業、語言。
   - `全部`：所有分類。
2. **主分類**（`#categoryBar` / `CATEGORIES`）：只顯示目前群組內的分類，並保留「全部」。
3. **細分面向**（`#subCategoryRow` / `SUBCATEGORY_BY_TH`）：選分類後展開，例如職業→常見職業、健康→常見症狀、食材→食材／調味料。

**卡片內容**
- 主分類徽章、細分徽章、正式用語「正式」徽章。
- 泰文大字、羅馬拼音、中文意思。
- 單字朗讀、收藏。
- 例句（泰文／拼音／中文）＋朗讀。
- 逐詞拆解小卡（點擊可朗讀）。

**自我介紹產生器**
- 位於單字卡頁上方，可展開。
- 選名字、國家、興趣、喜歡的食物。
- 依頁首「語尾：男／女」自動切換 `ผม/ฉัน` 與 `ครับ/ค่ะ`。
- 產生 6 句：名字、來自哪裡、哪國人、喜歡什麼、喜歡吃什麼、很高興認識你。
- 每句含泰文、羅馬拼音、中文與朗讀。

**其他**
- 每批 12 張；「再顯示」每次 +50 張，避免一次渲染數百張卡。
- 搜尋支援泰文、拼音、中文、例句；搜尋時隱藏分類全量數字，避免誤導。
- 收藏只存在瀏覽器；隱藏中文支援 hover 與觸控按住。
- 空狀態有「清除篩選」。
- 待補詞段報告會列出未收錄詞段與來源。

### 3.2 實用句型（`sentences`）
- 179 句，依主題：點餐 25、日常 41、購物 20、交通 11、情侶 54、工作 4、銀行 4、醫療 4、手機 4、飯店 4、機場 4、緊急 4。
- 主題列＋第二層細分（`SENTENCE_SUBTOPIC_RANGES`）：情侶互動分為讚美外貌、晚安好夢、關心照顧、親親撒嬌、溝通磨合、約會互動、甜言蜜語。
- 每句含泰文、拼音、中文、整句朗讀、收藏、逐詞拆解。
- 語尾切換會套用到句型與單字例句（不套用對話角色／歌詞）。

### 3.3 情景對話（`dialogues`）
- 25 篇，每篇 4–6 輪，說話角色清楚標示。
- 預設收合，只顯示標題、場景、句數。
- 點標題展開；展開底部有「收合對話」，收合後平滑捲回標題。
- 每句含泰文、拼音、中文、朗讀、收藏、拆詞。
- 每批 2 篇；可「全部顯示」。

### 3.4 俚語髒話（`slang`）
- 45 則，只分兩類：
  - `俚語` 25 則：`ชิลๆ`、`ปังมาก`、`ฟิน`、`แซ่บ`、`จึ้ง`、`ม่วน`、`ใจฟู`、`ตัวแม่`、`เอาไงดี`、`จัดไป`、`555` 等。
  - `粗口` 20 則：`เหี้ย`、`สัส`、`แม่ง`、`ไอ้`、`อี`、`ควย`、`หี`、`เย็ด`、`ชิบหาย`、`เสือก`、`ตอแหล`、`ส้นตีน` 等。
- 每則含字面／由來、使用提醒、例句（泰文／拼音／中文）。
- 粗口僅供「聽懂與理解」，不建議對人使用；對長輩、陌生人可能引發衝突。
- 每批 6 則；舊的三級分類已移除，舊 localStorage 值會自動重置。

### 3.5 歌曲歌詞（`lyrics`）
- 目前 1 首，49 行；預設收合，點曲名展開。
- 逐句朗讀、收藏、逐詞拆解；底部有「收合歌詞」並捲回曲名。
- 歌詞中的重複副歌會保留，符合實際歌曲結構。

---

## 4. 新手課程 `course.html`

- 12 單元：發音聲調、問候禮貌、自我介紹與數字、金錢購物、時間日期、點餐飲食、交通問路、住宿機場緊急、動詞時態、問句連接、日常社交、核心詞與測驗。
- 每單元：核心詞表、句型、例句、迷你對話、聽力提示、練習與答案。
- 全頁泰文都有羅馬拼音：對話／例句的拼音放在泰文下方，清單與表格保留欄位或行內拼音。
- 300+ 個 TTS 發音按鈕，包含 44 輔音、8 組元音、所有詞表與卡片。
- 所有對話都有中文翻譯。
- 10 題新手選擇測驗：題目中文，選項只顯示泰文＋羅馬拼音，可即時批改與重設。
- 單元完成進度存於 `localStorage`（`thai_course_progress_v1`）。
- 附錄：44 輔音速查、聲調規則、分類詞、新手常見錯誤、12 週計畫。
- 入口：首頁「🎓 新手課程」與頁尾「0 基礎完整課程」。

---

## 5. 資料模型

`window.THAI_WORKSHOP_DATA` 主要匯出：

```text
CATEGORIES
CATEGORY_GROUPS
REFINED_CATEGORY_BY_TH
SUBCATEGORY_BY_TH
TONE_GUIDE
BASE_VOCAB_BY_CATEGORY
PRACTICAL_SENTENCES
SENTENCE_SUBTOPIC_RANGES
SITUATIONAL_DIALOGUES
SLANG_ENTRIES
SONG_LYRICS
THAI_DICTIONARY
CHANGELOG_ENTRIES
```

### 5.1 單字卡
```js
{
  th: "อายุ", rom: "aa-yú", cn: "年齡",
  exTh: "คุณอายุเท่าไหร่ครับ",
  exRom: "khun aa-yú thâo-rài khráp",
  exCn: "你幾歲？"
}
```
分類來自 `BASE_VOCAB_BY_CATEGORY` 的鍵，或 `REFINED_CATEGORY_BY_TH` 的重新映射。細分由 `SUBCATEGORY_BY_TH` 的泰文鍵決定。

### 5.2 句型
```js
{ id: "sen-life-1", topic: "工作職場", subTopic: "時間與安排", th, rom, cn }
```

### 5.3 對話
```js
{ id: "dlg-19", title, scene, lines: [{ speaker, th, rom, cn }] }
```

### 5.4 俚語
```js
{ id, severity: "俚語" | "粗口", th, rom, cn, literal, usage, exTh, exRom, exCn }
```

### 5.5 歌詞
```js
{ id, title, artist, lines: [{ th, rom, cn }] }
```

### 5.6 ID 穩定性（重要）
- 單字卡 id 由 `CATEGORIES` 順序＋陣列順序產生（`vocab-N`）。
- **不要把新卡插入既有分類陣列中間**，會讓後續 id 位移、收藏對應錯亂。
- 新增分類請加在 `CATEGORIES` 與 `BASE_VOCAB_BY_CATEGORY` 的**末端**。
- 句型／對話／俚語／歌詞使用固定 id；新增請用未使用過的 id。

---

## 6. 核心技術

### 6.1 泰文分詞與詞典
- `segmentThaiText()` 以 `THAI_DICTIONARY` 的鍵長由長到短做最長匹配。
- 詞典同時提供逐詞拆解的拼音與中文。
- 禁止加入 `ย`、`ง`、`ก`、`ป` 這類單字殘段鍵；它們會造成 `หาร้าน` 被切成 `หาร + ้าน`。
- 縮寫如 `พ.ศ.`、`ค.ศ.` 的句點會被視為邊界；卡片請用完整詞 `พุทธศักราช`／`คริสต์ศักราช`，中文再標縮寫。
- 新增例句後，`tools/validate.html` 的 `missingDictionaryCount` 必須為 0。

### 6.2 語音
- 優先使用瀏覽器 `speechSynthesis`，語言 `th-TH`。
- 可切換正常／慢速；記住於 `thai_workshop_slow_rate_v1`。
- 若裝置沒有泰語 voice，仍可顯示拼音與中文。

### 6.3 待補詞段偵測
- `collectMissingSegments()` 首次計算後快取；資料靜態，不需每次重算。
- 報告會列出詞段、次數與來源。
- 正常狀態應為 0。

### 6.4 搜尋、分頁與快取
- 搜尋 90ms debounce，支援泰文／拼音／中文。
- 單字卡每批 12；「再顯示」+50。
- 句型、對話、俚語、歌詞各自有 PAGE_SIZE。
- 分詞與拆詞 HTML 有記憶體快取。

### 6.5 主題與無障礙
- Tailwind CDN，`darkMode: 'class'`；頁首早期同步深淺色避免閃爍。
- 分頁使用 tab/tablist/tabpanel、`aria-selected`、方向鍵／Home／End。
- 泰文內容加 `lang="th"`。
- 朗讀／收藏按鈕有 `aria-label`／`aria-pressed`。
- 支援 `prefers-reduced-motion`、focus-visible、44px 觸控目標。

---

## 7. localStorage 狀態

| 鍵 | 用途 | 預設 |
| :--- | :--- | :--- |
| `thai_workshop_theme_v1` | 深／淺色 | 跟隨系統 |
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

---

## 8. 擴充指南

### 8.1 新增單字分類（建議流程）
1. 在 `CATEGORIES` **末端**加入新分類名稱。
2. 在 `BASE_VOCAB_BY_CATEGORY` **末端**加入同名鍵與卡片陣列。
3. 在 `SUBCATEGORY_BY_TH` 為卡片加入細分面向。
4. 在 `thai-data.js` 的 `CATEGORY_GROUPS` 把新分類放進適合的群組。
5. 在 `app.js` 的 `preferredOrder` 加入新的細分名稱（可選）。
6. 補 `THAI_DICTIONARY`，直到 `tools/validate.html` 顯示 0 missing。
7. 更新 README 統計、CHANGELOG、`?v=N`。

### 8.2 新增句型
- 在現行 `PRACTICAL_SENTENCES` 加入物件；`id` 不重複。
- `topic` 可用既有主題或新主題；細分用 `SENTENCE_SUBTOPIC_RANGES` 或直接在物件加 `subTopic`。
- 更新統計與驗證。

### 8.3 新增對話
- 加在 `SITUATIONAL_DIALOGUES` 末端；`id` 不重複。
- 每篇 4–6 輪；每句都要 `th/rom/cn`。
- 預設收合與底部收合按鈕由渲染器自動處理。

### 8.4 新增俚語／粗口
- 在 `SLANG_ENTRIES` 加入；`severity` 只能是 `俚語` 或 `粗口`。
- 一定要有 `literal` 與 `usage`，明確標示冒犯程度。
- 更新統計；舊三級值會被自動重置。

### 8.5 新增歌詞
- 在 `SONG_LYRICS` 加入歌曲與行；每行 `th/rom/cn`。
- 重複副歌可保留；`LYRICS_PAGE_SIZE` 控制每批首數。

### 8.6 新增詞典
- 以完整詞或常用複合詞為鍵；不要加單字殘段。
- 必須有 `rom` 與 `cn`。
- 新增後跑 `tools/validate.html`。

### 8.7 修改課程
- `course.html` 是獨立頁面；改完請把入口查詢字串升版（例：`course.html?v=7`）。
- 對話拼音放泰文下方；清單／行內詞語用行內拼音。
- 測驗選項只顯示泰文＋拼音。

---

## 9. 驗證流程

### 9.1 資料驗證（必做）
開啟 `http://127.0.0.1:5500/tools/validate.html`，應顯示：
- `PASS`
- `dupeCards=0`
- `duplicateIds=0`
- `badCards=0`、`badSentences=0`、`badDialogues=0`、`badSlang=0`
- `missingDictionaryCount=0`
- `slangSeverities=俚語 / 粗口`
- `categoryGroups=7 unknownGroupCats=0 ungroupedCats=0`

### 9.2 主程式渲染（建議）
用無頭 Chrome 或瀏覽器實際開啟 `index.html`，確認：
- 頁尾統計與資料一致。
- 分類群組切換、分類、細分三層正常。
- 自我介紹產生器可產生 6 句，男／女語尾會切換。
- 句型、對話、俚語、歌詞分頁可展開／收合與朗讀。
- 手機 390–600px 無水平溢出；分類列可橫向滑動。

### 9.3 無頭 Chrome 範例
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-sandbox --virtual-time-budget=5000 --dump-dom http://127.0.0.1:5500/index.html'
```

---

## 10. 已知限制與技術債

- 資料集中在 `thai-data.js`（約 200KB），尚未拆成多個資料模組。
- 沒有自動化測試框架；目前以 `tools/validate.html`＋無頭 Chrome 驗證。
- Tailwind 使用 CDN；正式上線可改編譯版 CSS。
- 沒有 PWA／離線快取；TTS 依賴裝置語音。
- 課程頁與主程式資料目前分開維護，新增單字不會自動同步到課程。

---

## 11. 近期變更摘要（2026-11-27）

- 建立 654 張單字卡、1,329 個詞典詞段，待補詞段 0。
- 完成三層分類（群組／主分類／細分）與自我介紹產生器。
- 新增國家與國籍、個人資料、職業、語言、健康、數位、金融、天氣、自然、食材等大量生活分類。
- 重寫 179 句自然口語句型與 25 篇對話。
- 重寫俚語頁為 45 則，只分俚語／粗口。
- 移除未載入的舊俚語陣列，精簡 `thai-data.js`。
- 將 `CATEGORY_GROUPS` 從 `app.js` 移到 `thai-data.js`，新增分類只需更新資料層。
- 完成 12 單元新手課程、全頁拼音、300+ TTS、10 題新手測驗。
- 修正手機溢出、切換分頁捲動、重設細分、快取版本、無障礙與效能問題。

---

## 12. 給 AI agent

請先讀 `AGENTS.md`。它包含：
- 不可違反的資料／ID／詞典規則。
- 新增單字、句型、對話、俚語、課程的逐步流程。
- 驗證命令與 Definition of Done。
- 常見錯誤（ID 位移、單字殘段、快取、拼音排版）。

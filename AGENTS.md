# AGENTS.md — AI Agent／維護者工作手冊

> 最後更新：2026-12-08  
> **先讀 `README.md`** 了解功能與使用方式；本文件是「改哪裡、怎麼改、如何驗證、哪裡會壞」的 agent 規則。  
> 若文件與程式碼衝突，以目前程式碼與驗證輸出為準。

---

## 0. 30 秒上手

- 這是純前端泰語學習專案：主程式 `index.html`，新手課程 `course.html`。
- 沒有後端、沒有 npm、沒有 bundler；執行時只需要靜態 HTTP 伺服器。
- 啟動：雙擊 **`start.bat`**（呼叫 `tools/serve.ps1`，預設 `http://127.0.0.1:5500`，被占用時自動換埠）。
- 主程式入口是 `app.js`（ES Module），UI 拆在 `js/`；資料在七個 `thai-*.js`，由 `thai-data.js` 組裝。
- 驗證前**必須先啟動伺服器**；所有命令預設連 `http://127.0.0.1:5500`。
- 一鍵驗證：`powershell -ExecutionPolicy Bypass -File "tools\run-all.ps1"`。
- 這是 git repo；remote 為 `https://github.com/KanNinChun/Thai-Learning.git`，主分支 `main` 追蹤 `origin/main`。
- 若終端機找不到 `git`，代表 VS Code 在 Git 加入 PATH 前就啟動；重啟 VS Code，或暫用完整路徑 `C:\Program Files\Git\cmd\git.exe`。

### 交接檢查（新 agent 先做）

1. `git status`、`git log --oneline -5` 看目前工作樹與最近提交。
2. 讀 `updates.html` 最上面 2–3 筆，以及 `thai-core.js` 的 `CHANGELOG_ENTRIES` 尾端。
3. 核對下方版本表與 `index.html`／`course.html`／`sw.js` 是否一致。
4. 啟動伺服器，先跑一次 `tools/run-all.ps1` 確認 baseline 是綠的。
5. 改完內容務必同步 `updates.html`、`README.md`、`AGENTS.md`、版本與快取。

### 目前版本（2026-12-08）

| 項目 | 目前值 |
| :--- | :--- |
| 主程式入口 | `app.js?v=49` |
| 課程頁（含口語實戰附錄） | `course.html?v=22` |
| Tailwind CSS | `assets/tailwind.css?v=9` |
| Service Worker 快取 | `thai-workshop-v44` |
| PWA 預快取 | 38 個檔案 |

### 目前規模

- 961 張單字卡、40 個主分類（含全部）、8 個分類群組。
- 1,626 個詞典詞段、待補詞段 0。
- 265 句句型、25 篇對話、45 則俚語（25 俚語／20 粗口）、3 首歌詞（152 行）。
- 課程 12 單元、60 核心詞、300+ TTS；30 救命句型分散在 UNIT 2–11，不再重複列表。
- 口語資源 23 個分類、214 筆表格列；已自動略過 94 筆重複。
- 單字卡收藏使用穩定 `vocab-<hash>`；舊 `vocab-N` 由 `legacyId` 自動遷移。

---

## 0.1 使用者的簡單指令 → 預期做法（重要）

使用者通常只會給很短的指令，但期待 agent 自動補齊「內容品質、分類、去重、驗證、更新記錄、版本與 Git 流程」。不要只做字面上的最小改動。

### 常見指令對照

| 使用者說 | 真正要做的事 |
| :--- | :--- |
| 「新增單字／詞語」 | 新增一批實用單字卡；例句要自然、口語、禮貌；補 `rom/cn`；放進合適的分類／細分；補詞典；更新統計與 `updates.html` |
| 「繼續增加」 | 再做一批（通常 50 張以上），品質一致，不要用低品質內容湊數；先檢查不重複 |
| 「口語化」 | 把例句改成像泰國人日常會說的話；保留禮貌語尾（`ครับ/ค่ะ/นะ`），避免課本式直譯、過長或過度正式 |
| 「越多越好」 | 做有意義的大批量（例如 50 張），不是重複或空洞的句子；每張都要有真實使用情境 |
| 「不要重複」 | 先比對 `BASE_VOCAB_BY_CATEGORY` 的 `th`、`THAI_DICTIONARY`、課程內容；重複的卡／列要移除或自動略過 |
| 「分類太多」 | 合併過細的分類；口語類建議最多 3–4 個大分類，用細分／子分類保留差異 |
| 「清理」 | 合併分類、移除重複內容、刪除不再使用的程式／資料；單字卡收藏已用穩定 id，主要影響顯示順序，仍要說明顯示與資料變更 |
| 「課程有些內容一樣」 | 比對課程單元與附錄 B；重複的表格列／句型表移除或自動略過，保留課程專用教學文案 |
| 「修正第 X 句」 | 同時檢查 Thai、羅馬拼音、中文與來源；再掃描同類表格，修正所有相同錯誤 |
| 「更新 .md」 | 同步 `README.md`、`AGENTS.md`；必要時 `ACCESSIBILITY.md`；更新統計、日期與版本 |
| 「合併／推送」 | 先跑完整驗證，合併到 `main` 並推送；不要未驗證就推 main |
| 「v7／release」 | 建立並推送 `vN` 標籤，確認 GitHub Release 與 zip 附件完成 |
| 「建立分支」 | 內容／清理工作先開新分支，完成後 commit + push；除非明確要求，不要直接合併 main |

### 使用者重視的品質標準

1. **自然口語**：以泰國人日常真的會說的句子為主，不要逐字直譯或課本例句。
2. **禮貌但不死板**：依情境使用 `ครับ/ค่ะ/นะ/คะ`；不要每句都過度正式，也不要對長輩用太隨便的語氣。
3. **分類清楚但不要爆炸**：優先沿用既有分類；口語分類不要太細，必要時用細分／子分類。
4. **不重複**：新增前先查重；主程式、課程、附錄之間的重複要主動處理。
5. **可驗證**：所有新泰文都要進詞典；`missingDictionaryCount=0`、`missingCourseWords=0`。
6. **透明更新記錄**：內容變更要更新 `updates.html`，寫清楚「新增多少、在哪個分類、改了什麼、刪了什麼」。
7. **版本與文件同步**：更新 `README.md`、`AGENTS.md` 統計與版本；必要時升 `app.js?v=`、課程 `?v=`、CSS `?v=`、`CACHE_NAME`。
8. **Git 紀律**：內容變更用分支；推送前跑 `tools/run-all.ps1`；回報 commit、分支、PR 連結。

### 過去協作經驗（避免重犯）

- 口語資源不要另開獨立頁；應整合在 `course.html` 附錄 B，並依課程內容去重。
- 不要把整份口語 Markdown 複製進 `thai-vocab.js`；單詞才補詞典，完整句子留在附錄。
- 分類合併不再影響單字卡收藏（id 已改為泰文 hash）；舊 `vocab-N` 會在載入時自動遷移。
- UNIT 12 不要重複列 30 句型；句型留在 UNIT 2–11，UNIT 12 保留核心詞與測驗。
- 新內容完成後，使用者會期待 `updates.html`、`README.md`、`AGENTS.md` 一起更新，而不是只改資料。
- 使用者會用簡單一句話要求「繼續增加」；預期 agent 自動做完新增、分類、例句、詞典、驗證、更新記錄與推送分支。
- **改 Tailwind class 一定要重跑 `tools/build-css.ps1`**；曾因忘記重編，導致分頁間距 class 不存在、按鈕黏在一起。
- **不要用 `Get-Content`（無 `-Encoding UTF8`）搭配 `Set-Content` 原地改檔案**；會把中文變亂碼、甚至讓首頁 JS 失效。請用 edit 工具，或以 .NET `UTF8Encoding(false)` 讀寫。

---

## 1. 先讀什麼

1. `README.md`：功能、啟動、資料模型、修改指南、驗證、疑難排解。
2. 本文件：硬規則、改動位置、流程、地雷、Definition of Done。
3. `ACCESSIBILITY.md`：無障礙自動範圍與**尚未執行**的人工 WCAG／螢幕閱讀器清單。
4. 依修改類型讀對應檔案：
   - 資料：`thai-core.js`、`thai-vocab.js`、`thai-sentences.js`、`thai-dialogues.js`、`thai-slang.js`、`thai-lyrics.js`、`thai-dictionary.js`
   - 主程式：`app.js`、`js/*.js`
   - 課程：`course.html`、`js/course-data.js`
   - 口語資源：`course.html`（附錄 B）、`js/colloquial.js`、`js/colloquial-data.js`
   - PWA：`manifest.webmanifest`、`sw.js`、`js/pwa-register.js`
   - 更新記錄：`updates.html`
   - 樣式：`index.html`、`course.html`、`tailwind.config.js`、`assets/tailwind.input.css`

---

## 2. 不可違反的規則

### 2.1 ID 與陣列順序

1. 單字卡 id 由泰文 hash 生成（`vocab-<hash>`），分類或陣列順序改變都不會影響收藏。
2. 每張卡另有 `legacyId`（舊式 `vocab-N`），僅用於載入時把舊收藏一次性遷移到穩定 id。
3. 仍避免在既有分類陣列中間插入，以維持顯示順序與 `legacyId` 對應。
4. 新增分類一律加在 `CATEGORIES` 與 `BASE_VOCAB_BY_CATEGORY` 的**末端**。
5. 句型／對話／俚語／歌詞的 `id` 必須唯一；新增請用未使用過的 id。
6. 不要重新排序既有陣列；分類合併後收藏不會再錯位，但顯示順序仍會改變。

### 2.2 詞典與分詞

1. 所有泰文（單字、例句、句型、對話、俚語例句、歌詞）都必須被 `THAI_DICTIONARY` 覆蓋；`missingDictionaryCount` 必須為 0。
2. 不要加入 `ย`、`ง`、`ก`、`ป`、`เพ`、`งดัง` 這類單字殘段鍵；會破壞最長匹配。
3. 縮寫含句點（`พ.ศ.`、`ค.ศ.`）不要當卡片主詞；用完整詞 `พุทธศักราช`／`คริสต์ศักราช`。
4. 新增例句後，補齊缺的完整詞或複合詞；不要用單字母補丁。
5. 詞典鍵不要重複宣告；保留最完整的中文釋義。
6. 分詞／拆詞由 `js/dictionary.js` 負責；不要把分詞邏輯散落到 render 模組。
7. 疊字號 `ๆ` 只保留在詞典供拆解，**不要建立單字卡**（曾發生列表出現「疊字號」卡）。

### 2.3 必填欄位

- 單字：`th/rom/cn/exTh/exRom/exCn`
- 句型：`id/topic/th/rom/cn`
- 對話：`id/title/scene/lines[]`，每行 `speaker/th/rom/cn`
- 俚語：`id/severity/th/rom/cn/literal/usage/exTh/exRom/exCn`
- 歌詞：`id/title/artist/lines[]`，每行 `th/rom/cn`
- `severity` 只能是 `俚語` 或 `粗口`。

### 2.4 內容品質

1. 以本地人日常高頻用法為主；避免課本式直譯。
2. 男女語尾要正確：男 `ครับ/ผม`、女 `ค่ะ/ฉัน`；問句女用 `คะ`。
3. 粗口必須有「使用提醒」，明確標示可能冒犯；不要鼓勵對人使用。
4. 例句要自然，且盡量包含目標詞（片語／樣板例外可接受）。
5. 不要加入仇恨、歧視或鼓勵暴力的內容；粗口僅作語言理解。
6. 所有泰文旁要有羅馬拼音；課程對話要有中文翻譯。
7. 課程測驗選項只顯示泰文＋拼音，不顯示中文翻譯。
8. **中文翻譯要自然口語、意思對得上**：先理解泰文原意，再用台灣／香港人日常會講的中文改寫，不要逐字直譯或課本腔。名詞、動作、語氣（禮貌／撒嬌／抱怨）都要與原文一致。例如 `非常好吃`→`超好吃`、`您是否要一起前往`→`要不要一起去`；避免「非常、十分、您、是否、因此、然而、予以、進行」等書面腔，除非情境真的需要正式語氣。
9. **不可重複**：新增句型前，先確認不是既有句型或單字例句的翻版；驗證會檢查 `dupeSentences=0`、`sentenceVocabOverlap=0`。要表達同一個意思時，改用不同的自然說法，不要複製貼上。
10. **同一中文釋義不可對應多張不同泰文卡**：近義詞要用括號區分（例：`เริ่ม`「開始（做某事）」、`เริ่มต้น`「開始、起步」；`วิงเวียน`「頭暈（書面）」、`เวียนหัว`「頭暈（口語）」）。驗證會檢查 `dupeMeanings=0`。
11. **分類不要重疊**：新詞優先放進既有分類；不要一直新增混合分類，也不要用與上層分類同名的細分（例如上層已有「常用形容詞」，就不要在別的混合分類再放一個「常用形容詞」細分）。每個詞只放在一個正確分類，動詞歸動詞、形容詞歸形容詞、用品歸用品。
12. **以短期旅遊／日常聊天為主**：優先能直接用於點餐、問路、購物、住宿、求助、寒暄的句子；不要加入長期定居、辦公、開戶、繳費等對旅客用處低的內容。
13. **句子要完整可學**：實用句型以當地人真的會說的完整句為主（可含 `ครับ/ค่ะ/นะ`），不要只寫關鍵詞或半句；新增後要能同時學到單詞與整句用法。
14. **交付前全量檢查**：不只看新加的句型，單字例句、對話、俚語、歌詞與口語附錄的中文也要用同一標準掃一遍；發現直譯、死板、重複或意思對不上就改。

### 2.5 版本、快取與 PWA

- 改 `app.js`、`js/*.js` 或任何 `thai-*.js`：升 `index.html` 的 `app.js?v=N`（目前 45；`index.html` 的 modulepreload 也要同步）。
- 改 `course.html` 或 `js/course-data.js`：升課程連結與頁首版本（目前 22）。
- 改任何 Tailwind class：執行 `tools/build-css.ps1`，升 `assets/tailwind.css?v=N`（目前 9）。
- `index.html` 有首次造訪 splash；無頭瀏覽器（`navigator.webdriver` 或 `HeadlessChrome`）會自動跳過，不要把它算進視覺基準。
- 改任何列在 `sw.js` `PRECACHE` 的檔案：升 `sw.js` 的 `CACHE_NAME`（目前 `thai-workshop-v44`）。
- 改版面：確認畫面正確後執行 `tools/visual-check.ps1 -UpdateBaselines`，再跑一次不含 `-UpdateBaselines` 的比對。
- 全站 CSS 已設平滑捲動與隱藏捲軸；改版面時不要移除，並保留 `prefers-reduced-motion` 的 `scroll-behavior: auto` 覆寫。
- 資料模組由 import graph 載入；不要在 `index.html` 手動加七個資料 script。
- `tools/serve.ps1` 會送 `Cache-Control: no-store`；用 Live Server 時請 `Ctrl+F5` 或停用快取（ES Module 子檔沒有逐一加 `?v=`）。
- 文件修改不用升版，但要更新 README 最後更新日期與相關統計。

### 2.6 不要做

- 不要新增後端、npm、bundler 或框架，除非使用者明確要求；本專案的核心價值是無建置靜態執行。
- 不要手動編輯 `assets/tailwind.css` 或 `assets/icon-*.png`；用 build script。
- 不要手動編輯 `tools/baselines/` 的 PNG。
- 不要編輯 `.kilo/agent-manager.json`。
- 不要加入 secrets、金鑰、個資或追蹤碼。
- 不要刪除既有泰文內容或羅馬拼音來「簡化」。
- 不要宣稱未執行的無障礙／螢幕閱讀器測試已通過。
- 不要在 `file://` 下註冊 Service Worker 或測試 ES Modules。
- 不要在沒有說明的狀況下改 ID、陣列順序或課程核心詞數量。

### 2.7 口語資源

- 口語資源集中於 `js/colloquial-data.js`（`COLLOQUIAL_RESOURCE_SECTIONS` 結構化資料，ES Module），是 `course.html` 附錄 B 的單一來源；不要把整份資源複製進 `thai-vocab.js` 或 `thai-sentences.js`。網站執行期不抓取、也不解析任何 `.md` 檔。
- 資源中的單詞已補進 `THAI_DICTIONARY`（目前 1,626 詞段）；新增詞語仍先補詞典，完整句子留在附錄。
- `tools/colloquial-audit.html` 只剩非詞殘段（聲調／元音符號）；不要把它們加入詞典。
- 與主程式重複的資料列由附錄自動略過；不要因此新增重複卡片／句型。
- 若要把個別口語條目升級成正式卡片或句型，先確認 `th` 不存在，再走第 3 節的資料流程與詞典覆蓋檢查。
- 改 `.md` 或 `js/colloquial.js` 後，升課程 `course.html?v=N`；若改到預快取內容，也要升 `sw.js` 的 `CACHE_NAME`。

### 2.8 Git、分支與 Release

1. `origin` = `https://github.com/KanNinChun/Thai-Learning.git`；主分支 `main` 追蹤 `origin/main`。
2. Git 執行檔在 `C:\Program Files\Git\cmd\git.exe`；若終端機找不到 `git`，是 VS Code 在 Git 加入 PATH 前啟動，重啟 VS Code 即可，或在當前 PowerShell 重設 PATH：

   ```powershell
   $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
   ```

3. 改動前先 `git status`、`git diff`；驗證通過才 commit／push，不要未驗證就推 `main`。
4. 日常提交：

   ```powershell
   git add -A
   git commit -m "說明"
   git push
   ```

5. 較大或實驗性改動用分支＋PR：

   ```powershell
   git switch -c feature/xxx
   git add -A
   git commit -m "說明"
   git push -u origin feature/xxx
   ```

   在 GitHub 開 PR 合併；之後 `git switch main`、`git pull`。

6. Release 由標籤觸發：`.github/workflows/release.yml` 在推送 `v*`／`V*` 標籤時自動建立 GitHub Release、產生 release notes，並附上 `thai-workshop-<tag>.zip`（排除 `.git`、`.github`、`.kilo`、`.vscode`、`tools/`、`start.bat`、`*.zip`、`*.md`；網站資料全部是 HTML／JS，不需任何 `.md` 檔；同一標籤重複推送會覆蓋既有 Release，只保留一份 zip）。
7. 既有標籤 `V1`–`v7`；新版本延續編號（`v8`、`v9`…）。只 push commit 不會觸發 Release，必須 push 標籤：

   ```powershell
   git tag v8
   git push origin v8
   ```

   重發同一版本（覆寫 Release）：

   ```powershell
   git tag -d v7
   git push origin --delete v7
   git tag v7
   git push origin v7
   ```

8. Release 工作流程只打包，不會執行 `tools/run-all.ps1`；發佈前仍要本機驗證。
9. 不要未經使用者明確要求對 `main` force push；本專案曾用一次 force push 覆蓋遠端手動上傳的舊檔。

### 2.9 更新記錄頁（updates.html）

1. 每個項目都是 `<section data-update-entry data-update-date="YYYY-MM-DD" data-update-type="added|changed|removed" class="update-entry ..." aria-labelledby="唯一-id">`。
2. 日期與類型篩選、日期分組、0 筆自動停用、回到頂部都是 JS 依資料屬性處理；不要另寫死日期表。
3. 新 entry 放在最上面即可；JS 會依 `data-update-date` 由新到舊、同日依類型排序。
4. 缺 `data-update-date`／`data-update-type`／卡片 class 會讓篩選或樣式失效。
5. 某類型在選定日期為 0 筆時會自動停用並回到「全部」；完全沒有結果時顯示提示，不要改成留下空日期群組。

---

## 3. 我要改什麼 → 改哪裡

| 我要… | 主要檔案 | 同時要處理 |
| :--- | :--- | :--- |
| 新增單字卡 | `thai-vocab.js` | `thai-dictionary.js`、細分、統計、`app.js?v`、`CACHE_NAME` |
| 新增分類 | `thai-core.js`（`CATEGORIES`）＋`thai-vocab.js`（`BASE_VOCAB_BY_CATEGORY`） | `CATEGORY_GROUPS`、`SUBCATEGORY_BY_TH`、`REFINED_CATEGORY_BY_TH`、詞典、統計 |
| 新增群組 | `thai-core.js`（`CATEGORY_GROUPS`） | `validate.html` 的 `ungroupedCats` |
| 新增句型 | `thai-sentences.js` | `topic`／`subTopic`、詞典、統計 |
| 新增對話 | `thai-dialogues.js` | 每句 `speaker/th/rom/cn`、詞典 |
| 新增俚語／粗口 | `thai-slang.js` | `severity`、`literal`、`usage`、詞典 |
| 新增歌詞 | `thai-lyrics.js` | 每行 `th/rom/cn`、詞典 |
| 新增詞典詞 | `thai-dictionary.js` | `missingDictionaryCount=0` |
| 新單字進課程核心詞 | 卡片加 `courseCore: true` | `js/course-data.js`、`missingCourseWords=0` |
| 改課程核心詞／拼音解析 | `js/course-data.js` | `course.html`、課程版本、視覺基準 |
| 改主程式 UI | `index.html`、`js/render-*.js`、`js/filters.js` | Tailwind 重編、a11y、視覺基準 |
| 改搜尋／篩選 | `js/filters.js`、`js/events.js` | `ui-check`、空狀態、手機寬度 |
| 改 TTS | `js/audio.js` | 手動聽、按鈕名稱、離線限制 |
| 改分詞／拆詞 | `js/dictionary.js` | `validate.html`、待補詞段 |
| 改課程頁 | `course.html`、`js/course-data.js` | 課程版本、TTS 數量、測驗、視覺基準 |
| 新增口語例子 | `js/colloquial-data.js` | 課程附錄 B 自動讀取；重複列會自動略過 |
| 改口語實戰附錄 UI／解析 | `course.html`、`js/colloquial.js` | 課程版本、CSS、視覺基準 |
| 改 PWA | `manifest.webmanifest`、`sw.js`、`js/pwa-register.js` | `CACHE_NAME`、`validate-pwa` |
| 改無障礙 | `js/a11y.js`、`ACCESSIBILITY.md` | `a11y-check` |
| 改樣式 | HTML／JS 的 Tailwind class | `tools/build-css.ps1`、CSS 版本、視覺基準 |
| 改驗證 | `tools/*.ps1`、`tools/*.html` | 確保不依賴人工操作 |
| 新增更新記錄 | `updates.html` | `data-update-date`／`data-update-type`／卡片 class、`aria-labelledby`、版本與 `CACHE_NAME` |

> 新增單字卡不用指定 `id`；`js/derived.js` 會用泰文 hash 生成穩定 ID。改分類或排序只影響顯示順序，不會讓收藏錯位。

### 課程核心詞解析順序

1. `BASE_VOCAB_BY_CATEGORY` 中同泰文單字卡的 `rom`／`cn`。
2. `THAI_DICTIONARY` 精確條目。
3. `CORE_WORD_FALLBACK`。
4. `待補詞義`（驗證會抓）。

### 課程拼音解析順序

1. `THAI_DICTIONARY` 精確條目。
2. `PRACTICAL_SENTENCES` 精確句子。
3. `COURSE_TEXT_FALLBACK`（課程專用句）。

---

## 4. 正確工作流程

### Step 0：讀上下文

1. 讀 `README.md`、本文件；若碰無障礙，讀 `ACCESSIBILITY.md`。
2. 看 `index.html`／`course.html` 的容器與 id。
3. 看 `js/` 對應的 render／filter／state 模組。
4. 看要改的資料模組與 `js/course-data.js`；若碰口語資源，看 `js/colloquial-data.js` 與 `js/colloquial.js`。
5. 先跑一次 `tools/run-all.ps1` 確認目前 baseline 是綠的（伺服器要先啟動）。

### Step 1：確認範圍

- 是「新增內容」、「修正 UI」、「修正資料」、「PWA／快取」還是「重構」？
- 先列出受影響檔案、版本要升哪裡、要跑哪些驗證。
- 大於 3 個步驟請用 todo list。

### Step 2：資料修改

- 新分類：`thai-core.js` 的 `CATEGORIES`／`thai-vocab.js` 的 `BASE_VOCAB_BY_CATEGORY` 末端。
- 新細分：`thai-vocab.js` 的 `SUBCATEGORY_BY_TH`；細分按卡片數量由多到少排序，不需要 `preferredOrder`。
- 新群組：`thai-core.js` 的 `CATEGORY_GROUPS`。
- 新句型／對話／俚語／歌詞：各自 `thai-*.js`。
- 新詞典：`thai-dictionary.js` 的 `THAI_DICTIONARY`／`Object.assign` 區塊。
- 新資料模組：由 `thai-data.js` `import`；`index.html` 只載入 `app.js`。
- 想讓新單字進課程：卡片加 `courseCore: true`。
- 口語例子：預設只加到 `js/colloquial-data.js` 的 `COLLOQUIAL_RESOURCE_SECTIONS`，不要複製進主資料層；頁面會自動標記重複。
- 同步 README 統計與 `CHANGELOG_ENTRIES`（`thai-core.js`）。

### Step 3：UI 修改

- 沿用 Tailwind 與既有卡片樣式。
- 新篩選列要有：手機橫向滑動、桌面換行、active 狀態、count。
- 空狀態要有「清除篩選」。
- 按鈕要有 `aria-label`／`aria-pressed`；泰文加 `lang="th"`。
- 不要讓手機出現水平溢出。
- 新元件要考慮鍵盤操作、focus 可見、減少動態效果。

### Step 4：版本與快取

- 升 `app.js?v=N`／課程 `?v=N`／CSS `?v=N`／`sw.js` `CACHE_NAME`（依變更類型）。
- 若改 PWA 預快取清單，確認 `tools/validate-pwa.ps1` 的模組覆蓋檢查仍通過。
- 若改版面，先確認畫面再更新視覺基準。

### Step 5：驗證

1. `tools/run-validation.ps1`：PASS、missing 0、`missingCourseWords=0`。
2. `tools/validate-pwa.ps1`：`PWA PASS precache=38`（數字可能隨檔案增加）。
3. `tools/run-e2e.ps1`：PASS（含 UI、CSS、a11y、PWA、更新記錄頁、視覺）。
4. 手動開 index／course／colloquial 檢查新內容可顯示、朗讀、收藏與篩選。
5. 手機 600px（或 DevTools 模擬 390px）無水平溢出。
6. 課程對話有中文、泰文有拼音、測驗選項只有泰文＋拼音。
7. 口語資源：重複列會自動略過、搜尋可用。

### Step 6：收尾

- 更新 README 統計、功能描述、版本、近期變更。
- 更新 `CHANGELOG_ENTRIES`（資料變更時）。
- 更新視覺基準（版面變更時）。
- 回報：改了什麼、驗證結果、版本、已知限制。

---

## 5. 檔案責任（快速查）

| 檔案 | 責任 | 不要做 |
| :--- | :--- | :--- |
| `thai-dictionary.js` | 詞典資料與補充詞段 | 不要操作 DOM、不要加殘段 |
| `thai-core.js` | 分類、群組、映射、聲調指南、CHANGELOG | 不要放卡片資料 |
| `thai-vocab.js` | 單字卡、額外單字、細分 | 不要操作 DOM |
| `thai-sentences.js` | 句型、主題、細分 | 不要操作 DOM |
| `thai-dialogues.js` | 對話 | 不要操作 DOM |
| `thai-slang.js` | 俚語／粗口 | 不要操作 DOM |
| `thai-lyrics.js` | 歌詞 | 不要操作 DOM |
| `thai-data.js` | `import` 七個資料模組、`export THAI_WORKSHOP_DATA` | 不要放 UI／DOM 邏輯 |
| `app.js` | 主程式入口、`init()`、啟動畫面收尾、舊收藏遷移 | 不要硬編大量資料／渲染 |
| `js/derived.js` | `VOCAB_CARDS`、穩定 ID（`stableVocabId`）、`order` 排序、分類計數 | 不要操作 DOM |
| `js/dom.js` | `state`、`els`、storage、Toast、主題／語速／語尾 | 不要放資料 |
| `js/audio.js` | TTS 與備援音訊 | 不要放 UI 渲染 |
| `js/tts.js` | 朗讀語速設定（主程式／課程共用） | 不要放播放邏輯 |
| `js/dictionary.js` | 分詞、拆詞、待補詞段 | 不要放卡片資料 |
| `js/filters.js` | 三層篩選、篩選列、統計、聲調指南 | 不要直接操作音訊 |
| `js/controls.js` | 載入更多、全部顯示、無障礙補強 | 不要放篩選規則 |
| `js/render-*.js` | 各分頁渲染 | 不要重複篩選邏輯 |
| `js/tabs.js` | 分頁切換、目前分頁渲染、重設 | 不要放資料 |
| `js/events.js` | 事件綁定、`scheduleVocabRender` 篩選延後渲染 | 不要在事件中硬編大量 HTML |
| `js/self-intro.js` | 自我介紹產生器 | 不要放通用資料 |
| `js/a11y.js` | 自動補泰文 `lang="th"` | 不要改內容文字 |
| `js/course-data.js` | 課程核心詞、拼音解析與 fallback | 不要操作主程式 DOM |
| `js/colloquial.js` | 口語資源 Markdown 解析、搜尋、朗讀、重複標記 | 不要把資源複製進主資料層 |
| `course.html`（附錄 B） | 口語實戰資源 | 不要把整份 Markdown 手動複製進 HTML |
| `js/colloquial-data.js` | 口語資源單一來源（ES Module 常數） | 不要讓執行期依賴外部 `.md` |
| `js/colloquial.js` | 口語資源解析、搜尋、朗讀 | 不要把資料硬編進渲染函式 |
| `js/pwa-register.js` | Service Worker 註冊 | 不要在 `file://` 註冊 |
| `js/file-protocol-guard.js` | `file://` 提示 | 不要依賴 ES Module |
| `index.html` | DOM 骨架、Tailwind class、splash、入口 | 不要放大量 inline script／資料 |
| `course.html` | 課程內容、TTS、測驗 | 不要把主程式邏輯複製進來 |
| `assets/tailwind.css` | 編譯版 CSS | 不要手動編輯 |
| `assets/icon-*.png` | PWA 圖示 | 不要手動編輯 |
| `tailwind.config.js` | Tailwind 掃描與主題 | 不要移除 `darkMode: "class"` |
| `manifest.webmanifest` | PWA manifest | 不要移除 icons／start_url |
| `sw.js` | Service Worker、預快取 | 改預快取檔案要升 `CACHE_NAME` |
| `tools/*.ps1` | 驗證、伺服器、build | 不要略過失敗項目 |
| `updates.html` | 更新記錄頁（新增／改寫／移除與總數） | 不要與實際資料脫節；entry 要有 `data-update-date`／`data-update-type`／卡片 class |
| `tools/*.html` | 驗證頁 | 不要依賴人工操作 |
| `tools/colloquial-check.html` | 口語資源搜尋／隱藏重複／TTS 檢查 | 不要當成資料驗證 |
| `tools/colloquial-audit.html` | 口語資源重複與分類統計診斷 | 不要當成正式驗證 |
| `tools/baselines/` | 視覺基準 | 不要手動編輯 PNG |
| `README.md`／`AGENTS.md`／`ACCESSIBILITY.md` | 文件 | 不要與程式行為脫節 |

禁止直接編輯 `.kilo/agent-manager.json`。

---

## 6. 驗證命令與預期輸出

> 先啟動 `start.bat` 或 `tools/serve.ps1`。

### 6.1 一鍵驗證

```powershell
powershell -ExecutionPolicy Bypass -File "tools\run-all.ps1"
```

> 若伺服器埠不是 5500（例如被占用變成 5501／5502），加上 `-BaseUrl "http://127.0.0.1:5502"`。

預期：

```text
PASS
Thai Workshop data validation passed.
PWA PASS precache=38
Visual regression passed.
PASS
E2E smoke test passed: index + course (incl. colloquial appendix) + updates + UI + CSS + accessibility + PWA + visual.
```

### 6.2 資料驗證

```powershell
powershell -ExecutionPolicy Bypass -File "tools\run-validation.ps1"
```

或開 `http://127.0.0.1:5500/tools/validate.html`，必須看到：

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

> `courseCoreWords` 會依你新增的 `courseCore` 改變；硬條件是 `missingCourseWords=0`。

### 6.3 PWA 驗證

```powershell
powershell -ExecutionPolicy Bypass -File "tools\validate-pwa.ps1"
```

預期 `PWA PASS precache=38`。這會檢查：

- manifest JSON、icons、start_url、display。
- `sw.js` 的 `PRECACHE` 是否包含所有 `js/*.js`、`thai-*.js`、`app.js` 與 `js/colloquial-data.js`。
- index／course／colloquial 是否有 manifest 與 `pwa-register.js`。

### 6.4 E2E

```powershell
powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1"
```

檢查 index／course（含口語實戰附錄）、五分頁互動、附錄搜尋與隱藏重複、CSS、無障礙、PWA 靜態驗證、4 張視覺回歸。

### 6.5 視覺回歸

```powershell
powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1"
```

更新基準（只在確認畫面正確時）：

```powershell
powershell -ExecutionPolicy Bypass -File "tools\visual-check.ps1" -UpdateBaselines
```

### 6.6 手動頁面

| 頁面 | 用途 |
| :--- | :--- |
| `tools/validate.html` | 資料完整性 |
| `tools/ui-check.html` | 五分頁／搜尋／收藏／載入更多 |
| `tools/css-check.html` | 編譯 CSS 是否套用 |
| `tools/a11y-check.html` | 自動無障礙（`a11yErrors=0`） |
| `tools/pwa-check.html` | PWA runtime 快取（需真實瀏覽器） |
| `tools/colloquial-check.html` | 口語資源搜尋／隱藏重複／TTS |
| `tools/colloquial-audit.html` | 口語資源重複與分類統計診斷 |
| `tools/course-sharing-check.html` | 課程詞彙共用覆蓋診斷（非正式驗證） |

### 6.7 快速手動驗收

1. 首頁重新整理：第一次應看到 splash，載入後淡出；同一分頁再整理不應再出現。
2. 收藏遷移：在 DevTools 設定 `localStorage["thai_workshop_favorites_v1"] = "[\"vocab-1\"]"` 後重新載入，應自動變成 `vocab-<hash>`，收藏數正確。
3. 更新記錄：日期下拉＋類型可組合；0 筆類型停用；沒有結果會顯示提示；日期標題可點；回到頂部正常。
4. 390px：index／course／updates 無水平溢出，主分頁間距正常（手機 20px／桌面 24px）。
5. 深色／淺色、以及 DevTools 的「減少動態效果」各看一次。
6. 清除測試狀態：

   ```js
   localStorage.removeItem("thai_workshop_favorites_v1");
   sessionStorage.removeItem("thai_splash_seen");
   ```

---

## 7. 常見地雷（新 agent 必看）

| 地雷 | 會發生什麼 | 正確做法 |
| :--- | :--- | :--- |
| 在既有分類中間插入卡片 | 顯示順序改變（收藏已用穩定 hash，不會錯位） | 盡量加在末端；保持 `legacyId` 對應 |
| 加泰文但沒補詞典 | `missingDictionaryCount` > 0、拆詞破碎 | 補完整詞／複合詞，跑 validate 到 0 |
| 用單字母補詞典 | 最長匹配損壞（如 `หาร้าน` 被切壞） | 加完整詞，不加 `ย`／`ง`／`ก`／`ป` 等殘段 |
| 把 `พ.ศ.`／`ค.ศ.` 當卡片主詞 | 句點被當邊界，切出 `พ`／`ศ` | 用 `พุทธศักราช`／`คริสต์ศักราช` |
| 重複 `th` | App 去重後卡片消失 | 先搜尋既有 `th` |
| 忘記升 `app.js?v=` | 使用者看到舊程式 | 改 JS／資料後升版 |
| 忘記升課程 `?v=` | 課程頁舊快取 | 改 course／course-data 後升版 |
| 改 Tailwind class 沒重編 CSS | 新樣式不生效（例如分頁間距變 0） | 跑 `tools/build-css.ps1`，升 CSS 版本 |
| 只升 `app.js?v=` 沒升 `index.html` 的 modulepreload | 可能重複載入或拿到舊模組 | 兩處一起升 |
| 新增 update entry 少了 `data-update-date`／`data-update-type`／卡片 class | 日期篩選、排序或樣式失效 | 用完整 section 模板 |
| 把 splash 算進視覺基準 | 基準被啟動畫面污染 | 無頭瀏覽器會自動跳過，不要手動加 |
| 用 id 數字排序單字卡 | hash id 無法 parse | 用卡片 `order` 排序 |
| 混合分類再用與上層同名的細分 | 分類混淆（例如兩個「常用形容詞」） | 每詞只放一個正確分類；細分不可同名 |
| 改 `course.html` 任何內容（含 CSS 版本字串）沒升課程版 | 使用者看到舊課程 | 升 `course.html?v=` |
| 改預快取檔案沒升 `CACHE_NAME` | PWA 離線拿到舊檔 | 升 `sw.js` 的 `CACHE_NAME` |
| 新增 JS 模組沒加進 `PRECACHE` | 離線缺模組 | 加到 `sw.js`，跑 `validate-pwa.ps1` |
| 用 `--dump-dom` 測 Service Worker | 頁面停在 `running…` | runtime PWA 用真實瀏覽器開 `tools/pwa-check.html` |
| 把口語資源整份複製進 `thai-vocab.js`／`thai-sentences.js` | 大量重複、id／詞典負擔 | 保持 `js/colloquial-data.js` 為來源，用 `course.html` 附錄 B 顯示 |
| 口語頁的 `.md` 沒加進 `PRECACHE` | 離線頁面沒有內容 | 加入 `sw.js`，跑 `validate-pwa.ps1` |
| 口語 Markdown 表格欄位數不一致 | 表格錯位或內容被截斷 | 沿用同章節欄位數；改完看頁面與 `colloquial-check` |
| 口語 `fetch` 非同步導致 dump 空白 | E2E 看不到內容 | 已用 module top-level await；改動後跑 `run-e2e.ps1` |
| 直接開 `file://` | ES Modules 被 CORS 阻擋 | 用 `start.bat` 或 HTTP 伺服器 |
| 用 `?v=390` 截圖判斷手機 | Chrome 最小寬度鉗制，誤判 | 用 600px＋DevTools 手機模擬 |
| 手動編輯 `assets/tailwind.css` | 下次 build 被覆蓋 | 改 class 後重編 |
| 未確認畫面就更新視覺基準 | 把 regression 蓋掉 | 先確認 UI，再 `-UpdateBaselines` |
| 改 `.ps1` 非 ASCII 卻存成無 BOM UTF-8 | Windows PowerShell 5.1 解析錯誤 | `.ps1` 用 UTF-8 with BOM |
| 用 `Get-Content`（無 `-Encoding UTF8`）加 `Set-Content` 改檔案 | 中文變亂碼、首頁 JS 可能失效 | 用 edit 工具或 .NET `UTF8Encoding(false)` |
| 用全域字串替換改 HTML 內的 JS 字串 | 可能把 `<th>` 換成含引號字串，整個 course JS 掛掉 | 精準 edit；改完確認 course TTS 數量／Console |
| 在 `course.html` 加新模組但沒更新課程版本 | 使用者看到舊課程 | 升課程 `?v=` |
| 直接跑 `git` 卻找不到指令 | VS Code 在 Git 加入 PATH 前啟動 | 重啟 VS Code，或用 `C:\Program Files\Git\cmd\git.exe` |
| 未驗證就 push 到 `main` | 遠端直接壞掉 | 先跑 `tools/run-all.ps1`；大改用分支＋PR |
| 忘了推標籤 | 只有 commit，Release 不會產生 | `git push origin v8`（Release 只由標籤觸發） |
| 宣稱無障礙已完整通過 | 只跑了自動檢查 | 自動檢查 + `ACCESSIBILITY.md` 人工清單分開說明 |
| 承諾離線 TTS | 裝置沒有泰語 voice 時做不到 | 說明需裝置語音或連線備援 |
| 動態拼接 Tailwind class | Tailwind 掃不到，樣式消失 | 用完整 class 字串或 safelist |
| 把課程教學文案硬說成共用資料 | 文件與事實不符 | 核心詞與拼音共用；其餘文案仍課程專用 |
| 在 `tools/` 留下 `tmp-*.html`／`.audit` 檔 | 被 commit、混淆正式驗證 | 完成後刪除暫存檔 |
| 在 `index.html` 手動加七個資料 script | 與 ESM import graph 衝突 | 只載入 `app.js`；資料由 `thai-data.js` import |

---

## 8. Definition of Done

一個變更完成前，必須全部成立：

- [ ] `tools/run-validation.ps1` PASS。
- [ ] `tools/run-e2e.ps1` PASS（主程式＋課程＋更新記錄＋互動＋CSS＋無障礙＋PWA＋視覺）。
- [ ] `tools/a11y-check.html` 的 `a11yErrors=0`。
- [ ] `tools/validate-pwa.ps1` 輸出 `PWA PASS`。
- [ ] 視覺回歸無 FAIL（或已確認畫面並更新基準）。
- [ ] `missingDictionaryCount=0`。
- [ ] `missingCourseWords=0`。
- [ ] 無重複 id、無重複單字、無空欄位（`dupeCards=0`、`duplicateIds=0`）。
- [ ] `dupeSentences=0`、`sentenceVocabOverlap=0`、`dupeMeanings=0`。
- [ ] 新內容可在對應分頁看到並朗讀。
- [ ] 篩選／分頁／重設正常。
- [ ] 390px（或 600px）無水平溢出。
- [ ] 泰文有拼音；課程對話有中文。
- [ ] README 統計、功能描述、版本與日期已更新。
- [ ] `app.js?v=`／課程 `?v=`／CSS `?v=`／`CACHE_NAME` 已依變更升版。
- [ ] 若改 Tailwind class，已重新編譯 CSS 並升 `assets/tailwind.css?v=`。
- [ ] `index.html` 的 modulepreload 與 `app.js?v=` 已同步。
- [ ] 若改 `course.html`（含版本字串），已升課程 `?v=`。
- [ ] 更新記錄新 entry 有 `data-update-date`／`data-update-type`／卡片 class。
- [ ] 若改預快取檔案，已升 `CACHE_NAME`。
- [ ] CHANGELOG 已更新（資料變更時）。

---

## 9. 目前架構與已完成

### 已完成（2026-11-30）：現代化

1. 七個資料模組改 ES Modules，`thai-data.js` 組裝。
2. `app.js` 拆成 `js/` 的 derived／dom／audio／dictionary／filters／controls／render-*／tabs／events／self-intro。
3. 課程核心詞由 `js/course-data.js` 解析共用資料；`courseCore: true` 可自動進課程。
4. Tailwind 改編譯版 CSS，移除 CDN。

### 已完成（2026-12-01）：無障礙、視覺、啟動器、PWA

1. `tools/a11y-check.html` + `js/a11y.js`；自動檢查 landmark、skip link、標籤、按鈕名稱、tab、aria、重複 id、`th scope`、標題層級、泰文 `lang`、600px reflow。
2. `tools/visual-check.ps1` + `tools/baselines/`；4 張截圖像素比對。
3. `start.bat` + `tools/serve.ps1`；`file://` 提示。
4. PWA：manifest、Service Worker、註冊、圖示；`validate-pwa.ps1` 靜態驗證。
5. `ACCESSIBILITY.md`：人工 WCAG／NVDA／VoiceOver 清單。
6. Git 初始化並同步 GitHub（`KanNinChun/Thai-Learning`）；`.github/workflows/release.yml` 在推送 `v*`／`V*` 標籤時自動建立 Release（含 `thai-workshop-<tag>.zip`）。
7. 口語實戰：課程附錄 B（英文欄轉中文、保留羅馬拼音、重複列自動略過）與 3 個口語分類／198 張詞卡；155 張新卡附自然口語例句，另改寫 15 個偏書面例句。
8. 清理：7 個口語分類合併為 3 個；UNIT 12 重複的 30 句型表移除；附錄再依課程內容去重（230 → 214 列）。

### 已完成（2026-12-04）：內容、分類、收藏與體驗

1. 分類整理：移除混合分類，動詞／形容詞／家居用品／緊急求助各自歸位；每個詞只放一個正確分類，`dupeMeanings=0`。
2. 單字卡 ID 改為泰文 hash（`vocab-<hash>`），另有 `legacyId` 將舊 `vocab-N` 收藏自動遷移；排序改用 `order`。
3. TTS 統一走 `js/tts.js` 的 `speakThai()`；語速 0.5–0.8，預設 0.6；備援音訊會重新套用語速。
4. 更新記錄頁：真實日期分組、日期＋類型篩選、可點日期標題、回到頂部、`[hidden]` 修正與 0 筆自動停用。
5. 首頁 splash（首次造訪、無頭瀏覽器自動跳過）；INP 改善：待補詞段延後掃描、篩選先更新 UI 再渲染卡片、resize 用 rAF、`app.js` modulepreload。
6. 平滑捲動、隱藏頁面捲軸、主分頁置中並保留間距；Tailwind CSS 已重新編譯（v9）。
7. 390px 實測 index／course／updates 皆無水平溢出。

### 重要實作位置（2026-12-04）

| 功能 | 位置 |
| :--- | :--- |
| 單字卡穩定 ID／排序 | `js/derived.js`（`stableVocabId`、`card.order`、`legacyId`） |
| 舊收藏遷移 | `app.js`（`migrateLegacyFavorites`） |
| 篩選延後渲染（INP） | `js/events.js`（`scheduleVocabRender`） |
| 啟動畫面 | `index.html`（`#appSplash`、`window.hideAppSplash`、headless 跳過） |
| 更新記錄日期／類型篩選 | `updates.html` 的內嵌 script 與 CSS |
| TTS 語速與備援 | `js/tts.js`（`speakThai`） |
| 平滑捲動／隱藏捲軸 | `index.html`、`course.html`、`updates.html` 的 inline CSS |
| 資料驗證 | `tools/validate.html`（重複卡／句型／釋義／ID） |

### 仍屬限制

- 離線 TTS 仍需裝置泰語語音或連線備援。
- NVDA／VoiceOver 與完整 WCAG 人工稽核仍待執行。
- ES Modules 仍需 HTTP 伺服器（用 `start.bat`）。
- 課程教學文案仍為課程專用；詞彙拼音優先取自共用詞典。
- Google Fonts 離線可能退回系統字型。
- 若舊 `vocab-N` 收藏在之前分類合併後已經錯位，無法還原；只保證今後使用穩定 hash 不再位移。
- Splash 只在主程式 `index.html`；課程與更新頁沒有啟動畫面。
- 隱藏頁面捲軸是刻意的 UI 設計，需用滾輪／觸控／鍵盤捲動。

---

## 10. 回報格式建議

```text
完成：
- ...

驗證：
- tools/run-validation.ps1：PASS / missing 0 / missingCourseWords 0
- tools/validate-pwa.ps1：PWA PASS precache=...
- tools/run-e2e.ps1：PASS（UI、CSS、a11y、PWA、更新記錄、視覺）
- 頁尾：961 卡 / 265 句 / 25 對話 / 45 俚語

版本：
- index app.js?v=49；course ?v=22；assets/tailwind.css?v=9；CACHE_NAME=thai-workshop-v44

限制：
- 未執行的部分要明確說（例如 NVDA／VoiceOver 尚未實測）。
```

---

## 11. Agent 行為守則

- **先讀再改**：README → AGENTS → 對應模組；不要憑檔名猜架構。
- **先跑交接清單**（§0）：看 git 狀態、最近 changelog、版本表，再跑一次 `run-all.ps1`。
- **Tailwind class 改完必重編 CSS**：跑 `tools/build-css.ps1` 並升 CSS 版本，否則樣式不會生效。
- **不要用 `Get-Content`／`Set-Content`（無 UTF8）原地改檔**：用 edit 工具或 .NET `UTF8Encoding(false)`。
- **最小改動**：不要為了「順便」重排資料、改 ID、換框架或加入 bundler。
- **保持無建置執行**：新增依賴前先問使用者；本專案目前沒有 npm。
- **資料正確優先**：泰文、拼音、中文、禮貌語尾、粗口提醒都要檢查。
- **不要捏造驗證結果**：只回報實際跑過的命令與輸出。
- **不要宣稱人工測試已完成**：`ACCESSIBILITY.md` 的清單要真實執行後才能勾。
- **注意編碼**：檔案 UTF-8；PowerShell `.ps1` 若非 ASCII 要保留 BOM。
- **注意快取**：JS／課程／CSS／PWA 四種版本不要漏。
- **注意 PWA 範圍**：改預快取檔案就要升 `CACHE_NAME`。
- **注意課程 JS**：`course.html` 的 inline module 一旦語法錯誤，整頁 TTS／核心詞都會消失；改完至少確認 `class="speak"` 數量和 10 題測驗。
- **注意無障礙**：新互動要有名稱、鍵盤操作、焦點樣式；泰文要 `lang="th"`。
- **注意隱私**：沒有後端；收藏／進度只存 localStorage；沒有泰語 voice 時 TTS 會送文字到 Google Translate TTS。
- **文件同步**：改功能就更新 README；改規則就更新 AGENTS；改無障礙就更新 ACCESSIBILITY。

---

## 12. 效能與 UX 原則（2026-12-04）

- **首次載入**：`index.html` 的 splash 只在第一次造訪顯示；`navigator.webdriver` 或 `HeadlessChrome` 會自動跳過，避免污染測試與視覺基準。
- **互動優先**：分類／篩選點擊時先更新篩選列，單字卡渲染用 `scheduleVocabRender` 延後，降低 INP。
- **啟動成本**：待補詞段掃描用 `requestIdleCallback` 延後；不要放回 `init()` 同步執行。
- **尺寸變化**：`resize` 用 `requestAnimationFrame` 節流，不要每次都同步量測／重排。
- **列表**：維持分頁載入（PAGE_SIZE），不要一次渲染全部 961 張卡。
- **動畫**：尊重 `prefers-reduced-motion`；平滑捲動在 reduced motion 下要關閉。
- **捲軸**：頁面與橫向篩選列刻意隱藏捲軸，但滾輪／觸控／鍵盤捲動必須正常。
- **驗證**：每次改動後跑 `tools/run-all.ps1`；390px 與深色模式至少要手動看一次。

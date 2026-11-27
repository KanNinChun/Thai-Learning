# AGENTS.md — AI Agent 工作指南

> 本文件給未來的 AI coding agent／維護者使用。  
> 先讀 `README.md` 了解功能，再依本文件修改與驗證。  
> 最後更新：2026-11-27

---

## 1. 專案定位

純前端泰語學習工坊，無建置流程、無 npm、無測試框架。

- 主程式：`index.html` + `thai-data.js` + `app.js`
- 新手課程：`course.html`（獨立頁）
- 驗證頁：`tools/validate.html`（開發用，不出現在導覽）
- 文件：`README.md`、`AGENTS.md`

目前規模：
- 654 張單字卡、36 個主分類（含全部）
- 1,329 個詞典詞段
- 179 句句型、25 篇對話、45 則俚語（25 俚語／20 粗口）、1 首歌詞
- 課程 12 單元

---

## 2. 不可違反的規則

### 2.1 ID 與陣列順序
1. 單字卡 id 由 `CATEGORIES` 順序＋陣列順序生成（`vocab-N`）。
2. **不要在中間插入新單字卡**，會讓後續 id 位移、收藏錯亂。
3. 新增分類請加在 `CATEGORIES` 與 `BASE_VOCAB_BY_CATEGORY` 的**末端**。
4. 句型／對話／俚語／歌詞 id 必須唯一；新增用未使用過的 id。
5. 不要重新排序既有陣列。

### 2.2 詞典與分詞
1. 所有泰文（單字、例句、句型、對話、俚語例句、歌詞）都必須被 `THAI_DICTIONARY` 覆蓋；`tools/validate.html` 的 missing 必須為 0。
2. 不要加入 `ย`、`ง`、`ก`、`ป`、`เพ`、`งดัง` 這類單字殘段鍵；它們會破壞最長匹配。
3. 縮寫含句點（`พ.ศ.`、`ค.ศ.`）不要當卡片主詞；用完整詞 `พุทธศักราช`／`คริสต์ศักราช`。
4. 新增例句後，補齊缺的完整詞或複合詞；不要用單字母補丁。
5. 詞典鍵不要重複宣告；保留最完整的中文釋義。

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
4. 例句要自然，且盡量包含目標詞（片語/樣板例外可接受）。
5. 不要加入仇恨、歧視或鼓勵暴力的內容；粗口僅作語言理解。

### 2.5 快取與版本
- 修改 `app.js` 或 `thai-data.js` 後，把 `index.html` 的 script 查詢字串升版（目前 `?v=12`）。
- 修改 `course.html` 後，把首頁／頁尾課程連結升版（目前 `?v=6`）。
- 文件修改不需要升版，但要在 README 更新日期。

---

## 3. 檔案與責任

| 檔案 | 可改什麼 | 不要做什麼 |
| :--- | :--- | :--- |
| `thai-data.js` | 資料、分類映射、詞典、CHANGELOG | 不要操作 DOM、不要加入 UI 邏輯 |
| `app.js` | 渲染、狀態、TTS、搜尋、分頁 | 不要硬編大量資料；資料放 data 層 |
| `index.html` | DOM 骨架、Tailwind class、容器、入口 | 不要放大量 inline script／資料 |
| `course.html` | 課程內容、課程 TTS、測驗 | 不要把主程式邏輯複製進來 |
| `tools/validate.html` | 驗證規則 | 不要讓它依賴 `app.js` |
| `README.md` / `AGENTS.md` | 文件 | 不要與程式行為脫節 |

禁止直接編輯 `.kilo/agent-manager.json`。

---

## 4. 工作流程

### Step 0：讀上下文
1. 讀 `README.md` 與本文件。
2. 查看 `index.html` 的容器與 id。
3. 查看 `app.js` 對應的 render／filter／state。
4. 查看 `thai-data.js` 的資料結構與現有分類。

### Step 1：確認範圍
- 是「新增內容」、「修正 UI」、「修正資料」還是「重構」？
- 先列出受影響檔案與驗證方式。
- 大於 3 個步驟請用 todo list。

### Step 2：資料修改
- 新分類：加在 `CATEGORIES`／`BASE_VOCAB_BY_CATEGORY` 末端。
- 新細分：更新 `SUBCATEGORY_BY_TH` 與 `preferredOrder`。
- 新群組分類：更新 `thai-data.js` 的 `CATEGORY_GROUPS`。
- 新詞典：加到 `THAI_DICTIONARY` 的 `Object.assign` 區塊。
- 同步 README 統計與 CHANGELOG。

### Step 3：UI 修改
- 沿用 Tailwind 與現有卡片樣式。
- 新篩選列要有：手機橫向滑動、桌面換行、active 狀態、count。
- 空狀態要有「清除篩選」。
- 按鈕要有 `aria-label`／`aria-pressed`，泰文加 `lang="th"`。
- 不要讓手機出現水平溢出。

### Step 4：驗證
1. 開 `tools/validate.html`，必須 PASS、missing 0。
2. 用瀏覽器或無頭 Chrome 開 `index.html`，檢查：
   - 頁尾統計正確。
   - 三層分類正常。
   - 新內容可顯示、朗讀、收藏。
   - 分頁／載入更多／重設正常。
   - 390–600px 無溢出。
3. 修改課程時另開 `course.html` 檢查：
   - 對話中文翻譯無缺。
   - 泰文都有拼音；對話下方、清單行內。
   - 測驗選項只有泰文＋拼音。
   - 進度與 TTS 正常。

### Step 5：收尾
- 升 `?v=N`。
- 更新 README 統計與變更摘要。
- 更新 `CHANGELOG_ENTRIES`（資料層變更時）。
- 回報：改了什麼、驗證結果、版本、已知限制。

---

## 5. 驗證命令

### 5.1 資料驗證
```text
http://127.0.0.1:5500/tools/validate.html
```
必須看到：
```text
PASS
dupeCards=0
duplicateIds=0
badCards=0 badSentences=0 badDialogues=0 badSlang=0
missingDictionaryCount=0
slangSeverities=俚語 / 粗口
categoryGroups=7 unknownGroupCats=0 ungroupedCats=0
```

### 5.2 無頭 Chrome
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-sandbox --virtual-time-budget=5000 --dump-dom http://127.0.0.1:5500/index.html'
```

### 5.3 手機截圖
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-sandbox --hide-scrollbars --window-size=600,1000 --screenshot="C:\Users\User\AppData\Local\Temp\kilo\check.png" http://127.0.0.1:5500/index.html'
```
注意：Windows headless Chrome 對 `--window-size=390` 可能鉗制最小寬度，建議用 600px 檢查版面，再用 DevTools 行動模擬確認 390px。

### 5.4 Live Server 快取
- 修改後看不到 → `Ctrl + F5`。
- 確認伺服器根目錄：`C:\Users\User\OneDrive\桌面\IIQE資料\test`。
- 必要時重啟 Live Server。
- 檢查頁首版本（課程 v6；index script v12）。

---

## 6. 常見錯誤與避免方式

| 錯誤 | 後果 | 正確做法 |
| :--- | :--- | :--- |
| 在中間插入單字卡 | 後續 id 位移、收藏錯亂 | 加新分類在末端 |
| 用單字母補詞典 | 分詞破碎（`หาร้าน`→`หาร+้าน`） | 加完整詞／複合詞 |
| 把 `พ.ศ.` 當卡片 | 句點切出 `พ`、`ศ` | 用 `พุทธศักราช` |
| 重複 `th` | App 去重後卡片消失 | 先搜尋既有 `th` |
| 只加卡片不加詞典 | 待補詞段增加 | 跑 validate，補到 0 |
| 把對話拼音用 block 放進 `<li>` | 句子斷行、出現怪圓點 | 只有對話 `<p><br>` 用 block；清單用 inline |
| 忘記升 `?v=` | 使用者看到舊快取 | 升 script／課程版本 |
| 分類只加資料沒加群組 | 新分類不出現在群組 | 在 `thai-data.js` 的 `CATEGORY_GROUPS` 加入分類 |
| 用 `?v=390` 截圖判斷手機 | Chrome 寬度鉗制，誤判溢出 | 用 600px＋DevTools 模擬 |

---

## 7. 功能列表（目前）

### 主程式
- 五大分頁：單字卡、實用句型、情景對話、俚語髒話、歌曲歌詞。
- 三層單字篩選：群組 → 主分類 → 細分。
- 自我介紹產生器（名字／國家／興趣／食物；男女性別語尾）。
- 搜尋（泰文／拼音／中文）、收藏、隱藏中文、慢速語音、語尾切換。
- 單字／句型／對話／俚語／歌詞的朗讀、收藏、逐詞拆解。
- 對話與歌詞展開／收合、底部收合按鈕。
- 分批載入、全部顯示（單字卡每次 +50）。
- 待補詞段偵測與報告。
- 深淺色、手機自適應、無障礙與減少動態效果。

### 新手課程
- 12 單元、300+ TTS、全頁泰文拼音、對話中文翻譯。
- 60 核心詞、30 救命句型、10 題新手選擇測驗。
- 單元進度儲存、44 輔音附錄、12 週計畫、常見錯誤。

### 資料
- 654 張單字卡、36 分類、1,329 詞典詞段。
- 179 句型、25 對話、45 俚語、1 歌詞。

---

## 8. Definition of Done

一個變更完成前，必須全部成立：

- [ ] `tools/validate.html` PASS。
- [ ] 待補詞段 0。
- [ ] 無重複 id、無重複單字、無空欄位。
- [ ] 新內容可在對應分頁看到並朗讀。
- [ ] 篩選／分頁／重設正常。
- [ ] 手機寬度無水平溢出。
- [ ] 泰文有拼音；課程對話有中文。
- [ ] README 統計與功能描述已更新。
- [ ] `?v=N` 已升版。
- [ ] CHANGELOG 已更新（資料變更時）。

---

## 9. 已知技術債與下一步

- `thai-data.js` 尚未拆模組（單字／句型／對話／詞典）。
- 沒有自動化測試框架；目前靠 validate 頁＋無頭 Chrome。
- Tailwind CDN；正式上線可改編譯 CSS。
- 尚無 PWA／離線快取；TTS 依賴裝置語音。
- 課程與主程式資料分開，新增單字不會自動進課程。

---

## 10. 回報格式建議

```text
完成：
- ...
驗證：
- tools/validate.html：PASS / missing 0
- 頁尾：654 卡 / 179 句 / 25 對話 / 45 俚語
- 手機/桌面：正常
版本：
- index script ?v=N；course ?v=M
限制：
- ...
```

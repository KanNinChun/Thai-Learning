# 無障礙（Accessibility）檢查

> 最後更新：2026-12-01  
> 本文件說明本專案已自動化的無障礙檢查、尚未自動化的手動項目，以及建議的螢幕閱讀器實測流程。

---

## 1. 自動化檢查（已整合進 E2E）

### 1.1 執行方式

```powershell
powershell -ExecutionPolicy Bypass -File "tools\run-e2e.ps1"
```

或單獨開啟：

```text
http://127.0.0.1:5500/tools/a11y-check.html
```

### 1.2 已涵蓋項目

- 頁面 `<html lang>` 與 `main` landmark 數量。
- 「跳到主要內容」連結與目標存在。
- 重複 `id`。
- 按鈕／連結的可讀名稱（含 icon-only 按鈕）。
- 表單欄位是否有 `<label>`、`aria-label` 或 `aria-labelledby`。
- 圖片 `alt`。
- `tab`／`tabpanel` 的 `aria-selected`、`aria-controls`、`aria-labelledby`。
- `aria-controls`／`aria-labelledby` 參照是否存在。
- `tabindex > 0`（會破壞焦點順序）。
- `aria-hidden="true"` 內是否藏有可聚焦元素。
- 表格 `th` 是否有 `scope`。
- 標題層級是否跳級。
- 泰文葉節點是否有 `lang="th"`。
- 600px 寬度是否水平溢出。

### 1.3 目前結果

- `a11yErrors=0`
- `a11yWarnings=0`
- index／course 在 600px 寬度無水平溢出。

---

## 2. 手動檢查清單（尚未自動化）

以下項目需要在實際瀏覽器與輔助技術中人工確認；本文件不宣稱已完成。

### 2.1 鍵盤操作

- [ ] 從頁首按 `Tab`，第一個焦點應是可見的「跳到主要內容」。
- [ ] 所有互動元素（搜尋、分頁、篩選、收藏、朗讀、展開／收合、測驗選項）都可用鍵盤到達與操作。
- [ ] 焦點順序合理，沒有鍵盤陷阱。
- [ ] 焦點樣式清楚可見（尤其深色模式）。
- [ ] 分頁可用方向鍵／Home／End 切換。

### 2.2 螢幕閱讀器實測

#### NVDA + Chrome／Edge（Windows）

- [ ] 開啟 `start.bat` 後以 NVDA 瀏覽 index。
- [ ] 確認 landmark 報讀（header／main／footer）。
- [ ] 確認分頁名稱、選取狀態與面板切換會報讀。
- [ ] 確認泰文卡片以泰語發音（`lang="th"`）；中文說明以中文發音。
- [ ] 確認朗讀／收藏按鈕有可讀名稱與 `aria-pressed` 狀態。
- [ ] 確認 Toast 訊息會透過 live region 報讀。
- [ ] 確認課程頁的單元、表格、測驗選項可依序瀏覽。

#### VoiceOver + Safari（macOS／iOS）

- [ ] 使用 VoiceOver rotor 檢查 landmarks、headings、links、form controls。
- [ ] 確認 skip link 可用。
- [ ] 確認泰文與中文的語言切換自然。
- [ ] 確認課程進度、測驗回饋與 TTS 按鈕可操作。

### 2.3 縮放與重排

- [ ] 200% 縮放不遺失內容或功能。
- [ ] 400% 縮放／320 CSS px 寬度下可垂直閱讀，不需水平捲動（表格可用區域捲動）。
- [ ] 手機橫向與直向皆可操作。

### 2.4 顏色與視覺

- [ ] 使用 axe DevTools 或 Lighthouse 檢查對比。
- [ ] 深色／淺色模式的主要文字、按鈕、提示訊息對比足夠。
- [ ] 不只靠顏色傳達狀態（例如答對／答錯同時有文字與圖示）。
- [ ] 尊重 `prefers-reduced-motion`。

### 2.5 表單與錯誤

- [ ] 搜尋、自我介紹選單、課程測驗都有可見標籤。
- [ ] 錯誤或未作答狀態有文字說明，不只變色。
- [ ] 必填／選填狀態明確。

### 2.6 語言與 TTS

- [ ] 頁面主要語言為繁體中文，泰文片段有 `lang="th"`。
- [ ] 裝置沒有泰語語音時，會顯示清楚的替代說明。
- [ ] 離線時閱讀與測驗可用；TTS 若無裝置泰語語音會提示需連線或安裝語音。

### 2.7 PWA／離線

- [ ] 以 `start.bat` 開啟後，重新整理可正常載入。
- [ ] 在支援的瀏覽器可看到「安裝應用程式」。
- [ ] 第一次線上載入後，離線仍可開啟 index／course 與瀏覽已快取內容。
- [ ] 手動 runtime 檢查頁：`http://127.0.0.1:5500/tools/pwa-check.html` 應顯示 `OK pwa cache`。

---

## 3. 建議工具

- axe DevTools（瀏覽器擴充）
- Lighthouse Accessibility 類別
- NVDA（Windows，免費）
- VoiceOver（macOS／iOS，內建）
- 瀏覽器 DevTools 的 Accessibility Tree 與對比檢查器

---

## 4. 已知限制

- 自動化檢查只涵蓋可規則化的項目，不能取代人工 WCAG 2.1 AA 稽核。
- 尚未在此環境執行 NVDA／VoiceOver 實測；第 2 節為待執行清單。
- 顏色對比、焦點可見性、螢幕閱讀器朗讀品質仍需人工確認。

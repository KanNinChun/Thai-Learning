import {
  THAI_DICTIONARY,
  VOCAB_CARDS,
  PRACTICAL_SENTENCES,
  SITUATIONAL_DIALOGUES,
  SLANG_ENTRIES,
  SONG_LYRICS,
} from "./derived.js";
import { els, escapeHtml, escapeAttr, showToast } from "./dom.js";
  // 效能最佳化：快取最長詞典鍵值與逐詞拆解結果，並預先建立分類計數索引，避免每次渲染或切換分頁重複掃描
  let cachedSortedDictKeys = null;
  function getSortedDictKeys() {
    if (!cachedSortedDictKeys) {
      cachedSortedDictKeys = Object.keys(THAI_DICTIONARY).sort(
        (a, b) => b.length - a.length,
      );
    }
    return cachedSortedDictKeys;
  }
  window.getSortedDictKeys = getSortedDictKeys;

  const segmentCache = new Map();
  const breakdownHtmlCache = new Map();
  const MISSING_REPORT_STYLES = `
    <style>
      body {
        margin: 0;
        padding: 24px 16px 48px;
        background: #020617;
        color: #e2e8f0;
        font-family: 'Noto Sans TC', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
        line-height: 1.6;
      }
      .wrap {
        max-width: 960px;
        margin: 0 auto;
        display: grid;
        gap: 20px;
      }
      .card {
        background: #0f172a;
        border: 1px solid #1e293b;
        border-radius: 16px;
        padding: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 12px;
      }
      h1, h2 {
        margin: 0;
        color: #f8fafc;
      }
      h1 { font-size: 1.25rem; }
      h2 { font-size: 1.05rem; }
      .sub {
        color: #94a3b8;
        font-size: 0.875rem;
        margin: 4px 0 0;
      }
      .copy-btn {
        background: #0d9488;
        color: #ffffff;
        border: none;
        border-radius: 10px;
        padding: 8px 14px;
        font-size: 0.875rem;
        font-weight: 600;
        cursor: pointer;
      }
      .copy-btn:hover { background: #14b8a6; }
      pre {
        margin: 0;
        padding: 14px;
        max-height: 360px;
        overflow-y: auto;
        background: #020617;
        border: 1px solid #1e293b;
        border-radius: 12px;
        color: #5eead4;
        font-size: 0.85rem;
        overflow-x: auto;
        white-space: pre-wrap;
        word-break: break-word;
      }
    </style>
  `;

  /**
   * 收集目前詞彙、句型、對話與俚語中尚未收錄於 THAI_DICTIONARY 的泰文詞段。
   * 改用 segmentThaiText 進行最長詞典比對，避免把整句泰文誤算成單一待補詞段。
   * 資料為靜態內容，首次計算後快取，避免每次渲染重複掃描全站。
   */
  let missingSegmentsCache = null;

  function collectMissingSegments() {
    if (missingSegmentsCache) return missingSegmentsCache;
    const counts = new Map();

    const recordSegment = (seg, source) => {
      const clean = String(seg || "").trim();
      if (!clean || !/[\u0E00-\u0E7F]/.test(clean)) return;
      const entry = THAI_DICTIONARY[clean];
      if (entry && entry.cn && entry.cn !== "待補詞義") return;

      const prev = counts.get(clean) || {
        seg: clean,
        count: 0,
        sources: new Set(),
      };
      prev.count += 1;
      prev.sources.add(source);
      counts.set(clean, prev);
    };

    const collectFromText = (text, source) => {
      const pieces = segmentThaiText(text);
      pieces.forEach((p) => {
        if (!p.rom && (!p.cn || p.cn === "待補詞義")) {
          recordSegment(p.th, source);
        }
      });
    };

    (VOCAB_CARDS || []).forEach((c) => {
      collectFromText(c.th, `單字:${c.th}`);
      collectFromText(c.exTh, `單字例句:${c.th}`);
    });
    (PRACTICAL_SENTENCES || []).forEach((sen) => {
      collectFromText(sen.th, `句型:${sen.th}`);
    });
    (SITUATIONAL_DIALOGUES || []).forEach((dlg) => {
      (dlg.lines || []).forEach((line) => {
        collectFromText(line.th, `對話:${dlg.title}`);
      });
    });
    (SLANG_ENTRIES || []).forEach((slang) => {
      collectFromText(slang.th, `俚語:${slang.th}`);
      collectFromText(slang.exTh, `俚語例句:${slang.th}`);
    });
    (SONG_LYRICS || []).forEach((song) => {
      (song.lines || []).forEach((line) => {
        collectFromText(line.th, `歌詞:${song.title}`);
      });
    });
    const result = Array.from(counts.values()).map((item) => ({
      seg: item.seg,
      count: item.count,
      sources: Array.from(item.sources).join("、"),
    }));
    missingSegmentsCache = result;
    return result;
  }

  /**
   * 開啟深色主題的「待補詞段」獨立視窗，包含條列清單、詞典補字模板與雙一鍵複製按鈕。
   */
  function openMissingSegmentsWindow() {
    const missing = collectMissingSegments();
    const listText = missing.length
      ? missing
          .map(
            (m, i) =>
              `${i + 1}. ${m.seg}（出現 ${m.count} 次｜來源：${m.sources}）`,
          )
          .join("\n")
      : "目前沒有待補詞段（0 筆）。";

    const templateEntries = missing
      .map((m) => `  ${JSON.stringify(m.seg)}: { rom: '', cn: '' },`)
      .join("\n");
    const templateText = `const MISSING_DICTIONARY_ENTRIES = {\n${templateEntries}\n};`;

    const win = window.open("", "_blank");
    if (!win) {
      showToast("瀏覽器阻擋了彈出視窗，請允許開新分頁後再試一次");
      return;
    }

    win.document.open();
    win.document.write(`<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>待補詞段清單與模板（深色模式）</title>
  ${MISSING_REPORT_STYLES}
</head>
<body>
  <div class="wrap">
    <section class="card">
      <div class="head">
        <div>
          <h1>一、待補詞段清單（共 ${missing.length} 筆）</h1>
          <p class="sub">深色模式檢視 · 與補字模板一致的區塊呈現（支援區內捲動）</p>
        </div>
        <button id="copyListBtn" type="button" class="copy-btn">一鍵複製清單</button>
      </div>
      <pre id="listBlock">${escapeHtml(listText)}</pre>
    </section>

    <section class="card">
      <div class="head">
        <div>
          <h2>二、詞典補字模板</h2>
          <p class="sub">可直接複製並填入 THAI_DICTIONARY 的 rom 與 cn</p>
        </div>
        <button id="copyTplBtn" type="button" class="copy-btn">一鍵複製全部</button>
      </div>
      <pre id="tplBlock">${escapeHtml(templateText)}</pre>
    </section>
  </div>
  <script>
    (function () {
      const rawList = ${JSON.stringify(listText)};
      const rawTpl = ${JSON.stringify(templateText)};
      function copyValue(text, btn) {
        const finish = () => {
          const orig = btn.textContent;
          btn.textContent = '已複製！';
          setTimeout(() => { btn.textContent = orig; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(finish).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            finish();
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          finish();
        }
      }
      document.getElementById('copyListBtn').addEventListener('click', function () {
        copyValue(rawList, this);
      });
      document.getElementById('copyTplBtn').addEventListener('click', function () {
        copyValue(rawTpl, this);
      });
    })();
  <\/script>
</body>
</html>`);
    win.document.close();
  }

  function ensureMissingDetectorButton() {
    const count = collectMissingSegments().length;
    let btn = document.getElementById("openMissingReportBtn");

    // 若舊按鈕誤放在 categoryBar 內，先移出並重新放回 header 右上角工具列
    if (btn && els.categoryBar && els.categoryBar.contains(btn)) {
      btn.remove();
      btn = null;
    }

    if (!btn) {
      const headerToolbar =
        (els.toneGuideBtn && els.toneGuideBtn.parentElement) ||
        document.querySelector("header .flex.items-center.gap-2");
      if (!headerToolbar) return;

      btn = document.createElement("button");
      btn.id = "openMissingReportBtn";
      btn.type = "button";
      btn.addEventListener("click", openMissingSegmentsWindow);
      headerToolbar.insertBefore(btn, els.toneGuideBtn || null);
    }

    btn.textContent = `待補詞段 (${count})`;
    btn.className =
      "px-3 py-2 rounded-xl text-xs font-semibold border border-amber-400 bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-300 hover:bg-amber-50/60 dark:hover:bg-slate-700/80 transition cursor-pointer";
    btn.classList.toggle("hidden", count === 0);
  }

  function syncMissingDetectorButtonVisibility() {
    ensureMissingDetectorButton();
  }
  /**
   * 將泰文句子依詞典做最長優先比對拆解，讓學習者可逐詞點擊朗讀與查看拼音中文。
   */
  const SORTED_DICT_KEYS = Object.keys(THAI_DICTIONARY).sort(
    (a, b) => b.length - a.length,
  );

  function segmentThaiText(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    if (segmentCache.has(raw)) {
      return segmentCache.get(raw);
    }

    const chunks = raw.split(
      /(\s+|[·、，。！？：；「」『』（）()\[\]"'.,!?:/\\-]+)/,
    );
    const result = [];

    for (const chunk of chunks) {
      if (
        !chunk ||
        /^(\s+|[·、，。！？：；「」『』（）()\[\]"'.,!?:/\\-]+)$/.test(chunk)
      ) {
        continue;
      }

      if (!/[\u0E00-\u0E7F]/.test(chunk)) {
        result.push({
          th: chunk,
          rom: "",
          cn: "外來詞／標記",
        });
        continue;
      }

      const leadingVowels = new Set(["เ", "แ", "โ", "ใ", "ไ"]);
      let idx = 0;
      let unknownBuffer = "";

      const flushUnknown = () => {
        if (!unknownBuffer) return;
        let trimmed = unknownBuffer;
        // 若尾端帶有前導母音，先拆出留給下一個詞節比對，避免把「นิดเ」等斷成殘詞
        let trailingVowel = "";
        if (
          trimmed.length > 1 &&
          leadingVowels.has(trimmed[trimmed.length - 1])
        ) {
          trailingVowel = trimmed[trimmed.length - 1];
          trimmed = trimmed.slice(0, -1);
        }
        const dictEntry = THAI_DICTIONARY[trimmed];
        if (dictEntry) {
          result.push({
            th: trimmed,
            rom: dictEntry.rom,
            cn: dictEntry.cn,
          });
        } else if (!leadingVowels.has(trimmed)) {
          result.push({
            th: trimmed,
            rom: "",
            cn: "待補詞義",
          });
        }
        if (trailingVowel) {
          idx -= 1;
        }
        unknownBuffer = "";
      };

      const sortedKeys = getSortedDictKeys();
      while (idx < chunk.length) {
        let matchedKey = null;
        for (const key of sortedKeys) {
          if (chunk.startsWith(key, idx)) {
            const nextChar = chunk[idx + key.length] || "";
            // 若匹配後緊接著單獨的前導母音字元且該字元無法獨立成詞，將前導母音併入目前詞段避免斷裂
            if (leadingVowels.has(nextChar)) {
              const combined = key + nextChar;
              if (THAI_DICTIONARY[combined]) {
                matchedKey = combined;
                break;
              }
            }
            matchedKey = key;
            break;
          }
        }

        if (matchedKey) {
          flushUnknown();
          // 疊字號 ๆ 併入前一個詞，讓「วันๆ」顯示為 wan-wan，而不是獨立詞段。
          if (matchedKey === "ๆ" && result.length) {
            const prev = result[result.length - 1];
            prev.th += "ๆ";
            if (prev.rom && prev.rom !== "（疊字號）") {
              prev.rom = prev.rom + "-" + prev.rom;
            } else {
              prev.rom = " ๆ";
            }
            idx += matchedKey.length;
            continue;
          }
          const info = THAI_DICTIONARY[matchedKey] || {};
          result.push({
            th: matchedKey,
            rom: info.rom || "",
            cn: info.cn || "待補詞義",
          });
          idx += matchedKey.length;
        } else {
          unknownBuffer += chunk[idx];
          idx += 1;
        }
      }

      flushUnknown();
    }

    segmentCache.set(raw, result);
    return result;
  }

  function renderWordBreakdownHtml(thaiText) {
    const cacheKey = String(thaiText || "").trim();
    if (!cacheKey) return "";
    if (breakdownHtmlCache.has(cacheKey)) {
      return breakdownHtmlCache.get(cacheKey);
    }

    const segments = segmentThaiText(cacheKey);
    if (!segments.length) {
      breakdownHtmlCache.set(cacheKey, "");
      return "";
    }

    const chipsHtml = segments
      .map((seg) => {
        const romLine = seg.rom
          ? `<span class="block text-[11px] font-mono text-teal-600 dark:text-teal-300 leading-tight">${escapeHtml(seg.rom)}</span>`
          : "";
        return `
          <button
            type="button"
            class="word-seg-btn group text-left px-2.5 py-1.5 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-900/70 hover:border-teal-400 dark:hover:border-teal-500 hover:bg-teal-50/60 dark:hover:bg-slate-800 transition cursor-pointer"
            data-speak="${escapeAttr(seg.th)}"
            title="點擊朗讀「${escapeAttr(seg.th)}」"
          >
            <span lang="th" class="block text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-300 leading-snug">${escapeHtml(seg.th)}</span>
            ${romLine}
            <span class="cn-text block text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">${escapeHtml(seg.cn)}</span>
          </button>
        `;
      })
      .join("");

    const html = `
      <div class="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/60">
        <div class="text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1.5">逐詞拆解（點擊詞段可單獨聽發音）</div>
        <div class="flex flex-wrap gap-1.5">${chipsHtml}</div>
      </div>
    `;
    breakdownHtmlCache.set(cacheKey, html);
    return html;
  }
export {
  getSortedDictKeys,
  segmentThaiText,
  renderWordBreakdownHtml,
  collectMissingSegments,
  openMissingSegmentsWindow,
  ensureMissingDetectorButton,
  syncMissingDetectorButtonVisibility,
};

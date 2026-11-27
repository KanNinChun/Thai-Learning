(function () {
  "use strict";

  /**
   * 改進紀錄（CHANGELOG）：
   * - 2026-11-24：移除與既有內容重複的詞彙與句子，改為補齊真正新增的日常旅遊會話、對話與詞典詞段。
   * - 2026-11-24：細分單字卡分類，新增「飲料飲品」、「口味與忌口」、「問路與乘車」、「付款與找零」，讓日常點餐、搭車與結帳詞彙更清楚好找。
   * - 2026-11-24：再補充日常聽說與旅遊溝通詞語、句型、第 7 篇對話與對應詞典詞段。
   * - 2026-11-24：新增餐具名稱、少甜與少辣點餐詞彙、實用句型與對應詞典詞段，方便實地點餐。
   * - 2026-11-25：新增「連接詞」主分類、細分面向、常用連接詞單字卡與對應詞典詞段，並完整保留既有 UI 與功能。
   * - 2026-11-26：新增「常用否定（ไม่...）」主分類、細分面向、常用ไม่詞語與例句，並補齊對應詞典詞段。
   */

  const THAI_DATA = window.THAI_WORKSHOP_DATA || {};
  const CHANGELOG_ENTRIES = Array.isArray(THAI_DATA.CHANGELOG_ENTRIES)
    ? THAI_DATA.CHANGELOG_ENTRIES
    : [];
  const CATEGORIES = Array.isArray(THAI_DATA.CATEGORIES)
    ? THAI_DATA.CATEGORIES
    : ["全部"];
  const CATEGORY_GROUPS =
    Array.isArray(THAI_DATA.CATEGORY_GROUPS) && THAI_DATA.CATEGORY_GROUPS.length
      ? THAI_DATA.CATEGORY_GROUPS
      : [{ name: "全部", categories: null }];
  const REFINED_CATEGORY_BY_TH = THAI_DATA.REFINED_CATEGORY_BY_TH || {};
  const SUBCATEGORY_BY_TH = THAI_DATA.SUBCATEGORY_BY_TH || {};
  const TONE_GUIDE = Array.isArray(THAI_DATA.TONE_GUIDE)
    ? THAI_DATA.TONE_GUIDE
    : [];
  const MASSAGE_VOCAB = Array.isArray(THAI_DATA.MASSAGE_VOCAB)
    ? THAI_DATA.MASSAGE_VOCAB
    : [];
  const BODY_PARTS_VOCAB = Array.isArray(THAI_DATA.BODY_PARTS_VOCAB)
    ? THAI_DATA.BODY_PARTS_VOCAB
    : [];
  const CONNECTOR_VOCAB = Array.isArray(THAI_DATA.CONNECTOR_VOCAB)
    ? THAI_DATA.CONNECTOR_VOCAB
    : [];
  const BASE_VOCAB_BY_CATEGORY = THAI_DATA.BASE_VOCAB_BY_CATEGORY || {};
  const EXTRA_VOCAB_BY_CATEGORY = THAI_DATA.EXTRA_VOCAB_BY_CATEGORY || {};
  const EXTRA_PRACTICAL_SENTENCES = Array.isArray(
    THAI_DATA.EXTRA_PRACTICAL_SENTENCES,
  )
    ? THAI_DATA.EXTRA_PRACTICAL_SENTENCES
    : [];
  const PRACTICAL_SENTENCES = Array.isArray(THAI_DATA.PRACTICAL_SENTENCES)
    ? THAI_DATA.PRACTICAL_SENTENCES
    : [];
  const SITUATIONAL_DIALOGUES = Array.isArray(THAI_DATA.SITUATIONAL_DIALOGUES)
    ? THAI_DATA.SITUATIONAL_DIALOGUES
    : [];
  const SLANG_ENTRIES = Array.isArray(THAI_DATA.SLANG_ENTRIES)
    ? THAI_DATA.SLANG_ENTRIES
    : [];
  const SONG_LYRICS = Array.isArray(THAI_DATA.SONG_LYRICS)
    ? THAI_DATA.SONG_LYRICS
    : [];
  const THAI_DICTIONARY = THAI_DATA.THAI_DICTIONARY || {};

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
   * 安全存取 localStorage 的輔助工具，避免在無痕模式或受限環境拋出例外。
   */
  const DEBUG_PREFIX = "[ThaiWorkshop]";
  function dbgLog(...args) {
    try {
      console.log(DEBUG_PREFIX, ...args);
    } catch (err) {
      // 忽略主控台記錄例外
    }
  }
  function dbgWarn(...args) {
    try {
      console.warn(DEBUG_PREFIX, ...args);
    } catch (err) {
      // 忽略主控台記錄例外
    }
  }
  function dbgError(...args) {
    try {
      console.error(DEBUG_PREFIX, ...args);
    } catch (err) {
      // 忽略主控台記錄例外
    }
  }

  dbgLog("app.js 開始載入", { readyState: document.readyState });

  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (err) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (err) {
        // 忽略受限儲存空間例外
      }
    },
  };

  const STORAGE_KEYS = {
    theme: "thai_workshop_theme_v1",
    tab: "thai_workshop_tab_v1",
    favorites: "thai_workshop_favorites_v1",
    hideCn: "thai_workshop_hide_cn_v1",
    slowRate: "thai_workshop_slow_rate_v1",
    speakerGender: "thai_workshop_speaker_gender_v1",
    category: "thai_workshop_category_v1",
    categoryGroup: "thai_workshop_category_group_v1",
    subCategory: "thai_workshop_sub_category_v1",
    sentenceTopic: "thai_workshop_sentence_topic_v1",
    sentenceSubTopic: "thai_workshop_sentence_subtopic_v1",
    slangSeverity: "thai_workshop_slang_severity_v1",
  };

  function getCardSubCategory(card) {
    if (!card) return "一般常用";
    const thTrim = String(card.th || "").trim();
    if (Object.prototype.hasOwnProperty.call(SUBCATEGORY_BY_TH, thTrim)) {
      return SUBCATEGORY_BY_TH[thTrim];
    }
    if (card.category === "數字時間") {
      const rank = getNumberSortRank(card);
      if (rank <= 10) return "1～10 基礎數字";
      if (rank <= 20) return "位數與大數字";
      return "日期與時間單位";
    }
    if (card.category === "情緒狀態") {
      const positiveOrEncourage = new Set([
        "ดีใจ",
        "สบายใจ",
        "ตื่นเต้น",
        "ผ่อนคลาย",
        "ประทับใจ",
        "โล่งใจ",
        "ภูมิใจ",
        "สู้ๆ นะ",
        "สู้ๆ",
        "มั่นใจ",
      ]);
      return positiveOrEncourage.has(thTrim)
        ? "正向與鼓勵"
        : "疲憊／壓力／情緒起伏";
    }
    return "一般常用";
  }

  function getNumberSortRank(card) {
    if (!card || card.category !== "數字時間") return 999;

    const num1To10Order = {
      หนึ่ง: 1,
      สอง: 2,
      สาม: 3,
      สี่: 4,
      ห้า: 5,
      หก: 6,
      เจ็ด: 7,
      แปด: 8,
      เก้า: 9,
      สิบ: 10,
    };

    const thTrim = String(card.th || "").trim();
    if (Object.prototype.hasOwnProperty.call(num1To10Order, thTrim)) {
      return num1To10Order[thTrim];
    }

    const scaleNumberOrder = {
      ยี่สิบ: 11,
      ร้อย: 12,
      พัน: 13,
      หมื่น: 14,
      แสน: 15,
      ล้าน: 16,
      ศูนย์: 17,
    };
    if (Object.prototype.hasOwnProperty.call(scaleNumberOrder, thTrim)) {
      return scaleNumberOrder[thTrim];
    }

    const cnTrim = String(card.cn || "").trim();
    if (/^(一|二|兩|三|四|五|六|七|八|九|十|百|千|萬|億|零|第)/.test(cnTrim)) {
      return 20;
    }

    return 100;
  }

  /**
   * 計算相關屬性單字卡的群組與程度排序權重（例如：辣／少辣／不要辣、甜／少甜／不甜、冰水／冷水／熱水等）。
   * 群組編號依學習情境與屬性關聯重新編排，確保同屬性詞彙連續聚集、程度由淺到深或由常見到延伸排序。
   */
  function getAttributeSortKey(card) {
    if (!card) {
      return { groupRank: 999, itemRank: 999 };
    }

    const thTrim = String(card.th || "").trim();
    const cnTrim = String(card.cn || "").trim();
    const combined = `${thTrim} ${cnTrim}`;

    // 1. 辣度與重口味群組：不辣 -> 少辣／微辣 -> 辣一點點 -> 辣 -> 重口味／濃郁
    const spicyOrder = {
      ไม่เผ็ด: 1,
      เผ็ดน้อย: 2,
      เผ็ดนิดหน่อย: 3,
      เผ็ด: 4,
      รสจัด: 5,
    };
    if (Object.prototype.hasOwnProperty.call(spicyOrder, thTrim)) {
      return { groupRank: 10, itemRank: spicyOrder[thTrim] };
    }

    // 2. 甜度群組：不甜／無糖 -> 少甜／微甜 -> 甜一點點 -> 甜
    const sweetOrder = {
      ไม่หวาน: 1,
      หวานน้อย: 2,
      หวานนิดหน่อย: 3,
      หวาน: 4,
    };
    if (Object.prototype.hasOwnProperty.call(sweetOrder, thTrim)) {
      return { groupRank: 20, itemRank: sweetOrder[thTrim] };
    }

    // 3. 鹹度／清淡度群組：太清淡 -> 太鹹
    const saltyOrder = {
      จืดไป: 1,
      เค็มไป: 2,
    };
    if (Object.prototype.hasOwnProperty.call(saltyOrder, thTrim)) {
      return { groupRank: 30, itemRank: saltyOrder[thTrim] };
    }

    // 4. 忌口／不加配料群組：不加香菜 -> 不加青菜 -> 不要加肉 -> 不加內臟 -> 不加大蒜
    const noIngredientOrder = {
      ไม่ใส่ผักชี: 1,
      ไม่ใส่ผัก: 2,
      ไม่ใส่เนื้อสัตว์: 3,
      ไม่ใส่เครื่องใน: 4,
      ไม่ใส่กระเทียม: 5,
    };
    if (Object.prototype.hasOwnProperty.call(noIngredientOrder, thTrim)) {
      return { groupRank: 40, itemRank: noIngredientOrder[thTrim] };
    }

    // 5. 蛋類料理群組：蛋 -> 荷包蛋 -> 泰式煎蛋 -> 水煮蛋 -> 半熟蛋 -> 溏心蛋 -> 炒蛋 -> 滷蛋 -> 鹹蛋 -> 皮蛋
    const eggOrder = {
      ไข่: 1,
      ไข่ดาว: 2,
      ไข่เจียว: 3,
      ไข่ต้ม: 4,
      ไข่ลวก: 5,
      ไข่ยางมะตูม: 6,
      ไข่คน: 7,
      ไข่พะโล้: 8,
      ไข่เค็ม: 9,
      ไข่เยี่ยวม้า: 10,
    };
    if (Object.prototype.hasOwnProperty.call(eggOrder, thTrim)) {
      return { groupRank: 50, itemRank: eggOrder[thTrim] };
    }

    // 6. 肉類與海鮮群組：雞肉 -> 豬肉 -> 脆皮豬肉 -> 牛肉 -> 蝦
    const meatOrder = {
      ไก่: 1,
      หมู: 2,
      หมูกรอบ: 3,
      เนื้อ: 4,
      กุ้ง: 5,
    };
    if (Object.prototype.hasOwnProperty.call(meatOrder, thTrim)) {
      return { groupRank: 60, itemRank: meatOrder[thTrim] };
    }

    // 7. 麵條種類群組：細河粉 -> 寬河粉 -> 細米粉 -> 黃麵 -> 冬粉
    const noodleOrder = {
      เส้นเล็ก: 1,
      เส้นใหญ่: 2,
      เส้นหมี่: 3,
      บะหมี่: 4,
      วุ้นเส้น: 5,
    };
    if (Object.prototype.hasOwnProperty.call(noodleOrder, thTrim)) {
      return { groupRank: 70, itemRank: noodleOrder[thTrim] };
    }

    // 8. 單點飯類與湯麵群組：打拋豬肉飯 -> 打拋雞肉飯 -> 海南雞飯 -> 脆皮豬肉飯 -> 叉燒飯 -> 豬腳飯 -> 蝦仁炒飯 -> 冬蔭功湯 -> 瀑布湯麵 -> 醬油炒河粉
    const riceDishOrder = {
      ข้าวกะเพราหมูสับ: 1,
      ข้าวกะเพราไก่: 2,
      ข้าวมันไก่: 3,
      ข้าวหมูกรอบ: 4,
      ข้าวหมูแดง: 5,
      ข้าวขาหมู: 6,
      ข้าวผัดกุ้ง: 7,
      ต้มยำกุ้ง: 8,
      ก๋วยเตี๋ยวน้ำตก: 9,
      ผัดซีอิ๊ว: 10,
    };
    if (Object.prototype.hasOwnProperty.call(riceDishOrder, thTrim)) {
      return { groupRank: 80, itemRank: riceDishOrder[thTrim] };
    }

    // 9. 街頭小吃與烤串群組
    const snackOrder = {
      ไก่ปิ้ง: 1,
      หมูปิ้ง: 2,
      ลูกชิ้นปิ้ง: 3,
      หมูสะเต๊ะ: 4,
      ส้มตำ: 5,
      ผัดไทย: 6,
      ข้าวเหนียวมะม่วง: 7,
      โรตี: 8,
      กล้วยปิ้ง: 9,
      ข้าวเกรียบปากหม้อ: 10,
      ทอดมัน: 11,
      ปอเปี๊ยะทอด: 12,
    };
    if (Object.prototype.hasOwnProperty.call(snackOrder, thTrim)) {
      return { groupRank: 90, itemRank: snackOrder[thTrim] };
    }

    // 10. 常見水果群組
    const fruitOrder = {
      มะม่วง: 1,
      แตงโม: 2,
      สับปะรด: 3,
      มะพร้าว: 4,
      กล้วย: 5,
      ทุเรียน: 6,
    };
    if (Object.prototype.hasOwnProperty.call(fruitOrder, thTrim)) {
      return { groupRank: 100, itemRank: fruitOrder[thTrim] };
    }

    // 11. 水與溫度／冰塊群組：白開水 -> 冰水／冷水 -> 熱水 -> 冰塊
    const waterTempOrder = {
      น้ำเปล่า: 1,
      น้ำเย็น: 2,
      น้ำร้อน: 3,
      น้ำแข็ง: 4,
    };
    if (Object.prototype.hasOwnProperty.call(waterTempOrder, thTrim)) {
      return { groupRank: 110, itemRank: waterTempOrder[thTrim] };
    }

    // 12. 茶類飲品群組
    const teaOrder = {
      ชาไทย: 1,
      ชานม: 2,
      ชานมไข่มุก: 3,
      ชาเขียว: 4,
      ชามะนาว: 5,
      ชาดำเย็น: 6,
    };
    if (Object.prototype.hasOwnProperty.call(teaOrder, thTrim)) {
      return { groupRank: 120, itemRank: teaOrder[thTrim] };
    }

    // 13. 咖啡飲品群組
    const coffeeOrder = {
      กาแฟร้อน: 1,
      กาแฟเย็น: 2,
      อเมริกาโน่: 3,
      ลาเต้: 4,
      คาปูชิโน่: 5,
    };
    if (Object.prototype.hasOwnProperty.call(coffeeOrder, thTrim)) {
      return { groupRank: 130, itemRank: coffeeOrder[thTrim] };
    }

    // 14. 氣泡與酒精飲品群組
    const sodaBeerOrder = {
      น้ำอัดลม: 1,
      น้ำโซดา: 2,
      เบียร์: 3,
    };
    if (Object.prototype.hasOwnProperty.call(sodaBeerOrder, thTrim)) {
      return { groupRank: 140, itemRank: sodaBeerOrder[thTrim] };
    }

    // 15. 果汁與果昔冰沙群組
    const juiceOrder = {
      น้ำผลไม้: 1,
      น้ำมะพร้าว: 2,
      น้ำมะม่วง: 3,
      น้ำส้ม: 4,
      น้ำสับปะรด: 5,
      น้ำแตงโม: 6,
      น้ำมะนาว: 7,
      น้ำปั่น: 8,
    };
    if (Object.prototype.hasOwnProperty.call(juiceOrder, thTrim)) {
      return { groupRank: 150, itemRank: juiceOrder[thTrim] };
    }

    // 16. 奶類飲品群組
    const milkOrder = {
      นมสด: 1,
      นมถั่วเหลือง: 2,
    };
    if (Object.prototype.hasOwnProperty.call(milkOrder, thTrim)) {
      return { groupRank: 160, itemRank: milkOrder[thTrim] };
    }

    // 17. 餐具與用餐物品群組
    const tablewareOrder = {
      ช้อน: 1,
      ส้อม: 2,
      ตะเกียบ: 3,
      หลอด: 4,
      ชาม: 5,
      จาน: 6,
      ขอทิชชู่หน่อย: 7,
    };
    if (Object.prototype.hasOwnProperty.call(tablewareOrder, thTrim)) {
      return { groupRank: 170, itemRank: tablewareOrder[thTrim] };
    }

    // 18. 方向與路線指示群組：直走 -> 左轉 -> 右轉 -> 這裡 -> 哪裡
    const directionOrder = {
      ตรงไป: 1,
      เลี้ยวซ้าย: 2,
      เลี้ยวขวา: 3,
      ตรงนี้: 4,
      ไปไหน: 5,
    };
    if (Object.prototype.hasOwnProperty.call(directionOrder, thTrim)) {
      return { groupRank: 180, itemRank: directionOrder[thTrim] };
    }

    // 19. 出入口與站點／路況群組
    const transitOrder = {
      สถานี: 1,
      ทางเข้า: 2,
      ทางออก: 3,
      แผนที่: 4,
      รอบรถ: 5,
      รถติดมาก: 6,
      เปิดมิเตอร์: 7,
      จอดตรงนี้: 8,
      จอดหน้านี้ได้ไหม: 9,
      ลงตรงไหน: 10,
      ถึงหรือยัง: 11,
      ถึงหรือยังครับ: 12,
      มีที่จอดรถไหม: 13,
    };
    if (Object.prototype.hasOwnProperty.call(transitOrder, thTrim)) {
      return { groupRank: 190, itemRank: transitOrder[thTrim] };
    }

    // 20. 價格與議價程度群組
    const priceOrder = {
      เท่าไหร่: 1,
      ถูกมาก: 2,
      ลดได้เท่าไหร่: 3,
      ลดได้ไหม: 4,
      ลดราคา: 5,
      ราคาพิเศษ: 6,
      แพงไป: 7,
    };
    if (Object.prototype.hasOwnProperty.call(priceOrder, thTrim)) {
      return { groupRank: 200, itemRank: priceOrder[thTrim] };
    }

    // 21. 付款／收據／裝袋群組
    const paymentOrder = {
      เงินสด: 1,
      รับบัตร: 2,
      ใบเสร็จ: 3,
      ใส่ถุง: 4,
      แยกถุงได้ไหม: 5,
      เช็กบิล: 6,
    };
    if (Object.prototype.hasOwnProperty.call(paymentOrder, thTrim)) {
      return { groupRank: 210, itemRank: paymentOrder[thTrim] };
    }

    // 22. 尺寸／款式／試穿看貨群組
    const shoppingCheckOrder = {
      ดูเฉยๆ: 1,
      มีของไหม: 2,
      ของใหม่ไหม: 3,
      มีไซส์ใหญ่ไหม: 4,
      สีอื่น: 5,
      ลองใส่: 6,
      เปลี่ยนได้ไหม: 7,
    };
    if (Object.prototype.hasOwnProperty.call(shoppingCheckOrder, thTrim)) {
      return { groupRank: 220, itemRank: shoppingCheckOrder[thTrim] };
    }

    // 23. 快慢與多寡對比群組：快 -> 慢 -> 很多 -> 很少
    const contrastOrder = {
      เร็ว: 1,
      ช้า: 2,
      เยอะมาก: 3,
      น้อยมาก: 4,
    };
    if (Object.prototype.hasOwnProperty.call(contrastOrder, thTrim)) {
      return { groupRank: 230, itemRank: contrastOrder[thTrim] };
    }

    // 24. 按摩力道與痠痛程度群組：輕一點 -> 力道／手勁 -> 重一點 -> 痛 -> 非常痠 -> 太大力
    const massageForceOrder = {
      เบาๆ: 1,
      น้ำหนักมือ: 2,
      หนักหน่อย: 3,
      เจ็บ: 4,
      เมื่อยมาก: 5,
      แรงไป: 6,
    };
    if (Object.prototype.hasOwnProperty.call(massageForceOrder, thTrim)) {
      return { groupRank: 240, itemRank: massageForceOrder[thTrim] };
    }

    // 25. 按摩類型群組：泰式按摩 -> 精油按摩 -> 腳底按摩 -> 肩頸按摩 -> 指壓按穴 -> 草藥熱敷
    const massageTypeOrder = {
      นวดไทย: 1,
      นวดน้ำมัน: 2,
      นวดเท้า: 3,
      นวดบ่าไหล่: 4,
      กดจุด: 5,
      ประคบสมุนไพร: 6,
    };
    if (Object.prototype.hasOwnProperty.call(massageTypeOrder, thTrim)) {
      return { groupRank: 250, itemRank: massageTypeOrder[thTrim] };
    }

    // 26. 身體部位群組：笑容／眼神／笑聲／五官 -> 頭頸肩背腰 -> 手腳與心
    const bodyPartOrder = {
      รอยยิ้ม: 1,
      ตา: 2,
      สายตา: 3,
      เสียงหัวเราะ: 4,
      แก้ม: 5,
      ปาก: 6,
      ผม: 7,
      หัว: 8,
      คอ: 9,
      บ่า: 10,
      ไหล่: 11,
      หลัง: 12,
      เอว: 13,
      มือ: 14,
      ขา: 15,
      เท้า: 16,
      หัวใจ: 17,
    };
    if (Object.prototype.hasOwnProperty.call(bodyPartOrder, thTrim)) {
      return { groupRank: 260, itemRank: bodyPartOrder[thTrim] };
    }

    // 27. 連接詞群組：並列遞進 -> 轉折對比 -> 因果推論 -> 條件假設 -> 時間與選擇
    const connectorOrder = {
      และ: 1,
      แล้วก็: 2,
      นอกจากนี้: 3,
      แถมยัง: 4,
      "ทั้ง...และ...": 5,
      แต่: 6,
      แต่ว่า: 7,
      ถึงแม้ว่า: 8,
      อย่างไรก็ตาม: 9,
      กลับกัน: 10,
      เพราะ: 11,
      เพราะว่า: 12,
      เลย: 13,
      ดังนั้น: 14,
      ทำให้: 15,
      ถ้า: 16,
      ถ้าหากว่า: 17,
      ไม่งั้น: 18,
      เผื่อว่า: 19,
      ก่อนที่จะ: 20,
      หลังจากที่: 21,
      ระหว่างที่: 22,
      หรือว่า: 23,
    };
    if (Object.prototype.hasOwnProperty.call(connectorOrder, thTrim)) {
      return { groupRank: 270, itemRank: connectorOrder[thTrim] };
    }

    // 28. 常用否定（ไม่...）群組
    const negativeOrder = {
      ไม่เอา: 1,
      ไม่มี: 2,
      ไม่ใช่: 3,
      ไม่ได้: 4,
      ไม่ต้อง: 5,
      ไม่เป็นไร: 6,
      ไม่เป็นไรเลย: 7,
      ไม่รู้: 8,
      ไม่เข้าใจ: 9,
      ไม่แน่ใจ: 10,
      ไม่สะดวก: 11,
      ไม่ว่าง: 12,
      ไม่ยุ่ง: 13,
      ไม่ทัน: 14,
      ไม่ลืม: 15,
      ไม่จริง: 16,
      ไม่ชอบ: 17,
      ไม่พอ: 18,
      ไม่แพง: 19,
      ไม่ไกล: 20,
      ไม่ดี: 21,
      ไม่อร่อย: 22,
      ไม่ไหว: 23,
      ไม่กล้า: 24,
      ไม่หิว: 25,
      ไม่ง่วง: 26,
      ไม่เหนื่อย: 27,
      ไม่เหมือนเดิม: 28,
    };
    if (Object.prototype.hasOwnProperty.call(negativeOrder, thTrim)) {
      return { groupRank: 280, itemRank: negativeOrder[thTrim] };
    }

    // 29. 通用字面屬性兜底（例如含「少／微／不／多／大／小／熱／冰」的延伸詞）
    if (combined.includes("不") || combined.includes("無")) {
      return { groupRank: 300, itemRank: 1 };
    }
    if (
      combined.includes("少") ||
      combined.includes("微") ||
      combined.includes("一點")
    ) {
      return { groupRank: 300, itemRank: 2 };
    }
    if (
      combined.includes("辣") ||
      combined.includes("甜") ||
      combined.includes("鹹") ||
      combined.includes("酸")
    ) {
      return { groupRank: 300, itemRank: 3 };
    }

    return { groupRank: 900, itemRank: 999 };
  }

  function normalizeMeaningKey(meaning) {
    return String(meaning || "")
      .replace(/（日常延伸）/g, "")
      .trim()
      .toLowerCase();
  }

  const EXTENDED_VOCAB_SEEDS = Array.isArray(window.EXTENDED_VOCAB_SEEDS)
    ? window.EXTENDED_VOCAB_SEEDS
    : [];

  /**
   * 整合各分類單字卡並去除重複泰文／羅馬拼音＋中文組合。
   */
  function buildAllVocabCards() {
    const cards = [];
    const seenTh = new Set();
    const seenRomCn = new Set();
    let idCounter = 1;
    const targetCats = CATEGORIES.filter((c) => c !== "全部");

    const addUniqueCandidate = (cat, seed) => {
      if (!seed || !seed.th) return;
      const cleanTh = String(seed.th).trim();
      const cleanRom = String(seed.rom || "").trim();
      const cleanCn = normalizeMeaningKey(seed.cn);

      if (!cleanTh || seenTh.has(cleanTh)) return;

      const romCnKey = `${cleanRom.toLowerCase()}||${cleanCn}`;
      if (cleanRom && cleanCn && seenRomCn.has(romCnKey)) return;

      seenTh.add(cleanTh);
      if (cleanRom && cleanCn) {
        seenRomCn.add(romCnKey);
      }

      const refinedCategory = REFINED_CATEGORY_BY_TH[cleanTh] || cat;

      const cardObj = {
        id: `vocab-${idCounter++}`,
        category: refinedCategory,
        subCategory: "一般常用",
        th: cleanTh,
        rom: cleanRom,
        cn: cleanCn,
        exTh: String(seed.exTh || cleanTh).trim(),
        exRom: String(seed.exRom || cleanRom).trim(),
        exCn: String(seed.exCn || cleanCn).trim(),
      };
      cardObj.subCategory = getCardSubCategory(cardObj);

      cards.push(cardObj);
    };

    for (const cat of targetCats) {
      const baseList = BASE_VOCAB_BY_CATEGORY[cat] || [];
      for (const seed of baseList) {
        addUniqueCandidate(cat, seed);
      }
    }

    for (const extSeed of EXTENDED_VOCAB_SEEDS) {
      const cat = targetCats.includes(extSeed.cat)
        ? extSeed.cat
        : targetCats[0];
      addUniqueCandidate(cat, extSeed);
    }

    const numberCards = [];
    const otherCards = [];
    for (const card of cards) {
      if (card.category === "數字時間") {
        numberCards.push(card);
      } else {
        otherCards.push(card);
      }
    }

    numberCards.sort((a, b) => {
      const rankDiff = getNumberSortRank(a) - getNumberSortRank(b);
      if (rankDiff !== 0) return rankDiff;
      return (
        Number(a.id.replace("vocab-", "")) - Number(b.id.replace("vocab-", ""))
      );
    });

    const merged = [...numberCards, ...otherCards];
    merged.sort((a, b) => {
      if (a.category === "數字時間" && b.category === "數字時間") {
        const rankDiff = getNumberSortRank(a) - getNumberSortRank(b);
        if (rankDiff !== 0) return rankDiff;
        return (
          Number(a.id.replace("vocab-", "")) -
          Number(b.id.replace("vocab-", ""))
        );
      }

      const attrA = getAttributeSortKey(a);
      const attrB = getAttributeSortKey(b);
      if (attrA.groupRank !== attrB.groupRank) {
        return attrA.groupRank - attrB.groupRank;
      }
      if (attrA.itemRank !== attrB.itemRank) {
        return attrA.itemRank - attrB.itemRank;
      }

      const catA = targetCats.indexOf(a.category);
      const catB = targetCats.indexOf(b.category);
      if (catA !== catB) return catA - catB;

      return (
        Number(a.id.replace("vocab-", "")) - Number(b.id.replace("vocab-", ""))
      );
    });

    return merged;
  }

  const FORMAL_TH = new Set([
    "ขอความกรุณา",
    "ยินดีรับใช้",
    "ไม่ทราบว่า",
    "รบกวนหน่อย",
    "ขอตัวก่อน",
    "ต้องการ",
    "สามารถ",
    "เนื่องจาก",
    "อย่างไรก็ตาม",
    "ทั้งนี้",
    "อนึ่ง",
    "ท่าน",
  ]);

  const SELF_INTRO_COUNTRIES = [
    { th: "ไต้หวัน", cn: "台灣", rom: "tâi-wǎn", nat: "ไต้หวัน", natRom: "tâi-wǎn" },
    { th: "จีน", cn: "中國", rom: "jiin", nat: "จีน", natRom: "jiin" },
    { th: "ฮ่องกง", cn: "香港", rom: "hâwng-gong", nat: "ฮ่องกง", natRom: "hâwng-gong" },
    { th: "ญี่ปุ่น", cn: "日本", rom: "yîi-bpùn", nat: "ญี่ปุ่น", natRom: "yîi-bpùn" },
    { th: "เกาหลีใต้", cn: "韓國", rom: "gao-lǐi dtâi", nat: "เกาหลี", natRom: "gao-lǐi" },
    { th: "สิงคโปร์", cn: "新加坡", rom: "sǐng-gà-bpoo", nat: "สิงคโปร์", natRom: "sǐng-gà-bpoo" },
    { th: "มาเลเซีย", cn: "馬來西亞", rom: "maa-lee-siia", nat: "มาเลเซีย", natRom: "maa-lee-siia" },
    { th: "ไทย", cn: "泰國", rom: "thai", nat: "ไทย", natRom: "thai" },
    { th: "อเมริกา", cn: "美國", rom: "à-mee-rí-gaa", nat: "อเมริกัน", natRom: "à-mee-rí-gan" },
    { th: "ออสเตรเลีย", cn: "澳洲", rom: "àawt-dtreh-liia", nat: "ออสเตรเลีย", natRom: "àawt-dtreh-liia" },
    { th: "อังกฤษ", cn: "英國", rom: "ang-grìt", nat: "อังกฤษ", natRom: "ang-grìt" },
  ];

  const SELF_INTRO_HOBBIES = [
    { th: "ดูหนัง", cn: "看電影", rom: "duu nǎng" },
    { th: "ฟังเพลง", cn: "聽音樂", rom: "fang phleeng" },
    { th: "อ่านหนังสือ", cn: "看書", rom: "àan nǎng-sǔe" },
    { th: "เล่นกีฬา", cn: "運動", rom: "lên gii-laa" },
    { th: "ทำอาหาร", cn: "做菜", rom: "tham aa-hǎan" },
    { th: "เที่ยว", cn: "旅遊", rom: "thîao" },
    { th: "เล่นเกม", cn: "玩遊戲", rom: "lên geem" },
    { th: "ถ่ายรูป", cn: "拍照", rom: "thàai rûup" },
  ];

  const SELF_INTRO_FOODS = [
    { th: "ผัดไทย", cn: "泰式炒河粉", rom: "phàt-thai" },
    { th: "ต้มยำกุ้ง", cn: "冬蔭功", rom: "dtôm-yam gûng" },
    { th: "ข้าวผัด", cn: "炒飯", rom: "khâao phàt" },
    { th: "ส้มตำ", cn: "青木瓜沙拉", rom: "sôm-dtam" },
    { th: "ชาเย็น", cn: "泰式奶茶", rom: "chaa yen" },
    { th: "หมูกระทะ", cn: "泰式烤肉", rom: "mǔu-grà-thá" },
    { th: "ก๋วยเตี๋ยว", cn: "粿條", rom: "gǔai-dtǐao" },
    { th: "ข้าวมันไก่", cn: "海南雞飯", rom: "khâao man gài" },
  ];

  const VOCAB_CARDS = buildAllVocabCards();

  // 預先計算各主分類單字數量與各分類底下的子分類分佈，避免每次 renderCategoryBar / renderSubCategoryBar 重複全量 filter
  const CATEGORY_COUNTS = new Map();
  const VOCAB_BY_CATEGORY = new Map();
  for (const card of VOCAB_CARDS) {
    CATEGORY_COUNTS.set(
      card.category,
      (CATEGORY_COUNTS.get(card.category) || 0) + 1,
    );
    let list = VOCAB_BY_CATEGORY.get(card.category);
    if (!list) {
      list = [];
      VOCAB_BY_CATEGORY.set(card.category, list);
    }
    list.push(card);
  }

  /**
   * 真正新增且不與既有句子重複的日常實用句型（聚焦聽懂與實際溝通）。
   */

  const PAGE_SIZE = 12;
  const SENTENCE_PAGE_SIZE = 10;
  const DIALOGUE_PAGE_SIZE = 2;
  const SLANG_PAGE_SIZE = 6;
  const LYRICS_PAGE_SIZE = 8;

  const state = {
    theme: safeStorage.get(STORAGE_KEYS.theme) || "dark",
    activeTab: safeStorage.get(STORAGE_KEYS.tab) || "vocab",
    category: safeStorage.get(STORAGE_KEYS.category) || "全部",
    categoryGroup:
      safeStorage.get(STORAGE_KEYS.categoryGroup) || "常用",
    subCategory: safeStorage.get(STORAGE_KEYS.subCategory) || "全部",
    sentenceTopic: safeStorage.get(STORAGE_KEYS.sentenceTopic) || "全部",
    sentenceSubTopic:
      safeStorage.get(STORAGE_KEYS.sentenceSubTopic) || "全部",
    slangSeverity: safeStorage.get(STORAGE_KEYS.slangSeverity) || "全部",
    searchQuery: "",
    favoritesOnly: false,
    hideChinese: safeStorage.get(STORAGE_KEYS.hideCn) === "1",
    slowRate: safeStorage.get(STORAGE_KEYS.slowRate) === "1",
    speakerGender:
      safeStorage.get(STORAGE_KEYS.speakerGender) === "female"
        ? "female"
        : "male",
    favorites: new Set(),
    visibleCounts: {
      vocab: PAGE_SIZE,
      sentences: SENTENCE_PAGE_SIZE,
      dialogues: DIALOGUE_PAGE_SIZE,
      slang: SLANG_PAGE_SIZE,
      lyrics: LYRICS_PAGE_SIZE,
    },
    // 記錄已展開的情景對話 ID（預設全部收合，僅顯示標題與場景）
    expandedDialogues: new Set(),
    // 記錄已展開的歌曲 ID（預設全部收合，僅顯示歌名與作者）
    expandedSongs: new Set(),
  };

  function loadFavorites() {
    try {
      const raw = safeStorage.get(STORAGE_KEYS.favorites);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.favorites = new Set(parsed.map(String));
      }
    } catch (err) {
      state.favorites = new Set();
    }
  }

  function saveFavorites() {
    try {
      safeStorage.set(
        STORAGE_KEYS.favorites,
        JSON.stringify(Array.from(state.favorites)),
      );
    } catch (err) {
      // 忽略儲存例外
    }
  }

  /**
   * 同步更新「只看收藏」按鈕狀態與收藏數量徽章。
   */
  function updateFavoritesBadge() {
    const count = state.favorites.size;
    if (els.favoritesCount) {
      els.favoritesCount.textContent = String(count);
    }
    if (els.favoritesOnlyBtn) {
      els.favoritesOnlyBtn.setAttribute(
        "aria-pressed",
        state.favoritesOnly ? "true" : "false",
      );
      els.favoritesOnlyBtn.classList.toggle("ring-2", state.favoritesOnly);
      els.favoritesOnlyBtn.classList.toggle(
        "ring-amber-400",
        state.favoritesOnly,
      );
      els.favoritesOnlyBtn.classList.toggle("bg-amber-50", state.favoritesOnly);
      els.favoritesOnlyBtn.classList.toggle(
        "dark:bg-amber-950/50",
        state.favoritesOnly,
      );
    }
  }

  const els = {};

  function cacheElements() {
    els.themeToggle = document.getElementById("themeToggle");
    els.backToTopBtn = document.getElementById("backToTopBtn");
    els.themeLabel = document.getElementById("themeLabel");
    els.themeIconMoon = document.getElementById("themeIconMoon");
    els.themeIconSun = document.getElementById("themeIconSun");
    els.headerStatsText = document.getElementById("headerStatsText");
    els.footerStatsText = document.getElementById("footerStatsText");
    els.toneGuideBtn = document.getElementById("toneGuideBtn");
    els.toneDrawer = document.getElementById("toneDrawer");
    els.toneDrawerBody =
      document.getElementById("toneGrid") ||
      document.getElementById("toneDrawerBody");
    els.closeToneDrawer = document.getElementById("closeToneDrawer");
    els.searchInput = document.getElementById("searchInput");
    els.clearSearchBtn = document.getElementById("clearSearchBtn");
    els.favoritesOnlyBtn = document.getElementById("favoritesOnlyBtn");
    els.favoritesCount =
      document.getElementById("favoritesCountBadge") ||
      document.getElementById("favoritesCount");
    els.hideChineseBtn = document.getElementById("hideChineseBtn");
    els.hideChineseLabel = document.getElementById("hideChineseLabel");
    els.rateToggle = document.getElementById("rateToggle");
    els.rateLabel = document.getElementById("rateLabel");
    els.genderToggle = document.getElementById("genderToggle");
    els.genderLabel = document.getElementById("genderLabel");
    els.categoryBar = document.getElementById("categoryBar");
    els.categoryGroupBar = document.getElementById("categoryGroupBar");
    els.selfIntroName = document.getElementById("selfIntroName");
    els.selfIntroCountry = document.getElementById("selfIntroCountry");
    els.selfIntroHobby = document.getElementById("selfIntroHobby");
    els.selfIntroFood = document.getElementById("selfIntroFood");
    els.selfIntroGenerate = document.getElementById("selfIntroGenerate");
    els.selfIntroOutput = document.getElementById("selfIntroOutput");
    els.subCategoryRow = document.getElementById("subCategoryRow");
    els.subCategoryBar = document.getElementById("subCategoryBar");
    els.vocabCountText = document.getElementById("vocabCountText");
    els.vocabPageSizeHint = document.getElementById("vocabPageSizeHint");
    els.resetFiltersBtn = document.getElementById("resetFiltersBtn");
    els.emptyResetBtn = document.getElementById("emptyResetBtn");
    els.vocabEmptyState = document.getElementById("vocabEmptyState");
    els.loadMoreArea = document.getElementById("loadMoreArea");
    els.loadMoreBtn = document.getElementById("loadMoreBtn");
    els.showAllBtn = document.getElementById("showAllBtn");
    els.sentenceTopicBar = document.getElementById("sentenceTopicBar");
    els.sentenceSubTopicBar = document.getElementById("sentenceSubTopicBar");
    els.slangSeverityBar = document.getElementById("slangSeverityBar");
    els.resultSummary = document.getElementById("resultSummary");
    els.vocabSection =
      document.getElementById("panel-vocab") ||
      document.getElementById("vocabSection");
    els.vocabGrid = document.getElementById("vocabGrid");
    els.vocabLoadMoreWrap = document.getElementById("vocabLoadMoreWrap");
    els.sentencesSection =
      document.getElementById("panel-sentences") ||
      document.getElementById("sentencesSection");
    els.sentencesList = document.getElementById("sentencesList");
    els.sentencesLoadMoreWrap = document.getElementById(
      "sentencesLoadMoreWrap",
    );
    els.dialoguesSection =
      document.getElementById("panel-dialogues") ||
      document.getElementById("dialoguesSection");
    els.dialoguesList = document.getElementById("dialoguesList");
    els.dialoguesLoadMoreWrap = document.getElementById(
      "dialoguesLoadMoreWrap",
    );
    els.slangSection =
      document.getElementById("panel-slang") ||
      document.getElementById("slangSection");
    els.slangList = document.getElementById("slangList");
    els.slangLoadMoreWrap = document.getElementById("slangLoadMoreWrap");
    els.lyricsSection = document.getElementById("panel-lyrics");
    els.lyricsList = document.getElementById("lyricsList");
    els.lyricsLoadMoreWrap = document.getElementById("lyricsLoadMoreWrap");
    els.toast = document.getElementById("toast");
    els.tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  }

  let toastTimer = null;
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.remove("opacity-0", "pointer-events-none");
    els.toast.classList.add("opacity-100");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("opacity-100");
      els.toast.classList.add("opacity-0", "pointer-events-none");
    }, 2200);
  }

  /**
   * 泰語語音播放控制器：優先使用瀏覽器內建泰語（th-TH）語音合成，
   * 若系統未安裝泰語語音包，則自動改用 HTML5 Audio 播放泰語 TTS 備援音訊。
   */
  const audioController = {
    activeBtn: null,
    activeAudio: null,
    isSpeaking: false,

    getThaiVoice() {
      if (!("speechSynthesis" in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return (
        voices.find((v) =>
          String(v.lang || "")
            .toLowerCase()
            .startsWith("th"),
        ) ||
        voices.find((v) =>
          String(v.name || "")
            .toLowerCase()
            .includes("thai"),
        ) ||
        null
      );
    },

    clearActiveState() {
      if (this.activeBtn) {
        this.activeBtn.classList.remove("is-speaking");
        this.activeBtn = null;
      }
      this.isSpeaking = false;
    },

    stop() {
      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch (err) {
        // 忽略 speechSynthesis cancel 例外
      }
      if (this.activeAudio) {
        try {
          this.activeAudio.pause();
          this.activeAudio.currentTime = 0;
        } catch (err) {
          // 忽略 audio pause 例外
        }
        this.activeAudio = null;
      }
      this.clearActiveState();
    },

    playFallbackAudio(text, rate, btn) {
      const encoded = encodeURIComponent(text);
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=${encoded}`;
      const audio = new Audio(url);
      this.activeAudio = audio;

      audio.playbackRate = rate;
      audio.onended = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        this.clearActiveState();
      };
      audio.onerror = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        this.clearActiveState();
        showToast("目前無法播放泰語語音，請確認網路或裝置語音設定");
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          this.clearActiveState();
          showToast("語音播放受阻，請再點一次朗讀按鈕");
        });
      }
    },

    speak(text, btn) {
      const cleanText = String(text || "").trim();
      if (!cleanText) return;

      const wasSameBtn = this.isSpeaking && this.activeBtn === btn;
      this.stop();
      if (wasSameBtn) return;

      const rate = state.slowRate ? 0.68 : 0.92;
      if (btn) {
        btn.classList.add("is-speaking");
        this.activeBtn = btn;
      }
      this.isSpeaking = true;

      const thaiVoice = this.getThaiVoice();
      if (
        thaiVoice &&
        "speechSynthesis" in window &&
        typeof SpeechSynthesisUtterance !== "undefined"
      ) {
        try {
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.voice = thaiVoice;
          utter.lang = thaiVoice.lang || "th-TH";
          utter.rate = rate;
          utter.pitch = 1;

          let fallbackTriggered = false;
          const guardTimer = setTimeout(() => {
            if (this.isSpeaking && !fallbackTriggered) {
              fallbackTriggered = true;
              this.playFallbackAudio(cleanText, rate, btn);
            }
          }, 2600);

          utter.onstart = () => {
            clearTimeout(guardTimer);
          };
          utter.onend = () => {
            clearTimeout(guardTimer);
            this.clearActiveState();
          };
          utter.onerror = () => {
            clearTimeout(guardTimer);
            if (!fallbackTriggered) {
              fallbackTriggered = true;
              this.playFallbackAudio(cleanText, rate, btn);
            }
          };

          window.speechSynthesis.speak(utter);
          return;
        } catch (err) {
          this.playFallbackAudio(cleanText, rate, btn);
          return;
        }
      }

      this.playFallbackAudio(cleanText, rate, btn);
    },
  };

  if (
    "speechSynthesis" in window &&
    typeof window.speechSynthesis.addEventListener === "function"
  ) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      audioController.getThaiVoice();
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/`/g, "&#96;");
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

  function applyTheme() {
    const root = document.documentElement;
    const isDark = state.theme === "dark";
    if (isDark) {
      root.classList.add("dark");
      if (els.themeLabel) els.themeLabel.textContent = "深色模式";
    } else {
      root.classList.remove("dark");
      if (els.themeLabel) els.themeLabel.textContent = "淺色模式";
    }
    if (els.themeIconMoon) els.themeIconMoon.classList.toggle("hidden", isDark);
    if (els.themeIconSun) els.themeIconSun.classList.toggle("hidden", !isDark);
    safeStorage.set(STORAGE_KEYS.theme, state.theme);
  }

  function applyHideChinese() {
    document.body.classList.toggle("hide-chinese", state.hideChinese);
    if (els.hideChineseBtn) {
      els.hideChineseBtn.setAttribute(
        "aria-pressed",
        state.hideChinese ? "true" : "false",
      );
      els.hideChineseBtn.classList.toggle("ring-2", state.hideChinese);
      els.hideChineseBtn.classList.toggle("ring-teal-400", state.hideChinese);
      if (els.hideChineseLabel) {
        els.hideChineseLabel.textContent = state.hideChinese
          ? "隱藏中文：開（懸停顯示）"
          : "隱藏中文：關";
      } else {
        els.hideChineseBtn.textContent = state.hideChinese
          ? "顯示中文（懸停可偷看）"
          : "隱藏中文練習";
      }
    }
    safeStorage.set(STORAGE_KEYS.hideCn, state.hideChinese ? "1" : "0");
  }

  function applyRateToggle() {
    if (els.rateLabel) {
      els.rateLabel.textContent = state.slowRate
        ? "語速：慢速 (0.68x)"
        : "語速：正常 (0.92x)";
    }
    if (els.rateToggle) {
      els.rateToggle.setAttribute(
        "aria-pressed",
        state.slowRate ? "true" : "false",
      );
      els.rateToggle.classList.toggle("ring-2", state.slowRate);
      els.rateToggle.classList.toggle("ring-teal-400", state.slowRate);
    }
    safeStorage.set(STORAGE_KEYS.slowRate, state.slowRate ? "1" : "0");
  }

  function applyGenderToggle() {
    const female = state.speakerGender === "female";
    if (els.genderLabel) {
      els.genderLabel.textContent = female ? "語尾：女" : "語尾：男";
    }
    if (els.genderToggle) {
      els.genderToggle.setAttribute(
        "aria-pressed",
        female ? "true" : "false",
      );
      els.genderToggle.classList.toggle("ring-2", female);
      els.genderToggle.classList.toggle("ring-teal-400", female);
    }
    safeStorage.set(STORAGE_KEYS.speakerGender, state.speakerGender);
  }

  /**
   * 依目前語尾設定轉換句型／單字例句的禮貌語尾。
   * 只轉換 ครับ → ค่ะ／คะ 與對應拼音，不動對話角色與歌詞。
   */
  function convertGenderExample(th, rom) {
    if (state.speakerGender !== "female") return { th, rom };
    const femaleTh = String(th || "")
      .replace(/^(พี่|น้อง|คุณ|ป้า|ลุง|น้า)ครับ/g, "$1คะ")
      .replace(
        /(ไหม|หรือยัง|หรือเปล่า|อะไร|ไหน|เท่าไหร่|กี่|ใคร|ทำไม)ครับ/g,
        "$1คะ",
      )
      .replace(/ครับ/g, "ค่ะ");
    const femaleRom = String(rom || "")
      .replace(/^(phîi|náawng|khun|bpâa|lung|náa) khráp/g, "$1 khá")
      .replace(
        /(mǎi|rǔe yang|rǔe plàao|à-rai|nǎi|thâo-rài|gì|khrai|tham-mai) khráp/g,
        "$1 khá",
      )
      .replace(/khráp/g, "khâ");
    return { th: femaleTh, rom: femaleRom };
  }

  /**
   * 取得目前主題、搜尋與收藏條件篩選後的實用句型清單。
   */
  function getFilteredSentences() {
    return PRACTICAL_SENTENCES.filter((sen) => {
      if (state.favoritesOnly && !state.favorites.has(sen.id)) {
        return false;
      }
      if (state.sentenceTopic !== "全部" && sen.topic !== state.sentenceTopic) {
        return false;
      }
      if (
        state.sentenceSubTopic !== "全部" &&
        sen.subTopic !== state.sentenceSubTopic
      ) {
        return false;
      }
      return matchesSearch([sen.topic, sen.th, sen.rom, sen.cn]);
    });
  }
  window.getFilteredSentences = getFilteredSentences;

  function getFilteredDialogues() {
    return SITUATIONAL_DIALOGUES.filter((dlg) => {
      const lines = Array.isArray(dlg.lines) ? dlg.lines : [];
      if (state.favoritesOnly) {
        const hasFavLine = lines.some((_, idx) =>
          state.favorites.has(`${dlg.id}-line-${idx}`),
        );
        if (!hasFavLine) return false;
      }
      const lineTexts = lines.flatMap((line) => [
        line.speaker,
        line.th,
        line.rom,
        line.cn,
      ]);
      return matchesSearch([dlg.title, dlg.scene, ...lineTexts]);
    });
  }

  /**
   * 取得目前嚴重程度、搜尋與收藏條件篩選後的俚語／粗口解析清單。
   */
  function getFilteredSlang() {
    return SLANG_ENTRIES.filter((item) => {
      if (state.favoritesOnly && !state.favorites.has(item.id)) {
        return false;
      }
      if (
        state.slangSeverity !== "全部" &&
        item.severity !== state.slangSeverity
      ) {
        return false;
      }
      return matchesSearch([
        item.severity,
        item.th,
        item.rom,
        item.cn,
        item.literal,
        item.usage,
        item.exTh,
        item.exRom,
        item.exCn,
      ]);
    });
  }
  /**
   * 取得目前搜尋與收藏條件篩選後的歌曲歌詞清單。
   */
  function getFilteredLyrics() {
    return SONG_LYRICS.filter((song) => {
      const lines = Array.isArray(song.lines) ? song.lines : [];
      if (state.favoritesOnly) {
        const hasFavLine = lines.some((_, idx) =>
          state.favorites.has(`${song.id}-line-${idx}`),
        );
        if (!hasFavLine) return false;
      }
      const lineTexts = lines.flatMap((line) => [line.th, line.rom, line.cn]);
      return matchesSearch([song.title, song.artist, song.url, ...lineTexts]);
    });
  }

  /**
   * 渲染歌曲歌詞清單區塊，包含展開收合、逐句朗讀、收藏功能，以及顯示目前篩選結果統計。
   */

  function renderLyricsSection() {
    const lyricsListEl =
      els.lyricsList || document.getElementById("lyricsList");
    const lyricsLoadMoreWrapEl =
      els.lyricsLoadMoreWrap || document.getElementById("lyricsLoadMoreWrap");
    const filtered = getFilteredLyrics();
    const shown = filtered.slice(0, state.visibleCounts.lyrics);

    if (els.resultSummary && state.activeTab === "lyrics") {
      els.resultSummary.textContent = `歌曲歌詞：目前顯示 ${shown.length} / 共 ${filtered.length} 首（曲庫總計 ${SONG_LYRICS.length} 首）`;
    }

    if (!lyricsListEl) return;
    if (!filtered.length) {
      lyricsListEl.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的歌曲歌詞。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(lyricsLoadMoreWrapEl, "lyrics", 0, 0, "首");
      return;
    }

    lyricsListEl.innerHTML = shown
      .map((song) => {
        const isExpanded = state.expandedSongs.has(song.id);
        const lines = Array.isArray(song.lines) ? song.lines : [];
        const linesHtml = lines
          .map((line, idx) => {
            const lineFavId = `${song.id}-line-${idx}`;
            const isFav = state.favorites.has(lineFavId);
            return `
              <div class="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/50 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-teal-600 dark:text-teal-300">第 ${idx + 1} 句</span>
                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      class="speak-btn w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                      data-speak="${escapeAttr(line.th)}"
                      title="朗讀此句歌詞"
                    >🔊</button>
                    <button
                      type="button"
                      class="fav-btn w-8 h-8 rounded-full border ${
                        isFav
                          ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 hover:text-amber-400"
                      } flex items-center justify-center text-sm transition cursor-pointer"
                      data-fav="${escapeAttr(lineFavId)}"
                      title="${isFav ? "取消收藏此句" : "收藏此句"}"
                    >${isFav ? "★" : "☆"}</button>
                  </div>
                </div>
                <div lang="th" class="text-lg font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(line.th)}</div>
                <div class="text-xs font-mono text-teal-600 dark:text-teal-300">${escapeHtml(line.rom)}</div>
                <div class="cn-text text-sm text-slate-700 dark:text-slate-200">${escapeHtml(line.cn)}</div>
                ${renderWordBreakdownHtml(line.th)}
              </div>
            `;
          })
          .join("");

        const songLinkHtml = song.url
          ? `<a
              href="${escapeAttr(song.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-500 text-white transition"
            >前往原曲連結 ↗</a>`
          : "";

        return `
          <article id="lyrics-card-${escapeAttr(song.id)}" class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 shadow-sm overflow-hidden transition">
            <button
              type="button"
              data-toggle-song="${escapeAttr(song.id)}"
              aria-expanded="${isExpanded ? "true" : "false"}"
              class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition cursor-pointer"
            >
              <div>
                <div class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(song.title)}</div>
                <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(song.artist)}</div>
              </div>
              <span class="text-xs font-semibold text-teal-600 dark:text-teal-300 shrink-0">
                ${isExpanded ? "收合 ▲" : "展開 ▼"}
              </span>
            </button>
            ${
              isExpanded
                ? `<div class="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs text-slate-500 dark:text-slate-400">共 ${lines.length} 句歌詞節錄</span>
                      ${songLinkHtml}
                    </div>
                    <div class="space-y-3">${linesHtml || `<p class="text-xs text-slate-400">尚未填入歌詞內容。</p>`}</div>
                    <div class="flex items-center justify-center pt-1">
                      <button
                        type="button"
                        data-collapse-song="${escapeAttr(song.id)}"
                        class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
                      >
                        收合歌詞 ▲
                      </button>
                    </div>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      lyricsLoadMoreWrapEl,
      "lyrics",
      shown.length,
      filtered.length,
      "首",
    );
  }

  /**
   * 渲染單字主分類篩選列（#categoryBar），並顯示各分類的單字卡數量。
   * 改用預先統計的計數與分組
   */
  function getCategoryGroup(name) {
    return CATEGORY_GROUPS.find((group) => group.name === name) || CATEGORY_GROUPS[0];
  }

  function getGroupCategories(name) {
    const group = getCategoryGroup(name);
    if (!group.categories) {
      return CATEGORIES.filter(
        (cat) => cat !== "全部" && (CATEGORY_COUNTS.get(cat) || 0) > 0,
      );
    }
    return group.categories.filter(
      (cat) => CATEGORIES.includes(cat) && (CATEGORY_COUNTS.get(cat) || 0) > 0,
    );
  }

  function getGroupTotal(name) {
    if (name === "全部") return VOCAB_CARDS.length;
    return getGroupCategories(name).reduce(
      (sum, cat) => sum + (CATEGORY_COUNTS.get(cat) || 0),
      0,
    );
  }

  function renderCategoryGroupBar() {
    if (!els.categoryGroupBar) return;
    if (!CATEGORY_GROUPS.some((group) => group.name === state.categoryGroup)) {
      state.categoryGroup = "常用";
      safeStorage.set(STORAGE_KEYS.categoryGroup, state.categoryGroup);
    }
    els.categoryGroupBar.innerHTML = CATEGORY_GROUPS.map((group) => {
      const active = state.categoryGroup === group.name;
      return `
        <button
          type="button"
          data-category-group="${escapeAttr(group.name)}"
          class="group-pill shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
            active
              ? "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100"
              : "bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400"
          }"
        >
          ${escapeHtml(group.name)}
        </button>
      `;
    }).join("");
  }

  function renderCategoryBar() {
    if (!els.categoryBar) return;
    const showCounts = !state.searchQuery.trim();
    const groupCats = getGroupCategories(state.categoryGroup);
    const visibleCats = ["全部", ...groupCats];
    if (!visibleCats.includes(state.category)) {
      state.category = "全部";
      state.subCategory = "全部";
      safeStorage.set(STORAGE_KEYS.category, state.category);
      safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
    }
    els.categoryBar.innerHTML = visibleCats.map((cat) => {
      const active = state.category === cat;
      const count = cat === "全部" ? getGroupTotal(state.categoryGroup) : CATEGORY_COUNTS.get(cat) || 0;
      return `
        <button
          type="button"
          data-category="${escapeAttr(cat)}"
          class="cat-pill shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
            active
              ? "bg-teal-600 text-white border-teal-600 shadow-sm"
              : "bg-white/85 dark:bg-slate-800/85 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400"
          }"
        >
          ${escapeHtml(cat)}${showCounts ? ` <span class="opacity-75">(${count})</span>` : ""}
        </button>
      `;
    }).join("");
  }

  /**
   * 渲染實用句型主題篩選列（#sentenceTopicBar）。
   */
  function renderSentenceTopicBar() {
    if (!els.sentenceTopicBar) return;
    const topics = ["全部"];
    const seen = new Set(topics);
    const topicCounts = new Map();
    for (const sen of PRACTICAL_SENTENCES) {
      if (sen.topic) {
        topicCounts.set(sen.topic, (topicCounts.get(sen.topic) || 0) + 1);
        if (!seen.has(sen.topic)) {
          seen.add(sen.topic);
          topics.push(sen.topic);
        }
      }
    }

    els.sentenceTopicBar.innerHTML = topics
      .map((topic) => {
        const active = state.sentenceTopic === topic;
        const count =
          topic === "全部"
            ? PRACTICAL_SENTENCES.length
            : topicCounts.get(topic) || 0;
        return `
          <button
            type="button"
            data-topic="${escapeAttr(topic)}"
            class="topic-pill shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
              active
                ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                : "bg-white/85 dark:bg-slate-800/85 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400"
            }"
          >
            ${escapeHtml(topic)}${!state.searchQuery.trim() ? ` <span class="opacity-75">(${count})</span>` : ""}
          </button>
        `;
      })
      .join("");

    renderSentenceSubTopicBar();
  }

  /**
   * 渲染實用句型細分面向列（#sentenceSubTopicBar）。
   * 目前只有具備 subTopic 的主題（情侶互動）會顯示。
   */
  function renderSentenceSubTopicBar() {
    if (!els.sentenceSubTopicBar) return;
    const names = [];
    const seen = new Set();
    const counts = new Map();
    for (const sen of PRACTICAL_SENTENCES) {
      if (
        state.sentenceTopic !== "全部" &&
        sen.topic !== state.sentenceTopic
      ) {
        continue;
      }
      if (!sen.subTopic) continue;
      counts.set(sen.subTopic, (counts.get(sen.subTopic) || 0) + 1);
      if (!seen.has(sen.subTopic)) {
        seen.add(sen.subTopic);
        names.push(sen.subTopic);
      }
    }

    if (state.sentenceTopic === "全部" || names.length <= 1) {
      els.sentenceSubTopicBar.classList.add("hidden");
      els.sentenceSubTopicBar.innerHTML = "";
      if (state.sentenceSubTopic !== "全部") {
        state.sentenceSubTopic = "全部";
        safeStorage.set(STORAGE_KEYS.sentenceSubTopic, "全部");
      }
      return;
    }

    if (state.sentenceSubTopic !== "全部" && !seen.has(state.sentenceSubTopic)) {
      state.sentenceSubTopic = "全部";
      safeStorage.set(STORAGE_KEYS.sentenceSubTopic, "全部");
    }

    const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
    const options = ["全部", ...names];
    els.sentenceSubTopicBar.innerHTML = options
      .map((name) => {
        const active = state.sentenceSubTopic === name;
        const count = name === "全部" ? total : counts.get(name) || 0;
        return `
          <button
            type="button"
            data-sentence-subtopic="${escapeAttr(name)}"
            class="subtopic-pill shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
              active
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
            }"
          >
            ${escapeHtml(name)}${!state.searchQuery.trim() ? ` <span class="opacity-75">(${count})</span>` : ""}
          </button>
        `;
      })
      .join("");
    els.sentenceSubTopicBar.classList.remove("hidden");
  }

  function updateStatsTexts() {
    const summary = `${VOCAB_CARDS.length} 張單字卡 · ${PRACTICAL_SENTENCES.length} 句實用句型 · ${SITUATIONAL_DIALOGUES.length} 篇情景對話 · ${SLANG_ENTRIES.length} 則俚語解析 · ${SONG_LYRICS.length} 首歌曲歌詞`;
    if (els.headerStatsText) {
      els.headerStatsText.textContent = summary;
    }
    if (els.footerStatsText) {
      els.footerStatsText.textContent = `泰語單字與會話學習工坊 — ${summary}`;
    }
  }

  function renderToneGuide() {
    if (!els.toneDrawerBody) return;
    els.toneDrawerBody.innerHTML = TONE_GUIDE.map(
      (t) => `
        <div class="p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/60 flex flex-col justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-teal-600 dark:text-teal-300">${escapeHtml(t.name)}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(t.mark)}</div>
            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">${escapeHtml(t.desc)}</p>
          </div>
          <div class="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
            <div>
              <span class="text-base font-bold text-slate-900 dark:text-white mr-1.5">${escapeHtml(t.sampleTh)}</span>
              <span class="text-xs font-mono text-teal-600 dark:text-teal-300">${escapeHtml(t.sampleRom)}</span>
              <span class="cn-text text-xs text-slate-500 dark:text-slate-400 ml-1">(${escapeHtml(t.sampleCn)})</span>
            </div>
            <button
              type="button"
              class="speak-btn w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-xs hover:border-teal-400 transition cursor-pointer"
              data-speak="${escapeAttr(t.sampleTh)}"
              title="朗讀聲調範例"
            >🔊</button>
          </div>
        </div>
      `,
    ).join("");
  }

  function matchesSearch(parts) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    return parts.some((p) =>
      String(p || "")
        .toLowerCase()
        .includes(q),
    );
  }

  /**
   * 依目前選取的主分類取得對應的「細分面向」清單（包含「全部」與各子分類及筆數）。
   */
  function getSubCategoryOptionsForCurrentCategory() {
    if (state.activeTab !== "vocab" || state.category === "全部") {
      return [];
    }
    const cardsInCat = VOCAB_BY_CATEGORY.get(state.category) || [];
    const counts = new Map();
    for (const c of cardsInCat) {
      const sub = getCardSubCategory(c);
      counts.set(sub, (counts.get(sub) || 0) + 1);
    }

    const preferredOrder = [
      "食物名字 -> 肉類",
      "食物名字 -> 蛋類",
      "食物名字 -> 麵條",
      "食物名字 -> 水果",
      "街頭小吃與烤串",
      "單點飯麵與湯品",
      "餐廳點餐與甜點",
      "水溫與冰塊",
      "茶類與奶茶",
      "咖啡飲品",
      "果汁與冰沙",
      "氣泡與酒精",
      "奶類飲品",
      "飲品總稱",
      "辣度與重口",
      "甜度調整",
      "鹹淡程度",
      "忌口不加料",
      "餐具與器皿",
      "紙巾與用餐協助",
      "方向與路線",
      "站點與路況",
      "搭車與下車溝通",
      "價格與議價",
      "看款與試穿",
      "伴手禮",
      "付款方式",
      "收據與裝袋",
      "結帳買單",
      "撩妹與誇獎",
      "加聯絡方式與邀約",
      "情感與人際互動",
      "正向與鼓勵",
      "疲憊／壓力／情緒起伏",
      "力道與痠痛",
      "按摩項目",
      "臉部與神情",
      "頭頸肩背腰",
      "手腳與心",
      "基礎數字",
      "時段與時間點",
      "幾點與鐘點",
      "鐘點讀法",
      "日期與週期",
      "月份",
      "年份與週期",
      "星期",
      "季節與天氣",
      "基本顏色",
      "核心家庭",
      "親戚",
      "國家",
      "國籍",
      "基本資料",
      "常見職業",
      "語言名稱",
      "常見症狀",
      "手機網路",
      "銀行金錢",
      "天氣現象",
      "動物",
      "自然景觀",
      "食材",
      "調味料",
      "問候與感謝",
      "道歉與請求",
      "應對與確認",
      "正向情緒",
      "負向情緒",
      "壓力與疲憊",
      "安撫與鼓勵",
      "工作任務",
      "時間與安排",
      "溝通與應對",
      "日常動作",
      "溝通與理解",
      "外觀與大小",
      "狀態與速度",
      "程度",
      "用餐狀態",
      "行程與行李",
      "並列與遞進",
      "轉折與對比",
      "因果與推論",
      "條件與假設",
      "時間與選擇",
      "拒絕與有無",
      "理解與狀態",
      "購物餐飲感受",
      "家事清潔",
      "手機網路",
      "金錢銀行",
      "租屋生活",
      "甜蜜暱稱",
      "讚美外貌",
      "讚美性格",
      "撒嬌關心",
      "約會互動",
      "溝通磨合",
      "禮貌與語氣",
      "疑問與程度",
      "時間與狀態",
      "連接與指向",
      "基本動作",
      "一般常用",
    ];

    const orderedSubs = [];
    for (const name of preferredOrder) {
      if (counts.has(name)) {
        orderedSubs.push({ name, count: counts.get(name) });
        counts.delete(name);
      }
    }
    for (const [name, count] of counts.entries()) {
      orderedSubs.push({ name, count });
    }

    return [{ name: "全部", count: cardsInCat.length }, ...orderedSubs];
  }

  /**
   * 渲染單字主分類下的第二層「細分面向」篩選列。
   */
  function renderSubCategoryBar() {
    if (!els.subCategoryBar) return;
    const options = getSubCategoryOptionsForCurrentCategory();
    if (!options.length) {
      els.subCategoryBar.classList.add("hidden");
      els.subCategoryBar.innerHTML = "";
      if (els.subCategoryRow) els.subCategoryRow.classList.add("hidden");
      return;
    }

    if (!options.some((opt) => opt.name === state.subCategory)) {
      state.subCategory = "全部";
      safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
    }

    if (els.subCategoryRow) els.subCategoryRow.classList.remove("hidden");
    els.subCategoryBar.classList.remove("hidden");
    const showCounts = !state.searchQuery.trim();
    els.subCategoryBar.innerHTML = options
      .map((opt) => {
        const active = state.subCategory === opt.name;
        return `
          <button
            type="button"
            data-subcategory="${escapeAttr(opt.name)}"
            class="subcat-pill shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
              active
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
            }"
          >
            ${escapeHtml(opt.name)}${showCounts ? ` <span class="opacity-75">(${opt.count})</span>` : ""}
          </button>
        `;
      })
      .join("");
  }

  function renderSlangSeverityBar() {
    if (!els.slangSeverityBar) return;
    const severities = ["全部", "俚語", "粗口"];
    if (!severities.includes(state.slangSeverity)) {
      state.slangSeverity = "全部";
      safeStorage.set(STORAGE_KEYS.slangSeverity, state.slangSeverity);
    }
    const severityCounts = { 全部: SLANG_ENTRIES.length };
    for (const entry of SLANG_ENTRIES) {
      severityCounts[entry.severity] = (severityCounts[entry.severity] || 0) + 1;
    }
    els.slangSeverityBar.innerHTML = severities
      .map((sev) => {
        const active = state.slangSeverity === sev;
        return `
          <button
            type="button"
            data-severity="${escapeAttr(sev)}"
            class="sev-pill shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
              active
                ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                : "bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400"
            }"
          >
            ${escapeHtml(sev)}${!state.searchQuery.trim() ? ` <span class="opacity-75">(${severityCounts[sev] || 0})</span>` : ""}
          </button>
        `;
      })
      .join("");
  }

  function renderLoadMoreControls(
    container,
    tabKey,
    shownCount,
    totalCount,
    unitLabel,
  ) {
    if (!container) return;
    if (totalCount <= shownCount) {
      container.innerHTML = "";
      container.classList.add("hidden");
      return;
    }

    const remaining = totalCount - shownCount;
    const nextStep =
      tabKey === "vocab"
        ? PAGE_SIZE
        : tabKey === "sentences"
          ? SENTENCE_PAGE_SIZE
          : tabKey === "dialogues"
            ? DIALOGUE_PAGE_SIZE
            : tabKey === "lyrics"
              ? LYRICS_PAGE_SIZE
              : SLANG_PAGE_SIZE;
    const addCount = Math.min(nextStep, remaining);
    const allCount = tabKey === "vocab" ? Math.min(50, remaining) : remaining;

    container.classList.remove("hidden");
    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          data-load-more="${escapeAttr(tabKey)}"
          class="px-5 py-2.5 rounded-2xl text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white shadow-sm transition cursor-pointer"
        >
          載入更多（+${addCount}${unitLabel}，尚餘 ${remaining}${unitLabel}）
        </button>
        <button
          type="button"
          data-show-all="${escapeAttr(tabKey)}"
          class="px-4 py-2.5 rounded-2xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
        >
          ${tabKey === "vocab" ? `再顯示 ${allCount} 張（共 ${totalCount} 張）` : `全部顯示（共 ${totalCount}${unitLabel}）`}
        </button>
      </div>
    `;
  }

  /**
   * 取得目前主分類、細分面向、搜尋與收藏條件篩選後的單字卡清單。
   */
  function getFilteredVocab() {
    return VOCAB_CARDS.filter((card) => {
      if (state.favoritesOnly && !state.favorites.has(card.id)) {
        return false;
      }
      if (state.categoryGroup !== "全部") {
        const groupCats = getGroupCategories(state.categoryGroup);
        if (!groupCats.includes(card.category)) {
          return false;
        }
      }
      if (state.category !== "全部" && card.category !== state.category) {
        return false;
      }
      if (state.category !== "全部" && state.subCategory !== "全部") {
        const subCat = getCardSubCategory(card);
        if (subCat !== state.subCategory) {
          return false;
        }
      }
      return matchesSearch([
        card.category,
        getCardSubCategory(card),
        card.th,
        card.rom,
        card.cn,
        card.exTh,
        card.exRom,
        card.exCn,
      ]);
    });
  }

  function renderVocabSection() {
    const filtered = getFilteredVocab();
    const shown = filtered.slice(0, state.visibleCounts.vocab);

    if (els.resultSummary && state.activeTab === "vocab") {
      const catText = state.category === "全部" ? "全部分類" : state.category;
      const groupText =
        state.categoryGroup !== "全部" ? `${state.categoryGroup} · ` : "";
      const subText =
        state.category !== "全部" && state.subCategory !== "全部"
          ? ` › ${state.subCategory}`
          : "";
      els.resultSummary.textContent = `單字卡 · ${groupText}${catText}${subText}：目前顯示 ${shown.length} / 共 ${filtered.length} 張（詞庫總計 ${VOCAB_CARDS.length} 張）`;
    }

    if (els.vocabCountText) {
      els.vocabCountText.textContent = `目前顯示 ${shown.length} / ${filtered.length} 張單字卡`;
    }

    if (els.vocabPageSizeHint) {
      els.vocabPageSizeHint.textContent = `每批顯示 ${PAGE_SIZE} 張，點擊例句或拆詞小卡即可朗讀`;
    }

    if (els.vocabEmptyState) {
      els.vocabEmptyState.classList.toggle("hidden", filtered.length > 0);
    }

    if (els.loadMoreArea) {
      const remaining = Math.max(0, filtered.length - shown.length);
      els.loadMoreArea.classList.toggle("hidden", remaining === 0);
      if (els.loadMoreBtn && remaining > 0) {
        const nextAdd = Math.min(PAGE_SIZE, remaining);
        els.loadMoreBtn.textContent = `載入更多 ${nextAdd} 張（尚餘 ${remaining} 張）`;
      }
      if (els.showAllBtn && remaining > 0) {
        els.showAllBtn.textContent = `再顯示 ${Math.min(50, remaining)} 張（共 ${filtered.length} 張）`;
      }
    }

    if (!els.vocabGrid) return;
    if (!filtered.length) {
      els.vocabGrid.innerHTML = "";
      renderLoadMoreControls(els.vocabLoadMoreWrap, "vocab", 0, 0, "張");
      return;
    }

    els.vocabGrid.innerHTML = shown
      .map((card) => {
        const isFav = state.favorites.has(card.id);
        const subCatName = getCardSubCategory(card);
        const ex = convertGenderExample(card.exTh, card.exRom);
        return `
          <article class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 p-5 shadow-sm hover:shadow-md hover:border-teal-400/60 transition flex flex-col justify-between gap-4">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60">
                    ${escapeHtml(card.category)}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60">
                    ${escapeHtml(subCatName)}
                  </span>
                  ${
                    FORMAL_TH.has(card.th)
                      ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">正式</span>`
                      : ""
                  }
                </div>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    class="speak-btn w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-teal-400 flex items-center justify-center text-sm transition cursor-pointer"
                    data-speak="${escapeAttr(card.th)}"
                    title="朗讀單字"
                  >🔊</button>
                  <button
                    type="button"
                    class="fav-btn w-9 h-9 rounded-full border ${
                      isFav
                        ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                        : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-amber-400"
                    } flex items-center justify-center text-base transition cursor-pointer"
                    data-fav="${escapeAttr(card.id)}"
                    title="${isFav ? "取消收藏" : "加入收藏"}"
                  >${isFav ? "★" : "☆"}</button>
                </div>
              </div>

              <div lang="th" class="text-2xl font-bold text-slate-900 dark:text-white tracking-wide leading-snug">
                ${escapeHtml(card.th)}
              </div>
              <div class="text-sm font-mono text-teal-600 dark:text-teal-300 mt-1">
                ${escapeHtml(card.rom)}
              </div>
              <div class="cn-text text-base font-semibold text-slate-700 dark:text-slate-200 mt-1.5">
                ${escapeHtml(card.cn)}
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
              <div class="flex items-start justify-between gap-2">
                <div lang="th" class="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  ${escapeHtml(ex.th)}
                </div>
                <button
                  type="button"
                  class="speak-btn shrink-0 w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                  data-speak="${escapeAttr(ex.th)}"
                  title="朗讀例句"
                >🔊</button>
              </div>
              <div class="text-xs font-mono text-teal-600/90 dark:text-teal-300/90 mt-1">
                ${escapeHtml(ex.rom)}
              </div>
              <div class="cn-text text-xs text-slate-600 dark:text-slate-300 mt-1">
                ${escapeHtml(card.exCn)}
              </div>
              ${renderWordBreakdownHtml(ex.th)}
            </div>
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      els.vocabLoadMoreWrap,
      "vocab",
      shown.length,
      filtered.length,
      "張",
    );
  }

  function renderSentencesSection() {
    const filtered = getFilteredSentences();
    const shown = filtered.slice(0, state.visibleCounts.sentences);

    if (els.resultSummary && state.activeTab === "sentences") {
      const subLabel =
        state.sentenceSubTopic !== "全部"
          ? ` · ${state.sentenceSubTopic}`
          : "";
      els.resultSummary.textContent = `實用句型 · ${state.sentenceTopic}${subLabel}：目前顯示 ${shown.length} / 共 ${filtered.length} 句（句庫總計 ${PRACTICAL_SENTENCES.length} 句）`;
    }

    if (!els.sentencesList) return;
    if (!filtered.length) {
      els.sentencesList.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的實用句型。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(
        els.sentencesLoadMoreWrap,
        "sentences",
        0,
        0,
        "句",
      );
      return;
    }

    els.sentencesList.innerHTML = shown
      .map((sen) => {
        const isFav = state.favorites.has(sen.id);
        const ex = convertGenderExample(sen.th, sen.rom);
        return `
          <article class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 p-5 shadow-sm hover:border-teal-400/60 transition">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60">
                ${escapeHtml(sen.topic)}
              </span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  class="speak-btn px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-teal-400 text-xs font-semibold transition cursor-pointer"
                  data-speak="${escapeAttr(ex.th)}"
                >🔊 朗讀整句</button>
                <button
                  type="button"
                  class="fav-btn w-9 h-9 rounded-full border ${
                    isFav
                      ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                      : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-amber-400"
                  } flex items-center justify-center text-base transition cursor-pointer"
                  data-fav="${escapeAttr(sen.id)}"
                  title="${isFav ? "取消收藏" : "加入收藏"}"
                >${isFav ? "★" : "☆"}</button>
              </div>
            </div>
            <div lang="th" class="text-xl font-bold text-slate-900 dark:text-white leading-snug">
              ${escapeHtml(ex.th)}
            </div>
            <div class="text-sm font-mono text-teal-600 dark:text-teal-300 mt-1">
              ${escapeHtml(ex.rom)}
            </div>
            <div class="cn-text text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
              ${escapeHtml(sen.cn)}
            </div>
            ${renderWordBreakdownHtml(ex.th)}
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      els.sentencesLoadMoreWrap,
      "sentences",
      shown.length,
      filtered.length,
      "句",
    );
  }

  function renderDialoguesSection() {
    const filtered = getFilteredDialogues();
    const shown = filtered.slice(0, state.visibleCounts.dialogues);

    if (els.resultSummary && state.activeTab === "dialogues") {
      els.resultSummary.textContent = `情景對話：目前顯示 ${shown.length} / 共 ${filtered.length} 篇（對話總計 ${SITUATIONAL_DIALOGUES.length} 篇）`;
    }

    if (!els.dialoguesList) return;
    if (!filtered.length) {
      els.dialoguesList.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的情景對話。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(
        els.dialoguesLoadMoreWrap,
        "dialogues",
        0,
        0,
        "篇",
      );
      return;
    }

    els.dialoguesList.innerHTML = shown
      .map((dlg) => {
        const linesHtml = (dlg.lines || [])
          .map((line, idx) => {
            const lineFavId = `${dlg.id}-line-${idx}`;
            const isFav = state.favorites.has(lineFavId);
            const isSpeakerA = String(line.speaker || "").startsWith("A");
            return `
              <div class="p-4 rounded-2xl border ${
                isSpeakerA
                  ? "border-teal-200/80 dark:border-teal-800/60 bg-teal-50/40 dark:bg-teal-950/25"
                  : "border-slate-200/80 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/50"
              }">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="text-xs font-bold ${
                    isSpeakerA
                      ? "text-teal-700 dark:text-teal-300"
                      : "text-indigo-600 dark:text-indigo-300"
                  }">${escapeHtml(line.speaker)}</span>
                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      class="speak-btn w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                      data-speak="${escapeAttr(line.th)}"
                      title="朗讀此句"
                    >🔊</button>
                    <button
                      type="button"
                      class="fav-btn w-8 h-8 rounded-full border ${
                        isFav
                          ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 hover:text-amber-400"
                      } flex items-center justify-center text-sm transition cursor-pointer"
                      data-fav="${escapeAttr(lineFavId)}"
                      title="${isFav ? "取消收藏此句" : "收藏此句"}"
                    >${isFav ? "★" : "☆"}</button>
                  </div>
                </div>
                <div lang="th" class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(line.th)}</div>
                <div class="text-xs font-mono text-teal-600 dark:text-teal-300 mt-0.5">${escapeHtml(line.rom)}</div>
                <div class="cn-text text-sm text-slate-700 dark:text-slate-200 mt-1">${escapeHtml(line.cn)}</div>
                ${renderWordBreakdownHtml(line.th)}
              </div>
            `;
          })
          .join("");

        const isExpanded = state.expandedDialogues.has(dlg.id);
        const lineCount = (dlg.lines || []).length;

        return `
          <article id="dialogue-card-${escapeAttr(dlg.id)}" class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 shadow-sm overflow-hidden transition">
            <button
              type="button"
              data-toggle-dialogue="${escapeAttr(dlg.id)}"
              aria-expanded="${isExpanded ? "true" : "false"}"
              class="w-full px-5 py-4 flex items-start justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition cursor-pointer"
            >
              <div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(dlg.title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(dlg.scene)}</p>
                <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">共 ${lineCount} 句對話</p>
              </div>
              <span class="text-xs font-semibold text-teal-600 dark:text-teal-300 shrink-0 pt-0.5">
                ${isExpanded ? "收合 ▲" : "展開 ▼"}
              </span>
            </button>
            ${
              isExpanded
                ? `<div class="px-5 pb-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div class="space-y-3">${linesHtml}</div>
                    <div class="flex items-center justify-center pt-1">
                      <button
                        type="button"
                        data-collapse-dialogue="${escapeAttr(dlg.id)}"
                        class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
                      >
                        收合對話 ▲
                      </button>
                    </div>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      els.dialoguesLoadMoreWrap,
      "dialogues",
      shown.length,
      filtered.length,
      "篇",
    );
  }

  function getSeverityBadgeClass(severity) {
    if (severity === "日常俚語") {
      return "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60";
    }
    if (severity === "輕度粗口") {
      return "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/60";
    }
    return "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200/70 dark:border-rose-800/60";
  }

  function renderSlangSection() {
    const filtered = getFilteredSlang();
    const shown = filtered.slice(0, state.visibleCounts.slang);

    if (els.resultSummary && state.activeTab === "slang") {
      els.resultSummary.textContent = `俚語髒話 · ${state.slangSeverity}：目前顯示 ${shown.length} / 共 ${filtered.length} 則（總計 ${SLANG_ENTRIES.length} 則）`;
    }

    if (!els.slangList) return;
    if (!filtered.length) {
      els.slangList.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的俚語或粗口解析。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(els.slangLoadMoreWrap, "slang", 0, 0, "則");
      return;
    }

    els.slangList.innerHTML = shown
      .map((item) => {
        const isFav = state.favorites.has(item.id);
        return `
          <article class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold border ${getSeverityBadgeClass(item.severity)}">
                ${escapeHtml(item.severity)}
              </span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  class="speak-btn w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-teal-400 flex items-center justify-center text-sm transition cursor-pointer"
                  data-speak="${escapeAttr(item.th)}"
                  title="朗讀詞彙"
                >🔊</button>
                <button
                  type="button"
                  class="fav-btn w-9 h-9 rounded-full border ${
                    isFav
                      ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                      : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-amber-400"
                  } flex items-center justify-center text-base transition cursor-pointer"
                  data-fav="${escapeAttr(item.id)}"
                  title="${isFav ? "取消收藏" : "加入收藏"}"
                >${isFav ? "★" : "☆"}</button>
              </div>
            </div>

            <div>
              <div lang="th" class="text-2xl font-bold text-slate-900 dark:text-white">${escapeHtml(item.th)}</div>
              <div class="text-sm font-mono text-teal-600 dark:text-teal-300 mt-0.5">${escapeHtml(item.rom)}</div>
              <div class="cn-text text-base font-semibold text-slate-700 dark:text-slate-200 mt-1">${escapeHtml(item.cn)}</div>
            </div>

            <div class="text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <div><span class="font-semibold text-slate-600 dark:text-slate-300">字面／由來：</span>${escapeHtml(item.literal || "—")}</div>
              <div class="leading-relaxed"><span class="font-semibold text-slate-600 dark:text-slate-300">使用提醒：</span>${escapeHtml(item.usage || "—")}</div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
              <div class="flex items-start justify-between gap-2">
                <div lang="th" class="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  ${escapeHtml(item.exTh)}
                </div>
                <button
                  type="button"
                  class="speak-btn shrink-0 w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                  data-speak="${escapeAttr(item.exTh)}"
                  title="朗讀例句"
                >🔊</button>
              </div>
              <div class="text-xs font-mono text-teal-600/90 dark:text-teal-300/90 mt-1">
                ${escapeHtml(item.exRom)}
              </div>
              <div class="cn-text text-xs text-slate-600 dark:text-slate-300 mt-1">
                ${escapeHtml(item.exCn)}
              </div>
              ${renderWordBreakdownHtml(item.exTh)}
            </div>
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      els.slangLoadMoreWrap,
      "slang",
      shown.length,
      filtered.length,
      "則",
    );
  }

  function resetPaginationCounts() {
    state.visibleCounts = {
      vocab: PAGE_SIZE,
      sentences: SENTENCE_PAGE_SIZE,
      dialogues: DIALOGUE_PAGE_SIZE,
      slang: SLANG_PAGE_SIZE,
      lyrics: LYRICS_PAGE_SIZE,
    };
  }

  function enhanceRenderedControls() {
    document.querySelectorAll("[data-speak]").forEach((btn) => {
      if (!btn.getAttribute("aria-label")) {
        const text = btn.getAttribute("data-speak") || "";
        btn.setAttribute("aria-label", `朗讀：${text}`);
      }
    });
    document.querySelectorAll("[data-fav]").forEach((btn) => {
      const pressed = btn.classList.contains("border-amber-400");
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      if (!btn.getAttribute("aria-label")) {
        btn.setAttribute("aria-label", pressed ? "取消收藏" : "加入收藏");
      }
    });
  }

  function renderCurrentTab() {
    if (state.activeTab === "sentences") {
      renderSentencesSection();
    } else if (state.activeTab === "dialogues") {
      renderDialoguesSection();
    } else if (state.activeTab === "slang") {
      renderSlangSection();
    } else if (state.activeTab === "lyrics") {
      renderLyricsSection();
    } else {
      state.activeTab = "vocab";
      renderVocabSection();
    }
    enhanceRenderedControls();
    const scheduleMissingCheck =
      typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame.bind(window)
        : (cb) => setTimeout(cb, 0);
    scheduleMissingCheck(() => {
      syncMissingDetectorButtonVisibility();
    });
  }

  function applyActiveTab() {
    safeStorage.set(STORAGE_KEYS.tab, state.activeTab);
    audioController.stop();

    const tabs =
      els.tabButtons && els.tabButtons.length
        ? els.tabButtons
        : Array.from(document.querySelectorAll(".tab-btn"));

    tabs.forEach((btn) => {
      const isActive = btn.dataset.tab === state.activeTab;
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.tabIndex = isActive ? 0 : -1;

      // 清除可能殘留的舊背景、文字色與底線 class
      btn.classList.remove(
        "bg-teal-600",
        "text-white",
        "shadow-sm",
        "bg-white/80",
        "dark:bg-slate-800/80",
        "bg-transparent",
        "border-b-2",
        "border-teal-400",
        "border-transparent",
        "text-teal-400",
        "text-teal-500",
        "text-teal-600",
        "dark:text-teal-300",
        "dark:text-teal-400",
        "text-slate-400",
        "text-slate-500",
        "text-slate-600",
        "dark:text-slate-300",
        "dark:text-slate-400",
        "rounded-none",
      );

      btn.classList.add("bg-transparent", "border-b-2", "rounded-none");

      if (isActive) {
        btn.classList.add(
          "text-teal-400",
          "dark:text-teal-300",
          "border-teal-400",
        );
      } else {
        btn.classList.add(
          "text-slate-500",
          "dark:text-slate-400",
          "border-transparent",
        );
      }
    });

    if (els.vocabSection)
      els.vocabSection.classList.toggle("hidden", state.activeTab !== "vocab");
    if (els.sentencesSection)
      els.sentencesSection.classList.toggle(
        "hidden",
        state.activeTab !== "sentences",
      );
    if (els.dialoguesSection)
      els.dialoguesSection.classList.toggle(
        "hidden",
        state.activeTab !== "dialogues",
      );
    if (els.slangSection)
      els.slangSection.classList.toggle("hidden", state.activeTab !== "slang");
    if (els.lyricsSection)
      els.lyricsSection.classList.toggle(
        "hidden",
        state.activeTab !== "lyrics",
      );

    if (els.categoryBar)
      els.categoryBar.classList.toggle("hidden", state.activeTab !== "vocab");
    if (state.activeTab !== "vocab") {
      if (els.subCategoryBar) els.subCategoryBar.classList.add("hidden");
      if (els.subCategoryRow) els.subCategoryRow.classList.add("hidden");
    } else {
      renderSubCategoryBar();
    }

    if (els.sentenceTopicBar) {
      els.sentenceTopicBar.classList.toggle(
        "hidden",
        state.activeTab !== "sentences",
      );
    }
    if (els.slangSeverityBar) {
      els.slangSeverityBar.classList.toggle(
        "hidden",
        state.activeTab !== "slang",
      );
    }

    renderCurrentTab();
  }

  function resetAllFilters() {
    state.categoryGroup = "常用";
    state.category = "全部";
    state.subCategory = "全部";
    state.sentenceTopic = "全部";
    state.sentenceSubTopic = "全部";
    state.slangSeverity = "全部";
    state.searchQuery = "";
    state.favoritesOnly = false;
    safeStorage.set(STORAGE_KEYS.category, state.category);
    safeStorage.set(STORAGE_KEYS.categoryGroup, state.categoryGroup);
    safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
    safeStorage.set(STORAGE_KEYS.sentenceTopic, state.sentenceTopic);
    safeStorage.set(STORAGE_KEYS.sentenceSubTopic, state.sentenceSubTopic);
    safeStorage.set(STORAGE_KEYS.slangSeverity, state.slangSeverity);
    if (els.searchInput) els.searchInput.value = "";
    if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");
    updateFavoritesBadge();
    resetPaginationCounts();
    renderCategoryGroupBar();
    renderCategoryBar();
    renderSubCategoryBar();
    renderSentenceTopicBar();
    renderSlangSeverityBar();
    renderCurrentTab();
    showToast("已重設所有篩選條件");
  }

  function populateSelfIntroSelects() {
    const fill = (select, items) => {
      if (!select) return;
      select.innerHTML = items
        .map(
          (item, index) =>
            `<option value="${index}">${escapeHtml(item.cn)} / ${escapeHtml(item.th)}</option>`,
        )
        .join("");
    };
    fill(els.selfIntroCountry, SELF_INTRO_COUNTRIES);
    fill(els.selfIntroHobby, SELF_INTRO_HOBBIES);
    fill(els.selfIntroFood, SELF_INTRO_FOODS);
  }

  function generateSelfIntro() {
    if (!els.selfIntroOutput) return;
    const name = (els.selfIntroName?.value || "").trim() || "มิน";
    const country =
      SELF_INTRO_COUNTRIES[Number(els.selfIntroCountry?.value) || 0] ||
      SELF_INTRO_COUNTRIES[0];
    const hobby =
      SELF_INTRO_HOBBIES[Number(els.selfIntroHobby?.value) || 0] ||
      SELF_INTRO_HOBBIES[0];
    const food =
      SELF_INTRO_FOODS[Number(els.selfIntroFood?.value) || 0] ||
      SELF_INTRO_FOODS[0];
    const female = state.speakerGender === "female";
    const pronoun = female ? "ฉัน" : "ผม";
    const pronounRom = female ? "chǎn" : "phǒm";
    const particle = female ? "ค่ะ" : "ครับ";
    const particleRom = female ? "khâ" : "khráp";
    const lines = [
      {
        th: `สวัสดี${particle} ${pronoun}ชื่อ${name}`,
        rom: `sà-wàt-dee ${particleRom} · ${pronounRom} chûe ${name}`,
        cn: `你好，我叫${name}。`,
      },
      {
        th: `${pronoun}มาจาก${country.th}`,
        rom: `${pronounRom} maa jàak ${country.rom}`,
        cn: `我來自${country.cn}。`,
      },
      {
        th: `${pronoun}เป็นคน${country.nat}`,
        rom: `${pronounRom} pen khon ${country.natRom}`,
        cn: `我是${country.cn}人。`,
      },
      {
        th: `${pronoun}ชอบ${hobby.th}`,
        rom: `${pronounRom} châwp ${hobby.rom}`,
        cn: `我喜歡${hobby.cn}。`,
      },
      {
        th: `${pronoun}ชอบกิน${food.th}`,
        rom: `${pronounRom} châwp gin ${food.rom}`,
        cn: `我喜歡吃${food.cn}。`,
      },
      {
        th: `ยินดีที่ได้รู้จัก${particle}`,
        rom: `yin-dee thîi dâi rúu-jàk ${particleRom}`,
        cn: "很高興認識你。",
      },
    ];
    els.selfIntroOutput.innerHTML = lines
      .map(
        (line) => `
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-3">
            <div class="flex items-start justify-between gap-2">
              <div lang="th" class="text-base font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(line.th)}</div>
              <button type="button" data-speak="${escapeAttr(line.th)}" class="speak-btn shrink-0 w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer" title="朗讀">🔊</button>
            </div>
            <div class="text-[11px] font-mono text-teal-600/90 dark:text-teal-300/90 mt-1">${escapeHtml(line.rom)}</div>
            <div class="cn-text text-xs text-slate-600 dark:text-slate-300 mt-1">${escapeHtml(line.cn)}</div>
          </div>
        `,
      )
      .join("");
    enhanceRenderedControls();
  }

  function bindEvents() {
    if (els.backToTopBtn) {
      const updateBackToTop = () => {
        els.backToTopBtn.classList.toggle("hidden", window.scrollY < 600);
      };
      window.addEventListener("scroll", updateBackToTop, { passive: true });
      updateBackToTop();
      els.backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (els.selfIntroGenerate) {
      els.selfIntroGenerate.addEventListener("click", generateSelfIntro);
    }
    const selfIntroCard = document.getElementById("selfIntroCard");
    if (selfIntroCard) {
      selfIntroCard.addEventListener("toggle", () => {
        if (selfIntroCard.open && !els.selfIntroOutput?.children.length) {
          generateSelfIntro();
        }
      });
    }

    if (els.themeToggle) {
      els.themeToggle.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        applyTheme();
      });
    }

    if (els.favoritesOnlyBtn) {
      els.favoritesOnlyBtn.addEventListener("click", () => {
        state.favoritesOnly = !state.favoritesOnly;
        updateFavoritesBadge();
        resetPaginationCounts();
        renderCurrentTab();
        showToast(
          state.favoritesOnly ? "已切換為僅顯示收藏項目" : "已顯示全部項目",
        );
      });
    }

    if (els.hideChineseBtn) {
      els.hideChineseBtn.addEventListener("click", () => {
        state.hideChinese = !state.hideChinese;
        applyHideChinese();
      });
    }

    if (els.rateToggle) {
      els.rateToggle.addEventListener("click", () => {
        state.slowRate = !state.slowRate;
        applyRateToggle();
      });
    }

    if (els.genderToggle) {
      els.genderToggle.addEventListener("click", () => {
        state.speakerGender =
          state.speakerGender === "female" ? "male" : "female";
        applyGenderToggle();
        renderCurrentTab();
        if (els.selfIntroOutput?.children.length) generateSelfIntro();
        showToast(
          state.speakerGender === "female"
            ? "已切換為女性語尾示範（句型與單字例句）"
            : "已切換為男性語尾示範（句型與單字例句）",
        );
      });
    }

    els.tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.dataset.tab;
        if (!nextTab || nextTab === state.activeTab) return;
        state.activeTab = nextTab;
        applyActiveTab();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const tabList = document.querySelector('[role="tablist"]');
    if (tabList && els.tabButtons.length) {
      tabList.addEventListener("keydown", (e) => {
        const current = e.target.closest('[role="tab"]');
        if (!current) return;
        const idx = els.tabButtons.indexOf(current);
        if (idx < 0) return;
        let nextIdx = idx;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % els.tabButtons.length;
        else if (e.key === "ArrowLeft")
          nextIdx = (idx - 1 + els.tabButtons.length) % els.tabButtons.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = els.tabButtons.length - 1;
        else return;
        e.preventDefault();
        const nextBtn = els.tabButtons[nextIdx];
        nextBtn.focus();
        nextBtn.click();
      });
    }

    if (els.categoryGroupBar) {
      els.categoryGroupBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-category-group]");
        if (!pill) return;
        state.categoryGroup = pill.dataset.categoryGroup;
        const groupCats = getGroupCategories(state.categoryGroup);
        state.subCategory = "全部";
        if (state.category !== "全部" && !groupCats.includes(state.category)) {
          state.category = "全部";
        }
        safeStorage.set(STORAGE_KEYS.categoryGroup, state.categoryGroup);
        safeStorage.set(STORAGE_KEYS.category, state.category);
        safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
        resetPaginationCounts();
        renderCategoryGroupBar();
        renderCategoryBar();
        renderSubCategoryBar();
        renderVocabSection();
      });
    }

    if (els.categoryBar) {
      els.categoryBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-category]");
        if (!pill) return;
        state.category = pill.dataset.category;
        state.subCategory = "全部";
        safeStorage.set(STORAGE_KEYS.category, state.category);
        safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
        resetPaginationCounts();
        renderCategoryBar();
        renderSubCategoryBar();
        renderVocabSection();
      });
    }

    if (els.toneGuideBtn && els.toneDrawer) {
      els.toneGuideBtn.addEventListener("click", () => {
        els.toneDrawer.classList.toggle("hidden");
      });
    }

    if (els.closeToneDrawer && els.toneDrawer) {
      els.closeToneDrawer.addEventListener("click", () => {
        els.toneDrawer.classList.add("hidden");
      });
    }

    if (els.searchInput) {
      let searchDebounceTimer = null;
      const handleSearchUpdate = (rawVal) => {
        state.searchQuery = rawVal || "";
        if (els.clearSearchBtn) {
          els.clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
        }
        resetPaginationCounts();
        renderCategoryBar();
        renderSentenceTopicBar();
        renderSlangSeverityBar();
        renderCurrentTab();
      };
      els.searchInput.addEventListener("input", (e) => {
        const val = e.target.value || "";
        clearTimeout(searchDebounceTimer);
        if (!val) {
          handleSearchUpdate("");
          return;
        }
        searchDebounceTimer = setTimeout(() => {
          handleSearchUpdate(val);
        }, 90);
      });
    }

    if (els.clearSearchBtn && els.searchInput) {
      els.clearSearchBtn.addEventListener("click", () => {
        state.searchQuery = "";
        els.searchInput.value = "";
        els.clearSearchBtn.classList.add("hidden");
        resetPaginationCounts();
        renderCurrentTab();
      });
    }

    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    }

    if (els.emptyResetBtn) {
      els.emptyResetBtn.addEventListener("click", resetAllFilters);
    }

    if (els.loadMoreBtn) {
      els.loadMoreBtn.addEventListener("click", () => {
        const total = getFilteredVocab().length;
        state.visibleCounts.vocab = Math.min(
          total,
          state.visibleCounts.vocab + PAGE_SIZE,
        );
        renderVocabSection();
      });
    }

    if (els.showAllBtn) {
      els.showAllBtn.addEventListener("click", () => {
        const total = getFilteredVocab().length;
        state.visibleCounts.vocab = Math.min(
          total,
          state.visibleCounts.vocab + 50,
        );
        renderVocabSection();
      });
    }

    if (els.subCategoryBar) {
      els.subCategoryBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-subcategory]");
        if (!pill) return;
        state.subCategory = pill.dataset.subcategory;
        safeStorage.set(STORAGE_KEYS.subCategory, state.subCategory);
        resetPaginationCounts();
        renderSubCategoryBar();
        renderVocabSection();
      });
    }

    if (els.sentenceTopicBar) {
      els.sentenceTopicBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-topic]");
        if (!pill) return;
        state.sentenceTopic = pill.dataset.topic;
        state.sentenceSubTopic = "全部";
        safeStorage.set(STORAGE_KEYS.sentenceTopic, state.sentenceTopic);
        safeStorage.set(STORAGE_KEYS.sentenceSubTopic, "全部");
        resetPaginationCounts();
        renderSentenceTopicBar();
        renderSentencesSection();
      });
    }

    if (els.sentenceSubTopicBar) {
      els.sentenceSubTopicBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-sentence-subtopic]");
        if (!pill) return;
        state.sentenceSubTopic = pill.dataset.sentenceSubtopic;
        safeStorage.set(
          STORAGE_KEYS.sentenceSubTopic,
          state.sentenceSubTopic,
        );
        resetPaginationCounts();
        renderSentenceSubTopicBar();
        renderSentencesSection();
      });
    }

    if (els.slangSeverityBar) {
      els.slangSeverityBar.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-severity]");
        if (!pill) return;
        state.slangSeverity = pill.dataset.severity;
        safeStorage.set(STORAGE_KEYS.slangSeverity, state.slangSeverity);
        resetPaginationCounts();
        renderSlangSeverityBar();
        renderSlangSection();
      });
    }

    document.addEventListener("click", (e) => {
      const resetTrigger = e.target.closest("[data-reset-filters]");
      if (resetTrigger) {
        resetAllFilters();
        return;
      }

      const dialogueCollapseBtn = e.target.closest("[data-collapse-dialogue]");
      if (dialogueCollapseBtn) {
        const dialogueId = dialogueCollapseBtn.getAttribute(
          "data-collapse-dialogue",
        );
        if (dialogueId) {
          state.expandedDialogues.delete(dialogueId);
          renderDialoguesSection();
          const card = document.getElementById(
            `dialogue-card-${dialogueId}`,
          );
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
        return;
      }

      const dialogueToggleBtn = e.target.closest("[data-toggle-dialogue]");
      if (dialogueToggleBtn) {
        const dialogueId = dialogueToggleBtn.getAttribute(
          "data-toggle-dialogue",
        );
        if (dialogueId) {
          if (state.expandedDialogues.has(dialogueId)) {
            state.expandedDialogues.delete(dialogueId);
          } else {
            state.expandedDialogues.add(dialogueId);
          }
          renderDialoguesSection();
        }
        return;
      }

      const songCollapseBtn = e.target.closest("[data-collapse-song]");
      if (songCollapseBtn) {
        const songId = songCollapseBtn.getAttribute("data-collapse-song");
        if (songId) {
          state.expandedSongs.delete(songId);
          renderLyricsSection();
          const card = document.getElementById(`lyrics-card-${songId}`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
        return;
      }

      const songToggleBtn = e.target.closest("[data-toggle-song]");
      if (songToggleBtn) {
        const songId = songToggleBtn.getAttribute("data-toggle-song");
        if (songId) {
          if (state.expandedSongs.has(songId)) {
            state.expandedSongs.delete(songId);
          } else {
            state.expandedSongs.add(songId);
          }
          renderLyricsSection();
        }
        return;
      }

      const speakTarget = e.target.closest("[data-speak]");
      if (speakTarget) {
        const text = speakTarget.getAttribute("data-speak");
        audioController.speak(text, speakTarget);
        return;
      }

      const favTarget = e.target.closest("[data-fav]");
      if (favTarget) {
        const favId = favTarget.getAttribute("data-fav");
        if (!favId) return;
        if (state.favorites.has(favId)) {
          state.favorites.delete(favId);
          showToast("已取消收藏");
        } else {
          state.favorites.add(favId);
          showToast("已加入收藏");
        }
        saveFavorites();
        updateFavoritesBadge();
        renderCurrentTab();
        return;
      }

      const moreBtn = e.target.closest("[data-load-more]");
      if (moreBtn) {
        const key = moreBtn.getAttribute("data-load-more");
        const step =
          key === "vocab"
            ? PAGE_SIZE
            : key === "sentences"
              ? SENTENCE_PAGE_SIZE
              : key === "dialogues"
                ? DIALOGUE_PAGE_SIZE
                : key === "lyrics"
                  ? LYRICS_PAGE_SIZE
                  : SLANG_PAGE_SIZE;
        if (Object.prototype.hasOwnProperty.call(state.visibleCounts, key)) {
          state.visibleCounts[key] += step;
          renderCurrentTab();
        }
        return;
      }

      const allBtn = e.target.closest("[data-show-all]");
      if (allBtn) {
        const key = allBtn.getAttribute("data-show-all");
        const total =
          key === "vocab"
            ? getFilteredVocab().length
            : key === "sentences"
              ? getFilteredSentences().length
              : key === "dialogues"
                ? getFilteredDialogues().length
                : key === "lyrics"
                  ? getFilteredLyrics().length
                  : getFilteredSlang().length;
        if (Object.prototype.hasOwnProperty.call(state.visibleCounts, key)) {
          state.visibleCounts[key] =
            key === "vocab"
              ? Math.min(
                  total,
                  state.visibleCounts[key] + 50,
                )
              : Math.max(total, state.visibleCounts[key]);
          renderCurrentTab();
        }
      }
    });
  }

  function init() {
    dbgLog("init() 開始執行");
    loadFavorites();
    cacheElements();
    updateStatsTexts();
    applyTheme();
    applyHideChinese();
    applyRateToggle();
    applyGenderToggle();
    populateSelfIntroSelects();
    generateSelfIntro();
    updateFavoritesBadge();
    renderToneGuide();
    renderCategoryGroupBar();
    renderCategoryBar();
    renderSentenceTopicBar();
    renderSlangSeverityBar();
    bindEvents();
    applyActiveTab();
    ensureMissingDetectorButton();
    dbgLog("init() 完成", {
      vocabCount: VOCAB_CARDS.length,
      sentenceCount: PRACTICAL_SENTENCES.length,
      dialogueCount: SITUATIONAL_DIALOGUES.length,
      slangCount: SLANG_ENTRIES.length,
      missingSegments: collectMissingSegments().length,
      changelogCount: CHANGELOG_ENTRIES.length,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

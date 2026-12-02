import { BASE_VOCAB_BY_CATEGORY } from "../thai-vocab.js";
import { PRACTICAL_SENTENCES } from "../thai-sentences.js";
import { SITUATIONAL_DIALOGUES } from "../thai-dialogues.js";
import { SLANG_ENTRIES } from "../thai-slang.js";
import { SONG_LYRICS } from "../thai-lyrics.js";

const THAI_RANGE = /[\u0E00-\u0E7F]/;
const THAI_RUN = /[\u0E00-\u0E7F][\u0E00-\u0E7F\s/]*[\u0E00-\u0E7F]?/g;

const ZH_BY_EN = {
  "Add an egg": "加一顆蛋",
  "Allergic to medicine": "對藥物過敏",
  "Allergic to seafood": "對海鮮過敏",
  "Are you seeing someone?": "你有在跟人交往嗎？",
  "Bad headache": "頭很痛",
  "Bag separately": "分開裝袋",
  "Bill, please": "請結帳",
  "Buy two get one free?": "買二送一嗎？",
  "Call an ambulance": "叫救護車",
  "Call the police too": "也幫我叫警察",
  "Can I get a bag?": "可以給我袋子嗎？",
  "Can I get a painkiller?": "可以給我止痛藥嗎？",
  "Can I get a straw?": "可以給我吸管嗎？",
  "Can I get more?": "可以再給我一些嗎？",
  "Can I get your LINE?": "可以加你的 LINE 嗎？",
  "Can I have a bit more?": "可以再給我一點嗎？",
  "Can I pay by PromptPay?": "可以用 PromptPay 付款嗎？",
  "Can I pay cash?": "可以付現嗎？",
  "Can I scan to pay?": "可以掃碼付款嗎？",
  "Can I see the menu?": "可以看菜單嗎？",
  "Can I take a photo?": "可以拍照嗎？",
  "Can we split the bill?": "可以分開付嗎？",
  "Can you lower it a bit?": "可以便宜一點嗎？",
  "Check, please": "請結帳",
  "Cocktail menu, please": "請給我雞尾酒菜單",
  "Come make up with me": "來跟我和好嘛",
  "Come on, give me a deal": "算我便宜一點嘛",
  "Diarrhea": "腹瀉",
  "Do you have anything cheaper?": "有更便宜的嗎？",
  "Do you have insurance?": "你有保險嗎？",
  "Do you have this?": "有這個嗎？",
  "Don't be shy / help yourself": "別客氣，盡量吃",
  "Don't worry": "不用擔心",
  "Eat up!": "多吃一點！",
  "For here": "內用",
  "Good night": "晚安",
  "Had lunch yet?": "吃午餐了嗎？",
  "Hang in there": "加油、撐住",
  "Have you eaten?": "吃飯了嗎？",
  "Help!": "救命！",
  "Hi, to … please": "你好，請到…",
  "Hot latte, please": "請給我一杯熱拿鐵",
  "How do I pay?": "怎麼付款？",
  "How much for the whole trip?": "整趟多少錢？",
  "How much is the fare?": "車費多少錢？",
  "How much is this?": "這個多少錢？",
  "How much per kilo?": "一公斤多少錢？",
  "How's it going?": "最近怎麼樣？",
  "I don't have small bills": "我沒有小鈔",
  "I feel bad to impose": "我覺得不好意思麻煩你",
  "I feel dizzy": "我頭暈",
  "I have a fever": "我發燒了",
  "I like this type": "我喜歡這型的",
  "I really like you": "我很喜歡你",
  "Ice on the side": "冰塊分開放",
  "I'll catch up": "我等一下跟上",
  "I'll come visit soon": "我很快會去看你",
  "I'll get going": "我先走了",
  "I'll have this one": "我要這個",
  "I'll head home first": "我先回家",
  "I'm allergic to peanuts": "我對花生過敏",
  "I'm full": "我飽了",
  "I'm heading out": "我要出門了",
  "I'm really full": "我真的很飽",
  "I'm sick / unwell": "我不舒服",
  "I'm sulking (playful)": "我在撒嬌生氣",
  "I'm waiting in front of …": "我在…前面等",
  "Is it much farther?": "還很遠嗎？",
  "Is there live music?": "有現場音樂嗎？",
  "Is this spicy?": "這個辣嗎？",
  "Isn't that a bit much?": "會不會有點貴？",
  "It hurts here": "這裡痛",
  "It's up to you (respectful)": "給你決定（禮貌）",
  "I've sent the money": "我匯錢了",
  "Just a little spicy": "小辣就好",
  "Just ice": "只要冰塊",
  "Keep going straight": "一直直走",
  "Large cup": "大杯",
  "Less milk": "少奶",
  "Less sweet": "少糖",
  "Let me think about it": "讓我想一下",
  "Let's meet sometime": "改天見面吧",
  "Love you": "愛你",
  "Menu, please": "請給我菜單",
  "Miss you": "想你",
  "Miss you too": "我也想你",
  "Nice to meet you": "很高興認識你",
  "No alcohol": "不要酒精",
  "No cilantro": "不要香菜",
  "No sugar": "不要糖",
  "No thanks / I'm fine": "不用了，謝謝",
  "Normal sweetness": "正常甜",
  "Not spicy, please": "不要辣，謝謝",
  "On my way": "我在路上了",
  "One beer, please": "請給我一瓶啤酒",
  "Paying by card": "刷卡付款",
  "Paying cash": "付現",
  "Plain water, please": "請給我白開水",
  "Please bag it": "請幫我裝袋",
  "Please give change": "請找零",
  "Please heat it up": "請幫我加熱",
  "Please look after me": "請多多指教",
  "Please tell … for me": "請幫我告訴…",
  "Please use the meter": "請跳表",
  "Pull over here": "停在這裡",
  "Receipt, please": "請給我收據",
  "Scan to pay": "掃碼付款",
  "Small cup": "小杯",
  "So stressed": "壓力好大",
  "Sold out already?": "已經賣完了嗎？",
  "Sorry I'm late": "抱歉我遲到了",
  "Sorry to bother you": "抱歉打擾你",
  "Sorry, I have to go": "抱歉，我得走了",
  "Stop here, please": "請在這裡停",
  "Sweet dreams": "好夢",
  "Table for us, please": "請給我們一張桌子",
  "Take care of your health": "好好照顧身體",
  "Take care of yourself": "好好照顧自己",
  "Take me to …": "載我去…",
  "Taken your medicine?": "吃藥了嗎？",
  "Thanks for inviting me": "謝謝你邀請我",
  "Thanks for today": "謝謝你今天的招待",
  "The food is amazing": "食物太好吃了",
  "Then just this, please": "那就只要這個",
  "This can, please": "請給我這個罐裝的",
  "This is so good": "這個太好吃了",
  "To go / takeaway": "外帶",
  "Top up my phone": "手機加值",
  "Top up, please": "請幫我加值",
  "Traffic is terrible": "交通很塞",
  "Turn left": "左轉",
  "Turn right": "右轉",
  "Two of these, please": "請給我兩個這個",
  "We've arrived": "我們到了",
  "What did the boss say?": "老闆怎麼說？",
  "What do you do?": "你做什麼工作？",
  "What time do you close?": "你們幾點關門？",
  "What time do you get off?": "你幾點下班？",
  "What time's the meeting?": "會議幾點？",
  "What's the total?": "總共多少錢？",
  "When are you coming home?": "你什麼時候回家？",
  "Where are you?": "你在哪裡？",
  "Where's the company dinner?": "公司聚餐在哪裡？",
  "Where's the hospital?": "醫院在哪裡？",
  "Which province are you in?": "你在哪一府？",
  "You single?": "你單身嗎？",
  "You tired?": "你累了嗎？",
  "Your home is lovely": "你家很漂亮",
  "You're so cute": "你好可愛",
};

const HEADER_LABELS = {
  Thai: "泰文",
  Romanization: "羅馬拼音",
  "Natural English": "中文",
  Context: "使用情境",
  拼音: "羅馬拼音",
  意思: "中文",
};

const existing = new Map();

function normalize(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();
}

function addExisting(th, type) {
  const key = normalize(th);
  if (!key || !THAI_RANGE.test(key)) return;
  if (!existing.has(key)) existing.set(key, new Set());
  existing.get(key).add(type);
}

function addCourseExisting() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("main .thai").forEach((el) => {
    if (el.closest("#colloquial-resource")) return;
    addExisting(el.textContent, "課程");
  });
}

for (const cards of Object.values(BASE_VOCAB_BY_CATEGORY)) {
  for (const card of cards) addExisting(card.th, "單字卡");
}
for (const sentence of PRACTICAL_SENTENCES) {
  addExisting(sentence.th, "句型");
}
for (const dialogue of SITUATIONAL_DIALOGUES) {
  for (const line of dialogue.lines || []) addExisting(line.th, "對話");
}
for (const slang of SLANG_ENTRIES) {
  addExisting(slang.th, "俚語");
}
for (const song of SONG_LYRICS) {
  for (const line of song.lines || []) addExisting(line.th, "歌詞");
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/\n/g, " ");
}

function cleanText(text) {
  return String(text || "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function extractThai(text) {
  const matches = String(text || "").match(THAI_RUN);
  return matches ? normalize(matches.join(" ")) : "";
}

const LABEL_ZH = {
  Thai: "泰文",
  Romanization: "羅馬拼音",
  Literal: "字面意思",
  "Natural English": "中文意思",
  Context: "使用情境",
};

function formatInline(text) {
  let html = escapeHtml(text);
  for (const [english, chinese] of Object.entries(LABEL_ZH)) {
    html = html.split(`**${english}**`).join(`<strong>${chinese}</strong>`);
  }
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-slate-100 dark:bg-slate-800 px-1 py-0.5 text-[12px]">$1</code>',
  );
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a class="text-teal-700 dark:text-teal-300 underline underline-offset-2" href="$2">$1</a>',
  );
  html = html.replace(THAI_RUN, '<span lang="th">$&</span>');
  return html;
}

function speakButton(text) {
  return `<button type="button" class="speak" data-text="${escapeAttr(text)}" aria-label="朗讀：${escapeAttr(text)}">🔊</button>`;
}

function isTableSeparator(line) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseTable(tableLines) {
  const header = parseTableRow(tableLines[0]);
  const rows = tableLines.slice(2).map(parseTableRow);
  return { type: "table", header, rows };
}

function parseMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const sections = [];
  let current = null;
  let skip = false;
  let i = 0;

  const ensureSection = () => {
    if (!current) {
      current = { heading: "口語資源", blocks: [] };
      sections.push(current);
    }
    return current;
  };

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      const title = line.slice(3).trim();
      skip = title === "目錄";
      if (!skip) {
        current = { heading: title, blocks: [] };
        sections.push(current);
      }
      i += 1;
      continue;
    }

    if (skip) {
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      ensureSection().blocks.push({ type: "h3", text: line.slice(4).trim() });
      i += 1;
      continue;
    }

    if (line === "---") {
      i += 1;
      continue;
    }

    if (line.startsWith("|")) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i += 1;
      }
      if (tableLines.length >= 3 && isTableSeparator(tableLines[1])) {
        ensureSection().blocks.push(parseTable(tableLines));
      }
      continue;
    }

    if (line.startsWith(">")) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      ensureSection().blocks.push({ type: "blockquote", text: quote.join(" ") });
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      ensureSection().blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      ensureSection().blocks.push({ type: "ol", items });
      continue;
    }

    const paragraph = [];
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith("#") ||
        next.startsWith("|") ||
        next.startsWith(">") ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next) ||
        next === "---"
      ) {
        break;
      }
      paragraph.push(next);
      i += 1;
    }
    ensureSection().blocks.push({ type: "p", text: paragraph.join(" ") });
  }

  return sections;
}

function transformTable(block) {
  const headers = block.header.map((header) => header.trim());
  const lower = headers.map((header) => header.toLowerCase());
  const thaiIndex = lower.indexOf("thai");
  const romIndex = lower.indexOf("romanization");
  const literalIndex = lower.indexOf("literal");
  const englishIndex = lower.indexOf("natural english");
  const contextIndex = lower.indexOf("context");

  if (
    thaiIndex >= 0 &&
    romIndex >= 0 &&
    literalIndex >= 0 &&
    englishIndex >= 0
  ) {
    const header = ["泰文", "羅馬拼音", "中文"];
    if (contextIndex >= 0) header.push("使用情境");
    const rows = block.rows.map((cells) => {
      const zh = ZH_BY_EN[cleanText(cells[englishIndex])] || cleanText(cells[englishIndex]);
      const row = [cells[thaiIndex], cells[romIndex], zh];
      if (contextIndex >= 0) row.push(cells[contextIndex]);
      return row;
    });
    return { ...block, header, rows };
  }

  const keep = headers
    .map((header, index) => ({ header, index }))
    .filter(({ header }) => header.toLowerCase() !== "literal");
  const header = keep.map(({ header }) => {
    if (header.toLowerCase() === "natural english") return "中文";
    return HEADER_LABELS[header] || header;
  });
  const rows = block.rows.map((cells) =>
    keep.map(({ header, index }) => {
      const value = cells[index] || "";
      if (header.toLowerCase() === "natural english") {
        return ZH_BY_EN[cleanText(value)] || value;
      }
      return value;
    }),
  );
  return { ...block, header, rows };
}

function renderTable(block, stats, sectionHeading = "") {
  const transformed = transformTable(block);
  const regional = /標準泰語|東北話|北話|南話/.test(block.header.join(" "));
  const keepAll = /20 句保命口語速查/.test(sectionHeading);
  const header = transformed.header
    .map(
      (cell) =>
        `<th scope="col" class="px-3 py-2 text-left font-semibold border-b border-slate-200 dark:border-slate-700 align-top">${formatInline(cell)}</th>`,
    )
    .join("");

  const rows = [];
  for (const cells of transformed.rows) {
    const thaiCells = cells
      .map(cleanText)
      .filter((cell) => THAI_RANGE.test(cell));
    const key = regional
      ? thaiCells.map(normalize).join("|")
      : normalize(thaiCells[0] || "");
    const allKnown = regional
      ? thaiCells.length > 0 &&
        thaiCells.every((cell) => existing.has(normalize(cell)))
      : Boolean(key && existing.has(key));

    if (!keepAll && key && (allKnown || stats.seen.has(key))) {
      stats.skipped += 1;
      continue;
    }
    if (!keepAll && key) stats.seen.add(key);

    const cellsHtml = cells
      .map((cell) => {
        const thai = extractThai(cleanText(cell));
        const speak = thai ? speakButton(thai) : "";
        return `<td class="px-3 py-2 border-b border-slate-100 dark:border-slate-800 align-top">${formatInline(cell)}${speak}</td>`;
      })
      .join("");
    rows.push(`<tr data-colloquial-row>${cellsHtml}</tr>`);
  }

  if (!rows.length) return "";

  return `<div data-colloquial-table class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
    <table class="min-w-[640px] w-full text-sm">
      <thead class="bg-teal-50 dark:bg-teal-950/60"><tr>${header}</tr></thead>
      <tbody>${rows.join("")}</tbody>
    </table>
  </div>`;
}

function renderBlock(block, stats, sectionHeading = "") {
  if (block.type === "h3") {
    return `<h3 class="text-base sm:text-lg font-bold pt-2">${formatInline(block.text)}</h3>`;
  }
  if (block.type === "p") {
    return `<p class="text-sm leading-6">${formatInline(block.text)}</p>`;
  }
  if (block.type === "blockquote") {
    return `<blockquote class="rounded-xl border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-sm leading-6">${formatInline(block.text)}</blockquote>`;
  }
  if (block.type === "ul") {
    return `<ul class="list-disc pl-5 space-y-1 text-sm leading-6">${block.items
      .map((item) => `<li>${formatInline(item)}</li>`)
      .join("")}</ul>`;
  }
  if (block.type === "ol") {
    return `<ol class="list-decimal pl-5 space-y-1 text-sm leading-6">${block.items
      .map((item) => `<li>${formatInline(item)}</li>`)
      .join("")}</ol>`;
  }
  if (block.type === "table") return renderTable(block, stats, sectionHeading);
  return "";
}

function renderSections(sections, collapsible, stats) {
  return sections
    .map((section, index) => {
      const id = `section-${index + 1}`;
      const body = section.blocks
        .map((block) => renderBlock(block, stats, section.heading))
        .join("");
      if (!body.trim()) return "";
      const heading = formatInline(section.heading);

      if (collapsible) {
        return `<details id="${id}" data-colloquial-section class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3 scroll-mt-24">
          <summary class="cursor-pointer list-none flex items-center justify-between gap-3">
            <span class="text-base sm:text-lg font-bold">${heading}</span>
            <span class="text-[11px] text-slate-500 dark:text-slate-400">展開／收合</span>
          </summary>
          <div class="space-y-3 pt-2">${body}</div>
        </details>`;
      }

      return `<section id="${id}" data-colloquial-section class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-4 scroll-mt-24">
        <h2 class="text-xl sm:text-2xl font-bold">${heading}</h2>
        ${body}
      </section>`;
    })
    .join("");
}

function buildToc(tocEl, sections) {
  tocEl.innerHTML = sections
    .map(
      (section, index) =>
        `<a class="toc-link block rounded-xl px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition" href="#section-${index + 1}">${escapeHtml(section.heading)}</a>`,
    )
    .join("");
}

function bindToc(tocEl, contentEl) {
  const links = [...tocEl.querySelectorAll(".toc-link")];
  const sections = [...contentEl.querySelectorAll("[data-colloquial-section]")];
  links.forEach((link) => {
    link.addEventListener("click", () => {
      const target = contentEl.querySelector(link.getAttribute("href"));
      if (target && target.tagName === "DETAILS") target.open = true;
    });
  });
  if (!sections.length || typeof IntersectionObserver !== "function") return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id,
          ),
        );
      });
    },
    { rootMargin: "-25% 0px -65% 0px" },
  );
  sections.forEach((section) => observer.observe(section));
}

function bindFilters(rows, tables, sections, searchEl, countEl) {
  let timer = null;
  const apply = () => {
    const query = (searchEl.value || "").trim().toLowerCase();
    let visible = 0;
    rows.forEach((row) => {
      const match = !query || row.textContent.toLowerCase().includes(query);
      row.hidden = !match;
      if (match) visible += 1;
    });
    tables.forEach((table) => {
      table.hidden = ![...table.querySelectorAll("tr[data-colloquial-row]")].some(
        (row) => !row.hidden,
      );
    });
    sections.forEach((section) => {
      if (section.tagName !== "DETAILS") return;
      const hasVisibleRow = [...section.querySelectorAll("tr[data-colloquial-row]")].some(
        (row) => !row.hidden,
      );
      section.open = Boolean(query) && hasVisibleRow;
    });
    countEl.textContent = `顯示 ${visible} / ${rows.length} 筆`;
  };

  searchEl.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 100);
  });
  apply();
}

function bindTts() {
  let thaiVoice = null;
  const pickVoice = () => {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    thaiVoice =
      voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("th")) ||
      null;
  };
  pickVoice();
  if (
    "speechSynthesis" in window &&
    typeof window.speechSynthesis.addEventListener === "function"
  ) {
    window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".speak");
    if (!button || !("speechSynthesis" in window)) return;
    const text = button.dataset.text || "";
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "th-TH";
    if (thaiVoice) utterance.voice = thaiVoice;
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Render THAI-COLLOQUIAL-RESOURCE.md into the course appendix.
 * English "Natural English" is translated to Chinese at render time,
 * the English "Literal" column is hidden, and duplicate rows are skipped.
 */
export async function mountColloquialResource({
  contentEl,
  tocEl = null,
  statusEl,
  countEl,
  searchEl,
  collapsibleSections = true,
  bindTtsHandler = true,
} = {}) {
  if (!contentEl || !statusEl || !countEl || !searchEl) {
    throw new Error("mountColloquialResource missing required elements");
  }

  addCourseExisting();
  statusEl.textContent = "載入口語實戰資源中…";
  const response = await fetch("./THAI-COLLOQUIAL-RESOURCE.md", {
    cache: "no-cache",
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const markdown = await response.text();
  const sections = parseMarkdown(markdown);
  const stats = { skipped: 0, seen: new Set() };
  contentEl.innerHTML = renderSections(sections, collapsibleSections, stats);
  if (tocEl) buildToc(tocEl, sections);

  const rows = [...contentEl.querySelectorAll("tr[data-colloquial-row]")];
  const tables = [...contentEl.querySelectorAll("[data-colloquial-table]")];
  const sectionEls = [...contentEl.querySelectorAll("[data-colloquial-section]")];

  statusEl.innerHTML = `共 ${sections.length} 個分類、${rows.length} 筆表格資料；已自動略過 <strong>${stats.skipped}</strong> 筆重複或已在主程式／課程收錄的內容。`;
  bindFilters(rows, tables, sectionEls, searchEl, countEl);
  if (tocEl) bindToc(tocEl, contentEl);
  if (bindTtsHandler) bindTts();
}

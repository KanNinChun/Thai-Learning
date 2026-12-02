import {
  CATEGORIES,
  CATEGORY_GROUPS,
  CATEGORY_COUNTS,
  VOCAB_CARDS,
  VOCAB_BY_CATEGORY,
  PRACTICAL_SENTENCES,
  SITUATIONAL_DIALOGUES,
  SLANG_ENTRIES,
  SONG_LYRICS,
  TONE_GUIDE,
  getCardSubCategory,
} from "./derived.js";
import {
  state,
  els,
  escapeHtml,
  escapeAttr,
  safeStorage,
  STORAGE_KEYS,
  matchesSearch,
} from "./dom.js";
  /**
   * 取得目前主題、搜尋與收藏條件篩選後的實用句型清單。
   */
  function getFilteredSentences() {
    const hasSearch = state.searchQuery.trim().length > 0;
    return PRACTICAL_SENTENCES.filter((sen) => {
      if (state.favoritesOnly && !state.favorites.has(sen.id)) {
        return false;
      }
      if (!hasSearch) {
        if (state.sentenceTopic !== "全部" && sen.topic !== state.sentenceTopic) {
          return false;
        }
        if (
          state.sentenceSubTopic !== "全部" &&
          sen.subTopic !== state.sentenceSubTopic
        ) {
          return false;
        }
      }
      return matchesSearch({
        meta: [sen.topic],
        th: [sen.th],
        rom: [sen.rom],
        cn: [sen.cn],
      });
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
      return matchesSearch({
        meta: [dlg.title, dlg.scene, ...lines.map((line) => line.speaker)],
        th: lines.map((line) => line.th),
        rom: lines.map((line) => line.rom),
        cn: lines.map((line) => line.cn),
      });
    });
  }

  /**
   * 取得目前嚴重程度、搜尋與收藏條件篩選後的俚語／粗口解析清單。
   */
  function getFilteredSlang() {
    const hasSearch = state.searchQuery.trim().length > 0;
    return SLANG_ENTRIES.filter((item) => {
      if (state.favoritesOnly && !state.favorites.has(item.id)) {
        return false;
      }
      if (
        !hasSearch &&
        state.slangSeverity !== "全部" &&
        item.severity !== state.slangSeverity
      ) {
        return false;
      }
      return matchesSearch({
        meta: [item.severity],
        th: [item.th, item.exTh],
        rom: [item.rom, item.exRom],
        cn: [item.cn, item.literal, item.usage, item.exCn],
      });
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
      return matchesSearch({
        meta: [song.title, song.artist, song.url],
        th: lines.map((line) => line.th),
        rom: lines.map((line) => line.rom),
        cn: lines.map((line) => line.cn),
      });
    });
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
    const groupCats = getGroupCategories(state.categoryGroup)
      .slice()
      .sort(
        (a, b) =>
          (CATEGORY_COUNTS.get(b) || 0) - (CATEGORY_COUNTS.get(a) || 0),
      );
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

    const orderedSubs = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));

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
  /**
   * 取得目前主分類、細分面向、搜尋與收藏條件篩選後的單字卡清單。
   */
  function getFilteredVocab() {
    const hasSearch = state.searchQuery.trim().length > 0;
    return VOCAB_CARDS.filter((card) => {
      if (state.favoritesOnly && !state.favorites.has(card.id)) {
        return false;
      }
      // 只看收藏或搜尋時忽略目前分類／細分，讓其他分類的內容也能顯示。
      if (!state.favoritesOnly && !hasSearch) {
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
      }
      return matchesSearch({
        meta: [card.category, getCardSubCategory(card)],
        th: [card.th],
        rom: [card.rom],
        cn: [card.cn],
      });
    });
  }
export {
  getFilteredSentences,
  getFilteredDialogues,
  getFilteredSlang,
  getFilteredLyrics,
  getFilteredVocab,
  getCategoryGroup,
  getGroupCategories,
  getGroupTotal,
  renderCategoryGroupBar,
  renderCategoryBar,
  renderSentenceTopicBar,
  renderSentenceSubTopicBar,
  updateStatsTexts,
  renderToneGuide,
  getSubCategoryOptionsForCurrentCategory,
  renderSubCategoryBar,
  renderSlangSeverityBar,
};

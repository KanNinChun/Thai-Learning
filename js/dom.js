import { getSpeechRate, setSpeechRate, formatSpeechRate } from "./tts.js";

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
    speakerGender: "thai_workshop_speaker_gender_v1",
    category: "thai_workshop_category_v1",
    categoryGroup: "thai_workshop_category_group_v1",
    subCategory: "thai_workshop_sub_category_v1",
    sentenceTopic: "thai_workshop_sentence_topic_v1",
    sentenceSubTopic: "thai_workshop_sentence_subtopic_v1",
    slangSeverity: "thai_workshop_slang_severity_v1",
    searchScope: "thai_workshop_search_scope_v1",
  };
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
    searchScope: safeStorage.get(STORAGE_KEYS.searchScope) || "all",
    favoritesOnly: false,
    hideChinese: safeStorage.get(STORAGE_KEYS.hideCn) === "1",
    speechRate: getSpeechRate(),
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
    els.searchScopeBar = document.getElementById("searchScopeBar");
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
    const rate = state.speechRate;
    if (els.rateLabel) {
      els.rateLabel.textContent = "語速：" + formatSpeechRate(rate);
    }
    if (els.rateToggle) {
      els.rateToggle.setAttribute(
        "aria-pressed",
        rate < 0.8 ? "true" : "false",
      );
      els.rateToggle.classList.toggle("ring-2", rate < 0.8);
      els.rateToggle.classList.toggle("ring-teal-400", rate < 0.8);
    }
    setSpeechRate(rate);
  }

  function applySearchScope() {
    const scope = ["all", "th", "rom", "cn"].includes(state.searchScope)
      ? state.searchScope
      : "all";
    state.searchScope = scope;
    if (els.searchScopeBar) {
      els.searchScopeBar
        .querySelectorAll("[data-search-scope]")
        .forEach((btn) => {
          const on = btn.dataset.searchScope === scope;
          btn.classList.toggle("is-active", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }
    safeStorage.set(STORAGE_KEYS.searchScope, scope);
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
  function matchesSearch(fields) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const scope = ["all", "th", "rom", "cn"].includes(state.searchScope)
      ? state.searchScope
      : "all";
    const pick = (key) =>
      Array.isArray(fields && fields[key]) ? fields[key] : [];
    const pools =
      scope === "all"
        ? [...pick("meta"), ...pick("th"), ...pick("rom"), ...pick("cn")]
        : pick(scope);
    return pools.some((p) =>
      String(p || "")
        .toLowerCase()
        .includes(q),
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
export {
  DEBUG_PREFIX,
  dbgLog,
  dbgWarn,
  dbgError,
  safeStorage,
  STORAGE_KEYS,
  PAGE_SIZE,
  SENTENCE_PAGE_SIZE,
  DIALOGUE_PAGE_SIZE,
  SLANG_PAGE_SIZE,
  LYRICS_PAGE_SIZE,
  state,
  loadFavorites,
  saveFavorites,
  updateFavoritesBadge,
  els,
  cacheElements,
  showToast,
  escapeHtml,
  escapeAttr,
  applyTheme,
  applyHideChinese,
  applyRateToggle,
  applySearchScope,
  applyGenderToggle,
  convertGenderExample,
  matchesSearch,
  resetPaginationCounts,
};

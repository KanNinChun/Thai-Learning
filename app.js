import {
  CHANGELOG_ENTRIES,
  VOCAB_CARDS,
  PRACTICAL_SENTENCES,
  SITUATIONAL_DIALOGUES,
  SLANG_ENTRIES,
} from "./js/derived.js";
import {
  loadFavorites,
  cacheElements,
  applyTheme,
  applyHideChinese,
  applyRateToggle,
  applySearchScope,
  applyGenderToggle,
  updateFavoritesBadge,
  showToast,
  dbgLog,
} from "./js/dom.js";
import {
  updateStatsTexts,
  renderToneGuide,
  renderCategoryGroupBar,
  renderCategoryBar,
  renderSentenceTopicBar,
  renderSlangSeverityBar,
} from "./js/filters.js";
import {
  populateSelfIntroSelects,
  generateSelfIntro,
} from "./js/self-intro.js";
import { ensureMissingDetectorButton, collectMissingSegments } from "./js/dictionary.js";
import { bindEvents } from "./js/events.js";
import { applyActiveTab } from "./js/tabs.js";

function syncHeaderHeight() {
  const header = document.querySelector("header");
  if (!header) return;
  document.documentElement.style.setProperty(
    "--app-header-h",
    header.offsetHeight + "px",
  );
}

function init() {
  dbgLog("init() 開始執行");
  loadFavorites();
  cacheElements();
  updateStatsTexts();
  applyTheme();
  applyHideChinese();
  applyRateToggle();
  applySearchScope();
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
  window.addEventListener("online", () => showToast("已恢復連線"));
  window.addEventListener("offline", () =>
    showToast("已離線：閱讀與測驗可用，TTS 需裝置泰語語音"),
  );
  applyActiveTab();
  ensureMissingDetectorButton();
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight, { passive: true });
  window.addEventListener("load", syncHeaderHeight);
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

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
import { ensureMissingDetectorButton } from "./js/dictionary.js";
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

let headerHeightFrame = 0;
function scheduleHeaderHeight() {
  if (headerHeightFrame) return;
  headerHeightFrame = window.requestAnimationFrame(() => {
    headerHeightFrame = 0;
    syncHeaderHeight();
  });
}

function runWhenIdle(fn, timeout = 2000) {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(fn, { timeout });
  } else {
    window.setTimeout(fn, 600);
  }
}

function revealApp() {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (typeof window.hideAppSplash === "function") window.hideAppSplash();
    });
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
  syncHeaderHeight();
  window.addEventListener("resize", scheduleHeaderHeight, { passive: true });
  window.addEventListener("load", syncHeaderHeight);

  // 待補詞段檢查會掃描全部內容，延後到瀏覽器閒置時再做，避免拖慢首次互動。
  runWhenIdle(() => {
    ensureMissingDetectorButton();
    syncHeaderHeight();
  });

  revealApp();
  dbgLog("init() 完成", {
    vocabCount: VOCAB_CARDS.length,
    sentenceCount: PRACTICAL_SENTENCES.length,
    dialogueCount: SITUATIONAL_DIALOGUES.length,
    slangCount: SLANG_ENTRIES.length,
    changelogCount: CHANGELOG_ENTRIES.length,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

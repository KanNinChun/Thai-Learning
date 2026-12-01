import {
  state,
  els,
  safeStorage,
  STORAGE_KEYS,
  showToast,
  resetPaginationCounts,
  updateFavoritesBadge,
} from "./dom.js";
import { audioController } from "./audio.js";
import {
  renderCategoryGroupBar,
  renderCategoryBar,
  renderSubCategoryBar,
  renderSentenceTopicBar,
  renderSlangSeverityBar,
} from "./filters.js";
import { syncMissingDetectorButtonVisibility } from "./dictionary.js";
import { enhanceRenderedControls } from "./controls.js";
import { renderVocabSection } from "./render-vocab.js";
import { renderSentencesSection } from "./render-sentences.js";
import { renderDialoguesSection } from "./render-dialogues.js";
import { renderSlangSection } from "./render-slang.js";
import { renderLyricsSection } from "./render-lyrics.js";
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
export { renderCurrentTab, applyActiveTab, resetAllFilters };

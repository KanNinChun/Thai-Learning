import {
  state,
  els,
  safeStorage,
  STORAGE_KEYS,
  showToast,
  applyTheme,
  applyHideChinese,
  applyRateToggle,
  applySearchScope,
  applyGenderToggle,
  resetPaginationCounts,
  saveFavorites,
  updateFavoritesBadge,
  PAGE_SIZE,
  SENTENCE_PAGE_SIZE,
  DIALOGUE_PAGE_SIZE,
  SLANG_PAGE_SIZE,
  LYRICS_PAGE_SIZE,
} from "./dom.js";
import { audioController } from "./audio.js";
import { cycleSpeechRate, formatSpeechRate } from "./tts.js";
import {
  getGroupCategories,
  renderCategoryGroupBar,
  renderCategoryBar,
  renderSubCategoryBar,
  renderSentenceTopicBar,
  renderSentenceSubTopicBar,
  renderSlangSeverityBar,
  getFilteredVocab,
  getFilteredSentences,
  getFilteredDialogues,
  getFilteredLyrics,
  getFilteredSlang,
} from "./filters.js";
import { renderVocabSection } from "./render-vocab.js";
import { renderSentencesSection } from "./render-sentences.js";
import { renderDialoguesSection } from "./render-dialogues.js";
import { renderSlangSection } from "./render-slang.js";
import { renderLyricsSection } from "./render-lyrics.js";
import { applyActiveTab, resetAllFilters, renderCurrentTab } from "./tabs.js";
import { generateSelfIntro } from "./self-intro.js";
  let pendingVocabRender = 0;

  /**
   * 篩選變更時先更新篩選列，讓畫面立即回應，
   * 再把較重的單字卡渲染延後到下一次繪製後，避免 Interaction to Next Paint 過高。
   */
  function scheduleVocabRender() {
    if (pendingVocabRender) return;
    pendingVocabRender = window.requestAnimationFrame(() => {
      pendingVocabRender = 0;
      window.setTimeout(() => renderVocabSection(), 0);
    });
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

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        applyTheme();
      });
    });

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
        state.speechRate = cycleSpeechRate(state.speechRate);
        applyRateToggle();
        showToast("語速已設為 " + formatSpeechRate(state.speechRate));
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
        scheduleVocabRender();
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
        scheduleVocabRender();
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

    if (els.searchScopeSelect) {
      els.searchScopeSelect.addEventListener("change", () => {
        state.searchScope = els.searchScopeSelect.value;
        applySearchScope();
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
        scheduleVocabRender();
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
export { bindEvents };

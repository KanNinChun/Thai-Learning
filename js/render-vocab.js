import { VOCAB_CARDS, FORMAL_TH, getCardSubCategory } from "./derived.js";
import {
  state,
  els,
  escapeHtml,
  escapeAttr,
  convertGenderExample,
  PAGE_SIZE,
} from "./dom.js";
import { renderWordBreakdownHtml } from "./dictionary.js";
import { getFilteredVocab } from "./filters.js";
import { renderLoadMoreControls } from "./controls.js";
  function renderVocabSection() {
    const filtered = getFilteredVocab();
    const shown = filtered.slice(0, state.visibleCounts.vocab);
    const searching = state.searchQuery.trim().length > 0;
    if (els.vocabFilterPills) {
      els.vocabFilterPills.classList.toggle("hidden", searching);
    }
    if (els.selfIntroCard) {
      els.selfIntroCard.classList.toggle("hidden", searching);
    }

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
export { renderVocabSection };

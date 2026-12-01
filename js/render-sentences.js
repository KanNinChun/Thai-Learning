import { PRACTICAL_SENTENCES } from "./derived.js";
import {
  state,
  els,
  escapeHtml,
  escapeAttr,
  convertGenderExample,
} from "./dom.js";
import { renderWordBreakdownHtml } from "./dictionary.js";
import { getFilteredSentences } from "./filters.js";
import { renderLoadMoreControls } from "./controls.js";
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
export { renderSentencesSection };

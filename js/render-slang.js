import { SLANG_ENTRIES } from "./derived.js";
import { state, els, escapeHtml, escapeAttr } from "./dom.js";
import { renderWordBreakdownHtml } from "./dictionary.js";
import { getFilteredSlang } from "./filters.js";
import { renderLoadMoreControls } from "./controls.js";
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
export { renderSlangSection };

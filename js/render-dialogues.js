import { SITUATIONAL_DIALOGUES } from "./derived.js";
import { state, els, escapeHtml, escapeAttr } from "./dom.js";
import { renderWordBreakdownHtml } from "./dictionary.js";
import { getFilteredDialogues } from "./filters.js";
import { renderLoadMoreControls } from "./controls.js";
  function renderDialoguesSection() {
    const filtered = getFilteredDialogues();
    const shown = filtered.slice(0, state.visibleCounts.dialogues);

    if (els.resultSummary && state.activeTab === "dialogues") {
      els.resultSummary.textContent = `情景對話：目前顯示 ${shown.length} / 共 ${filtered.length} 篇（對話總計 ${SITUATIONAL_DIALOGUES.length} 篇）`;
    }

    if (!els.dialoguesList) return;
    if (!filtered.length) {
      els.dialoguesList.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的情景對話。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(
        els.dialoguesLoadMoreWrap,
        "dialogues",
        0,
        0,
        "篇",
      );
      return;
    }

    els.dialoguesList.innerHTML = shown
      .map((dlg) => {
        const linesHtml = (dlg.lines || [])
          .map((line, idx) => {
            const lineFavId = `${dlg.id}-line-${idx}`;
            const isFav = state.favorites.has(lineFavId);
            const isSpeakerA = String(line.speaker || "").startsWith("A");
            return `
              <div class="p-4 rounded-2xl border ${
                isSpeakerA
                  ? "border-teal-200/80 dark:border-teal-800/60 bg-teal-50/40 dark:bg-teal-950/25"
                  : "border-slate-200/80 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/50"
              }">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="text-xs font-bold ${
                    isSpeakerA
                      ? "text-teal-700 dark:text-teal-300"
                      : "text-indigo-600 dark:text-indigo-300"
                  }">${escapeHtml(line.speaker)}</span>
                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      class="speak-btn w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                      data-speak="${escapeAttr(line.th)}"
                      title="朗讀此句"
                    >🔊</button>
                    <button
                      type="button"
                      class="fav-btn w-8 h-8 rounded-full border ${
                        isFav
                          ? "border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-500"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 hover:text-amber-400"
                      } flex items-center justify-center text-sm transition cursor-pointer"
                      data-fav="${escapeAttr(lineFavId)}"
                      title="${isFav ? "取消收藏此句" : "收藏此句"}"
                    >${isFav ? "★" : "☆"}</button>
                  </div>
                </div>
                <div lang="th" class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(line.th)}</div>
                <div class="text-xs font-mono text-teal-600 dark:text-teal-300 mt-0.5">${escapeHtml(line.rom)}</div>
                <div class="cn-text text-sm text-slate-700 dark:text-slate-200 mt-1">${escapeHtml(line.cn)}</div>
                ${renderWordBreakdownHtml(line.th)}
              </div>
            `;
          })
          .join("");

        const isExpanded = state.expandedDialogues.has(dlg.id);
        const lineCount = (dlg.lines || []).length;

        return `
          <article id="dialogue-card-${escapeAttr(dlg.id)}" class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 shadow-sm overflow-hidden transition">
            <button
              type="button"
              data-toggle-dialogue="${escapeAttr(dlg.id)}"
              aria-expanded="${isExpanded ? "true" : "false"}"
              class="w-full px-5 py-4 flex items-start justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition cursor-pointer"
            >
              <div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(dlg.title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(dlg.scene)}</p>
                <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">共 ${lineCount} 句對話</p>
              </div>
              <span class="text-xs font-semibold text-teal-600 dark:text-teal-300 shrink-0 pt-0.5">
                ${isExpanded ? "收合 ▲" : "展開 ▼"}
              </span>
            </button>
            ${
              isExpanded
                ? `<div class="px-5 pb-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div class="space-y-3">${linesHtml}</div>
                    <div class="flex items-center justify-center pt-1">
                      <button
                        type="button"
                        data-collapse-dialogue="${escapeAttr(dlg.id)}"
                        class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
                      >
                        收合對話 ▲
                      </button>
                    </div>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    renderLoadMoreControls(
      els.dialoguesLoadMoreWrap,
      "dialogues",
      shown.length,
      filtered.length,
      "篇",
    );
  }
export { renderDialoguesSection };

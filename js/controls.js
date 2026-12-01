import {
  state,
  els,
  escapeAttr,
  PAGE_SIZE,
  SENTENCE_PAGE_SIZE,
  DIALOGUE_PAGE_SIZE,
  SLANG_PAGE_SIZE,
  LYRICS_PAGE_SIZE,
} from "./dom.js";
import { applyThaiLanguageTags } from "./a11y.js";
  function renderLoadMoreControls(
    container,
    tabKey,
    shownCount,
    totalCount,
    unitLabel,
  ) {
    if (!container) return;
    if (totalCount <= shownCount) {
      container.innerHTML = "";
      container.classList.add("hidden");
      return;
    }

    const remaining = totalCount - shownCount;
    const nextStep =
      tabKey === "vocab"
        ? PAGE_SIZE
        : tabKey === "sentences"
          ? SENTENCE_PAGE_SIZE
          : tabKey === "dialogues"
            ? DIALOGUE_PAGE_SIZE
            : tabKey === "lyrics"
              ? LYRICS_PAGE_SIZE
              : SLANG_PAGE_SIZE;
    const addCount = Math.min(nextStep, remaining);
    const allCount = tabKey === "vocab" ? Math.min(50, remaining) : remaining;

    container.classList.remove("hidden");
    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          data-load-more="${escapeAttr(tabKey)}"
          class="px-5 py-2.5 rounded-2xl text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white shadow-sm transition cursor-pointer"
        >
          載入更多（+${addCount}${unitLabel}，尚餘 ${remaining}${unitLabel}）
        </button>
        <button
          type="button"
          data-show-all="${escapeAttr(tabKey)}"
          class="px-4 py-2.5 rounded-2xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
        >
          ${tabKey === "vocab" ? `再顯示 ${allCount} 張（共 ${totalCount} 張）` : `全部顯示（共 ${totalCount}${unitLabel}）`}
        </button>
      </div>
    `;
  }
  function enhanceRenderedControls() {
    document.querySelectorAll("[data-speak]").forEach((btn) => {
      if (!btn.getAttribute("aria-label")) {
        const text = btn.getAttribute("data-speak") || "";
        btn.setAttribute("aria-label", `朗讀：${text}`);
      }
    });
    document.querySelectorAll("[data-fav]").forEach((btn) => {
      const pressed = btn.classList.contains("border-amber-400");
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      if (!btn.getAttribute("aria-label")) {
        btn.setAttribute("aria-label", pressed ? "取消收藏" : "加入收藏");
      }
    });
    applyThaiLanguageTags(document);
  }
export { renderLoadMoreControls, enhanceRenderedControls };

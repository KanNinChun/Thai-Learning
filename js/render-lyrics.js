import { SONG_LYRICS } from "./derived.js";
import { state, els, escapeHtml, escapeAttr } from "./dom.js";
import { renderWordBreakdownHtml, segmentThaiText } from "./dictionary.js";
import { getFilteredLyrics } from "./filters.js";
import { renderLoadMoreControls } from "./controls.js";
  /**
   * 渲染歌曲歌詞清單區塊，包含展開收合、逐句朗讀、收藏功能，以及顯示目前篩選結果統計。
   */

  /**
   * 由逐詞拆解結果組成整句羅馬拼音，確保歌詞上方的拼音與下方詞卡完全一致。
   */
  function buildLineRom(thaiText, fallbackRom) {
    const segments = segmentThaiText(thaiText);
    if (!segments.length) return fallbackRom || "";
    const parts = segments
      .map((seg) =>
        seg.rom && seg.rom.trim() && seg.rom !== "（疊字號）" ? seg.rom : seg.th,
      )
      .filter(Boolean);
    return parts.length ? parts.join(" ") : fallbackRom || "";
  }

  function renderLyricsSection() {
    const lyricsListEl =
      els.lyricsList || document.getElementById("lyricsList");
    const lyricsLoadMoreWrapEl =
      els.lyricsLoadMoreWrap || document.getElementById("lyricsLoadMoreWrap");
    const filtered = getFilteredLyrics();
    const shown = filtered.slice(0, state.visibleCounts.lyrics);

    if (els.resultSummary && state.activeTab === "lyrics") {
      els.resultSummary.textContent = `歌曲歌詞：目前顯示 ${shown.length} / 共 ${filtered.length} 首（曲庫總計 ${SONG_LYRICS.length} 首）`;
    }

    if (!lyricsListEl) return;
    if (!filtered.length) {
      lyricsListEl.innerHTML = `
        <div class="text-center py-12 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 space-y-3">
          <p>找不到符合條件的歌曲歌詞。</p>
          <button type="button" data-reset-filters class="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 transition cursor-pointer">清除篩選</button>
        </div>
      `;
      renderLoadMoreControls(lyricsLoadMoreWrapEl, "lyrics", 0, 0, "首");
      return;
    }

    lyricsListEl.innerHTML = shown
      .map((song) => {
        const isExpanded = state.expandedSongs.has(song.id);
        const lines = Array.isArray(song.lines) ? song.lines : [];
        const linesHtml = lines
          .map((line, idx) => {
            const lineFavId = `${song.id}-line-${idx}`;
            const isFav = state.favorites.has(lineFavId);
            return `
              <div class="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/80 dark:bg-slate-800/50 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-teal-600 dark:text-teal-300">第 ${idx + 1} 句</span>
                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      class="speak-btn w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 flex items-center justify-center text-xs transition cursor-pointer"
                      data-speak="${escapeAttr(line.th)}"
                      title="朗讀此句歌詞"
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
                <div lang="th" class="text-lg font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(line.th)}</div>
                <div class="text-xs font-mono text-teal-600 dark:text-teal-300">${escapeHtml(buildLineRom(line.th, line.rom))}</div>
                <div class="cn-text text-sm text-slate-700 dark:text-slate-200">${escapeHtml(line.cn)}</div>
                ${renderWordBreakdownHtml(line.th)}
              </div>
            `;
          })
          .join("");

        const songLinkHtml = song.url
          ? `<a
              href="${escapeAttr(song.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-500 text-white transition"
            >前往原曲連結 ↗</a>`
          : "";

        return `
          <article id="lyrics-card-${escapeAttr(song.id)}" class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 shadow-sm overflow-hidden transition">
            <button
              type="button"
              data-toggle-song="${escapeAttr(song.id)}"
              aria-expanded="${isExpanded ? "true" : "false"}"
              class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition cursor-pointer"
            >
              <div>
                <div class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(song.title)}</div>
                <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(song.artist)}</div>
              </div>
              <span class="text-xs font-semibold text-teal-600 dark:text-teal-300 shrink-0">
                ${isExpanded ? "收合 ▲" : "展開 ▼"}
              </span>
            </button>
            ${
              isExpanded
                ? `<div class="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs text-slate-500 dark:text-slate-400">共 ${lines.length} 句歌詞節錄</span>
                      ${songLinkHtml}
                    </div>
                    <div class="space-y-3">${linesHtml || `<p class="text-xs text-slate-400">尚未填入歌詞內容。</p>`}</div>
                    <div class="flex items-center justify-center pt-1">
                      <button
                        type="button"
                        data-collapse-song="${escapeAttr(song.id)}"
                        class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
                      >
                        收合歌詞 ▲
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
      lyricsLoadMoreWrapEl,
      "lyrics",
      shown.length,
      filtered.length,
      "首",
    );
  }
export { renderLyricsSection };

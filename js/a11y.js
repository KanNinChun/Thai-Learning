const THAI_RANGE = /[\u0E00-\u0E7F]/;
const THAI_ONLY =
  /^[\u0E00-\u0E7F\s\u200B\d.,!?():;\/·\-–—]+$/;

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT"]);

/**
 * Mark Thai-only leaf nodes with lang="th" so screen readers use Thai
 * pronunciation. Text that mixes Chinese and Thai is left untouched.
 */
export function applyThaiLanguageTags(root = document) {
  const scope =
    root && typeof root.querySelectorAll === "function" ? root : document;
  const elements = scope.querySelectorAll("*");
  for (const el of elements) {
    if (SKIP_TAGS.has(el.tagName)) continue;
    if (el.children.length) continue;
    if (el.hasAttribute("lang")) continue;
    if (el.closest('[lang="th"]')) continue;
    const text = (el.textContent || "").trim();
    if (!text || !THAI_RANGE.test(text)) continue;
    if (!THAI_ONLY.test(text)) continue;
    el.setAttribute("lang", "th");
  }
}

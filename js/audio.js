import { showToast } from "./dom.js";
import { speakThai, getThaiVoice } from "./tts.js";

/**
 * 主程式朗讀控制器：只管按鈕狀態與錯誤提示，
 * 實際的語速、語音選擇與備援邏輯集中在 js/tts.js，確保各頁一致。
 */
const audioController = {
  activeBtn: null,
  activeHandle: null,
  isSpeaking: false,

  clearActiveState() {
    if (this.activeBtn) {
      this.activeBtn.classList.remove("is-speaking");
      this.activeBtn = null;
    }
    this.isSpeaking = false;
  },

  stop() {
    if (this.activeHandle) {
      this.activeHandle.cancel();
      this.activeHandle = null;
    } else {
      try {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      } catch (err) {
        // 忽略 cancel 錯誤。
      }
    }
    this.clearActiveState();
  },

  speak(text, btn) {
    const cleanText = String(text || "").trim();
    if (!cleanText) return;

    const wasSameBtn = this.isSpeaking && this.activeBtn === btn;
    this.stop();
    if (wasSameBtn) return;

    if (btn) {
      btn.classList.add("is-speaking");
      this.activeBtn = btn;
    }
    this.isSpeaking = true;

    this.activeHandle = speakThai(cleanText, {
      onEnd: () => {
        this.activeHandle = null;
        this.clearActiveState();
      },
      onError: () => {
        this.activeHandle = null;
        this.clearActiveState();
        showToast("無法播放語音，請確認網路或裝置語音設定");
      },
    });
  },
};

if (
  "speechSynthesis" in window &&
  typeof window.speechSynthesis.addEventListener === "function"
) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    getThaiVoice();
  });
}

export { audioController };

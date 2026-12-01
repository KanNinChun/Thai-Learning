import { state, showToast } from "./dom.js";
  /**
   * 泰語語音播放控制器：優先使用瀏覽器內建泰語（th-TH）語音合成，
   * 若系統未安裝泰語語音包，則自動改用 HTML5 Audio 播放泰語 TTS 備援音訊。
   */
  const audioController = {
    activeBtn: null,
    activeAudio: null,
    isSpeaking: false,

    getThaiVoice() {
      if (!("speechSynthesis" in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return (
        voices.find((v) =>
          String(v.lang || "")
            .toLowerCase()
            .startsWith("th"),
        ) ||
        voices.find((v) =>
          String(v.name || "")
            .toLowerCase()
            .includes("thai"),
        ) ||
        null
      );
    },

    clearActiveState() {
      if (this.activeBtn) {
        this.activeBtn.classList.remove("is-speaking");
        this.activeBtn = null;
      }
      this.isSpeaking = false;
    },

    stop() {
      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch (err) {
        // 忽略 speechSynthesis cancel 例外
      }
      if (this.activeAudio) {
        try {
          this.activeAudio.pause();
          this.activeAudio.currentTime = 0;
        } catch (err) {
          // 忽略 audio pause 例外
        }
        this.activeAudio = null;
      }
      this.clearActiveState();
    },

    playFallbackAudio(text, rate, btn) {
      const encoded = encodeURIComponent(text);
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=${encoded}`;
      const audio = new Audio(url);
      this.activeAudio = audio;

      audio.playbackRate = rate;
      audio.onended = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        this.clearActiveState();
      };
      audio.onerror = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        this.clearActiveState();
        showToast("目前無法播放泰語語音，請確認網路或裝置語音設定");
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          this.clearActiveState();
          showToast("語音播放受阻，請再點一次朗讀按鈕");
        });
      }
    },

    speak(text, btn) {
      const cleanText = String(text || "").trim();
      if (!cleanText) return;

      const wasSameBtn = this.isSpeaking && this.activeBtn === btn;
      this.stop();
      if (wasSameBtn) return;

      const rate = state.slowRate ? 0.68 : 0.92;
      if (btn) {
        btn.classList.add("is-speaking");
        this.activeBtn = btn;
      }
      this.isSpeaking = true;

      const thaiVoice = this.getThaiVoice();
      if (
        thaiVoice &&
        "speechSynthesis" in window &&
        typeof SpeechSynthesisUtterance !== "undefined"
      ) {
        try {
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.voice = thaiVoice;
          utter.lang = thaiVoice.lang || "th-TH";
          utter.rate = rate;
          utter.pitch = 1;

          let fallbackTriggered = false;
          const guardTimer = setTimeout(() => {
            if (this.isSpeaking && !fallbackTriggered) {
              fallbackTriggered = true;
              this.playFallbackAudio(cleanText, rate, btn);
            }
          }, 2600);

          utter.onstart = () => {
            clearTimeout(guardTimer);
          };
          utter.onend = () => {
            clearTimeout(guardTimer);
            this.clearActiveState();
          };
          utter.onerror = () => {
            clearTimeout(guardTimer);
            if (!fallbackTriggered) {
              fallbackTriggered = true;
              this.playFallbackAudio(cleanText, rate, btn);
            }
          };

          window.speechSynthesis.speak(utter);
          return;
        } catch (err) {
          this.playFallbackAudio(cleanText, rate, btn);
          return;
        }
      }

      this.playFallbackAudio(cleanText, rate, btn);
    },
  };

  if (
    "speechSynthesis" in window &&
    typeof window.speechSynthesis.addEventListener === "function"
  ) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      audioController.getThaiVoice();
    });
  }
export { audioController };

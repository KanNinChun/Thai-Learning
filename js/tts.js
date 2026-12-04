export const SPEECH_RATES = [0.5, 0.6, 0.7, 0.8];
export const DEFAULT_SPEECH_RATE = 0.6;
const STORAGE_KEY = "thai_workshop_speech_rate_v3";

// 記憶體備援：localStorage 被封鎖（例如無痕模式）時，仍能在單一頁面內切換語速。
let inMemoryRate = null;

export function normalizeSpeechRate(value) {
  const rate = Number(value);
  if (!Number.isFinite(rate)) return DEFAULT_SPEECH_RATE;
  return Math.min(1.2, Math.max(0.4, Math.round(rate * 100) / 100));
}

export function getSpeechRate() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null && raw !== "") {
      const rate = normalizeSpeechRate(raw);
      inMemoryRate = rate;
      return rate;
    }
  } catch (err) {
    // localStorage 不可用時改用記憶體值。
  }
  return inMemoryRate !== null ? inMemoryRate : DEFAULT_SPEECH_RATE;
}

export function setSpeechRate(rate) {
  const normalized = normalizeSpeechRate(rate);
  inMemoryRate = normalized;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(normalized));
  } catch (err) {
    // 無痕模式或封鎖儲存時仍保留記憶體值。
  }
  return normalized;
}

export function cycleSpeechRate(current) {
  const rate = normalizeSpeechRate(current);
  const index = SPEECH_RATES.findIndex((r) => Math.abs(r - rate) < 0.001);
  const next = index >= 0 ? SPEECH_RATES[(index + 1) % SPEECH_RATES.length] : SPEECH_RATES[0];
  return setSpeechRate(next);
}

export function formatSpeechRate(rate) {
  return String(normalizeSpeechRate(rate)) + "x";
}

/**
 * 取得可用的泰語語音；若裝置沒有泰語語音則回傳 null。
 */
export function getThaiVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return (
    voices.find((v) => String(v.lang || "").toLowerCase().startsWith("th")) ||
    voices.find((v) => String(v.name || "").toLowerCase().includes("thai")) ||
    null
  );
}

/**
 * 建立已套用目前語速的泰語語音物件。
 */
export function buildThaiUtterance(text, rate, voice) {
  const utter = new SpeechSynthesisUtterance(String(text || ""));
  utter.lang = "th-TH";
  const thaiVoice = voice || getThaiVoice();
  if (thaiVoice) utter.voice = thaiVoice;
  utter.rate = normalizeSpeechRate(rate !== undefined ? rate : getSpeechRate());
  utter.pitch = 1;
  utter.volume = 1;
  return utter;
}

/**
 * 建立 Google Translate 備援音訊，並在載入與播放時重新套用語速，
 * 避免部分瀏覽器在音訊載入後把 playbackRate 重設為 1。
 */
export function playThaiFallbackAudio(text, rate) {
  const encoded = encodeURIComponent(String(text || ""));
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=${encoded}`;
  const audio = new Audio(url);
  const normalized = normalizeSpeechRate(rate !== undefined ? rate : getSpeechRate());
  const applyRate = () => {
    try {
      audio.defaultPlaybackRate = normalized;
      audio.playbackRate = normalized;
      if ("preservesPitch" in audio) audio.preservesPitch = true;
    } catch (err) {
      // 部分舊瀏覽器不支援 playbackRate，忽略即可。
    }
  };
  applyRate();
  audio.addEventListener("loadedmetadata", applyRate);
  audio.addEventListener("canplay", applyRate);
  audio.addEventListener("play", applyRate);
  return audio;
}

/**
 * 共用的泰文朗讀流程：優先使用裝置泰語語音，失敗或逾時才用 Google 備援音訊。
 * 所有頁面（主程式、課程、口語附錄、歌詞）都應呼叫此函式，確保語速一致。
 * 回傳 { cancel } 以便停止目前朗讀。
 */
export function speakThai(text, options = {}) {
  const clean = String(text || "").trim();
  if (!clean) return { cancel() {} };

  const rate = normalizeSpeechRate(
    options.rate !== undefined ? options.rate : getSpeechRate(),
  );
  let cancelled = false;
  let fallbackAudio = null;
  let guardTimer = null;

  const clearGuard = () => {
    if (guardTimer) {
      clearTimeout(guardTimer);
      guardTimer = null;
    }
  };
  const cancel = () => {
    cancelled = true;
    clearGuard();
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (err) {
      // 忽略 cancel 錯誤。
    }
    if (fallbackAudio) {
      try {
        fallbackAudio.pause();
        fallbackAudio.currentTime = 0;
      } catch (err) {
        // 忽略 pause 錯誤。
      }
      fallbackAudio = null;
    }
  };

  const startFallback = () => {
    if (cancelled) return;
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (err) {
      // 忽略。
    }
    fallbackAudio = playThaiFallbackAudio(clean, rate);
    fallbackAudio.onended = () => {
      if (!cancelled && typeof options.onEnd === "function") options.onEnd();
    };
    fallbackAudio.onerror = () => {
      if (!cancelled && typeof options.onError === "function") options.onError();
    };
    if (typeof options.onFallback === "function") options.onFallback();
    const playPromise = fallbackAudio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (!cancelled && typeof options.onError === "function") options.onError();
      });
    }
  };

  const thaiVoice = getThaiVoice();
  if (
    thaiVoice &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  ) {
    try {
      const utter = buildThaiUtterance(clean, rate, thaiVoice);
      let fellBack = false;

      // 部分瀏覽器不會觸發 onstart；若語音其實正在播放就不要啟動備援，避免重疊。
      guardTimer = setTimeout(() => {
        guardTimer = null;
        if (cancelled || fellBack) return;
        const synth = window.speechSynthesis;
        if (synth && (synth.speaking || synth.pending)) return;
        fellBack = true;
        startFallback();
      }, 2500);

      utter.onstart = () => {
        clearGuard();
        if (!cancelled && typeof options.onStart === "function") options.onStart();
      };
      utter.onend = () => {
        clearGuard();
        if (!cancelled && typeof options.onEnd === "function") options.onEnd();
      };
      utter.onerror = () => {
        clearGuard();
        if (!cancelled && !fellBack) {
          fellBack = true;
          startFallback();
        }
      };

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
      return { cancel };
    } catch (err) {
      clearGuard();
    }
  }

  startFallback();
  return { cancel };
}

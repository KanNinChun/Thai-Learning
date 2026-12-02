export const SPEECH_RATES = [0.6, 0.7, 0.8, 0.9, 1.0];
export const DEFAULT_SPEECH_RATE = 0.8;
const STORAGE_KEY = "thai_workshop_speech_rate_v2";

export function normalizeSpeechRate(value) {
  const rate = Number(value);
  if (!Number.isFinite(rate)) return DEFAULT_SPEECH_RATE;
  return Math.min(1.2, Math.max(0.5, Math.round(rate * 100) / 100));
}

export function getSpeechRate() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null && raw !== "") return normalizeSpeechRate(raw);
  } catch (err) {
    // 忽略儲存空間限制
  }
  return DEFAULT_SPEECH_RATE;
}

export function setSpeechRate(rate) {
  const normalized = normalizeSpeechRate(rate);
  try {
    window.localStorage.setItem(STORAGE_KEY, String(normalized));
  } catch (err) {
    // 忽略儲存空間限制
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

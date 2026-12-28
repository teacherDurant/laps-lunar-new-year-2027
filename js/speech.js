/**
 * 賀詞語音朗讀模組（Web Speech API SpeechSynthesis）
 * - 優先挑選 zh-TW 繁體中文語音
 * - 依裝置實際語音數量提供兩種朗讀風格（溫柔清晰／活潑親切）
 * - 若僅有單一中文語音，以合理語速與音高區分風格，不宣稱為兩位不同真人
 */
let cachedVoices = [];

function refreshVoices() {
  if (!('speechSynthesis' in window)) return [];
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopSpeech() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function getVoicePlan(style = 'A', level = 'MID') {
  const voices = cachedVoices.length ? cachedVoices : refreshVoices();
  const zhTw = voices.filter((v) => /zh[-_]TW/i.test(v.lang));
  const zhAny = zhTw.length ? zhTw : voices.filter((v) => /zh/i.test(v.lang));
  const hasMultipleDistinct = zhAny.length >= 2;
  const baseRate = level === 'LOW' ? 0.82 : level === 'MID' ? 0.94 : 1.0;

  if (style === 'B') {
    return {
      voice: hasMultipleDistinct ? zhAny[1] : (zhAny[0] || null),
      rate: Math.min(1.18, +(baseRate + 0.08).toFixed(2)),
      pitch: hasMultipleDistinct ? 1.05 : 1.14,
      note: hasMultipleDistinct ? '裝置中文語音（活潑親切）' : '以較輕快語速與音高呈現（活潑親切風格）'
    };
  }
  return {
    voice: zhAny[0] || null,
    rate: Math.max(0.75, +(baseRate - 0.03).toFixed(2)),
    pitch: 1.0,
    note: hasMultipleDistinct ? '裝置中文語音（溫柔清晰）' : '以舒緩清晰語速呈現（溫柔清晰風格）'
  };
}

export function speakText(text, { style = 'A', level = 'MID', onEnd, onUnsupported } = {}) {
  const clean = String(text || '').trim();
  if (!clean) return false;
  if (!isSpeechSupported()) {
    if (typeof onUnsupported === 'function') {
      onUnsupported('目前瀏覽器不支援語音朗讀功能，仍可正常閱讀文字解釋。');
    }
    return false;
  }

  stopSpeech();
  const plan = getVoicePlan(style, level);
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-TW';
  if (plan.voice) utter.voice = plan.voice;
  utter.rate = plan.rate;
  utter.pitch = plan.pitch;
  if (typeof onEnd === 'function') {
    utter.onend = onEnd;
    utter.onerror = onEnd;
  }
  window.speechSynthesis.speak(utter);
  return true;
}

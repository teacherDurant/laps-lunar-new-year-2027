import { APP_CONFIG } from './config.js';

/**
 * 工作階段草稿管理：僅使用 sessionStorage，避免共用平板長期留存學生個資。
 */
export function createEmptyState() {
  return {
    step: 1,
    student: {
      className: '',
      seat: '',
      name: '',
      emailPrefix: 'laps',
      studentId: '',
      studentEmail: '',
      verifiedMode: 'FORMAT_ONLY' // FORMAT_ONLY | ROSTER
    },
    cardId: 'card-01',
    level: 'MID',
    recommendedLevel: 'MID',
    targetType: 'TEACHER', // TEACHER | CLASSMATE
    targetSurname: '',
    templateId: '',
    selectedWords: {}, // { slot1: { id, word, meaning, usage, zhuyin, example } }
    customMessage: '',
    voiceStyle: 'A', // A: 溫柔清晰 | B: 活潑親切
    submission: {
      submissionId: '',
      storageStatus: 'IDLE', // IDLE | PENDING | OK | FAILED
      mailStatus: 'IDLE',    // IDLE | PENDING | SENT | QUEUED | FAILED | MANUAL_CHECK | DISABLED
      mailQueueStatus: 'NONE',
      fileName: '',
      duplicated: false,
      lastError: '',
      previewOnly: false
    },
    renderedDataUrl: ''
  };
}

let currentState = loadSessionState();

export function loadSessionState() {
  try {
    const raw = sessionStorage.getItem(APP_CONFIG.SESSION_STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    const base = createEmptyState();
    return {
      ...base,
      ...parsed,
      student: { ...base.student, ...(parsed.student || {}) },
      selectedWords: parsed.selectedWords || {},
      submission: { ...base.submission, ...(parsed.submission || {}) },
      renderedDataUrl: '' // 圖片不塞入 sessionStorage 避免容量爆掉
    };
  } catch {
    return createEmptyState();
  }
}

export function getState() {
  return currentState;
}

export function saveState() {
  try {
    const copy = { ...currentState, renderedDataUrl: '' };
    sessionStorage.setItem(APP_CONFIG.SESSION_STORAGE_KEY, JSON.stringify(copy));
  } catch {
    // 某些隱私模式若停用 storage 仍可繼續操作記憶體狀態
  }
}

export function updateState(patch) {
  Object.assign(currentState, patch);
  saveState();
  return currentState;
}

export function resetForAnotherCard() {
  const keptStudent = { ...currentState.student };
  const keptVoice = currentState.voiceStyle;
  const keptLevel = currentState.level;
  const keptRec = currentState.recommendedLevel;
  currentState = createEmptyState();
  currentState.student = keptStudent;
  currentState.voiceStyle = keptVoice;
  currentState.level = keptLevel;
  currentState.recommendedLevel = keptRec;
  currentState.step = 2;
  saveState();
  return currentState;
}

export function clearAllStudentData() {
  currentState = createEmptyState();
  try {
    sessionStorage.removeItem(APP_CONFIG.SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
  return currentState;
}

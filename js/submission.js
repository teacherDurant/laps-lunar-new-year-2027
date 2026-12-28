import { api } from './api.js';
import { APP_CONFIG } from './config.js';
import { generateSubmissionId } from './validation.js';
import { buildSafeFileName } from './download.js';

/**
 * 燈號元件渲染（同時使用顏色、符號與無障礙文字標籤，兼顧色覺差異）
 */
function lampInfo(kind, status) {
  const isStorage = kind === 'storage';
  const title = isStorage ? '雲端硬碟儲存' : '校園信箱寄送';
  const map = {
    OK: { cls: 'is-ok', icon: '✓', text: isStorage ? '已封存' : '已寄出' },
    SENT: { cls: 'is-ok', icon: '✓', text: '已寄出' },
    PENDING: { cls: 'is-warn', icon: '◔', text: '處理中' },
    QUEUED: { cls: 'is-warn', icon: '◔', text: '排隊寄送中' },
    FAILED: { cls: 'is-error', icon: '!', text: '失敗，請重試' },
    MANUAL_CHECK: { cls: 'is-warn', icon: '?', text: '等待老師確認' },
    DISABLED: { cls: '', icon: '–', text: '目前停用寄信' },
    PREVIEW: { cls: 'is-warn', icon: '◎', text: '本機預覽（未上傳）' },
    IDLE: { cls: '', icon: '·', text: '尚未執行' }
  };
  const info = map[status] || map.IDLE;
  return { title, ...info };
}

export function renderStatusLamps(container, { storageStatus, mailStatus }) {
  if (!container) return;
  container.innerHTML = '';
  [
    lampInfo('storage', storageStatus),
    lampInfo('mail', mailStatus)
  ].forEach((info) => {
    const el = document.createElement('div');
    el.className = `status-lamp ${info.cls}`;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-label', `${info.title}：${info.text}`);

    const dot = document.createElement('div');
    dot.className = 'status-lamp-dot';
    dot.textContent = info.icon;
    dot.setAttribute('aria-hidden', 'true');

    const txt = document.createElement('div');
    const st = document.createElement('strong');
    st.textContent = info.title;
    const sm = document.createElement('small');
    sm.textContent = info.text;
    txt.appendChild(st);
    txt.appendChild(sm);

    el.appendChild(dot);
    el.appendChild(txt);
    container.appendChild(el);
  });
}

let inFlight = false;

export function isSubmitting() {
  return inFlight;
}

/**
 * 提交賀卡至 GAS（含防重複提交、保留 submissionId 與本機預覽模式明確區分）
 */
export async function submitCardFlow({ state, fullCardText, imageDataUrl, onProgress }) {
  if (inFlight) return { ignored: true };
  inFlight = true;

  try {
    // 已有提交 ID 則沿用（網路逾時重試不重複建檔）
    const submissionId = state.submission.submissionId || generateSubmissionId();
    state.submission.submissionId = submissionId;
    state.submission.fileName = buildSafeFileName(state.student, submissionId);

    // 尚未串接 GAS：誠實顯示「本機預覽」，絕不假裝已上傳或已寄信
    if (!api.isConfigured()) {
      onProgress({ storageStatus: 'PREVIEW', mailStatus: 'PREVIEW' });
      await new Promise((r) => setTimeout(r, 700));
      return {
        ok: true,
        previewOnly: true,
        submissionId,
        storageStatus: 'PREVIEW',
        mailStatus: 'PREVIEW',
        mailQueueStatus: 'NONE',
        fileName: state.submission.fileName,
        duplicated: false,
        message: '目前為本機預覽模式，未連接 GAS 後端，因此未儲存至 Drive 或寄送郵件；你仍可直接下載賀卡 PNG。'
      };
    }

    // 檢查 Base64 大小
    const approxBytes = Math.ceil((imageDataUrl.length * 3) / 4);
    if (approxBytes > APP_CONFIG.MAX_IMAGE_BYTES) {
      const mb = (approxBytes / (1024 * 1024)).toFixed(1);
      const limitMb = (APP_CONFIG.MAX_IMAGE_BYTES / (1024 * 1024)).toFixed(0);
      return {
        ok: false,
        submissionId,
        storageStatus: 'FAILED',
        mailStatus: 'IDLE',
        message: `賀卡圖片檔案過大（${mb} MB，上限 ${limitMb} MB），請重新產生或更換背景。`
      };
    }

    onProgress({ storageStatus: 'PENDING', mailStatus: 'PENDING' });

    const res = await api.submitCard({
      submissionId,
      student: {
        className: state.student.className,
        seat: state.student.seat,
        name: state.student.name,
        emailPrefix: state.student.emailPrefix || 'laps',
        studentId: state.student.studentId
      },
      cardId: state.cardId,
      templateId: state.templateId,
      level: state.level,
      targetType: state.targetType,
      targetSurname: state.targetSurname,
      selectedWords: Object.fromEntries(
        Object.entries(state.selectedWords).map(([k, v]) => [k, { id: v.id, word: v.word }])
      ),
      customMessage: state.customMessage,
      fullCardText,
      imageBase64: imageDataUrl,
      frontendVersion: APP_CONFIG.FRONTEND_VERSION
    });

    if (!res.ok) {
      return {
        ok: false,
        submissionId,
        storageStatus: res.data?.storageStatus || 'FAILED',
        mailStatus: res.data?.mailStatus || 'IDLE',
        message: res.error?.message || '提交暫時失敗，請稍後查詢狀態或安全重試。'
      };
    }

    return {
      ok: true,
      previewOnly: false,
      submissionId,
      storageStatus: res.data.storageStatus || 'OK',
      mailStatus: res.data.mailStatus || 'SENT',
      mailQueueStatus: res.data.mailQueueStatus || 'NONE',
      fileName: res.data.fileName || state.submission.fileName,
      duplicated: !!res.data.duplicated,
      message: res.data.message || ''
    };
  } finally {
    inFlight = false;
  }
}

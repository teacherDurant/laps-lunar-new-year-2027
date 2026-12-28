import { APP_CONFIG, isGasConfigured } from './config.js';

/**
 * GitHub Pages ↔ GAS Web App 跨來源 API 客戶端
 * - GET 讀取：Simple Request，避免 OPTIONS Preflight
 * - POST 寫入：使用 text/plain;charset=utf-8 + JSON 字串，避開 GAS CORS 阻擋
 */
function buildUrl(action, params = {}) {
  const url = new URL(APP_CONFIG.GAS_WEB_APP_URL);
  url.searchParams.set('action', action);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, String(v));
    }
  });
  return url.toString();
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), APP_CONFIG.REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      ...options
    });
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      return {
        ok: false,
        data: null,
        error: { code: 'INVALID_RESPONSE', message: '伺服器回傳格式異常，請稍後再試。' },
        build: APP_CONFIG.BUILD,
        requestId: ''
      };
    }
    return json;
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return {
        ok: false,
        data: null,
        error: { code: 'TIMEOUT', message: '連線逾時，你的賀卡內容已保留，請稍後查詢狀態或重試。' },
        build: APP_CONFIG.BUILD,
        requestId: ''
      };
    }
    return {
      ok: false,
      data: null,
      error: { code: 'NETWORK_ERROR', message: '目前網路不穩定，你的賀卡內容已保留。' },
      build: APP_CONFIG.BUILD,
      requestId: ''
    };
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  isConfigured: isGasConfigured,

  async get(action, params = {}) {
    if (!isGasConfigured()) {
      return { ok: false, data: null, error: { code: 'NOT_CONFIGURED', message: '尚未設定 GAS 部署網址。' } };
    }
    return fetchWithTimeout(buildUrl(action, params), { method: 'GET' });
  },

  async post(action, payload = {}) {
    if (!isGasConfigured()) {
      return { ok: false, data: null, error: { code: 'NOT_CONFIGURED', message: '尚未設定 GAS 部署網址。' } };
    }
    return fetchWithTimeout(APP_CONFIG.GAS_WEB_APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, ...payload })
    });
  },

  ping: () => api.get('ping'),
  version: () => api.get('version'),
  getConfig: () => api.get('getConfig'),
  getCards: () => api.get('getCards'),
  getBank: (params) => api.get('getBank', params),
  getSurnames: () => api.get('getSurnames'),
  getTemplates: (params) => api.get('getTemplates', params),
  getKnowledge: (params) => api.get('getKnowledge', params),
  validateStudent: (student) => api.post('validateStudent', student),
  submitCard: (payload) => api.post('submitCard', payload),
  getStatus: (submissionId) => api.get('getStatus', { submissionId })
};

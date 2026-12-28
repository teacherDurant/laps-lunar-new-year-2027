/**
 * 前端公開設定檔（嚴禁放入任何私密金鑰或憑證）
 * 部署前請將 GAS_WEB_APP_URL 替換為實際部署後的 /exec 網址。
 */
export const APP_CONFIG = {
  FRONTEND_VERSION: 'LAPS-LUNAR-2027-FE-1.0.0',
  BUILD: 'LAPS-LUNAR-2027-V1',

  // 正式 GAS Web App 部署網址
  GAS_WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbx8tvuXq-thuZQrt5fnhrxh4RpgxhllNJhpngSDJaGeCjjssk1D5__nIpuUoR7_S-nU/exec',

  // 品牌與校園信箱規則（後端仍會強制重新驗證與組合）
  SITE_NAME: '羊羊得意・龍安寄福',
  SITE_NAME_EN: 'LAPS Lunar New Year 2027',
  THEME_YEAR: '2027 丁未羊年',
  EMAIL_PREFIX: 'laps',
  EMAIL_DOMAIN: '@student.laps.tyc.edu.tw',

  // 預設班級選單：一至六年級各 10 班（101～610，共 60 班；正式環境可由 GAS CONFIG 覆蓋）
  DEFAULT_CLASSES: Array.from({ length: 6 }, (_, g) =>
    Array.from({ length: 10 }, (__, c) => `${g + 1}${String(c + 1).padStart(2, '0')}`)
  ).flat(),

  // 學號固定為 6 位純數字（laps 為固定前綴）
  STUDENT_ID_MIN_LEN: 6,
  STUDENT_ID_MAX_LEN: 6,
  MAX_IMAGE_BYTES: 8 * 1024 * 1024, // 8 MB Base64 上限保護（支援高細節 1600×1200 PNG）
  CARD_EXPORT_WIDTH: 1600,
  CARD_EXPORT_HEIGHT: 1200,
  REQUEST_TIMEOUT_MS: 25000,
  SESSION_STORAGE_KEY: 'laps_lunar_2027_session_v1'
};

export function isGasConfigured() {
  const url = APP_CONFIG.GAS_WEB_APP_URL || '';
  return /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(url);
}

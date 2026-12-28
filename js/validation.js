import { APP_CONFIG } from './config.js';

/**
 * 清除前後空白與控制字元（避免注入異常換行或不可見字元）
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

/**
 * 依班級字串推算建議學習難度（一二低、三四中、五六高）
 */
export function recommendLevelByClass(className) {
  const firstDigit = String(className || '').trim().charAt(0);
  if (firstDigit === '1' || firstDigit === '2') return 'LOW';
  if (firstDigit === '3' || firstDigit === '4') return 'MID';
  return 'HIGH';
}

export function buildCampusEmail(studentId, prefix = APP_CONFIG.EMAIL_PREFIX, domain = APP_CONFIG.EMAIL_DOMAIN) {
  const clean = String(studentId || '').replace(/\D/g, '');
  if (!clean) return '';
  return `${prefix}${clean}${domain}`;
}

export const ALLOWED_EMAIL_PREFIX_RULES = {
  laps: { len: 6, label: '學生學號' },
  ta: { len: 4, label: '教師測試編號' }
};

export function validateStudentForm(input, config = {}) {
  const className = sanitizeText(input.className);
  const seatStr = sanitizeText(String(input.seat || ''));
  const name = sanitizeText(input.name);
  const rawPrefix = sanitizeText(String(input.emailPrefix || config.emailPrefix || APP_CONFIG.EMAIL_PREFIX)).toLowerCase();
  const emailPrefix = ALLOWED_EMAIL_PREFIX_RULES[rawPrefix] ? rawPrefix : '';
  const studentId = sanitizeText(String(input.studentId || ''));
  const allowedClasses = Array.isArray(config.classes) && config.classes.length > 0
    ? config.classes.map(String)
    : APP_CONFIG.DEFAULT_CLASSES;

  if (!className || !allowedClasses.includes(className)) {
    return { valid: false, message: '請先從選單選擇正確的班級。' };
  }

  if (!/^\d+$/.test(seatStr)) {
    return { valid: false, message: '座號請輸入正整數數字。' };
  }
  const seatNum = Number(seatStr);
  if (seatNum < 1 || seatNum > 60) {
    return { valid: false, message: '座號請介於 1 到 60 之間。' };
  }

  if (name.length < 1 || name.length > 16) {
    return { valid: false, message: '請輸入學生姓名（1 至 16 字）。' };
  }

  if (!emailPrefix) {
    return { valid: false, message: '請選擇正確的信箱前綴（laps 或 ta）。' };
  }

  const rule = ALLOWED_EMAIL_PREFIX_RULES[emailPrefix];
  if (!/^\d+$/.test(studentId) || studentId.length !== rule.len) {
    return { valid: false, message: `選擇 ${emailPrefix} 前綴時，請輸入 ${rule.len} 位純數字。` };
  }

  return {
    valid: true,
    data: {
      className,
      seat: String(seatNum),
      name,
      emailPrefix,
      studentId,
      studentEmail: buildCampusEmail(
        studentId,
        emailPrefix,
        config.emailDomain || APP_CONFIG.EMAIL_DOMAIN
      ),
      recommendedLevel: recommendLevelByClass(className)
    }
  };
}

export function validateCustomSurname(raw) {
  const clean = sanitizeText(raw);
  if (!clean) return { valid: false, message: '請輸入姓氏。' };
  if (clean.length > 4) return { valid: false, message: '姓氏最多 4 個字。' };
  if (!/^[\u4e00-\u9fff\u3400-\u4dbfA-Za-z·]+$/.test(clean)) {
    return { valid: false, message: '姓氏請輸入中文或英文字母，不可含符號。' };
  }
  return { valid: true, value: clean };
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateSubmissionId() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = (globalThis.crypto && crypto.randomUUID)
    ? crypto.randomUUID().replace(/-/g, '').slice(0, 10).toUpperCase()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`.toUpperCase();
  return `LAPS${ymd}-${rand}`;
}

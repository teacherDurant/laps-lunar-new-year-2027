import { APP_CONFIG } from './config.js';

const LUNAR_MONTH_MAP = {
  '正月': '正月', '一月': '正月', '1月': '正月',
  '二月': '二月', '三月': '三月', '四月': '四月', '五月': '五月', '六月': '六月',
  '七月': '七月', '八月': '八月', '九月': '九月', '十月': '十月',
  '冬月': '十一月', '十一月': '十一月', '臘月': '十二月', '十二月': '十二月'
};

function formatLunarDay(dayNum) {
  const n = Number(dayNum);
  const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  if (!n || n < 1 || n > 30) return String(dayNum || '');
  if (n <= 10) return `初${digits[n]}`;
  if (n < 20) return `十${digits[n - 10]}`;
  if (n === 20) return '二十';
  if (n < 30) return `廿${digits[n - 20]}`;
  return '三十';
}

/**
 * 取得當日國曆日期與農曆日期，例如：2026年12月25日（農曆丙午年十一月十七）
 */
export function getTodayDateWithLunar(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const solar = `${y}年${m}月${d}日`;
  try {
    const fmt = new Intl.DateTimeFormat('zh-TW-u-ca-chinese', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const parts = fmt.formatToParts(dateObj);
    const yearName = parts.find((p) => p.type === 'yearName')?.value || '';
    const monthRaw = parts.find((p) => p.type === 'month')?.value || '';
    const dayRaw = parts.find((p) => p.type === 'day')?.value || '';
    const monthStr = LUNAR_MONTH_MAP[monthRaw] || monthRaw;
    const dayStr = /^\d+$/.test(dayRaw) ? formatLunarDay(dayRaw) : dayRaw;
    if (yearName && monthStr && dayStr) {
      return `${solar}（農曆${yearName}年${monthStr}${dayStr}）`;
    }
  } catch {
    // 若瀏覽器不支援 chinese calendar，僅顯示國曆
  }
  return solar;
}

/**
 * 共用句型組合函式：同時供應即時預覽、PNG 輸出與後端紀錄 fullCardText
 * 格式依國小賀卡標準書信：上款頂格、正文與祝福語另起行並空兩格、下款與日期靠右
 */
export function composeCardContent({ template, student, targetSurname, selectedWords, customMessage }) {
  const safeSurname = targetSurname || '＿＿';
  const safeName = student?.name || '＿＿';
  const greeting = String(template.greetingPattern || '')
    .replace('{surname}', safeSurname);
  const closing = String(template.closingPattern || '')
    .replace('{studentName}', safeName);

  const bodyLines = [];
  const rawContent = String(template.templateContent || '');
  const replaced = rawContent
    .replace(/\{(slot\d+)\}/g, (_, key) => {
      const w = selectedWords?.[key];
      return w && w.word ? w.word : '＿＿＿';
    })
    .replace('{custom}', String(customMessage || '').trim());

  replaced.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (trimmed) bodyLines.push(trimmed);
  });

  const dateLine = getTodayDateWithLunar();
  const fullCardText = [greeting, ...bodyLines.map((l) => `\u3000\u3000${l}`), closing, dateLine].join('\n');
  return { greeting, bodyLines, closing, dateLine, fullCardText };
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`無法載入卡片背景圖：${url}`));
    img.src = url;
  });
}

function wrapCjkLine(ctx, text, maxWidth) {
  const chars = Array.from(String(text || ''));
  const lines = [];
  let current = '';
  for (const ch of chars) {
    const candidate = current + ch;
    if (current && ctx.measureText(candidate).width > maxWidth) {
      lines.push(current);
      current = ch;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * 將賀卡依比例座標精準繪製到 1600×1200 Canvas 並檢查是否溢出安全區
 */
export async function renderCardToCanvas(canvas, { card, template, student, targetSurname, selectedWords, customMessage }) {
  const W = APP_CONFIG.CARD_EXPORT_WIDTH;
  const H = APP_CONFIG.CARD_EXPORT_HEIGHT;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 等待中文字型載入完成
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch { /* ignore */ }
  }

  // 載入背景圖
  const bgImg = await loadImage(card.backgroundUrl);
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(bgImg, 0, 0, W, H);

  const area = card.textAreaConfig || { x: 0.1, y: 0.15, w: 0.5, h: 0.58 };
  const fc = card.fontConfig || {};
  const x = area.x * W;
  const y = area.y * H;
  const w = area.w * W;
  const h = area.h * H;

  const { greeting, bodyLines, closing, dateLine, fullCardText } = composeCardContent({
    template, student, targetSurname, selectedWords, customMessage
  });

  const textColor = fc.textColor || '#302723';
  const accentColor = fc.accentColor || '#A5232C';
  const lineHeightRatio = Number(fc.lineHeight || 1.85);
  const minFont = Number(fc.minFontSize || 22);
  let bodySize = Number(fc.bodySize || 34);
  let greetingSize = Number(fc.greetingSize || 44);
  let overflow = false;
  let wrappedParagraphs = [];

  const align = fc.align || 'left';
  const useBlockIndent = align === 'left';

  // 自動微調字級（不得低於最小允許字級）
  let indentPx = 0;
  for (let attempt = 0; attempt < 20; attempt++) {
    ctx.font = `700 ${greetingSize}px "Noto Serif TC", "Songti TC", serif`;
    const greetH = greetingSize * 1.45;
    const gap = bodySize * 0.65;

    ctx.font = `500 ${bodySize}px "Noto Serif TC", "Songti TC", serif`;
    indentPx = useBlockIndent ? bodySize * 2 : 0;
    const wrapW = Math.max(bodySize * 4, w - indentPx);
    wrappedParagraphs = [];
    let totalBodyLines = 0;
    for (const paragraph of bodyLines) {
      const lines = wrapCjkLine(ctx, paragraph, wrapW);
      wrappedParagraphs.push(lines);
      totalBodyLines += lines.length;
    }

    const bodyH = totalBodyLines * bodySize * lineHeightRatio + Math.max(0, wrappedParagraphs.length - 1) * (bodySize * 0.35);
    if (greetH + gap + bodyH <= h) {
      overflow = false;
      break;
    }
    if (bodySize <= minFont) {
      overflow = true;
      break;
    }
    bodySize = Math.max(minFont, bodySize - 2);
    greetingSize = Math.max(minFont + 4, greetingSize - 2);
  }

  // 繪製稱謂（上款頂格）
  ctx.textBaseline = 'top';
  ctx.textAlign = align;
  const textAnchorX = align === 'center' ? x + w / 2 : align === 'right' ? x + w : x;
  let cursorY = y;

  ctx.fillStyle = accentColor;
  ctx.font = `700 ${greetingSize}px "Noto Serif TC", "Songti TC", serif`;
  ctx.fillText(greeting, textAnchorX, cursorY);
  cursorY += greetingSize * 1.45 + bodySize * 0.5;

  // 繪製正文（所有內文與換行續行統一左縮排兩格對齊）
  const bodyAnchorX = useBlockIndent ? textAnchorX + indentPx : textAnchorX;
  ctx.fillStyle = textColor;
  ctx.font = `500 ${bodySize}px "Noto Serif TC", "Songti TC", serif`;
  const stepY = bodySize * lineHeightRatio;
  for (const lines of wrappedParagraphs) {
    for (const line of lines) {
      if (cursorY + bodySize <= y + h + 6) {
        ctx.fillText(line, bodyAnchorX, cursorY);
      } else {
        overflow = true;
      }
      cursorY += stepY;
    }
    cursorY += bodySize * 0.3;
  }

  // 繪製署名與日期（依國小賀卡格式：靠安全區域右側對齊，避免干擾右側插畫）
  const rightEdgeX = x + w;
  const sigY = (fc.signatureY ?? 0.785) * H;
  const sigSize = Number(fc.signatureSize || 32);
  ctx.fillStyle = textColor;
  ctx.textAlign = 'right';
  ctx.font = `700 ${sigSize}px "Noto Serif TC", "Songti TC", serif`;
  ctx.fillText(closing, rightEdgeX, sigY);

  // 當日國曆＋農曆日期
  const dateY = (fc.dateY ?? 0.842) * H;
  const dateSize = Math.min(Number(fc.dateSize || 21), 21);
  ctx.globalAlpha = 0.86;
  ctx.font = `500 ${dateSize}px "Noto Serif TC", "Songti TC", serif`;
  ctx.fillText(dateLine, rightEdgeX, dateY);
  ctx.globalAlpha = 1;

  // 繪製小印章（龍安寄福）
  if (fc.showSeal !== false) {
    const sx = (fc.sealX ?? 0.13) * W;
    const sy = (fc.sealY ?? 0.815) * H;
    const sealSize = 98;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.05);
    ctx.fillStyle = '#A5232C';
    ctx.fillRect(-sealSize / 2, -sealSize / 2, sealSize, sealSize);
    ctx.strokeStyle = fc.paletteMode === 'DARK_GOLD' ? '#EAD5A8' : '#F7EFDF';
    ctx.lineWidth = 3;
    ctx.strokeRect(-sealSize / 2 + 6, -sealSize / 2 + 6, sealSize - 12, sealSize - 12);
    ctx.fillStyle = '#F7EFDF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 28px "Noto Serif TC", serif';
    const sealLines = String(fc.sealText || '龍安\n寄福').split('\n');
    ctx.fillText(sealLines[0] || '龍安', 0, -16);
    ctx.fillText(sealLines[1] || '寄福', 0, 20);
    ctx.restore();
  }

  return { overflow, usedBodySize: bodySize, fullCardText };
}

export async function generateCardDataUrl(params) {
  const offscreen = document.createElement('canvas');
  const result = await renderCardToCanvas(offscreen, params);
  const dataUrl = offscreen.toDataURL('image/png');
  return { ...result, dataUrl };
}

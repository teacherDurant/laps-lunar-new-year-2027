/**
 * 賀卡 PNG 跨平台直接下載（Chromebook / Android / Windows / iPadOS Safari 備案）
 */
export function buildSafeFileName(student, submissionId = '') {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const clean = (s) => String(s || '').replace(/[\\/:*?"<>|\s]+/g, '').slice(0, 16) || 'student';
  const suffix = submissionId ? `_${submissionId.replace(/[^A-Za-z0-9-]/g, '')}` : '';
  return `${clean(student.className)}_${String(student.seat || '0').padStart(2, '0')}_${clean(student.name)}_${ymd}${suffix}.png`;
}

function isIOSSafari() {
  const ua = navigator.userAgent;
  return (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) &&
    /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
}

export async function downloadCardPng(dataUrl, fileName, { onFallback, onError } = {}) {
  if (!dataUrl || !dataUrl.startsWith('data:image/png;base64,')) {
    if (onError) onError('賀卡圖片尚未準備完成，請重新產生。');
    return false;
  }

  // iPadOS Safari 仍可能不直接觸發 download 屬性，改顯示可長按儲存的圖片備案
  if (isIOSSafari() && !('download' in document.createElement('a'))) {
    if (onFallback) onFallback(dataUrl, fileName);
    return false;
  }

  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    }, 1500);

    // 若為 iPadOS，仍提供文字提示告訴使用者若沒跳出下載可改長按圖片儲存
    if (isIOSSafari() && onFallback) {
      return 'MAYBE_IOS';
    }
    return true;
  } catch {
    if (onFallback) onFallback(dataUrl, fileName);
    return false;
  }
}

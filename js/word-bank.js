/**
 * 題庫篩選輔助模組（已依學校需求移除注音排版以避免跨裝置破版）
 */
export function levelMatches(itemLevel, targetLevel) {
  const raw = String(itemLevel || 'ALL').toUpperCase();
  if (raw === 'ALL') return true;
  const parts = raw.split(/[,，/\s]+/).filter(Boolean);
  return parts.includes(String(targetLevel || '').toUpperCase());
}

export function targetMatches(itemTarget, targetType) {
  const raw = String(itemTarget || 'BOTH').toUpperCase();
  if (raw === 'BOTH' || raw === 'ALL') return true;
  return raw === String(targetType || '').toUpperCase();
}

export function filterWordsForSlot(wordBank, { level, targetType, slot }) {
  const allowedTypes = Array.isArray(slot.slotTypes) ? slot.slotTypes : [];
  const allowedCats = Array.isArray(slot.categories) ? slot.categories : [];
  const maxChars = Number(slot.maxChars || 12);

  return (wordBank || []).filter((item) => {
    if (!levelMatches(item.level, level)) return false;
    if (!targetMatches(item.target, targetType)) return false;
    if (allowedTypes.length > 0 && !allowedTypes.includes(item.slotType)) return false;
    if (allowedCats.length > 0 && !allowedCats.includes(item.category)) return false;
    const len = Number(item.charCount || String(item.word || '').replace(/[，。！？、；：]/g, '').length);
    if (len > maxChars) return false;
    return true;
  });
}

/**
 * 統一以純文字節點呈現賀詞（確保安全性與排版穩定度）
 */
export function renderPlainWord(word) {
  return document.createTextNode(String(word || ''));
}

/**
 * 強制橫式操作與虛擬鍵盤防誤判偵測模組
 * - 直式觸控行動裝置/平板：顯示全螢幕橫式提醒，但不卸載畫面、不清除資料。
 * - 桌機大螢幕即使視窗暫時偏高（或平板開啟虛擬鍵盤導致視窗變矮）：避免誤判。
 */
export function initOrientationGuard() {
  const overlay = document.getElementById('orientationLock');
  if (!overlay) return;

  let baselineLandscapeHeight = Math.max(window.innerHeight, window.innerWidth * 0.56);

  function isTouchLikeDevice() {
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      navigator.maxTouchPoints > 0 ||
      /iPad|iPhone|iPod|Android/i.test(navigator.userAgent)
    );
  }

  function isInputFocused() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function evaluate() {
    const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const screenAngle = (screen.orientation && typeof screen.orientation.angle === 'number')
      ? screen.orientation.angle
      : null;
    const orientationType = (screen.orientation && screen.orientation.type) ? screen.orientation.type : '';

    const touch = isTouchLikeDevice();
    const focused = isInputFocused();

    // 偵測虛擬鍵盤是否開啟（焦點在輸入框，且視窗高度顯著小於橫式基準）
    const keyboardLikelyOpen = focused && touch && h < baselineLandscapeHeight * 0.82;
    document.body.classList.toggle('keyboard-open', keyboardLikelyOpen);

    if (w > h && !keyboardLikelyOpen) {
      baselineLandscapeHeight = Math.max(h, baselineLandscapeHeight * 0.9);
    }

    // 若鍵盤彈起造成寬高比反轉，但 Screen Orientation API 仍回報 landscape，則不得誤鎖
    const apiSaysLandscape = orientationType.startsWith('landscape') || screenAngle === 90 || screenAngle === 270;
    const apiSaysPortrait = orientationType.startsWith('portrait') || (screenAngle === 0 || screenAngle === 180);

    let shouldBlock = false;
    if (touch) {
      if (keyboardLikelyOpen && apiSaysLandscape) {
        shouldBlock = false;
      } else if (keyboardLikelyOpen && h < w * 1.15) {
        shouldBlock = false;
      } else if (apiSaysPortrait) {
        shouldBlock = true;
      } else {
        shouldBlock = h > w && Math.min(w, h) <= 1024;
      }
    }

    overlay.classList.toggle('is-visible', shouldBlock);
    document.body.setAttribute('aria-hidden', shouldBlock ? 'false' : 'false');
    const appShell = document.getElementById('appShell');
    if (appShell) {
      appShell.style.visibility = shouldBlock ? 'hidden' : 'visible';
      if ('inert' in appShell) {
        appShell.inert = shouldBlock;
      }
    }
  }

  // 嘗試鎖定橫式（多數瀏覽器可能忽略或需全螢幕，失敗不報錯，由遮罩可靠接手）
  if (screen.orientation && typeof screen.orientation.lock === 'function') {
    screen.orientation.lock('landscape').catch(() => {});
  }

  window.addEventListener('resize', evaluate, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(evaluate, 120), { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', evaluate, { passive: true });
  }
  document.addEventListener('focusin', () => setTimeout(evaluate, 80));
  document.addEventListener('focusout', () => setTimeout(evaluate, 160));

  evaluate();
}

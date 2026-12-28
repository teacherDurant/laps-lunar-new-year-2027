/**
 * 強制橫式操作與虛擬鍵盤防誤判偵測模組
 * 關鍵修正：部分 Android 平板與 Chromebook 的「出廠預設角度 0°」本身就是橫式，
 * 因此改以實際可視寬高（innerWidth >= innerHeight）為最高準則：
 * 只要畫面是橫的，絕對不顯示直式遮罩！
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
    // 優先使用 window.innerWidth / innerHeight，避免雙指縮放或鍵盤導致 visualViewport 失真
    const w = window.innerWidth;
    const h = window.innerHeight;
    const vpH = window.visualViewport ? window.visualViewport.height : h;

    const touch = isTouchLikeDevice();
    const focused = isInputFocused();

    // 偵測虛擬鍵盤是否開啟（焦點在輸入框，且可視高度明顯縮小）
    const keyboardLikelyOpen = focused && touch && vpH < baselineLandscapeHeight * 0.82;
    document.body.classList.toggle('keyboard-open', keyboardLikelyOpen);

    if (w >= h && !keyboardLikelyOpen) {
      baselineLandscapeHeight = Math.max(h, baselineLandscapeHeight * 0.9);
    }

    // 唯一可靠判斷：觸控裝置 + 實際畫面高度大於寬度 + 不是鍵盤造成
    let shouldBlock = false;
    if (touch && !keyboardLikelyOpen && h > w * 1.05 && Math.min(w, h) <= 1024) {
      shouldBlock = true;
    }

    overlay.classList.toggle('is-visible', shouldBlock);
    const appShell = document.getElementById('appShell');
    if (appShell) {
      appShell.style.visibility = shouldBlock ? 'hidden' : 'visible';
      if ('inert' in appShell) {
        appShell.inert = shouldBlock;
      }
    }
  }

  window.addEventListener('resize', evaluate, { passive: true });
  window.addEventListener('orientationchange', () => {
    setTimeout(evaluate, 120);
    setTimeout(evaluate, 350);
    setTimeout(evaluate, 700);
  }, { passive: true });
  if (window.matchMedia) {
    const mq = window.matchMedia('(orientation: landscape)');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', evaluate);
    }
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', evaluate, { passive: true });
  }
  document.addEventListener('focusin', () => setTimeout(evaluate, 80));
  document.addEventListener('focusout', () => setTimeout(evaluate, 180));

  evaluate();
}

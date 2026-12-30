import { APP_CONFIG, isGasConfigured } from './config.js';
import { api } from './api.js';
import { getState, updateState, resetForAnotherCard, clearAllStudentData } from './state.js';
import { validateStudentForm, buildCampusEmail, recommendLevelByClass, escapeHtml } from './validation.js';
import { initOrientationGuard } from './orientation.js?v=3';
import { mountSurnamePicker } from './surname-picker.js';
import { mountCardEditor } from './card-editor.js';
import { renderCardToCanvas, generateCardDataUrl } from './card-renderer.js';
import { renderStatusLamps, submitCardFlow, isSubmitting } from './submission.js';
import { downloadCardPng, buildSafeFileName } from './download.js';
import { initKnowledgeDrawer } from './knowledge.js';
import { stopSpeech } from './speech.js';
import {
  DEMO_CARDS,
  DEMO_TEMPLATES,
  DEMO_SURNAMES,
  DEMO_KNOWLEDGE,
  DEMO_CUSTOM_PROMPTS
} from './demo-data.js';
import { FULL_APPROVED_WORDS, FULL_CLASSMATE_PROMPTS } from './full-approved-bank.js';

const STEP_LABELS = ['登入', '選卡', '難度', '對象', '創作', '預覽', '寄送', '完成'];

const LEVEL_INFO = [
  {
    id: 'LOW',
    title: '低年級',
    grades: '一年級・二年級適用',
    features: ['常見又簡單的吉祥話', '語意簡短容易閱讀', '2 個填空＋簡短祝福語', '語音朗讀速度稍慢好聽懂']
  },
  {
    id: 'MID',
    title: '中年級',
    grades: '三年級・四年級適用',
    features: ['常用四字成語與賀詞', '提供白話解釋與例句', '3 個填空＋25 字祝福語', '學習區分師長與同學用語']
  },
  {
    id: 'HIGH',
    title: '高年級',
    grades: '五年級・六年級適用',
    features: ['進階成語與八字對句', '可選擇不同書信句型', '3–4 個填空＋45 字書寫', '完整語意與書信禮儀']
  }
];

let runtimeConfig = {
  classes: APP_CONFIG.DEFAULT_CLASSES,
  emailPrefix: APP_CONFIG.EMAIL_PREFIX,
  emailDomain: APP_CONFIG.EMAIL_DOMAIN,
  enableRosterValidation: false,
  enableSpeech: true,
  enableKnowledge: true,
  enableSubmit: true,
  maintenanceMode: false,
  maintenanceMessage: '',
  studentIdMinLen: APP_CONFIG.STUDENT_ID_MIN_LEN,
  studentIdMaxLen: APP_CONFIG.STUDENT_ID_MAX_LEN
};

// 六張電繪班作品以卡號配對，保留 GAS 的排序、文字安全區及字型設定。
const cardThemes = new Map([
  ['card-01', '瑞羊迎春'], ['card-02', '剪紙納福'],
  ['card-03', '翡翠呈祥'], ['card-04', '春日花語'],
  ['card-05', '萬家燈火'], ['card-06', '金羊聚寶']
]);

function resolveCardArt(card) {
  const key = String(card.cardId).trim().toLowerCase();
  if (!cardThemes.has(key)) return card;
  const backgroundUrl = `./assets/cards/backgrounds/${key}.svg?v=20261229-cards-v2-1`;
  return { ...card, backgroundUrl, thumbnailUrl: backgroundUrl, subtitle: cardThemes.get(key) };
}

// V3 採同一文字版型、多個畫面。cardId 沿用已啟用的 CARDS 版型，
// artId 供前端區別作品。在 CARDS 有專屬編號時優先使用該筆設定。
const extraArt = [
  [
    "card-07",
    "card-01",
    "瑞羊獻福",
    "翠玉紅包與銅錢羊"
  ],
  [
    "card-08",
    "card-02",
    "福滿乾坤",
    "朱紅福袋與金扇"
  ],
  [
    "card-09",
    "card-03",
    "花開迎春",
    "粉梅樹下的小夥伴"
  ],
  [
    "card-10",
    "card-04",
    "美夢成真",
    "月光下的飛羊夢"
  ],
  [
    "card-11",
    "card-05",
    "喜氣洋洋",
    "春燈與元寶小黑羊"
  ],
  [
    "card-12",
    "card-06",
    "金玉滿堂",
    "雙元寶與金幣"
  ]
];
const artVersion = '20261230-v3-1';
function buildCards(rows) {
  const items = rows.map(resolveCardArt);
  const byId = new Map(items.map(c => [String(c.cardId).trim().toLowerCase(), c]));
  for (const [artId, parentId, cardName, subtitle] of extraArt) {
    const existing = byId.get(artId);
    const parent = existing || byId.get(parentId);
    if (!parent) continue;
    const art = {
      ...parent, artId, cardName, subtitle,
      backgroundUrl: `./assets/cards/backgrounds/${artId}.svg?v=${artVersion}`,
      thumbnailUrl: `./assets/cards/thumbnails/${artId}.svg?v=${artVersion}`
    };
    if (existing) items[items.indexOf(existing)] = art;
    else items.push(art);
  }
  return items;
}

let dataStore = {
  cards: buildCards(DEMO_CARDS),
  templates: DEMO_TEMPLATES,
  wordBank: FULL_APPROVED_WORDS,
  surnames: DEMO_SURNAMES,
  knowledge: DEMO_KNOWLEDGE,
  customPrompts: {
    TEACHER: DEMO_CUSTOM_PROMPTS.TEACHER,
    CLASSMATE: FULL_CLASSMATE_PROMPTS
  },
  usingDemoData: true
};

let surnamePickerApi = null;
let editorApi = null;
let toastTimer = null;

function showToast(msg, ms = 3200) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), ms);
}

function showModal(contentBuilder) {
  const backdrop = document.getElementById('modalBackdrop');
  const box = document.getElementById('modalBox');
  box.innerHTML = '';
  contentBuilder(box, () => backdrop.classList.remove('is-open'));
  backdrop.classList.add('is-open');
}

function getSelectedCard() {
  const st = getState();
  const selected = dataStore.cards.find(c => (c.artId || c.cardId) === (st.artId || st.cardId))
    || dataStore.cards.find(c => c.cardId === st.cardId) || dataStore.cards[0];
  return selected;
}

function getAvailableTemplates() {
  const st = getState();
  return dataStore.templates.filter((t) => t.level === st.level && t.target === st.targetType);
}

function getSelectedTemplate() {
  const list = getAvailableTemplates();
  const st = getState();
  const found = list.find((t) => t.templateId === st.templateId);
  if (found) return found;
  if (list[0]) {
    updateState({ templateId: list[0].templateId });
    return list[0];
  }
  return dataStore.templates[0];
}

function renderBanner() {
  const banner = document.getElementById('modeBanner');
  if (!banner) return;
  if (runtimeConfig.maintenanceMode) {
    banner.textContent = runtimeConfig.maintenanceMessage || '網站目前維護中，暫停提交。';
    banner.classList.remove('is-hidden');
  } else if (dataStore.usingDemoData) {
      banner.textContent = `目前為本機預覽模式（已載入全部核准題庫 ${FULL_APPROVED_WORDS.length} 則賀詞＋${FULL_CLASSMATE_PROMPTS.length} 則靈感句）：尚未填入 GAS 網址，不會寫入 Drive 或寄送郵件。`;
    banner.classList.remove('is-hidden');
  } else {
    banner.classList.add('is-hidden');
  }
}

let selectedGrade = '';

function renderClassOptions() {
  const hiddenInput = document.getElementById('inputClass');
  const gradeEl = document.getElementById('gradePicker');
  const classEl = document.getElementById('classPicker');
  const curClass = getState().student.className || hiddenInput.value || '';

  if (curClass && !selectedGrade) {
    selectedGrade = String(curClass).charAt(0);
  }

  // 從可用班級列表整理出各年級對應班別
  const gradeMap = new Map();
  runtimeConfig.classes.forEach((cls) => {
    const s = String(cls);
    const g = s.charAt(0);
    if (!gradeMap.has(g)) gradeMap.set(g, []);
    gradeMap.get(g).push(s);
  });
  const grades = Array.from(gradeMap.keys()).sort();
  if (!selectedGrade || !gradeMap.has(selectedGrade)) {
    selectedGrade = grades[0] || '1';
  }

  const gradeLabels = { '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六' };
  gradeEl.innerHTML = '';
  grades.forEach((g) => {
    const active = g === selectedGrade;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pick-chip ${active ? 'is-selected' : ''}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(active));
    btn.textContent = `${active ? '✓ ' : ''}${gradeLabels[g] || g}年級`;
    btn.addEventListener('click', () => {
      selectedGrade = g;
      // 切換年級時若目前班級不屬於該年級則清除選擇
      if (hiddenInput.value && !String(hiddenInput.value).startsWith(g)) {
        hiddenInput.value = '';
      }
      renderClassOptions();
    });
    gradeEl.appendChild(btn);
  });

  const classesInGrade = gradeMap.get(selectedGrade) || [];
  classEl.innerHTML = '';
  classesInGrade.forEach((cls) => {
    const active = String(cls) === String(hiddenInput.value || curClass);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pick-chip ${active ? 'is-selected' : ''}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(active));
    btn.textContent = `${active ? '✓ ' : ''}${cls}`;
    btn.addEventListener('click', () => {
      hiddenInput.value = cls;
      // 即時清除先前缺選錯誤提示
      const errEl = document.getElementById('loginError');
      if (errEl && errEl.textContent.includes('班級')) errEl.textContent = '';
      renderClassOptions();
    });
    classEl.appendChild(btn);
  });

  if (curClass && String(curClass).startsWith(selectedGrade) && !hiddenInput.value) {
    hiddenInput.value = curClass;
  }
}

function renderStepRibbon(activeStep) {
  const ribbon = document.getElementById('stepRibbon');
  ribbon.innerHTML = '';
  STEP_LABELS.forEach((label, idx) => {
    const num = idx + 1;
    const seal = document.createElement('div');
    seal.className = `step-seal ${num === activeStep ? 'is-active' : num < activeStep ? 'is-done' : ''}`;
    seal.title = `STEP ${String(num).padStart(2, '0')}｜${label}`;
    seal.setAttribute('aria-label', `步驟 ${num} ${label}`);
    if (num === activeStep) seal.setAttribute('aria-current', 'step');
    seal.textContent = num < activeStep ? '✓' : String(num);
    ribbon.appendChild(seal);
    if (idx < STEP_LABELS.length - 1) {
      const conn = document.createElement('div');
      conn.className = `step-connector ${num < activeStep ? 'is-done' : ''}`;
      ribbon.appendChild(conn);
    }
  });
}

function renderStep2Cards() {
  const grid = document.getElementById('cardThumbsGrid');
  const stageImg = document.getElementById('stageCardImg');
  const stageName = document.getElementById('stageCardName');
  const stageSub = document.getElementById('stageCardSub');

  function showCard(card) {
    stageImg.alt = card.cardName;
    stageImg.src = card.backgroundUrl;
    stageName.textContent = card.cardName;
    stageSub.textContent = card.subtitle || '';
  }

  const currentCard = getSelectedCard();
  updateState({ cardId: currentCard.cardId, artId: currentCard.artId || '' });
  showCard(currentCard);

  grid.innerHTML = '';
  dataStore.cards.forEach((card) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `thumb-btn ${card === currentCard ? 'is-selected' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(card === currentCard));

    const img = document.createElement('img');
    img.loading = 'lazy';
    // 新縮圖從同號背景直接縮製。若安裝時少傳縮圖，改讀正式背景。
    if (card.artId) {
      img.addEventListener('error', () => { img.src = card.backgroundUrl; }, { once: true });
    }
    img.src = card.artId ? card.thumbnailUrl : card.backgroundUrl;
    img.alt = card.cardName;
    btn.appendChild(img);

    const t = document.createElement('div');
    t.className = 'thumb-title';
    t.textContent = card.cardName;
    btn.appendChild(t);

    const s = document.createElement('div');
    s.className = 'thumb-sub';
    s.textContent = card.subtitle || '';
    btn.appendChild(s);

    btn.addEventListener('click', () => {
      updateState({ cardId: card.cardId, artId: card.artId || '' });
      for (const option of grid.children) {
        option.classList.toggle('is-selected', option === btn);
        option.setAttribute('aria-selected', String(option === btn));
      }
      showCard(card);
    });
    grid.appendChild(btn);
  });
}

function renderStep3Levels() {
  const st = getState();
  const grid = document.getElementById('levelsGrid');
  const hint = document.getElementById('levelRecommendHint');
  const recLabel = LEVEL_INFO.find((l) => l.id === st.recommendedLevel)?.title || '中年級';
  hint.textContent = `依你的班級（${st.student.className || '未選'}），推薦「${recLabel}」，你也可以依程度手動調整。`;

  grid.innerHTML = '';
  LEVEL_INFO.forEach((lv) => {
    const isRec = lv.id === st.recommendedLevel;
    const isSel = lv.id === st.level;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `level-card ${isSel ? 'is-selected' : ''} ${isRec ? 'is-recommended' : ''}`;
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(isSel));

    const badge = document.createElement('span');
    badge.className = 'level-badge';
    badge.textContent = isRec ? '系統推薦' : '可自由切換';
    card.appendChild(badge);

    const top = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = lv.title;
    const gr = document.createElement('div');
    gr.className = 'level-grades';
    gr.textContent = lv.grades;
    const ul = document.createElement('ul');
    ul.className = 'level-features';
    lv.features.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      ul.appendChild(li);
    });
    top.appendChild(h3);
    top.appendChild(gr);
    top.appendChild(ul);
    card.appendChild(top);

    const foot = document.createElement('div');
    foot.style.marginTop = '16px';
    foot.style.fontWeight = '700';
    foot.style.color = isSel ? 'var(--color-palace-red)' : 'var(--color-ink-muted)';
    foot.textContent = isSel ? '✓ 目前已選擇此難度' : '點此選擇';
    card.appendChild(foot);

    card.addEventListener('click', () => {
      const levelChanged = st.level !== lv.id;
      updateState({
        level: lv.id,
        ...(levelChanged ? { templateId: '', selectedWords: {} } : {})
      });
      renderStep3Levels();
    });
    grid.appendChild(card);
  });
}

function updateTargetPreview() {
  const st = getState();
  const el = document.getElementById('targetGreetingPreview');
  if (!st.targetSurname) {
    el.textContent = st.targetType === 'TEACHER' ? '＿＿老師，您好：' : '＿＿同學，您好：';
    return;
  }
  el.textContent = st.targetType === 'TEACHER'
    ? `${st.targetSurname}老師，您好：`
    : `${st.targetSurname}同學，您好：`;
}

function renderStep4Targets() {
  const st = getState();
  document.querySelectorAll('.target-choice').forEach((btn) => {
    const match = btn.dataset.target === st.targetType;
    btn.classList.toggle('is-selected', match);
    btn.setAttribute('aria-pressed', String(match));
  });
  updateTargetPreview();

  const panel = document.getElementById('surnamePanel');
  if (!surnamePickerApi) {
    surnamePickerApi = mountSurnamePicker(panel, {
      surnames: dataStore.surnames,
      selectedSurname: st.targetSurname,
      onSelect: (surname) => {
        updateState({ targetSurname: surname });
        updateTargetPreview();
      }
    });
  } else {
    surnamePickerApi.setSelected(st.targetSurname);
  }
}

function renderStep5Editor() {
  const templates = getAvailableTemplates();
  const tpl = getSelectedTemplate();
  if (!editorApi) {
    editorApi = mountCardEditor({
      getState,
      getCard: getSelectedCard,
      getTemplate: getSelectedTemplate,
      getWordBank: () => dataStore.wordBank,
      getCustomPrompts: () => dataStore.customPrompts,
      onStateChange: (patch) => updateState(patch),
      onSwitchCard: () => goToStep(2),
      showToast
    });
  }
  editorApi.renderAll(templates);
  return tpl;
}

async function renderStep6Preview() {
  const st = getState();
  const card = getSelectedCard();
  const template = getSelectedTemplate();
  const canvas = document.getElementById('previewCanvas');
  const result = await renderCardToCanvas(canvas, {
    card,
    template,
    student: st.student,
    targetSurname: st.targetSurname,
    selectedWords: st.selectedWords,
    customMessage: st.customMessage
  });

  if (result.overflow) {
    showToast('提醒：文字已接近安全區邊界，建議返回修改稍微縮短字數。', 4500);
  }

  const dataUrl = canvas.toDataURL('image/png');
  st.renderedDataUrl = dataUrl;

  const summary = document.getElementById('previewMetaSummary');
  summary.innerHTML = '';
  const rows = [
    ['賀卡樣式', card.cardName],
    ['創作者', `${st.student.className} 班 ${st.student.seat} 號 ${st.student.name}`],
    ['祝福對象', st.targetType === 'TEACHER' ? `${st.targetSurname}老師，您好` : `${st.targetSurname}同學，您好`],
    ['使用賀詞', Object.values(st.selectedWords).map((w) => w.word).join('、') || '尚未選填']
  ];
  rows.forEach(([k, v]) => {
    const line = document.createElement('div');
    line.style.display = 'flex';
    line.style.justifyContent = 'space-between';
    line.style.gap = '10px';
    line.style.paddingBottom = '6px';
    line.style.borderBottom = '1px dashed var(--color-border)';
    const strong = document.createElement('strong');
    strong.textContent = k;
    const span = document.createElement('span');
    span.style.textAlign = 'right';
    span.textContent = v;
    line.appendChild(strong);
    line.appendChild(span);
    summary.appendChild(line);
  });

  document.getElementById('previewRecipientEmail').textContent = st.student.studentEmail;
}

function renderStep8Done() {
  const st = getState();
  const img = document.getElementById('doneCardImg');
  if (st.renderedDataUrl) img.src = st.renderedDataUrl;

  const tag = document.getElementById('doneSubmissionTag');
  tag.textContent = st.submission.submissionId ? `編號：${st.submission.submissionId}` : '';

  renderStatusLamps(document.getElementById('doneLamps'), {
    storageStatus: st.submission.storageStatus,
    mailStatus: st.submission.mailStatus
  });

  const errMsgEl = document.getElementById('doneErrorMsg');
  if (errMsgEl) {
    errMsgEl.textContent = st.submission.lastError || '';
  }

  const retryBox = document.getElementById('doneRetryBox');
  const needRetry = ['FAILED', 'QUEUED', 'MANUAL_CHECK'].includes(st.submission.mailStatus) || st.submission.storageStatus === 'FAILED';
  retryBox.style.display = (!st.submission.previewOnly && needRetry) ? 'flex' : 'none';

  // 本次賀詞學習回顧（不做長期收藏簿或排行榜）
  const usedWords = Object.values(st.selectedWords || {});
  document.getElementById('doneWordCountBadge').textContent = `共 ${usedWords.length} 則`;
  const reviewList = document.getElementById('doneReviewList');
  reviewList.innerHTML = '';
  usedWords.forEach((w) => {
    const item = document.createElement('div');
    item.className = 'review-item';
    const wTitle = document.createElement('div');
    wTitle.className = 'review-item-word';
    wTitle.textContent = w.word;
    const wMeta = document.createElement('div');
    wMeta.className = 'review-item-meta';
    wMeta.textContent = `${w.meaning || ''}${w.usage ? `（情境：${w.usage}）` : ''}`;
    item.appendChild(wTitle);
    item.appendChild(wMeta);
    reviewList.appendChild(item);
  });
}

function updateFooterForStep(step) {
  const hint = document.getElementById('footerHint');
  const prevBtn = document.getElementById('btnPrevStep');
  const nextBtn = document.getElementById('btnNextStep');

  const hints = {
    1: '填寫資料後點選「開啟新春賀卡創作」即可開始。',
    2: '先挑選喜歡的羊年卡片風格，之後在編輯器也可隨時更換。',
    3: '低、中、高年級會搭配不同難度的成語與句型。',
    4: '選擇老師或同學後，點選姓氏自動組合稱謂。',
    5: '完成所有虛線賀詞格子後，即可前往預覽確認。',
    6: '確認無誤後點選「確認完成並封存寄送」。',
    7: '系統正在封存賀卡並安排寄送，請稍候。',
    8: '你可以直接下載 PNG，也可以再製作一張送給不同的對象！'
  };
  hint.textContent = hints[step] || '';

  prevBtn.style.display = (step >= 2 && step <= 6) ? 'inline-flex' : 'none';
  nextBtn.style.display = (step >= 2 && step <= 5) ? 'inline-flex' : 'none';
  nextBtn.textContent = step === 5 ? '前往賀卡預覽 →' : '下一步 →';
}

async function goToStep(step) {
  stopSpeech();
  const safeStep = Math.max(1, Math.min(8, step));
  updateState({ step: safeStep });

  document.querySelectorAll('.step-view').forEach((sec) => {
    sec.classList.toggle('is-active', Number(sec.dataset.step) === safeStep);
  });

  renderStepRibbon(safeStep);
  updateFooterForStep(safeStep);

  if (safeStep === 1) hydrateLoginForm();
  if (safeStep === 2) renderStep2Cards();
  if (safeStep === 3) renderStep3Levels();
  if (safeStep === 4) renderStep4Targets();
  if (safeStep === 5) renderStep5Editor();
  if (safeStep === 6) await renderStep6Preview();
  if (safeStep === 8) renderStep8Done();
}

function syncPrefixUi() {
  const prefixEl = document.getElementById('emailPrefix');
  const idEl = document.getElementById('inputStudentId');
  const prefix = prefixEl.value === 'ta' ? 'ta' : 'laps';
  const expectedLen = prefix === 'ta' ? 4 : 6;
  idEl.maxLength = expectedLen;
  idEl.placeholder = `輸入 ${expectedLen} 位數字`;
  idEl.setAttribute('aria-label', prefix === 'ta' ? '4 位教師測試編號' : '6 位數字學號');
  if (idEl.value.length > expectedLen) {
    idEl.value = idEl.value.slice(0, expectedLen);
  }
  updateEmailPreview();
}

function hydrateLoginForm() {
  const st = getState();
  renderClassOptions();
  document.getElementById('inputSeat').value = st.student.seat || '';
  document.getElementById('inputName').value = st.student.name || '';
  document.getElementById('emailPrefix').value = st.student.emailPrefix === 'ta' ? 'ta' : 'laps';
  document.getElementById('inputStudentId').value = st.student.studentId || '';
  document.getElementById('emailDomain').textContent = runtimeConfig.emailDomain;
  syncPrefixUi();
  const badge = document.getElementById('rosterModeBadge');
  badge.textContent = runtimeConfig.enableRosterValidation ? '名冊驗證已啟用' : '格式驗證模式（未啟用名冊比對）';
}

function updateEmailPreview() {
  const prefix = document.getElementById('emailPrefix').value === 'ta' ? 'ta' : 'laps';
  const expectedLen = prefix === 'ta' ? 4 : 6;
  const raw = document.getElementById('inputStudentId').value;
  const email = buildCampusEmail(raw, prefix, runtimeConfig.emailDomain);
  document.getElementById('studentEmailPreview').textContent = email
    ? `你的賀卡將寄送至：${email}`
    : `選擇 ${prefix} 前綴，請輸入 ${expectedLen} 位純數字`;
}

function openDownloadFallbackModal(dataUrl, fileName) {
  showModal((box, close) => {
    box.innerHTML = `
      <h3 style="color:var(--color-palace-red-dark); margin-bottom:8px;">請長按圖片儲存賀卡</h3>
      <p class="form-note" style="margin-bottom:10px;">若你的瀏覽器沒有自動下載檔案，可以長按下方圖片選擇「加入照片／儲存影像」（檔名：${escapeHtml(fileName)}）。</p>
      <img src="${dataUrl}" alt="賀卡圖片" style="width:100%; border:1.5px solid var(--color-gold); border-radius:4px; margin-bottom:12px;" />
      <button type="button" class="btn btn-primary" style="width:100%;" id="modalCloseBtn">我知道了</button>
    `;
    box.querySelector('#modalCloseBtn').addEventListener('click', close);
  });
}

async function handleDownload(dataUrl) {
  const st = getState();
  const fileName = st.submission.fileName || buildSafeFileName(st.student, st.submission.submissionId);
  const res = await downloadCardPng(dataUrl, fileName, {
    onFallback: (url, name) => openDownloadFallbackModal(url, name),
    onError: (msg) => showToast(msg)
  });
  if (res === true) {
    showToast(`已開始下載：${fileName}`);
  } else if (res === 'MAYBE_IOS') {
    showToast('已送出下載請求；若 iPad 未自動跳出儲存，可長按完成頁圖片儲存。', 4500);
  }
}

async function executeSubmit() {
  if (isSubmitting()) return;
  const st = getState();
  const btn = document.getElementById('btnConfirmSend');
  btn.disabled = true;

  try {
    if (!runtimeConfig.enableSubmit || runtimeConfig.maintenanceMode) {
      showToast(runtimeConfig.maintenanceMessage || '目前暫停提交，但你仍可直接下載賀卡 PNG。');
      return;
    }

    const card = getSelectedCard();
    const template = getSelectedTemplate();
    const generated = await generateCardDataUrl({
      card,
      template,
      student: st.student,
      targetSurname: st.targetSurname,
      selectedWords: st.selectedWords,
      customMessage: st.customMessage
    });
    st.renderedDataUrl = generated.dataUrl;

    await goToStep(7);
    const result = await submitCardFlow({
      state: st,
      fullCardText: generated.fullCardText,
      imageDataUrl: generated.dataUrl,
      onProgress: (lamps) => {
        renderStatusLamps(document.getElementById('submittingLamps'), lamps);
      }
    });

    if (result.ignored) return;

    updateState({
      submission: {
        ...st.submission,
        submissionId: result.submissionId || st.submission.submissionId,
        storageStatus: result.storageStatus || 'FAILED',
        mailStatus: result.mailStatus || 'IDLE',
        mailQueueStatus: result.mailQueueStatus || 'NONE',
        fileName: result.fileName || st.submission.fileName,
        duplicated: !!result.duplicated,
        previewOnly: !!result.previewOnly,
        lastError: result.ok ? '' : (result.message || '')
      }
    });

    if (result.message) showToast(result.message, 4600);
    await goToStep(8);
  } finally {
    btn.disabled = false;
  }
}

async function loadRemoteDataIfConfigured() {
  if (!isGasConfigured()) {
    dataStore.usingDemoData = true;
    renderBanner();
    return;
  }

  try {
    const [cfgRes, cardsRes, surRes, tplRes, bankRes, knRes] = await Promise.all([
      api.getConfig(),
      api.getCards(),
      api.getSurnames(),
      api.getTemplates(),
      api.getBank(),
      api.getKnowledge()
    ]);

    if (cfgRes.ok && cfgRes.data) {
      runtimeConfig = { ...runtimeConfig, ...cfgRes.data };
      if (cfgRes.data.siteName) {
        document.getElementById('brandSiteName').textContent = cfgRes.data.siteName;
      }
    }
    if (cardsRes.ok && Array.isArray(cardsRes.data) && cardsRes.data.length) {
      dataStore.cards = buildCards(cardsRes.data);
    }
    if (surRes.ok && Array.isArray(surRes.data) && surRes.data.length) dataStore.surnames = surRes.data;
    if (tplRes.ok && Array.isArray(tplRes.data) && tplRes.data.length) dataStore.templates = tplRes.data;
    if (bankRes.ok && Array.isArray(bankRes.data) && bankRes.data.length) dataStore.wordBank = bankRes.data;
    if (knRes.ok && Array.isArray(knRes.data)) dataStore.knowledge = knRes.data;

    dataStore.usingDemoData = false;
    renderBanner();
    if (!runtimeConfig.enableKnowledge) {
      document.getElementById('btnOpenKnowledge').style.display = 'none';
      document.getElementById('btnOpenKnowledgeDone').style.display = 'none';
    }
  } catch {
    showToast('無法連線至後端資料庫，暫時維持本機預覽內容。', 4500);
    renderBanner();
  }
}

function bindEvents() {
  document.getElementById('emailPrefix').addEventListener('change', syncPrefixUi);

  document.getElementById('inputStudentId').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
    updateEmailPreview();
  });

  document.getElementById('inputSeat').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginError');
    errEl.textContent = '';

    const raw = {
      className: document.getElementById('inputClass').value,
      seat: document.getElementById('inputSeat').value,
      name: document.getElementById('inputName').value,
      emailPrefix: document.getElementById('emailPrefix').value,
      studentId: document.getElementById('inputStudentId').value
    };
    const res = validateStudentForm(raw, runtimeConfig);
    if (!res.valid) {
      errEl.textContent = res.message;
      return;
    }

    let verifiedMode = 'FORMAT_ONLY';
    let studentEmail = res.data.studentEmail;

    if (api.isConfigured() && runtimeConfig.enableRosterValidation) {
      const btn = document.getElementById('btnLoginSubmit');
      btn.disabled = true;
      const vRes = await api.validateStudent(res.data);
      btn.disabled = false;
      if (!vRes.ok) {
        errEl.textContent = vRes.error?.message || '學生資料驗證未通過，請確認班級、座號、姓名與學號。';
        return;
      }
      verifiedMode = vRes.data.verifiedMode || 'ROSTER';
      studentEmail = vRes.data.studentEmail || studentEmail;
    }

    const rec = recommendLevelByClass(res.data.className);
    updateState({
      student: {
        className: res.data.className,
        seat: res.data.seat,
        name: res.data.name,
        emailPrefix: res.data.emailPrefix,
        studentId: res.data.studentId,
        studentEmail,
        verifiedMode
      },
      recommendedLevel: rec,
      level: rec,
      templateId: '',
      selectedWords: {}
    });

    await goToStep(2);
  });

  document.querySelectorAll('.target-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.target;
      const changed = getState().targetType !== next;
      updateState({
        targetType: next,
        ...(changed ? { templateId: '', selectedWords: {} } : {})
      });
      renderStep4Targets();
    });
  });

  document.getElementById('btnPrevStep').addEventListener('click', () => {
    const cur = getState().step;
    if (cur > 1) goToStep(cur - 1);
  });

  document.getElementById('btnNextStep').addEventListener('click', () => {
    const cur = getState().step;
    const st = getState();
    if (cur === 4 && !st.targetSurname) {
      showToast('請先從百家姓點選一個姓氏，再進入創作步驟。');
      return;
    }
    if (cur === 5 && editorApi) {
      const tpl = getSelectedTemplate();
      const missing = editorApi.getMissingSlots(tpl);
      if (missing.length > 0) {
        showToast(`還有「${missing[0].label}」還沒選擇賀詞喔！`);
        return;
      }
    }
    goToStep(cur + 1);
  });

  document.getElementById('btnPreviewDownload').addEventListener('click', () => {
    handleDownload(getState().renderedDataUrl);
  });

  document.getElementById('btnDownloadFinal').addEventListener('click', () => {
    handleDownload(getState().renderedDataUrl);
  });

  document.getElementById('btnConfirmSend').addEventListener('click', executeSubmit);

  document.getElementById('btnCreateAnother').addEventListener('click', () => {
    resetForAnotherCard();
    surnamePickerApi = null;
    goToStep(2);
    showToast('已保留你的學生資料，開始製作下一張賀卡！');
  });

  document.getElementById('btnRefreshStatus').addEventListener('click', async () => {
    const id = getState().submission.submissionId;
    if (!id || !api.isConfigured()) return;
    const res = await api.getStatus(id);
    if (res.ok && res.data) {
      updateState({
        submission: {
          ...getState().submission,
          storageStatus: res.data.storageStatus || getState().submission.storageStatus,
          mailStatus: res.data.mailStatus || getState().submission.mailStatus,
          mailQueueStatus: res.data.mailQueueStatus || 'NONE'
        }
      });
      renderStep8Done();
      showToast('已更新最新處理狀態。');
    } else {
      showToast(res.error?.message || '暫時無法查詢狀態。');
    }
  });

  document.getElementById('btnRetrySubmit').addEventListener('click', executeSubmit);

  document.getElementById('btnSwitchStudent').addEventListener('click', () => {
    showModal((box, close) => {
      box.innerHTML = `
        <h3 style="color:var(--color-palace-red-dark); margin-bottom:8px;">確定要更換學生嗎？</h3>
        <p class="form-note" style="margin-bottom:16px;">這會完整清除上一位學生的班級、座號、姓名、學號與尚未送出的賀卡內容，方便下一位同學安全使用共用平板。</p>
        <div style="display:flex; gap:10px; justify-content:flex-end;">
          <button type="button" class="btn btn-secondary" id="btnCancelSwitch">取消</button>
          <button type="button" class="btn btn-primary" id="btnConfirmSwitch">清除並更換</button>
        </div>
      `;
      box.querySelector('#btnCancelSwitch').addEventListener('click', close);
      box.querySelector('#btnConfirmSwitch').addEventListener('click', () => {
        clearAllStudentData();
        selectedGrade = '';
        document.getElementById('inputClass').value = '';
        surnamePickerApi = null;
        close();
        goToStep(1);
        showToast('已清除上一位學生的資料。');
      });
    });
  });

  // 避免未完成賀卡時誤觸返回離開
  window.addEventListener('beforeunload', (e) => {
    const st = getState();
    if (st.step >= 2 && st.step <= 6 && (Object.keys(st.selectedWords).length > 0 || st.customMessage.trim())) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
}

async function bootstrap() {
  initOrientationGuard();
  bindEvents();
  initKnowledgeDrawer({
    getKnowledgeList: () => dataStore.knowledge,
    getVoiceStyle: () => getState().voiceStyle,
    getLevel: () => getState().level,
    showToast
  });
  await loadRemoteDataIfConfigured();

  // 若重新整理前已填好資料且未停在封存中，則還原到先前步驟
  const st = getState();
  const resumeStep = (st.step >= 2 && st.step <= 5 && st.student.studentId) ? st.step : 1;
  hydrateLoginForm();
  await goToStep(resumeStep);
}

bootstrap();

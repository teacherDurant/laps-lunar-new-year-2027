import { filterWordsForSlot, renderPlainWord } from './word-bank.js';
import { getTodayDateWithLunar } from './card-renderer.js';
import { speakText, stopSpeech, getVoicePlan } from './speech.js';

/**
 * 核心雙欄互動賀卡編輯器（STEP 05）
 * 左欄：即時 4:3 賀卡預覽與可點擊填空槽位
 * 右欄：當前槽位之賀詞選項、注音、白話解釋、適用情境、例句、雙聲線朗讀、自由祝福語
 */
export function mountCardEditor({
  getState,
  getCard,
  getTemplate,
  getWordBank,
  getCustomPrompts,
  onStateChange,
  onSwitchCard,
  showToast
}) {
  const liveCard = document.getElementById('liveCard');
  const liveCardBg = document.getElementById('liveCardBg');
  const liveCardSafe = document.getElementById('liveCardSafe');
  const liveSignature = document.getElementById('liveSignature');
  const liveDate = document.getElementById('liveDate');
  const liveSeal = document.getElementById('liveSeal');
  const overflowWarning = document.getElementById('overflowWarning');
  const panel = document.getElementById('editorPanel');
  const templatePicker = document.getElementById('templatePicker');
  const btnSwitchCard = document.getElementById('btnSwitchCardInEditor');

  let activeSlotKey = ''; // slot1, slot2, ... | 'custom'
  let previewWord = null;

  function ensureActiveSlot(template) {
    const slots = template.slotConfig || [];
    if (activeSlotKey === 'custom') return;
    if (!slots.some((s) => s.key === activeSlotKey)) {
      activeSlotKey = slots[0]?.key || 'custom';
    }
  }

  function renderPreview() {
    const state = getState();
    const card = getCard();
    const template = getTemplate();
    if (!card || !template) return;

    ensureActiveSlot(template);
    const area = card.textAreaConfig || { x: 0.1, y: 0.15, w: 0.5, h: 0.58 };
    const fc = card.fontConfig || {};

    liveCard.classList.toggle('is-dark', fc.paletteMode === 'DARK_GOLD');
    liveCardBg.src = card.backgroundUrl;

    liveCardSafe.style.left = `${area.x * 100}%`;
    liveCardSafe.style.top = `${area.y * 100}%`;
    liveCardSafe.style.width = `${area.w * 100}%`;
    liveCardSafe.style.height = `${area.h * 100}%`;
    liveCardSafe.style.color = fc.textColor || '#302723';
    liveCardSafe.style.textAlign = fc.align || 'left';
    liveCardSafe.innerHTML = '';

    // 稱謂
    const greetingEl = document.createElement('div');
    greetingEl.className = 'live-greeting';
    greetingEl.style.color = fc.accentColor || '#A5232C';
    greetingEl.style.fontSize = `${((fc.greetingSize || 44) / 1600) * 100}cqw`;
    greetingEl.textContent = String(template.greetingPattern || '').replace('{surname}', state.targetSurname || '＿＿');
    liveCardSafe.appendChild(greetingEl);

    // 正文（將 {slotX} 渲染成可點擊槽位按鈕）
    const bodyEl = document.createElement('div');
    bodyEl.className = 'live-body';
    bodyEl.style.fontSize = `${((fc.bodySize || 34) / 1600) * 100}cqw`;
    bodyEl.style.lineHeight = String(fc.lineHeight || 1.85);

    const paragraphs = String(template.templateContent || '').split('\n');
    paragraphs.forEach((para) => {
      if (para.trim() === '{custom}') {
        const customSpan = document.createElement('button');
        customSpan.type = 'button';
        customSpan.className = `slot-chip live-custom-preview ${state.customMessage.trim() ? 'is-filled' : ''} ${activeSlotKey === 'custom' ? 'is-active' : ''}`;
        customSpan.style.display = 'inline-flex';
        customSpan.style.textAlign = 'left';
        customSpan.style.whiteSpace = 'pre-wrap';
        customSpan.textContent = state.customMessage.trim() || '＋ 點這裡寫一句自己的祝福（選填）';
        customSpan.addEventListener('click', () => {
          activeSlotKey = 'custom';
          previewWord = null;
          stopSpeech();
          renderAll();
        });
        bodyEl.appendChild(customSpan);
        return;
      }

      const pLine = document.createElement('div');
      pLine.className = 'live-body-para';
      const parts = para.split(/(\{slot\d+\})/g);
      parts.forEach((part) => {
        const match = part.match(/^\{(slot\d+)\}$/);
        if (match) {
          const slotKey = match[1];
          const slotMeta = (template.slotConfig || []).find((s) => s.key === slotKey);
          const chosen = state.selectedWords[slotKey];
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = `slot-chip ${chosen ? 'is-filled' : ''} ${activeSlotKey === slotKey ? 'is-active' : ''}`;
          if (chosen) {
            chip.appendChild(renderPlainWord(chosen.word));
          } else {
            chip.textContent = `＋ ${slotMeta ? slotMeta.label : '選賀詞'}`;
          }
          chip.addEventListener('click', () => {
            activeSlotKey = slotKey;
            previewWord = chosen || null;
            stopSpeech();
            renderAll();
          });
          pLine.appendChild(chip);
        } else if (part) {
          pLine.appendChild(document.createTextNode(part));
        }
      });
      bodyEl.appendChild(pLine);
    });

    liveCardSafe.appendChild(bodyEl);

    // 下款（署名）與當日國曆＋農曆日期：靠安全區域右側對齊
    const rightPct = (1 - (area.x + area.w)) * 100;
    liveSignature.style.left = 'auto';
    liveSignature.style.right = `${rightPct}%`;
    liveSignature.style.textAlign = 'right';
    liveSignature.style.top = `${(fc.signatureY ?? 0.785) * 100}%`;
    liveSignature.style.fontSize = `${((fc.signatureSize || 32) / 1600) * 100}cqw`;
    liveSignature.style.color = fc.textColor || '#302723';
    liveSignature.textContent = String(template.closingPattern || '').replace('{studentName}', state.student.name || '＿＿');

    liveDate.style.left = 'auto';
    liveDate.style.right = `${rightPct}%`;
    liveDate.style.textAlign = 'right';
    liveDate.style.top = `${(fc.dateY ?? 0.842) * 100}%`;
    liveDate.style.fontSize = `${(Math.min(fc.dateSize || 21, 21) / 1600) * 100}cqw`;
    liveDate.style.color = fc.textColor || '#302723';
    liveDate.textContent = getTodayDateWithLunar();

    liveSeal.style.display = fc.showSeal !== false ? 'flex' : 'none';
    liveSeal.style.left = `${(fc.sealX ?? 0.13) * 100}%`;
    liveSeal.style.top = `${(fc.sealY ?? 0.815) * 100}%`;

    // 預覽區簡易溢出檢測
    requestAnimationFrame(() => {
      const isOverflow = liveCardSafe.scrollHeight > liveCardSafe.clientHeight + 4;
      overflowWarning.classList.toggle('is-visible', isOverflow);
    });
  }

  function renderPanel() {
    const state = getState();
    const template = getTemplate();
    if (!template) return;
    ensureActiveSlot(template);
    panel.innerHTML = '';

    // 標題與語音風格切換
    const head = document.createElement('div');
    head.className = 'editor-panel-head';
    const title = document.createElement('div');
    title.className = 'editor-panel-title';
    const activeSlot = (template.slotConfig || []).find((s) => s.key === activeSlotKey);
    title.textContent = activeSlotKey === 'custom'
      ? '自由祝福語（選填）'
      : `選擇「${activeSlot?.label || '賀詞'}」`;
    head.appendChild(title);

    const voiceGroup = document.createElement('div');
    voiceGroup.style.display = 'flex';
    voiceGroup.style.gap = '4px';
    ['A', 'B'].forEach((style) => {
      const vBtn = document.createElement('button');
      vBtn.type = 'button';
      vBtn.className = `speech-btn voice-chip ${state.voiceStyle === style ? 'is-active' : ''}`;
      vBtn.textContent = style === 'A' ? '溫柔清晰' : '活潑親切';
      vBtn.title = getVoicePlan(style, state.level).note;
      vBtn.addEventListener('click', () => {
        onStateChange({ voiceStyle: style });
        renderPanel();
      });
      voiceGroup.appendChild(vBtn);
    });
    head.appendChild(voiceGroup);
    panel.appendChild(head);

    // 槽位快速切換列
    const pillBar = document.createElement('div');
    pillBar.className = 'slot-pills';
    (template.slotConfig || []).forEach((slot, i) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      const filled = !!state.selectedWords[slot.key];
      pill.className = `slot-pill ${activeSlotKey === slot.key ? 'is-active' : ''} ${filled ? 'is-done' : ''}`;
      pill.textContent = `${filled ? '✓ ' : ''}${i + 1}. ${slot.label}`;
      pill.addEventListener('click', () => {
        activeSlotKey = slot.key;
        previewWord = state.selectedWords[slot.key] || null;
        stopSpeech();
        renderAll();
      });
      pillBar.appendChild(pill);
    });
    const customPill = document.createElement('button');
    customPill.type = 'button';
    customPill.className = `slot-pill ${activeSlotKey === 'custom' ? 'is-active' : ''} ${state.customMessage.trim() ? 'is-done' : ''}`;
    customPill.textContent = `${state.customMessage.trim() ? '✓ ' : ''}自由祝福`;
    customPill.addEventListener('click', () => {
      activeSlotKey = 'custom';
      previewWord = null;
      stopSpeech();
      renderAll();
    });
    pillBar.appendChild(customPill);
    panel.appendChild(pillBar);

    // 模式 A：自由書寫區
    if (activeSlotKey === 'custom') {
      const wrap = document.createElement('div');
      wrap.className = 'custom-msg-area';
      const maxLen = Number(template.customMaxLength || 25);

      const labelRow = document.createElement('div');
      labelRow.style.display = 'flex';
      labelRow.style.justifyContent = 'space-between';
      labelRow.style.fontSize = '0.84rem';
      const lbl = document.createElement('strong');
      lbl.textContent = `寫一句想說的話（最多 ${maxLen} 字）`;
      const counter = document.createElement('span');
      counter.id = 'customCharCounter';
      counter.style.color = 'var(--color-palace-red)';
      counter.textContent = `剩餘 ${maxLen - Array.from(state.customMessage).length} 字`;
      labelRow.appendChild(lbl);
      labelRow.appendChild(counter);
      wrap.appendChild(labelRow);

      const ta = document.createElement('textarea');
      ta.className = 'textarea';
      ta.maxLength = maxLen;
      ta.placeholder = '例如：謝謝您每天用心陪伴我們！';
      ta.value = state.customMessage;
      ta.addEventListener('input', (e) => {
        const clean = Array.from(e.target.value).slice(0, maxLen).join('');
        if (clean !== e.target.value) e.target.value = clean;
        onStateChange({ customMessage: clean });
        counter.textContent = `剩餘 ${maxLen - Array.from(clean).length} 字`;
        renderPreview();
      });
      wrap.appendChild(ta);

      // 靈感參考短句
      const promptTitle = document.createElement('div');
      promptTitle.className = 'form-note';
      promptTitle.textContent = '靈感參考（點一下即可帶入並再修改）：';
      wrap.appendChild(promptTitle);

      const prompts = (getCustomPrompts?.()[state.targetType]) || [];
      const promptBox = document.createElement('div');
      promptBox.style.display = 'flex';
      promptBox.style.flexDirection = 'column';
      promptBox.style.gap = '6px';
      prompts.forEach((pText) => {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'btn btn-secondary';
        pBtn.style.minHeight = '42px';
        pBtn.style.justifyContent = 'flex-start';
        pBtn.style.fontSize = '0.88rem';
        pBtn.style.padding = '6px 12px';
        pBtn.textContent = pText;
        pBtn.addEventListener('click', () => {
          const trimmed = Array.from(pText).slice(0, maxLen).join('');
          ta.value = trimmed;
          onStateChange({ customMessage: trimmed });
          counter.textContent = `剩餘 ${maxLen - Array.from(trimmed).length} 字`;
          renderPreview();
        });
        promptBox.appendChild(pBtn);
      });
      wrap.appendChild(promptBox);

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn-secondary';
      clearBtn.style.marginTop = 'auto';
      clearBtn.textContent = '清空自由祝福語';
      clearBtn.addEventListener('click', () => {
        ta.value = '';
        onStateChange({ customMessage: '' });
        counter.textContent = `剩餘 ${maxLen} 字`;
        renderPreview();
      });
      wrap.appendChild(clearBtn);

      panel.appendChild(wrap);
      return;
    }

    // 模式 B：賀詞選項清單（依難度、對象、分類、字數過濾）
    const options = filterWordsForSlot(getWordBank(), {
      level: state.level,
      targetType: state.targetType,
      slot: activeSlot || {}
    });

    if (!previewWord || !options.some((o) => o.id === previewWord.id)) {
      previewWord = state.selectedWords[activeSlotKey] || options[0] || null;
    }

    const list = document.createElement('div');
    list.className = 'word-options-list scroll-area';

    if (options.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'form-note';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = '此格子暫無符合條件且已通過教師審核的賀詞，請確認題庫狀態。';
      list.appendChild(empty);
    } else {
      options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isApplied = state.selectedWords[activeSlotKey]?.id === opt.id;
        const isPreview = previewWord?.id === opt.id;
        btn.className = `word-opt ${isPreview ? 'is-previewing' : ''} ${isApplied ? 'is-applied' : ''}`;
        btn.appendChild(renderPlainWord(opt.word));
        const sub = document.createElement('small');
        sub.textContent = isApplied ? '✓ 已填入卡片' : opt.category;
        btn.appendChild(sub);

        btn.addEventListener('click', () => {
          stopSpeech();
          previewWord = opt;
          renderPanel();
        });
        list.appendChild(btn);
      });
    }
    panel.appendChild(list);

    // 賀詞白話解釋、注音、適用情境、例句與朗讀
    if (previewWord) {
      const detail = document.createElement('div');
      detail.className = 'word-detail-card';

      const top = document.createElement('div');
      top.className = 'word-detail-top';
      const wEl = document.createElement('div');
      wEl.className = 'word-detail-word';
      wEl.appendChild(renderPlainWord(previewWord.word));
      top.appendChild(wEl);

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'btn btn-primary';
      applyBtn.style.minHeight = '42px';
      applyBtn.style.padding = '0 14px';
      applyBtn.style.fontSize = '0.86rem';
      applyBtn.textContent = '確認填入此詞';
      applyBtn.addEventListener('click', () => {
        const appliedWordText = previewWord.word;
        const nextSelected = { ...getState().selectedWords, [activeSlotKey]: previewWord };
        onStateChange({ selectedWords: nextSelected });
        // 自動跳往下一個尚未填寫的槽位，提升低年級流暢度
        const nextUnfilled = (template.slotConfig || []).find((s) => !nextSelected[s.key]);
        if (nextUnfilled) {
          activeSlotKey = nextUnfilled.key;
          previewWord = null;
        }
        showToast(`已填入「${appliedWordText}」`);
        renderAll();
      });
      top.appendChild(applyBtn);
      detail.appendChild(top);

      if (previewWord.homophone) {
        const homo = document.createElement('div');
        homo.className = 'word-detail-meta';
        homo.innerHTML = '';
        homo.textContent = `諧音原詞：${previewWord.homophone}`;
        detail.appendChild(homo);
      }

      const meaning = document.createElement('div');
      meaning.className = 'word-detail-meaning';
      meaning.textContent = `意思：${previewWord.meaning}`;
      detail.appendChild(meaning);

      if (previewWord.usage) {
        const usage = document.createElement('div');
        usage.className = 'word-detail-meta';
        usage.textContent = `情境：${previewWord.usage}`;
        detail.appendChild(usage);
      }

      if (previewWord.example) {
        const ex = document.createElement('div');
        ex.className = 'word-detail-meta';
        ex.textContent = `例句：${previewWord.example}`;
        detail.appendChild(ex);
      }

      const spBar = document.createElement('div');
      spBar.className = 'speech-controls';
      const mkSpBtn = (label, text) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'speech-btn';
        b.textContent = label;
        b.addEventListener('click', () => {
          speakText(text, {
            style: getState().voiceStyle,
            level: getState().level,
            onUnsupported: (msg) => showToast(msg)
          });
        });
        return b;
      };
      spBar.appendChild(mkSpBtn('讀賀詞', previewWord.word));
      spBar.appendChild(mkSpBtn('讀解釋', previewWord.meaning));
      if (previewWord.example) {
        spBar.appendChild(mkSpBtn('讀例句', previewWord.example));
      }
      const stopBtn = document.createElement('button');
      stopBtn.type = 'button';
      stopBtn.className = 'speech-btn';
      stopBtn.textContent = '停止';
      stopBtn.addEventListener('click', stopSpeech);
      spBar.appendChild(stopBtn);
      detail.appendChild(spBar);

      panel.appendChild(detail);
    }
  }

  function renderTemplateSelector(templates, selectedId) {
    if (!templatePicker) return;
    templatePicker.innerHTML = '';
    templates.forEach((tpl) => {
      const active = tpl.templateId === selectedId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pick-chip ${active ? 'is-selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(active));
      btn.textContent = `${active ? '✓ ' : ''}${tpl.title}`;
      btn.addEventListener('click', () => {
        if (tpl.templateId === getState().templateId) return;
        stopSpeech();
        onStateChange({ templateId: tpl.templateId });
        activeSlotKey = '';
        previewWord = null;
        renderAll(templates);
      });
      templatePicker.appendChild(btn);
    });
  }

  function renderAll(templatesForSelect) {
    if (templatesForSelect) {
      renderTemplateSelector(templatesForSelect, getState().templateId);
    }
    renderPreview();
    renderPanel();
  }

  btnSwitchCard.addEventListener('click', () => {
    stopSpeech();
    onSwitchCard();
  });

  return {
    renderAll,
    getMissingSlots(template) {
      const state = getState();
      return (template.slotConfig || []).filter((s) => !state.selectedWords[s.key]);
    }
  };
}

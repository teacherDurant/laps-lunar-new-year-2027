import { speakText, stopSpeech } from './speech.js';

/**
 * 新春知識小卡側抽屜（輕量延伸學習，不阻擋主流程）
 */
export function initKnowledgeDrawer({ getKnowledgeList, getVoiceStyle, getLevel, showToast }) {
  const backdrop = document.getElementById('knowledgeDrawer');
  const listEl = document.getElementById('knowledgeList');
  const openBtns = [
    document.getElementById('btnOpenKnowledge'),
    document.getElementById('btnOpenKnowledgeDone')
  ].filter(Boolean);
  const closeBtn = document.getElementById('btnCloseKnowledge');

  function renderCards() {
    if (!listEl) return;
    listEl.innerHTML = '';
    const items = getKnowledgeList() || [];
    if (items.length === 0) {
      const p = document.createElement('p');
      p.className = 'form-note';
      p.textContent = '目前尚未啟用知識小卡，請等待老師審核開放。';
      listEl.appendChild(p);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'knowledge-card';

      if (item.imageUrl) {
        const img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = item.title;
        img.style.width = '100%';
        img.style.height = '104px';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '6px';
        img.style.marginBottom = '8px';
        card.appendChild(img);
      }

      const h4 = document.createElement('h4');
      h4.textContent = item.title;
      card.appendChild(h4);

      const p = document.createElement('p');
      p.style.fontSize = '0.9rem';
      p.textContent = item.content;
      card.appendChild(p);

      if (item.factNote) {
        const note = document.createElement('div');
        note.className = 'knowledge-fact-note';
        note.textContent = item.factNote;
        card.appendChild(note);
      }

      const bar = document.createElement('div');
      bar.style.display = 'flex';
      bar.style.gap = '6px';
      bar.style.marginTop = '8px';

      const readBtn = document.createElement('button');
      readBtn.type = 'button';
      readBtn.className = 'speech-btn';
      readBtn.textContent = '朗讀小卡';
      readBtn.addEventListener('click', () => {
        speakText(`${item.title}。${item.content}`, {
          style: getVoiceStyle(),
          level: getLevel(),
          onUnsupported: (msg) => showToast(msg)
        });
      });

      const stopBtn = document.createElement('button');
      stopBtn.type = 'button';
      stopBtn.className = 'speech-btn';
      stopBtn.textContent = '停止';
      stopBtn.addEventListener('click', stopSpeech);

      bar.appendChild(readBtn);
      bar.appendChild(stopBtn);
      card.appendChild(bar);
      listEl.appendChild(card);
    });
  }

  function open() {
    renderCards();
    backdrop.classList.add('is-open');
  }

  function close() {
    stopSpeech();
    backdrop.classList.remove('is-open');
  }

  openBtns.forEach((btn) => btn.addEventListener('click', open));
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
  }
}

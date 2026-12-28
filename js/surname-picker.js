import { validateCustomSurname } from './validation.js';

/**
 * 百家姓選擇器：常見前20、筆畫分組、複姓、選用搜尋、其他姓氏補充
 */
export function mountSurnamePicker(container, { surnames, selectedSurname, onSelect }) {
  let activeTab = 'COMMON';
  let searchQuery = '';
  let customDraft = '';
  let customError = '';

  const tabs = [
    { id: 'COMMON', label: '常見姓氏' },
    { id: 'S1_7', label: '1–7 畫' },
    { id: 'S8_10', label: '8–10 畫' },
    { id: 'S11_14', label: '11–14 畫' },
    { id: 'S15_UP', label: '15 畫以上' },
    { id: 'COMPOUND', label: '複姓' },
    { id: 'OTHER', label: '其他姓氏' }
  ];

  function getFiltered() {
    const q = searchQuery.trim();
    if (q) {
      return surnames.filter((s) => s.surname.includes(q));
    }
    switch (activeTab) {
      case 'COMMON':
        return surnames.filter((s) => s.common);
      case 'S1_7':
        return surnames.filter((s) => !s.isCompound && s.strokeCount >= 1 && s.strokeCount <= 7);
      case 'S8_10':
        return surnames.filter((s) => !s.isCompound && s.strokeCount >= 8 && s.strokeCount <= 10);
      case 'S11_14':
        return surnames.filter((s) => !s.isCompound && s.strokeCount >= 11 && s.strokeCount <= 14);
      case 'S15_UP':
        return surnames.filter((s) => !s.isCompound && s.strokeCount >= 15);
      case 'COMPOUND':
        return surnames.filter((s) => s.isCompound);
      default:
        return [];
    }
  }

  function render() {
    container.innerHTML = '';

    // 分類頁籤
    const tabBar = document.createElement('div');
    tabBar.className = 'surname-tabs';
    tabBar.setAttribute('role', 'tablist');
    tabs.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tab-btn ${activeTab === tab.id && !searchQuery ? 'is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeTab === tab.id && !searchQuery));
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        activeTab = tab.id;
        searchQuery = '';
        customError = '';
        render();
      });
      tabBar.appendChild(btn);
    });
    container.appendChild(tabBar);

    // 選用搜尋列（不用鍵盤也能直接點選分類與姓氏）
    if (activeTab !== 'OTHER') {
      const searchBar = document.createElement('div');
      searchBar.className = 'surname-search-bar';
      const input = document.createElement('input');
      input.type = 'search';
      input.className = 'input';
      input.style.minHeight = '42px';
      input.placeholder = '選用搜尋姓氏（不用鍵盤也能直接點選下方按鈕）';
      input.value = searchQuery;
      input.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn-secondary';
      clearBtn.style.minHeight = '42px';
      clearBtn.style.padding = '0 14px';
      clearBtn.textContent = '清除';
      clearBtn.addEventListener('click', () => {
        searchQuery = '';
        input.value = '';
        renderGrid();
      });
      searchBar.appendChild(input);
      searchBar.appendChild(clearBtn);
      container.appendChild(searchBar);

      const grid = document.createElement('div');
      grid.className = 'surname-grid scroll-area';
      grid.id = 'surnameGridInner';
      container.appendChild(grid);
      renderGrid();
      return;
    }

    // 其他姓氏補充輸入
    const otherWrap = document.createElement('div');
    otherWrap.style.display = 'flex';
    otherWrap.style.flexDirection = 'column';
    otherWrap.style.gap = '10px';
    otherWrap.style.paddingTop = '8px';

    const desc = document.createElement('p');
    desc.className = 'form-note';
    desc.textContent = '若百家姓選單中沒有你要找的姓氏，可以在這裡輸入（最多 4 個字）。';
    otherWrap.appendChild(desc);

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.gap = '10px';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'input';
    inp.maxLength = 4;
    inp.placeholder = '例如：端木';
    inp.value = customDraft;
    inp.addEventListener('input', (e) => { customDraft = e.target.value; });

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'btn btn-primary';
    confirmBtn.textContent = '使用此姓氏';
    confirmBtn.addEventListener('click', () => {
      const res = validateCustomSurname(inp.value);
      if (!res.valid) {
        customError = res.message;
        render();
        return;
      }
      customError = '';
      selectedSurname = res.value;
      onSelect(res.value);
      render();
    });

    row.appendChild(inp);
    row.appendChild(confirmBtn);
    otherWrap.appendChild(row);

    const err = document.createElement('div');
    err.className = 'form-error';
    err.textContent = customError;
    otherWrap.appendChild(err);
    container.appendChild(otherWrap);
  }

  function renderGrid() {
    const grid = container.querySelector('#surnameGridInner');
    if (!grid) return;
    grid.innerHTML = '';
    const items = getFiltered();

    if (items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'form-note';
      empty.style.gridColumn = '1 / -1';
      empty.style.padding = '12px';
      empty.textContent = '找不到符合的姓氏，可切換到「其他姓氏」手動補充。';
      grid.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `surname-btn ${selectedSurname === item.surname ? 'is-selected' : ''}`;
      if (item.isCompound) btn.style.fontSize = '1.02rem';
      btn.setAttribute('aria-pressed', String(selectedSurname === item.surname));

      const main = document.createElement('span');
      main.textContent = item.surname;
      btn.appendChild(main);

      if (item.variantOf) {
        const sub = document.createElement('small');
        sub.textContent = `異:${item.variantOf}`;
        btn.appendChild(sub);
      }

      btn.addEventListener('click', () => {
        selectedSurname = item.surname;
        onSelect(item.surname);
        grid.querySelectorAll('.surname-btn').forEach((b) => {
          b.classList.remove('is-selected');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
      });
      grid.appendChild(btn);
    });
  }

  render();

  return {
    setSelected(surname) {
      selectedSurname = surname;
      renderGrid();
    }
  };
}

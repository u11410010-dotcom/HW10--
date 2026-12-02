(() => {
  'use strict';

  const STORAGE_KEY = 'offTheMapLectureNotes_v1';

  // ---------- 1. Reading Progress & Active Chapter ----------
  const progressFill = document.getElementById('progressFill');
  const sections = ['trajectory', 'positioning', 'navigation', 'traces', 'reflection']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const railItems = document.querySelectorAll('.rail-item');
  const topNavLinks = document.querySelectorAll('.top-nav__link');

  function updateScrollUI() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    if (progressFill) progressFill.style.width = `${pct}%`;

    const scrollAnchor = window.scrollY + window.innerHeight * 0.35;
    let activeId = sections[0]?.id || 'trajectory';
    for (const sec of sections) {
      if (sec.offsetParent !== null && sec.offsetTop <= scrollAnchor) {
        activeId = sec.id;
      }
    }

    railItems.forEach((item) => {
      item.classList.toggle('is-active', item.dataset.section === activeId);
    });
    topNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI);

  // ---------- 2. View Mode Toggle ----------
  const viewModeBtn = document.getElementById('viewModeBtn');
  const viewModeLabel = document.getElementById('viewModeLabel');
  let reflectionOnly = false;

  if (viewModeBtn && viewModeLabel) {
    viewModeBtn.addEventListener('click', () => {
      reflectionOnly = !reflectionOnly;
      document.body.classList.toggle('mode-reflection-only', reflectionOnly);
      viewModeLabel.textContent = reflectionOnly ? '僅看聽講心得' : '完整紀實＋心得';
      updateScrollUI();
    });
  }

  // ---------- 3. Pipeline Switcher (Slides 7-8) ----------
  const pipelineBtns = document.querySelectorAll('[data-pipeline]');
  const pipelineAcademic = document.getElementById('pipelineAcademic');
  const pipelineCommercial = document.getElementById('pipelineCommercial');

  pipelineBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pipeline;
      pipelineBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      pipelineAcademic?.classList.toggle('is-hidden', target !== 'academic');
      pipelineCommercial?.classList.toggle('is-hidden', target !== 'commercial');
    });
  });

  // ---------- 4. Routine Poll (Slide 9) ----------
  const routineInsights = {
    req: {
      badge: '最容易產生認知落差的環節',
      title: '接需求（把模糊問題翻譯成資料規格）',
      desc: '商業端常問「能不能省成本、明天能不能用」，但不會直接告訴你要哪張資料表。把業務語言轉譯成可驗證的指標，是資料人最核心的軟實力。'
    },
    clean: {
      badge: '最常卡關的 80% 時間',
      title: '洗資料（資料前處理與品質確認）',
      desc: '真實世界的空間與行為資料充滿缺漏、格式不一、座標漂移與髒資料。這也是為什麼「接需求」與「洗資料」往往比單純寫演算法更考驗對真實世界的理解。'
    },
    sched: {
      badge: '穩定交付的隱形工程',
      title: '看排程（自動化管線與維運監控）',
      desc: '模型在筆電跑通只算完成一半，上線後每天半夜定時更新、資料沒進來或格式變了怎麼告警，決定了產品能不能長期存活。'
    },
    code: {
      badge: 'AI 最快介入加速的環節',
      title: '寫程式（實作邏輯與工具串接）',
      desc: '有了大型語言模型輔助，語法與樣板程式碼大幅加速；但正因如此，工程師更要花心力在定義架構與檢查產出是否合理。'
    },
    chart: {
      badge: '地科人的視覺化直覺',
      title: '畫圖表（驗證假說與溝通決策）',
      desc: '把數據畫在時間軸或地圖上，往往一眼就能抓出 API 回傳異常或空間群聚錯誤。視覺化不只是做簡報，更是最強的除錯工具。'
    }
  };

  const routinePills = document.querySelectorAll('#routinePills .routine-pill');
  const routineDetail = document.getElementById('routineDetail');

  routinePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      routinePills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const info = routineInsights[pill.dataset.routine];
      if (info && routineDetail) {
        routineDetail.innerHTML = `
          <span class="routine-detail__badge">${info.badge}</span>
          <h4>${info.title}</h4>
          <p>${info.desc}</p>
        `;
      }
    });
  });

  // ---------- 5. Course Map Overlay Toggle (Slides 10-11) ----------
  const toggleOverlayBtn = document.getElementById('toggleOverlayBtn');
  const coursemapWrapper = document.getElementById('coursemapWrapper');

  if (toggleOverlayBtn && coursemapWrapper) {
    toggleOverlayBtn.addEventListener('click', () => {
      const showing = coursemapWrapper.classList.toggle('show-overlay');
      toggleOverlayBtn.textContent = showing ? '回到完整修課清單' : '顯示學科共通點（時間 × 空間）';
    });
  }

  // ---------- 6. Industry Sector Cloud (Slide 13) ----------
  const sectors = [
    { name: '測量', cat: 'geo' },
    { name: '環境', cat: 'geo' },
    { name: '工程顧問', cat: 'geo' },
    { name: '營建', cat: 'geo' },
    { name: '航測', cat: 'geo' },
    { name: '水利', cat: 'geo' },
    { name: '土木', cat: 'geo' },
    { name: '水保', cat: 'geo' },
    { name: '地震', cat: 'geo' },
    { name: '農業', cat: 'geo' },
    { name: '林業', cat: 'geo' },
    { name: '氣象', cat: 'geo' },
    { name: '防災', cat: 'public' },
    { name: '政府部門', cat: 'public' },
    { name: '能源', cat: 'public' },
    { name: '國營事業', cat: 'public' },
    { name: '永續', cat: 'public' },
    { name: '教育', cat: 'public' },
    { name: '交通', cat: 'industry' },
    { name: '運輸', cat: 'industry' },
    { name: '物流', cat: 'industry' },
    { name: '旅遊', cat: 'industry' },
    { name: '行銷', cat: 'industry' },
    { name: 'GIS', cat: 'tech' },
    { name: '資訊', cat: 'tech' },
    { name: 'DAAS', cat: 'tech' },
    { name: 'SAAS', cat: 'tech' },
    { name: 'PAAS', cat: 'tech' },
    { name: '軟體服務', cat: 'tech' },
    { name: 'APP', cat: 'tech' },
    { name: 'WEB', cat: 'tech' }
  ];

  const sectorCloud = document.getElementById('sectorCloud');
  const filterBtns = document.querySelectorAll('#sectorFilters .filter-btn');

  if (sectorCloud) {
    sectors.forEach((item) => {
      const el = document.createElement('span');
      el.className = 'sector-tag';
      el.dataset.cat = item.cat;
      el.textContent = item.name;
      sectorCloud.appendChild(el);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      const tags = sectorCloud?.querySelectorAll('.sector-tag') || [];
      tags.forEach((tag) => {
        if (filter === 'all') {
          tag.classList.remove('is-highlighted', 'is-dimmed');
        } else {
          const match = tag.dataset.cat === filter;
          tag.classList.toggle('is-highlighted', match);
          tag.classList.toggle('is-dimmed', !match);
        }
      });
    });
  });

  // ---------- 7. AI Case Study Reveal (Slide 17) ----------
  const revealCaseBtn = document.getElementById('revealCaseBtn');
  const step3 = document.querySelector('.case-step[data-step="3"]');
  const step4 = document.querySelector('.case-step[data-step="4"]');
  let caseStage = 2;

  if (revealCaseBtn && step3 && step4) {
    revealCaseBtn.addEventListener('click', () => {
      if (caseStage === 2) {
        step3.classList.add('is-revealed');
        caseStage = 3;
        revealCaseBtn.textContent = '繼續追查原因（Step 4）';
      } else if (caseStage === 3) {
        step4.classList.add('is-revealed');
        caseStage = 4;
        revealCaseBtn.textContent = '已揭曉完整案例（點此收合重看）';
      } else {
        step3.classList.remove('is-revealed');
        step4.classList.remove('is-revealed');
        caseStage = 2;
        revealCaseBtn.textContent = '點擊逐步檢查 AI 產出';
      }
    });
  }

  // ---------- 8. AI Amplifier Switch (Slide 18) ----------
  const ampBtns = document.querySelectorAll('[data-amp]');
  const ampFragile = document.getElementById('ampFragile');
  const ampSolid = document.getElementById('ampSolid');

  ampBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.amp;
      ampBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      ampFragile?.classList.toggle('is-visible', mode === 'fragile');
      ampSolid?.classList.toggle('is-visible', mode === 'solid');
    });
  });

  // ---------- 9. Dot Matrix for Before/After AI (Slide 19) ----------
  document.querySelectorAll('.dots').forEach((container) => {
    const classMatch = Array.from(container.classList).find((c) => c.startsWith('dots--') && c !== 'dots--coral');
    const count = classMatch ? parseInt(classMatch.replace('dots--', ''), 10) : 0;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'dot-item';
      frag.appendChild(dot);
    }
    container.appendChild(frag);
  });

  // ---------- 10. Reflection Editor, LocalStorage & Markdown Export ----------
  const listenerInput = document.getElementById('listenerNameInput');
  const reflectionCards = document.querySelectorAll('.reflection-card');
  const checkItems = document.querySelectorAll('#actionChecklist .check-item');
  const toggleEditBtn = document.getElementById('toggleEditBtn');
  const resetReflectionBtn = document.getElementById('resetReflectionBtn');
  const printBtn = document.getElementById('printBtn');
  const exportMdBtn = document.getElementById('exportMdBtn');
  const saveStatus = document.getElementById('saveStatus');

  // Snapshot defaults for reset
  const defaults = {
    listener: listenerInput ? listenerInput.value : '地科與跨領域探索者',
    reflections: {},
    checks: {}
  };

  reflectionCards.forEach((card) => {
    const key = card.dataset.key;
    const p = card.querySelector('.reflection-text');
    if (key && p) defaults.reflections[key] = p.textContent.trim();
  });

  checkItems.forEach((item) => {
    const input = item.querySelector('input[type="checkbox"]');
    const text = item.querySelector('.check-item__text');
    if (input && text) {
      defaults.checks[input.dataset.check] = {
        checked: input.checked,
        text: text.textContent.trim()
      };
    }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);

      if (saved.listener && listenerInput) {
        listenerInput.value = saved.listener;
      }
      if (saved.reflections) {
        reflectionCards.forEach((card) => {
          const key = card.dataset.key;
          const p = card.querySelector('.reflection-text');
          if (key && p && typeof saved.reflections[key] === 'string') {
            p.textContent = saved.reflections[key];
          }
        });
      }
      if (saved.checks) {
        checkItems.forEach((item) => {
          const input = item.querySelector('input[type="checkbox"]');
          const text = item.querySelector('.check-item__text');
          const id = input?.dataset.check;
          if (id && saved.checks[id]) {
            input.checked = Boolean(saved.checks[id].checked);
            if (text && typeof saved.checks[id].text === 'string') {
              text.textContent = saved.checks[id].text;
            }
          }
        });
      }
      if (saveStatus) {
        saveStatus.textContent = '已載入上次儲存在本機的心得內容';
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function saveState() {
    const payload = {
      listener: listenerInput ? listenerInput.value.trim() : defaults.listener,
      reflections: {},
      checks: {}
    };

    reflectionCards.forEach((card) => {
      const key = card.dataset.key;
      const p = card.querySelector('.reflection-text');
      if (key && p) payload.reflections[key] = p.textContent.trim();
    });

    checkItems.forEach((item) => {
      const input = item.querySelector('input[type="checkbox"]');
      const text = item.querySelector('.check-item__text');
      if (input && text) {
        payload.checks[input.dataset.check] = {
          checked: input.checked,
          text: text.textContent.trim()
        };
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (saveStatus) {
        const now = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        saveStatus.textContent = `已自動儲存於本機（${now}）`;
      }
    } catch {
      // Ignore storage errors
    }
  }

  let isEditing = false;

  if (toggleEditBtn) {
    toggleEditBtn.addEventListener('click', () => {
      isEditing = !isEditing;
      document.body.classList.toggle('is-editing', isEditing);
      document.querySelectorAll('.reflection-text, .check-item__text').forEach((el) => {
        el.setAttribute('contenteditable', String(isEditing));
      });
      toggleEditBtn.textContent = isEditing ? '完成編輯並鎖定' : '開啟編輯我的心得';
      if (saveStatus) {
        saveStatus.textContent = isEditing
          ? '編輯模式中：可直接點擊下方心得文字修改，修改將自動儲存'
          : '已鎖定編輯（內容已儲存）';
      }
      if (!isEditing) saveState();
    });
  }

  document.addEventListener('input', (e) => {
    if (
      e.target === listenerInput ||
      e.target.classList?.contains('reflection-text') ||
      e.target.classList?.contains('check-item__text')
    ) {
      saveState();
    }
  });

  checkItems.forEach((item) => {
    const input = item.querySelector('input[type="checkbox"]');
    input?.addEventListener('change', saveState);
  });

  if (resetReflectionBtn) {
    resetReflectionBtn.addEventListener('click', () => {
      if (listenerInput) listenerInput.value = defaults.listener;
      reflectionCards.forEach((card) => {
        const key = card.dataset.key;
        const p = card.querySelector('.reflection-text');
        if (key && p) p.textContent = defaults.reflections[key];
      });
      checkItems.forEach((item) => {
        const input = item.querySelector('input[type="checkbox"]');
        const text = item.querySelector('.check-item__text');
        const id = input?.dataset.check;
        if (id && defaults.checks[id]) {
          input.checked = defaults.checks[id].checked;
          if (text) text.textContent = defaults.checks[id].text;
        }
      });
      localStorage.removeItem(STORAGE_KEY);
      if (saveStatus) saveStatus.textContent = '已還原為預設心得範本';
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  if (exportMdBtn) {
    exportMdBtn.addEventListener('click', () => {
      const listener = listenerInput?.value.trim() || defaults.listener;
      const reflectionLines = Array.from(reflectionCards)
        .map((card) => {
          const title = card.querySelector('h3')?.textContent.trim() || '';
          const tag = card.querySelector('.reflection-card__tag')?.textContent.trim() || '';
          const body = card.querySelector('.reflection-text')?.textContent.trim() || '';
          return `### ${tag}：${title}\n\n${body}`;
        })
        .join('\n\n');

      const checklistLines = Array.from(checkItems)
        .map((item) => {
          const checked = item.querySelector('input')?.checked ? 'x' : ' ';
          const text = item.querySelector('.check-item__text')?.textContent.trim() || '';
          return `- [${checked}] ${text}`;
        })
        .join('\n');

      const mdContent = `# 走一條沒被定義的路 — 演講紀實與聽講心得

- **副標題**：OFF THE MAP — A Geo-Person's Career Survival Notes and Crossover Journey.
- **講者**：王禹翔（中正地環系畢業｜永聯物流開發 資料科學家／專案副理）
- **演講日期**：2026.11.25
- **聽講記錄人**：${listener}
- **講者實驗室**：包浩斯數據實驗室（https://instagram.com/bauhaus.data.lab）

---

## 一、演講重點紀錄

### ① 軌跡：所以這是一條什麼樣的路？
- **三個航點**：學術研究期（中正地環、太遙中心、氣象署地震中心）→ 政府專案期（興創知能）→ 商業應用期（iRent 和雲行動服務、永聯物流開發 ALP）
- **不變底層**：GPS（全球定位）、GIS（地理資訊系統）、RS（遙測）
- **產官學問題差異**：
  - 學術：資料如何取得？數據可信嗎？這個現象怎麼解釋？（講求資料的使用）
  - 政府：這個案子怎麼交付？怎麼驗收？符不符合規範？（期待技術要落地）
  - 商業：這件事能不能省成本？增加營收？明天就能用嗎？（得要能轉化應用）
- **核心金句**：跨領域不是否定過去，而是帶著既有的專業，換個戰場解決問題。

### ② 定位：時不時確認一下手上有什麼？
- **學科共通點**：地科與生科跨領域修課看似分散，但共通核心是「時間 vs 空間」以及「實地觀測 → 資料處理 → 數據分析」。
- **不可取代的定位**：**多維度時空資料專家**——一般工程師擅長按規格寫演算法，但地科人看得懂實體世界的物理規律與真實時空變化。
- **職涯選擇**：只要產業能跟實體世界接軌，都會有位置（測量、環境、防災、氣象、交通、物流、永續、GIS、SaaS 等）。

### ③ 導航：AI 來了，是明燈還是迷霧？
- **角色邊界模糊**：一個人加上足夠的 AI token 與現代工具（Notion、Figma、Gamma、Canva、Claude Code/Codex），就能像一個團隊般推進專案。
- **地址轉經緯度案例**：AI 把地址打 API 沒報錯，但畫在地圖上才發現多間店舖重疊於同一座標。
- **核心原則**：**東西能跑 ≠ 產出合理 ≠ 結果正確**。AI 是放大器，放大的是既有的學科基礎或盲點。

### ④ 留痕：自己就是最好的引路人。
- **對抗資訊焦慮（Infobesity）**：AI 讓點子與內容產出變多變快，但真正稀缺的是消化資訊與判斷合理性的能力。
- **實踐四步驟**：找個議題 → 深度對談 → 動手實作 → 記錄過程。
- **做什麼都好**：一份簡報、一篇文章、一支影片、一首音樂、一個網站。

---

## 二、我的聽講心得

${reflectionLines}

---

## 三、下一步行動清單

${checklistLines}
`;

      const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'off-the-map-演講紀錄與心得.md';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  loadState();
  updateScrollUI();
})();

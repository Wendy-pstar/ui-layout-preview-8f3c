// GroupKeep AX Official Prototype Interactive Controller

let currentRecommendedPlan = {
  sku: 'go_monthly_v2',
  shortName: 'Buddy Go',
  priceLabel: 'NT$990/月'
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Stripe-style Mega-Menu Toggle
  const megaBtn = document.getElementById('mega-trigger');
  const megaMenu = document.getElementById('mega-menu');
  const megaBackdrop = document.getElementById('mega-backdrop');

  function setMega(open) {
    if (!megaBtn || !megaMenu || !megaBackdrop) return;
    megaBtn.setAttribute('aria-expanded', String(open));
    megaMenu.classList.toggle('open', open);
    megaBackdrop.classList.toggle('open', open);
  }

  if (megaBtn) {
    megaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = megaBtn.getAttribute('aria-expanded') === 'true';
      setMega(!isOpen);
    });
  }

  if (megaBackdrop) {
    megaBackdrop.addEventListener('click', () => setMega(false));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMega(false);
      closeTrialModal();
    }
  });

  document.querySelectorAll('#mega-menu a').forEach((link) => {
    link.addEventListener('click', () => setMega(false));
  });

  // Language switcher prototype hint
  document.querySelectorAll('[data-demo-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-demo-lang');
      if (lang !== 'zh-TW') {
        showToast('目前展示繁中原型；正式上線將依官方架構同步輸出 /、/th/、/en/ 三語靜態頁。');
      }
    });
  });

  // 2. Hero Voice Waveform Interactive Play Toggle
  const playBtn = document.getElementById('voice-play-btn');
  const waveEl = document.getElementById('hero-waveform');
  if (playBtn && waveEl) {
    playBtn.addEventListener('click', () => {
      const playing = waveEl.classList.toggle('playing');
      playBtn.innerHTML = playing
        ? '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="2" width="3" height="8" rx="1"/><rect x="7" y="2" width="3" height="8" rx="1"/></svg>'
        : '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 2v8l7-4-7-4z"/></svg>';
      triggerPhonePulse();
    });
  }

  // 3. Hero Floating Command Input Pill Cycle
  const promptBtn = document.getElementById('hero-prompt-btn');
  const promptLabel = document.getElementById('hero-prompt-label');
  const summaryTitle = document.getElementById('phone-sum-title');
  const PROMPTS = [
    { ask: '幫我整理今日待辦...', res: '本週進度摘要（示範 · 3 項）' },
    { ask: '彙整信箱與語音重點...', res: '語音與信箱摘要（示範 · 已歸檔）' },
    { ask: '列出週五前未完事項...', res: '週五驗收待辦（示範 · 3 項）' }
  ];
  let pIdx = 0;

  if (promptBtn && promptLabel) {
    promptBtn.addEventListener('click', () => {
      pIdx = (pIdx + 1) % PROMPTS.length;
      promptLabel.textContent = PROMPTS[pIdx].ask;
      if (summaryTitle) summaryTitle.textContent = PROMPTS[pIdx].res;
      triggerPhonePulse();
    });
  }

  function triggerPhonePulse() {
    const box = document.getElementById('phone-summary-box');
    if (!box) return;
    box.classList.add('pulse');
    setTimeout(() => box.classList.remove('pulse'), 700);
  }

  // 4. Lark-style 6-Char Collapsing Daily Workflow Auto-Timeline
  const tlContainer = document.getElementById('tl-tabs');
  if (tlContainer) {
    const WORKFLOW_STEPS = [
      {
        time: '09:00 AM',
        name: '梳理今日重點',
        desc: '彙整昨日未完待辦、定期提醒與公司信箱，開工第一眼就對齊優先事項。',
        winTitle: '早間重點摘要 · LINE / Telegram（示範）',
        chip: '自動彙整待辦',
        body: `
          <div style="background:rgba(255,255,255,0.09); border-radius:16px; padding:18px;">
            <div style="font-weight:800; font-size:15px; margin-bottom:12px;">今日 3 項優先推進（示意）</div>
            <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.12); font-size:14px;">
              <span>✓ 確認新版報價單並寄出</span>
              <span style="color:#F5D847; font-weight:700;">11:00 前</span>
            </div>
            <div style="margin-top:14px; display:flex; flex-direction:column; gap:9px; opacity:0.55;">
              <div style="height:8px; width:74%; border-radius:99px; background:#fff;"></div>
              <div style="height:8px; width:52%; border-radius:99px; background:#fff;"></div>
            </div>
          </div>
        `,
        foot: '免翻舊對話紀錄，一早自動對齊今日行動'
      },
      {
        time: '11:30 AM',
        name: '語音轉為行動',
        desc: '把長語音自動沉澱為結論與期限，開會或外勤不方便聽也能掌握重點。',
        winTitle: '語音訊息轉譯 · 單則支援 5–30 分鐘（示範）',
        chip: '語音轉出結論',
        body: `
          <div style="background:rgba(255,255,255,0.09); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="background:#F5D847; color:#293129; border-radius:50%; width:24px; height:24px; display:inline-flex; align-items:center; justify-content:center; font-size:11px; font-weight:900;">▶</span>
              <div style="flex:1; height:6px; border-radius:99px; background:#F5D847;"></div>
              <span style="font-family:monospace; font-size:13px;">01:42</span>
            </div>
            <div style="font-weight:700; color:#F5D847; font-size:14px;">已提取後續待辦：週五下午 14:00 現場驗收並更新規格</div>
          </div>
        `,
        foot: 'Go 支援單則 5 分鐘 ／ Plus 15 分鐘 ／ Business 30 分鐘語音訊息'
      },
      {
        time: '03:00 PM',
        name: '多人同步進度',
        desc: '夥伴各自在 LINE 或 Telegram 私下回報一句，自動兜齊團隊進度與分工。',
        winTitle: '多人協作進度彙整（示範）',
        chip: '自動對齊分工',
        body: `
          <div style="background:rgba(255,255,255,0.09); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:10px; font-size:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.12);">
              <span>提案報價單修訂</span>
              <span style="background:#DFE8D9; color:#293129; padding:2px 10px; border-radius:99px; font-size:12px; font-weight:800;">已完成</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span>現場尺寸複核</span>
              <span style="background:#F5D847; color:#293129; padding:2px 10px; border-radius:99px; font-size:12px; font-weight:800;">跟進中</span>
            </div>
          </div>
        `,
        foot: '嚴格保護私聊邊界：成員各自私訊原文不外流，僅同步獲准分享的工作進展'
      },
      {
        time: '11:00 PM',
        name: '夜間沉澱記憶',
        desc: '每晚自動整理當日進度與未完事項（Dream），隔週追問不必從頭交代。',
        winTitle: 'Dream 夜間工作記憶整理（示範）',
        chip: '每晚自動歸檔',
        body: `
          <div style="background:rgba(255,255,255,0.09); border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; justify-content:space-between; font-weight:800; font-size:14px;">
              <span>當日獲授權工作脈絡與信箱重點已整理</span>
              <span style="color:#F5D847;">每晚定時</span>
            </div>
            <div style="height:7px; border-radius:99px; background:rgba(255,255,255,0.2); overflow:hidden;">
              <div style="width:100%; height:100%; background:#F5D847;"></div>
            </div>
            <div style="font-size:13px; color:#DFE8D9;">這不是重新訓練外部模型，僅在授權範圍內幫團隊記住前因後果。</div>
          </div>
        `,
        foot: '隔週或下個月在對話中追問，直接沿用已歸檔脈絡不必從頭交代'
      }
    ];

    let curStep = 0;
    let tlTimer = null;

    function renderWorkflow() {
      tlContainer.innerHTML = WORKFLOW_STEPS.map((s, idx) => {
        const active = idx === curStep;
        return `
          <button type="button" class="tl-tab ${active ? 'active' : ''}" data-step="${idx}">
            <div class="tl-tab-top">
              <span class="tl-tab-name">${s.name}</span>
              <span class="tl-tab-time">${s.time}</span>
            </div>
            ${active ? `<div class="tl-tab-desc">${s.desc}</div>` : ''}
          </button>
        `;
      }).join('');

      tlContainer.querySelectorAll('.tl-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          curStep = Number(btn.getAttribute('data-step'));
          renderWorkflow();
          resetTlTimer();
        });
      });

      const d = WORKFLOW_STEPS[curStep];
      document.getElementById('tl-win-title').textContent = d.winTitle;
      document.getElementById('tl-win-chip').textContent = d.chip;
      document.getElementById('tl-win-body').innerHTML = d.body;
      document.getElementById('tl-win-foot').textContent = d.foot;
    }

    function resetTlTimer() {
      clearInterval(tlTimer);
      tlTimer = setInterval(() => {
        curStep = (curStep + 1) % WORKFLOW_STEPS.length;
        renderWorkflow();
      }, 4200);
    }

    renderWorkflow();
    resetTlTimer();
  }

  // 5. Team-Size Pricing Slider + 3-State Mailbox Selector (0 / 1 / 2-5 mailboxes)
  const slider = document.getElementById('team-slider');
  const bubble = document.getElementById('slider-bubble');
  const mailBtns = document.querySelectorAll('[data-mail-mode]');
  let mailMode = 'none'; // 'none' | 'one' | 'multi'

  function syncModalPlanUI() {
    const badgeEl = document.getElementById('modal-selected-plan');
    const linkEl = document.getElementById('modal-checkout-link');
    if (badgeEl) {
      badgeEl.textContent = `已選方案：${currentRecommendedPlan.shortName}（首月 NT$0 · 第 2 個月起 ${currentRecommendedPlan.priceLabel}）`;
    }
    if (linkEl) {
      linkEl.setAttribute(
        'href',
        `https://groupkeep.ai/console/checkout?sku=${encodeURIComponent(currentRecommendedPlan.sku)}&lang=zh-TW&flow=v7`
      );
    }
  }

  function updatePricing() {
    if (!slider) return;
    const count = Number(slider.value);
    const min = Number(slider.min);
    const max = Number(slider.max);
    const pct = ((count - min) / (max - min)) * 100;

    slider.style.background = `linear-gradient(to right, #F5D847 0%, #F5D847 ${pct}%, #E5E3DA ${pct}%, #E5E3DA 100%)`;
    if (bubble) {
      bubble.textContent = `${count} 人`;
      bubble.style.left = `calc(${pct}% + (${12 - pct * 0.24}px))`;
    }

    const nameEl = document.getElementById('plan-name');
    const priceEl = document.getElementById('plan-price');
    const avgEl = document.getElementById('plan-avg');
    const noteEl = document.getElementById('plan-note');

    if (mailMode === 'multi' || count > 21) {
      currentRecommendedPlan = {
        sku: 'business_monthly_v1',
        shortName: 'Buddy Business',
        priceLabel: 'NT$5,999/月'
      };
      nameEl.textContent = 'Buddy Business（本人＋最多 50 位夥伴 · 最多 5 個工作信箱）';
      priceEl.textContent = 'NT$5,999';
      avgEl.textContent = `平均每人 NT$${Math.round(5999 / count)}（接自備訂閱）`;
      noteEl.textContent = '優惠價（原價 NT$9,999，1 人至 51 人皆可選），連接購買者自備之 ChatGPT 訂閱額度（外部訂閱費另計含首月），含最多 5 個工作信箱與單則 30 分鐘長語音。';
    } else if (mailMode === 'one' || count > 6) {
      currentRecommendedPlan = {
        sku: 'plus_monthly_v2',
        shortName: 'Buddy Plus',
        priceLabel: 'NT$3,490/月'
      };
      nameEl.textContent = 'Buddy Plus（本人＋最多 20 位夥伴 · 含 1 個公司信箱）';
      priceEl.textContent = 'NT$3,490';
      avgEl.textContent = `平均每人 NT$${Math.round(3490 / count)}`;
      noteEl.textContent = '由 GroupKeep 提供高頻團隊額度，包含 1 個員工工作信箱（每日細讀 40 封／寄 15 封、最多 10 組簽名檔）、10 個群組與單則 15 分鐘長語音轉文字。';
    } else {
      currentRecommendedPlan = {
        sku: 'go_monthly_v2',
        shortName: 'Buddy Go',
        priceLabel: 'NT$990/月'
      };
      nameEl.textContent = 'Buddy Go（本人＋最多 5 位夥伴）';
      priceEl.textContent = 'NT$990';
      avgEl.textContent = `平均每人 NT$${Math.round(990 / count)}`;
      noteEl.textContent = '由 GroupKeep 直接提供日常模型額度（免自備外部訂閱），支援單則 5 分鐘語音轉文字、3 個群組與每晚 Dream 自動整理工作記憶。';
    }

    syncModalPlanUI();
  }

  if (mailBtns.length > 0) {
    mailBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mailMode = btn.getAttribute('data-mail-mode') || 'none';
        mailBtns.forEach((b) => b.classList.toggle('active', b === btn));
        updatePricing();
      });
    });
  }

  if (slider) {
    const params = new URLSearchParams(window.location.search);
    const presetPlan = params.get('plan');
    if (presetPlan === 'plus') {
      slider.value = '12';
      mailMode = 'one';
    } else if (presetPlan === 'business') {
      slider.value = '25';
      mailMode = 'multi';
    }
    if (presetPlan) {
      mailBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-mail-mode') === mailMode));
    }

    slider.addEventListener('input', updatePricing);
    updatePricing();
  }

  // 6. Expandable Full Quota Table Shortcut Button
  const openQuotaBtn = document.getElementById('open-quota-btn');
  const quotaDrawer = document.getElementById('quota-drawer');
  if (openQuotaBtn && quotaDrawer) {
    openQuotaBtn.addEventListener('click', () => {
      quotaDrawer.open = true;
      quotaDrawer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});

function showToast(msg) {
  const t = document.getElementById('site-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

function openTrialModal() {
  const m = document.getElementById('trial-modal');
  if (m) m.classList.add('open');
}

function closeTrialModal() {
  const m = document.getElementById('trial-modal');
  if (m) m.classList.remove('open');
}

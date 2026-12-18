(function () {
  'use strict';

  const D = window.MathIslandData;
  const V = window.MathIslandVisuals;
  const STORAGE_KEY = 'starbud-math-island:pep-2026-v2';
  const app = document.getElementById('app');
  const toastRoot = document.getElementById('toast-root');
  const fxRoot = document.getElementById('fx-root');

  const ACCESSORIES = [
    { id: 'scarf', name: '勇气围巾', price: 60, desc: '每次勇敢尝试都暖暖的', emoji: '🧣' },
    { id: 'hat', name: '探险帽', price: 80, desc: '出发去下一座知识岛', emoji: '🧢' },
    { id: 'glasses', name: '智慧眼镜', price: 100, desc: '把题目看得更清楚', emoji: '👓' },
    { id: 'cape', name: '星光披风', price: 120, desc: '把思考变成超能力', emoji: '🦸' }
  ];

  const BUDDIES = [
    { id: 'coral', name: '芽芽狐', trait: '热情 · 爱冒险' },
    { id: 'mint', name: '团团兔', trait: '细心 · 有耐心' },
    { id: 'blue', name: '蓝蓝熊', trait: '沉稳 · 爱思考' }
  ];

  const PRAISE = ['答对啦，思路真清楚！', '太棒了，这一步很稳！', '漂亮！你把题目看懂了。', '星星亮起来了！', '就是这样，继续保持！', '答对啦，你越来越会思考了！'];
  const RETRY_LINES = ['差一点点，再想一想。', '没关系，看看提示再试一次。', '别着急，你可以的。'];

  let toastTimer = null;

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function dateKeyOffset(offset) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return todayKey(date);
  }

  function defaultData() {
    return {
      version: 1,
      onboarded: false,
      name: '',
      buddy: 'coral',
      sound: true,
      dailyGoal: 12,
      coins: 0,
      xp: 0,
      inventory: ['none'],
      equipped: 'none',
      chapters: {},
      mistakes: [],
      activity: {},
      total: { answered: 0, correct: 0, sessions: 0, minutes: 0 },
      createdAt: todayKey()
    };
  }

  function loadData() {
    const base = defaultData();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        ...base,
        ...parsed,
        total: { ...base.total, ...(parsed.total || {}) },
        chapters: parsed.chapters || {},
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        activity: parsed.activity || {},
        inventory: Array.isArray(parsed.inventory) ? parsed.inventory : ['none']
      };
    } catch (error) {
      return base;
    }
  }

  let data = loadData();
  const audioDirector = window.MathIslandAudio.create();
  audioDirector.setEnabled(data.sound);

  function saveData() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      // The game still works in-memory if storage is unavailable.
    }
  }

  const ui = {
    screen: data.onboarded ? 'home' : 'onboarding',
    onboarding: { name: data.name || '', buddy: data.buddy || 'coral' },
    semesterTab: 'A',
    modal: null,
    parentTab: 'overview',
    parentGateInput: '',
    parentGateError: '',
    parentUnlocked: false,
    mission: null,
    result: null,
    fx: null,
    focusSelector: null,
    scrollY: 0,
    lastScreen: null
  };

  // ---------------------------------------------------------------------------
  // Audio & visual effects
  // ---------------------------------------------------------------------------
  function playSound(kind) {
    audioDirector.playSfx(kind);
  }

  function playVoice(key, fallbackText = '') {
    return audioDirector.playVoice(key, fallbackText);
  }

  function playLessonStepVoice(chapterId, stepIndex, fallbackText = '') {
    return audioDirector.playLessonStep(chapterId, stepIndex, fallbackText);
  }

  function playLabVoice(chapterId, kind, fallbackText = '') {
    return audioDirector.playLabVoice(chapterId, kind, fallbackText);
  }

  function playRecapVoice(chapterId, fallbackText = '') {
    return audioDirector.playRecap(chapterId, fallbackText);
  }

  function cleanNarrationSentence(value) {
    return String(value || '').trim().replace(/[。；，\s]+$/g, '');
  }

  function ensureNarrationSentence(value) {
    const text = String(value || '').trim();
    if (!text) return '';
    return /[。！？]$/.test(text) ? text : `${text}。`;
  }

  function joinNarrationParts(parts) {
    return parts
      .map(part => String(part || '').trim())
      .filter(Boolean)
      .map(part => (/[。！？]$/.test(part) ? part : `${part}。`))
      .join('');
  }

  function lessonStepNarration(step) {
    return joinNarrationParts([
      cleanNarrationSentence(step.title),
      cleanNarrationSentence(step.text),
      cleanNarrationSentence(step.note)
    ]);
  }

  function labPromptNarration(lab) {
    return ensureNarrationSentence(lab.prompt);
  }

  function labSuccessNarration(lab) {
    return joinNarrationParts([
      '答对啦！',
      cleanNarrationSentence(lab.explanation),
      cleanNarrationSentence(lab.successText)
    ]);
  }

  function chapterRecapNarration(chapter) {
    return joinNarrationParts([
      `今天在${chapter.title}里，我们带走了这些知识`,
      chapter.lesson.bigIdea,
      ...chapter.lesson.recap
    ]);
  }

  function syncBgm() {
    if (!data.sound) {
      audioDirector.stopMusic();
      return;
    }
    if (ui.screen === 'parent') {
      audioDirector.stopMusic();
      return;
    }
    let track = 'home';
    if (ui.screen === 'mission' && ui.mission) {
      const question = currentQuestion();
      track = question?.chapterId || ui.mission.chapterId || 'home';
    } else if (ui.screen === 'result' && ui.result) {
      track = ui.result.chapterId || (ui.result.mode === 'review' ? 'reviewB' : 'home');
    }
    audioDirector.playMusic(track);
  }

  function showToast(message, tone = 'info') {
    if (!toastRoot) return;
    window.clearTimeout(toastTimer);
    toastRoot.innerHTML = `<div class="toast toast-${tone}" role="status">${V.uiIcon(tone === 'success' ? 'check' : tone === 'warn' ? 'bulb' : 'spark', 19)}<span>${V.esc(message)}</span></div>`;
    toastRoot.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toastRoot.classList.remove('is-visible'), 2600);
  }

  function launchConfetti(count = 36, wide = true) {
    if (!fxRoot) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#FF7E66', '#FFD45C', '#56C8B0', '#6FAFEA', '#A68AF1', '#FF9EB5'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('span');
      piece.className = `confetti ${i % 3 === 0 ? 'confetti-round' : ''}`;
      piece.style.setProperty('--x', `${wide ? Math.random() * 100 : 35 + Math.random() * 30}vw`);
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
      piece.style.setProperty('--delay', `${Math.random() * 0.18}s`);
      piece.style.setProperty('--dur', `${1.45 + Math.random() * 0.9}s`);
      piece.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
      piece.style.background = colors[i % colors.length];
      frag.appendChild(piece);
    }
    fxRoot.appendChild(frag);
    window.setTimeout(() => {
      [...fxRoot.querySelectorAll('.confetti')].forEach(node => {
        if (node.style.getPropertyValue('--dur') && node.animate) {
          // Nodes are removed in bulk below; this branch simply keeps old nodes harmless.
        }
      });
      fxRoot.innerHTML = '';
    }, 2700);
  }

  function speak(text) {
    const ok = audioDirector.speak(text);
    if (!ok) showToast('这个浏览器暂时不能朗读，请让家长读题吧。', 'warn');
    return ok;
  }

  // ---------------------------------------------------------------------------
  // Data helpers
  // ---------------------------------------------------------------------------
  function chapterStats(chapterId) {
    if (!data.chapters[chapterId]) {
      data.chapters[chapterId] = { plays: 0, bestStars: 0, answered: 0, correct: 0, lastPlayed: null };
    }
    return data.chapters[chapterId];
  }

  function todayActivity() {
    const key = todayKey();
    if (!data.activity[key]) data.activity[key] = { answered: 0, correct: 0, minutes: 0 };
    return data.activity[key];
  }

  function levelInfo() {
    return { level: Math.floor(data.xp / 100) + 1, current: data.xp % 100, next: 100 };
  }

  function accuracyOf(correct, answered) {
    return answered > 0 ? Math.round((correct / answered) * 100) : 0;
  }

  function activeDaysThisWeek() {
    return lastSevenDays().filter(day => (data.activity[day.key]?.answered || 0) > 0).length;
  }

  function lastSevenDays() {
    const days = [];
    const weekLabels = ['日', '一', '二', '三', '四', '五', '六'];
    for (let offset = -6; offset <= 0; offset += 1) {
      const date = new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() + offset);
      const key = todayKey(date);
      days.push({
        key,
        label: offset === 0 ? '今天' : `周${weekLabels[date.getDay()]}`,
        short: `${date.getMonth() + 1}/${date.getDate()}`,
        answered: data.activity[key]?.answered || 0,
        correct: data.activity[key]?.correct || 0,
        minutes: data.activity[key]?.minutes || 0
      });
    }
    return days;
  }

  function recommendedChapter(excludeId = null) {
    const unplayed = D.CHAPTERS.filter(ch => ch.id !== excludeId && !(data.chapters[ch.id]?.plays > 0));
    if (unplayed.length) {
      return unplayed.sort((a, b) => {
        if (a.semester !== b.semester) return a.semester === 'A' ? -1 : 1;
        return a.no - b.no;
      })[0];
    }
    const played = D.CHAPTERS.filter(ch => ch.id !== excludeId && (data.chapters[ch.id]?.plays > 0));
    if (!played.length) return D.CHAPTERS[0];
    return played.sort((a, b) => {
      const sa = data.chapters[a.id];
      const sb = data.chapters[b.id];
      const accA = sa.answered ? sa.correct / sa.answered : 1;
      const accB = sb.answered ? sb.correct / sb.answered : 1;
      return accA - accB || sa.bestStars - sb.bestStars || a.no - b.no;
    })[0];
  }

  function weakestPlayedChapter() {
    const played = D.CHAPTERS.filter(ch => (data.chapters[ch.id]?.answered || 0) > 0);
    if (!played.length) return null;
    return played.sort((a, b) => {
      const sa = data.chapters[a.id];
      const sb = data.chapters[b.id];
      return (sa.correct / sa.answered) - (sb.correct / sb.answered) || a.no - b.no;
    })[0];
  }

  function nextChapterAfter(chapterId) {
    const current = D.getChapter(chapterId);
    if (!current) return recommendedChapter(chapterId);
    const sameSemester = D.CHAPTERS.filter(ch => ch.semester === current.semester && ch.no > current.no);
    if (sameSemester.length) return sameSemester[0];
    const other = D.CHAPTERS.find(ch => ch.semester !== current.semester && !(data.chapters[ch.id]?.plays > 0));
    return other || recommendedChapter(chapterId);
  }

  function buddyName() {
    return BUDDIES.find(b => b.id === data.buddy)?.name || '芽芽狐';
  }

  function buddySvg(options = {}) {
    return V.buddySVG({ buddy: data.buddy, accessory: data.equipped, mood: 'smile', ...options });
  }

  // ---------------------------------------------------------------------------
  // Render lifecycle
  // ---------------------------------------------------------------------------
  function render(options = {}) {
    const keepScroll = options.keepScroll ?? false;
    const currentScroll = window.scrollY;
    document.body.dataset.screen = ui.screen;
    document.body.classList.toggle('modal-open', Boolean(ui.modal));
    if (ui.lastScreen && ui.lastScreen !== ui.screen) audioDirector.stopVoice();
    ui.lastScreen = ui.screen;
    syncBgm();
    app.innerHTML = renderScreen();
    window.requestAnimationFrame(() => {
      window.scrollTo(0, keepScroll ? currentScroll : 0);
      if (ui.focusSelector) {
        const target = document.querySelector(ui.focusSelector);
        if (target) target.focus();
        ui.focusSelector = null;
      }
      if (ui.fx === 'confetti') launchConfetti(52, true);
      if (ui.fx === 'small') launchConfetti(18, false);
      ui.fx = null;
    });
  }

  function renderScreen() {
    let content = '';
    if (ui.screen === 'onboarding') content = renderOnboarding();
    else if (ui.screen === 'home') content = renderHome();
    else if (ui.screen === 'mission') content = renderMission();
    else if (ui.screen === 'result') content = renderResult();
    else if (ui.screen === 'parent') content = renderParent();
    return `${content}${renderModal()}`;
  }

  // ---------------------------------------------------------------------------
  // Onboarding
  // ---------------------------------------------------------------------------
  function renderOnboarding() {
    const chosen = ui.onboarding.buddy;
    const name = ui.onboarding.name;
    return `
      <main class="onboarding-page">
        <section class="onboarding-visual">
          <div class="onboarding-brand">${V.brandMark(48)}<div><strong>星芽数学岛</strong><span>二年级数学冒险</span></div></div>
          <div class="onboarding-scene">
            ${V.islandBackdrop()}
            <div class="scene-math math-one">7 × 8</div>
            <div class="scene-math math-two">56 ÷ 8</div>
            <div class="scene-math math-three">1米 = ?厘米</div>
            <div class="scene-buddy buddy-float">${V.buddySVG({ buddy: chosen, mood: 'cheer', accessory: 'none' })}</div>
            <div class="scene-speech">嗨！我是${BUDDIES.find(b => b.id === chosen)?.name}，一起去探险吧！</div>
          </div>
          <div class="onboarding-features">
            <span>${V.uiIcon('map', 18)} ${D.CHAPTERS.length} 座知识岛</span>
            <span>${V.uiIcon('spark', 18)} 会讲解的闯关</span>
            <span>${V.uiIcon('parent', 18)} 家长辅导中心</span>
          </div>
        </section>
        <section class="onboarding-card">
          <div class="eyebrow">欢迎来到星芽数学岛</div>
          <h1>把二年级数学，<br>玩成一场<span>大冒险</span>。</h1>
          <p class="onboarding-lead">算一算、摆一摆、想一想。每闯过一座知识岛，都会点亮一颗属于你的星星。</p>
          <form id="onboarding-form" novalidate>
            <label class="field-label" for="onboarding-name">怎么称呼你？</label>
            <input class="text-field" id="onboarding-name" name="name" type="text" maxlength="8" placeholder="小探险家" value="${V.esc(name)}" autocomplete="off">
            <div class="field-label buddy-label">选一位探险伙伴</div>
            <div class="buddy-picker" role="radiogroup" aria-label="选择探险伙伴">
              ${BUDDIES.map(buddy => `
                <button type="button" class="buddy-choice ${buddy.id === chosen ? 'is-selected' : ''}" data-action="choose-buddy" data-buddy="${buddy.id}" role="radio" aria-checked="${buddy.id === chosen}">
                  <span class="buddy-choice-art">${V.buddySVG({ buddy: buddy.id, mood: buddy.id === chosen ? 'cheer' : 'smile', accessory: 'none' })}</span>
                  <strong>${buddy.name}</strong>
                  <small>${buddy.trait}</small>
                  <span class="radio-dot">${buddy.id === chosen ? V.uiIcon('check', 14) : ''}</span>
                </button>`).join('')}
            </div>
            <button type="submit" class="btn btn-primary btn-xl btn-block">${V.uiIcon('play', 21)} 出发，去数学岛！</button>
          </form>
          <div class="privacy-note">${V.uiIcon('heart', 17)} 不用注册，没有广告，学习记录只保存在这台设备里。</div>
        </section>
      </main>`;
  }

  // ---------------------------------------------------------------------------
  // Shared header / nav / modal
  // ---------------------------------------------------------------------------
  function renderHeader(active = 'map') {
    const nav = [
      { id: 'map', label: '探险地图', icon: 'map', action: 'nav-home' },
      { id: 'warmup', label: '每日热身', icon: 'spark', action: 'start-warmup' },
      { id: 'review', label: '错题小怪兽', icon: 'monster', action: 'start-review', badge: data.mistakes.length },
      { id: 'shop', label: '成长小屋', icon: 'house', action: 'open-shop' }
    ];
    return `
      <header class="app-header">
        <div class="header-inner">
          <button class="brand-button" data-action="nav-home" aria-label="回到星芽数学岛首页">
            ${V.brandMark(40)}
            <span class="brand-copy"><strong>星芽数学岛</strong><small>二年级数学冒险</small></span>
          </button>
          <nav class="desktop-nav" aria-label="主导航">
            ${nav.map(item => `<button class="nav-item ${active === item.id ? 'is-active' : ''}" data-action="${item.action}">${V.uiIcon(item.icon, 19)}<span>${item.label}</span>${item.badge ? `<em>${item.badge}</em>` : ''}</button>`).join('')}
          </nav>
          <div class="header-actions">
            <button class="coin-pill" data-action="open-shop" aria-label="星尘 ${data.coins}，打开成长小屋">
              <span class="coin-icon">${V.uiIcon('coin', 18)}</span><strong>${data.coins}</strong><span>星尘</span>
            </button>
            <button class="icon-button" data-action="toggle-sound" aria-label="${data.sound ? '关闭声音' : '打开声音'}" title="${data.sound ? '关闭声音' : '打开声音'}">${V.uiIcon(data.sound ? 'sound' : 'muted', 21)}</button>
            <button class="btn btn-ghost parent-button" data-action="open-parent">${V.uiIcon('parent', 19)}<span>家长中心</span></button>
          </div>
        </div>
      </header>`;
  }

  function renderMobileNav(active = 'map') {
    const items = [
      { id: 'map', label: '地图', icon: 'map', action: 'nav-home' },
      { id: 'warmup', label: '热身', icon: 'spark', action: 'start-warmup' },
      { id: 'review', label: '错题', icon: 'monster', action: 'start-review', badge: data.mistakes.length },
      { id: 'shop', label: '小屋', icon: 'house', action: 'open-shop' },
      { id: 'parent', label: '家长', icon: 'parent', action: 'open-parent' }
    ];
    return `<nav class="mobile-nav" aria-label="移动端导航">${items.map(item => `<button class="${active === item.id ? 'is-active' : ''}" data-action="${item.action}">${V.uiIcon(item.icon, 20)}<span>${item.label}</span>${item.badge ? `<em>${item.badge}</em>` : ''}</button>`).join('')}</nav>`;
  }

  function renderModal() {
    if (!ui.modal) return '';
    let content = '';
    if (ui.modal === 'shop') content = renderShopModal();
    else if (ui.modal === 'parent-gate') content = renderParentGateModal();
    else if (ui.modal === 'exit') content = renderExitModal();
    else if (ui.modal === 'parent-tip') content = renderParentTipModal();
    else if (ui.modal === 'reset-confirm') content = renderResetModal();
    else if (ui.modal === 'help') content = renderHelpModal();
    return `<div class="modal-backdrop" data-action="backdrop-close"><div class="modal-card ${ui.modal === 'shop' ? 'modal-wide' : ''}" role="dialog" aria-modal="true">${content}</div></div>`;
  }

  function modalCloseButton() {
    return `<button class="icon-button modal-close" data-action="close-modal" aria-label="关闭">${V.uiIcon('close', 21)}</button>`;
  }

  function renderShopModal() {
    const owned = data.inventory || ['none'];
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">成长小屋</span><h2>给${V.esc(buddyName())}换上新装扮</h2></div>
        ${modalCloseButton()}
      </div>
      <div class="shop-top">
        <div class="shop-stage">${buddySvg({ mood: 'cheer', className: 'shop-main-buddy' })}</div>
        <div class="shop-wallet">
          <div class="wallet-label">我的星尘</div>
          <div class="wallet-value">${V.uiIcon('coin', 24)} <strong>${data.coins}</strong></div>
          <p>完成知识岛、热身和错题挑战，就能收集更多星尘。装扮只影响外观，不会影响学习记录。</p>
          <button class="btn btn-soft" data-action="shop-equip" data-item="none" ${data.equipped === 'none' ? 'disabled' : ''}>${data.equipped === 'none' ? '当前是原始造型' : '换回原始造型'}</button>
        </div>
      </div>
      <div class="shop-grid">
        ${ACCESSORIES.map(item => {
          const has = owned.includes(item.id);
          const equipped = data.equipped === item.id;
          return `
            <article class="shop-item ${equipped ? 'is-equipped' : ''}">
              <div class="shop-item-art">${V.buddySVG({ buddy: data.buddy, mood: 'smile', accessory: item.id })}</div>
              <div class="shop-item-copy"><strong>${item.emoji} ${item.name}</strong><small>${item.desc}</small></div>
              ${equipped
                ? `<button class="btn btn-soft btn-sm" disabled>${V.uiIcon('check', 16)} 已穿戴</button>`
                : has
                  ? `<button class="btn btn-primary btn-sm" data-action="shop-equip" data-item="${item.id}">立即穿戴</button>`
                  : `<button class="btn btn-primary btn-sm" data-action="shop-buy" data-item="${item.id}" ${data.coins < item.price ? 'disabled' : ''}>${V.uiIcon('coin', 15)} ${item.price} 星尘</button>`}
            </article>`;
        }).join('')}
      </div>
      <div class="modal-footnote">${V.uiIcon('heart', 16)} 不花真实钱，不设倒计时，所有奖励都来自认真思考。</div>`;
  }

  function renderParentGateModal() {
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">家长验证</span><h2>请家长来开门</h2></div>
        ${modalCloseButton()}
      </div>
      <div class="gate-art">${buddySvg({ mood: 'calm', className: 'gate-buddy' })}</div>
      <p class="modal-lead">这里保存着孩子的学习报告、薄弱点和辅导建议。请家长回答一道小问题后进入。</p>
      <form id="parent-gate-form" class="gate-form" novalidate>
        <label for="parent-gate-input">家长验证：14 × 6 = ?</label>
        <input id="parent-gate-input" class="text-field gate-input" inputmode="numeric" autocomplete="off" placeholder="输入答案" value="${V.esc(ui.parentGateInput)}" aria-describedby="gate-error">
        <div id="gate-error" class="gate-error ${ui.parentGateError ? 'is-visible' : ''}">${ui.parentGateError ? V.uiIcon('bulb', 16) + V.esc(ui.parentGateError) : ''}</div>
        <button type="submit" class="btn btn-primary btn-block">进入家长中心 ${V.uiIcon('arrow', 18)}</button>
      </form>
      <div class="modal-footnote">这是一道方便家长进入的小门，不是账号密码。</div>`;
  }

  function renderExitModal() {
    const m = ui.mission;
    const answered = m ? m.outcomes.filter(value => value !== null).length : 0;
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">暂停一下</span><h2>要先离开这次探险吗？</h2></div>
        ${modalCloseButton()}
      </div>
      <div class="exit-art">${buddySvg({ mood: 'calm', className: 'exit-buddy' })}</div>
      <p class="modal-lead">${answered > 0 ? `这次已经完成 ${answered} 道题。现在离开，本次闯关进度不会记入学习档案。` : '还没开始答题，随时可以回来继续。'}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" data-action="close-modal">继续探险</button>
        <button class="btn btn-ghost" data-action="exit-mission-confirm">返回地图</button>
      </div>`;
  }

  function renderParentTipModal() {
    const chapter = ui.mission ? D.getChapter(ui.mission.questions[ui.mission.index].chapterId) : D.CHAPTERS[0];
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">家长共学锦囊 · ${chapter.title}</span><h2>${chapter.subject}</h2></div>
        ${modalCloseButton()}
      </div>
      <div class="tip-modal-body">
        <div class="tip-block tip-intro"><span>知识点怎么讲</span><p>${chapter.parentIntro}</p></div>
        <div class="tip-block tip-action"><span>陪孩子动手做</span><p>${chapter.parentTip}</p></div>
        <div class="tip-block tip-warn"><span>易错点提醒</span><p>${chapter.misconception}</p></div>
        <div class="tip-dialogue"><strong>可以这样问：</strong>“你先说说，题目里已经知道了什么？你准备先算哪一步？”</div>
      </div>
      <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">收好锦囊，继续陪玩</button></div>`;
  }

  function renderResetModal() {
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">清除记录</span><h2>确定要重新开始吗？</h2></div>
        ${modalCloseButton()}
      </div>
      <p class="modal-lead">会清空${V.esc(data.name || '孩子')}的闯关进度、错题、星尘和装扮，但会保留称呼和探险伙伴。此操作不能撤销。</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-action="close-modal">先保留记录</button>
        <button class="btn btn-danger" data-action="reset-confirm">${V.uiIcon('trash', 17)} 确定清空</button>
      </div>`;
  }

  function renderHelpModal() {
    return `
      <div class="modal-heading">
        <div><span class="eyebrow">怎么玩</span><h2>给家长和孩子的小说明</h2></div>
        ${modalCloseButton()}
      </div>
      <div class="help-grid">
        <div><strong>1. 先读题，再动手</strong><p>每道题都有“听题”和“请芽芽提示”，答错不会扣星尘，会先给提示，再看步骤。</p></div>
        <div><strong>2. 星星看第一次思考</strong><p>不设倒计时。一次答对的比例越高，获得的知识星越多；完成就至少有一颗星。</p></div>
        <div><strong>3. 错题会住进小怪兽</strong><p>答错的题会被收进“错题小怪兽”，下次答对就能把它变小。</p></div>
        <div><strong>4. 家长只做三件事</strong><p>听孩子说思路、请孩子摆一摆、把题目改一个数字再试一次。</p></div>
      </div>
      <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">知道了</button></div>`;
  }

  // ---------------------------------------------------------------------------
  // Home
  // ---------------------------------------------------------------------------
  function renderHome() {
    const today = todayActivity();
    const goal = data.dailyGoal;
    const progress = Math.min(100, Math.round((today.answered / goal) * 100));
    const recommended = recommendedChapter();
    const explored = D.CHAPTERS.filter(ch => (data.chapters[ch.id]?.plays || 0) > 0).length;
    const chapterList = D.CHAPTERS.filter(ch => ch.semester === ui.semesterTab);
    const level = levelInfo();
    const speech = today.answered >= goal
      ? '今天的小目标已经完成啦，想再探索一座岛吗？'
      : today.answered > 0
        ? `今天已经完成 ${today.answered} 道题，再往前走一点吧！`
        : explored === 0
          ? `欢迎来到数学岛，${data.name}！今天想从哪座岛开始？`
          : `欢迎回来，${data.name}！今天想去哪座知识岛？`;

    return `
      ${renderHeader('map')}
      <main class="home-page">
        <section class="hero-card">
          <div class="hero-copy">
            <div class="hero-kicker">${V.uiIcon('spark', 18)} 今日探险任务</div>
            <h1>把数学变成<br><span>看得见的超能力。</span></h1>
            <p class="hero-lead">和${buddyName()}一起探索 ${D.CHAPTERS.length} 座知识岛：先看懂场景里的知识，再做互动小实验，最后挑战 7 道渐进题。</p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-xl" data-action="continue-adventure">
                ${V.uiIcon('play', 21)}
                <span><small>${explored === 0 ? '从第一站出发' : '推荐下一站'}</small><strong>${recommended.title} · ${recommended.short}</strong></span>
              </button>
              <button class="btn btn-cream btn-lg" data-action="start-warmup">${V.uiIcon('spark', 19)} 先热热身</button>
            </div>
            <div class="hero-stats">
              <div><strong>${explored}<span>/${D.CHAPTERS.length}</span></strong><small>已点亮知识岛</small></div>
              <div><strong>${today.answered}<span>/${goal}</span></strong><small>今日已完成题数</small></div>
              <div><strong>${activeDaysThisWeek()}<span>天</span></strong><small>本周探索足迹</small></div>
            </div>
          </div>
          <div class="hero-art">
            ${V.islandBackdrop()}
            <div class="hero-buddy buddy-float">${buddySvg({ mood: today.answered >= goal ? 'cheer' : 'smile', className: 'hero-buddy-svg' })}</div>
            <div class="hero-speech">${V.esc(speech)}</div>
            <div class="float-badge badge-level"><span>伙伴等级</span><strong>Lv.${level.level}</strong></div>
            <div class="float-badge badge-coins">${V.uiIcon('coin', 17)}<strong>${data.coins}</strong><span>星尘</span></div>
          </div>
        </section>

        <section class="quick-grid" aria-label="快捷玩法">
          <article class="quick-card quick-warmup">
            <div class="quick-icon">${V.uiIcon('spark', 25)}</div>
            <div class="quick-copy"><span class="quick-tag">每天 3 分钟</span><h2>每日热身</h2><p>8 道混合小题，唤醒今天的数学脑袋。</p></div>
            <div class="quick-progress">
              <div class="ring" style="--progress:${progress * 3.6}deg"><span>${progress}%</span></div>
              <small>今日 ${today.answered}/${goal} 题</small>
            </div>
            <button class="quick-hit" data-action="start-warmup" aria-label="开始每日热身"></button>
          </article>
          <article class="quick-card quick-review">
            <div class="quick-icon">${V.uiIcon('monster', 26)}</div>
            <div class="quick-copy"><span class="quick-tag">${data.mistakes.length ? `有 ${data.mistakes.length} 只等你收服` : '今天正在打盹'}</span><h2>错题小怪兽</h2><p>${data.mistakes.length ? '回到卡住的地方，把“不会”喂成“会”。' : '答错的题会住进这里，随时回来再挑战。'}</p></div>
            <div class="quick-mini-stat"><strong>${data.mistakes.length}</strong><span>待复习</span></div>
            <button class="quick-hit" data-action="start-review" aria-label="挑战错题小怪兽"></button>
          </article>
          <article class="quick-card quick-practice">
            <div class="quick-icon">${V.uiIcon('target', 25)}</div>
            <div class="quick-copy"><span class="quick-tag">不限时 · 不紧张</span><h2>口算碰碰车</h2><p>10 道加减乘除小题，练速度更练准确。</p></div>
            <div class="quick-mini-stat"><strong>10</strong><span>道小题</span></div>
            <button class="quick-hit" data-action="start-practice" aria-label="开始口算碰碰车"></button>
          </article>
        </section>

        <section class="map-section" id="map">
          <div class="section-heading">
            <div>
              <span class="eyebrow">知识星球地图</span>
              <h2>挑一座岛，开始今天的冒险</h2>
              <p>没有锁住的关卡，想先探索哪一座都可以。星星记录的是掌握，不是速度。</p>
            </div>
            <div class="semester-tabs" role="tablist" aria-label="选择学期">
              <button role="tab" aria-selected="${ui.semesterTab === 'A'}" class="${ui.semesterTab === 'A' ? 'is-active' : ''}" data-action="semester-tab" data-semester="A">上册 · ${D.CHAPTERS.filter(ch => ch.semester === 'A').length} 岛</button>
              <button role="tab" aria-selected="${ui.semesterTab === 'B'}" class="${ui.semesterTab === 'B' ? 'is-active' : ''}" data-action="semester-tab" data-semester="B">下册 · ${D.CHAPTERS.filter(ch => ch.semester === 'B').length} 岛</button>
            </div>
          </div>
          <div class="chapter-grid">
            ${chapterList.map(ch => renderChapterCard(ch, recommended.id)).join('')}
          </div>
        </section>

        <section class="home-parent-strip">
          <div class="strip-buddy">${buddySvg({ mood: 'calm', className: 'strip-buddy-svg' })}</div>
          <div class="strip-copy">
            <span class="eyebrow">今晚和家长聊一句</span>
            <h2>“${recommended.title}”可以这样聊</h2>
            <p>${recommended.parentTip}</p>
          </div>
          <button class="btn btn-primary" data-action="open-parent">${V.uiIcon('parent', 18)} 打开家长锦囊</button>
        </section>

        <footer class="site-footer">
          <span>${V.brandMark(28)} 星芽数学岛 · 为二年级孩子与家长设计</span>
          <div><button data-action="open-help">玩法说明</button><button data-action="open-parent">家长中心</button></div>
        </footer>
      </main>
      ${renderMobileNav('map')}`;
  }

  function renderChapterCard(ch, recommendedId) {
    const stats = data.chapters[ch.id] || { plays: 0, bestStars: 0, answered: 0, correct: 0 };
    const acc = accuracyOf(stats.correct, stats.answered);
    const isRecommended = ch.id === recommendedId;
    return `
      <article class="chapter-card ${stats.plays ? 'is-played' : ''} ${isRecommended ? 'is-recommended' : ''}" style="--ch-color:${ch.color};--ch-soft:${ch.soft};--ch-accent:${ch.accent}">
        <button class="chapter-hit" data-action="start-chapter" data-chapter="${ch.id}" aria-label="${isRecommended ? '推荐：' : ''}进入${ch.title}，学习${ch.subject}"></button>
        <div class="chapter-top">
          <span class="chapter-no">${ch.semester === 'A' ? '上册' : '下册'} · 第 ${ch.no} 单元</span>
          ${isRecommended ? '<span class="chapter-badge">推荐下一站</span>' : `<span class="chapter-stars" aria-label="已获得 ${stats.bestStars} 颗星">${[1, 2, 3].map(n => V.starIcon(n <= stats.bestStars, 17)).join('')}</span>`}
        </div>
        <div class="chapter-art">${V.sceneArtwork(ch.id)}</div>
        <div class="chapter-copy">
          <h3>${ch.title}</h3>
          <p class="chapter-subject">${ch.subject}</p>
          <div class="skill-chips">${ch.skills.slice(0, 2).map(skill => `<span>${skill}</span>`).join('')}</div>
        </div>
        <div class="chapter-bottom">
          ${stats.plays
            ? `<div class="chapter-mastery"><span>一次答对率 ${acc}%</span><div class="mini-bar"><i style="width:${acc}%"></i></div></div><span class="chapter-go">再挑战 ${V.uiIcon('arrow', 17)}</span>`
            : `<span class="chapter-wait">${ch.tagline}</span><span class="chapter-go">开始探索 ${V.uiIcon('arrow', 17)}</span>`}
        </div>
      </article>`;
  }

  // ---------------------------------------------------------------------------
  // Mission flow
  // ---------------------------------------------------------------------------
  function startChapter(chapterId, returnTo = 'home') {
    const chapter = D.getChapter(chapterId);
    startMission({
      mode: 'chapter',
      chapterId,
      title: chapter.title,
      subtitle: chapter.subject,
      questions: D.generateChapterMission(chapterId, 7),
      returnTo
    });
  }

  function startWarmup() {
    startMission({
      mode: 'warmup',
      chapterId: null,
      title: '每日热身',
      subtitle: '8 道混合小题',
      questions: D.generateMixedMission(8, D.CHAPTERS.map(ch => ch.id), [1, 2, 3]),
      returnTo: 'home'
    });
  }

  function startPractice() {
    startMission({
      mode: 'practice',
      chapterId: null,
      title: '口算碰碰车',
      subtitle: '10 道口算小题 · 不限时',
      questions: D.generateMixedMission(10, ['mult16', 'div16', 'mult79', 'remainder', 'placevalue', 'addsubBig'], [1, 2, 3]),
      returnTo: 'home'
    });
  }

  function startReview() {
    if (!data.mistakes.length) {
      showToast('错题小怪兽正在睡觉，先去探险吧！', 'info');
      return;
    }
    const stored = [...data.mistakes]
      .sort((a, b) => (b.lastWrong || 0) - (a.lastWrong || 0))
      .slice(0, 6)
      .map(item => ({ ...item.question, isReview: true }));
    const questions = [...stored];
    if (questions.length < 6) {
      const fallbackChapters = [...new Set(questions.map(q => q.chapterId))];
      const source = fallbackChapters.length ? fallbackChapters : D.CHAPTERS.slice(0, 3).map(ch => ch.id);
      let guard = 0;
      while (questions.length < 6 && guard < 60) {
        guard += 1;
        const candidate = D.generateOne(D.pick(source), [1, 2]);
        if (!questions.some(q => q.prompt === candidate.prompt && q.chapterId === candidate.chapterId)) {
          questions.push(candidate);
        }
      }
      while (questions.length < 6) questions.push(D.generateOne(D.pick(source), [1, 2]));
    }
    startMission({
      mode: 'review',
      chapterId: null,
      title: '错题小怪兽',
      subtitle: '把卡住的地方再走一遍',
      questions,
      returnTo: 'home'
    });
  }

  function startMission(config) {
    const questions = config.questions;
    ui.mission = {
      mode: config.mode,
      chapterId: config.chapterId || null,
      title: config.title,
      subtitle: config.subtitle || '',
      returnTo: config.returnTo || 'home',
      questions,
      index: 0,
      phase: 'answering',
      attempts: 0,
      inputValue: '',
      selected: null,
      multiSelected: [],
      orderSelected: [],
      hintShown: false,
      outcomes: new Array(questions.length).fill(null),
      resolvedCount: 0,
      startedAt: Date.now(),
      praise: PRAISE[0],
      stage: config.mode === 'chapter' ? 'lesson' : 'practice',
      lessonIndex: 0,
      labDone: config.mode !== 'chapter',
      labSolved: false,
      labFeedback: ''
    };
    ui.screen = 'mission';
    ui.modal = null;
    ui.result = null;
    const missionStamp = ui.mission.startedAt;
    const introKey = config.mode === 'chapter' ? `intro-${config.chapterId}` : `intro-${config.mode}`;
    playSound('pop');
    render();
    window.setTimeout(() => {
      if (ui.mission && ui.mission.startedAt === missionStamp && (ui.mission.stage === 'lesson' || config.mode !== 'chapter')) {
        playVoice(introKey);
      }
    }, 520);
  }

  function currentQuestion() {
    const m = ui.mission;
    return m ? m.questions[m.index] : null;
  }

  function renderLesson(m) {
    const chapter = D.getChapter(m.chapterId);
    const lesson = chapter.lesson;
    const step = lesson.steps[m.lessonIndex];
    const total = lesson.steps.length;
    const isLast = m.lessonIndex === total - 1;
    const dots = lesson.steps.map((_, index) => `<span class="lesson-dot ${index === m.lessonIndex ? 'is-current' : index < m.lessonIndex ? 'is-done' : ''}"></span>`).join('');
    return `
      <main class="mission-page lesson-page" style="--theme:${chapter.color};--theme-soft:${chapter.soft};--theme-accent:${chapter.accent}">
        <div class="mission-scene-watermark" aria-hidden="true">${V.chapterScene(chapter.id)}</div>
        <div class="mission-topbar">
          <button class="icon-button mission-exit" data-action="mission-exit" aria-label="暂停并退出">${V.uiIcon('close', 22)}</button>
          <div class="mission-title">
            <span class="mission-kicker">${chapter.semester === 'A' ? '二上' : '二下'}第 ${chapter.no} 单元 · 先学后练</span>
            <strong>${chapter.title}</strong>
          </div>
          <div class="mission-top-actions">
            <span class="mission-count">知识探索 ${m.lessonIndex + 1}/${total}</span>
            <button class="icon-button" data-action="toggle-sound" aria-label="${data.sound ? '关闭声音' : '打开声音'}">${V.uiIcon(data.sound ? 'sound' : 'muted', 20)}</button>
          </div>
        </div>
        <div class="lesson-progress" aria-label="知识讲解进度">${dots}</div>
        <section class="lesson-shell">
          <div class="lesson-hero">
            <div class="lesson-hero-art">${V.sceneArtwork(chapter.id, { eager: true })}</div>
            <div class="lesson-hero-copy">
              <span class="eyebrow">本岛核心知识</span>
              <h1>${V.esc(lesson.bigIdea)}</h1>
              <div class="lesson-hero-tags">${chapter.skills.map(skill => `<span>${V.esc(skill)}</span>`).join('')}</div>
              <p>${V.uiIcon('spark', 17)} 先看懂、会表达，再闯 7 道渐进题；中途还有一个不计分的互动小实验。</p>
            </div>
          </div>
          <article class="lesson-step-card">
            <div class="lesson-step-head">
              <div><span class="eyebrow">知识讲解 ${m.lessonIndex + 1} / ${total}</span><h2>${V.esc(step.title)}</h2></div>
              <button class="read-button" data-action="read-lesson-step">${V.uiIcon('sound', 17)} 听这一步</button>
            </div>
            <div class="lesson-step-body">
              <div class="lesson-step-text">
                <p>${V.esc(step.text)}</p>
                <div class="lesson-note">${V.uiIcon('bulb', 19)}<span>${V.esc(step.note)}</span></div>
              </div>
              <div class="lesson-step-visual">${step.visual}</div>
            </div>
          </article>
          <div class="lesson-links-card">
            <span class="eyebrow">关联知识</span>
            <div class="lesson-link-list">${lesson.links.map(link => `<span>${V.uiIcon('spark', 16)} ${V.esc(link)}</span>`).join('')}</div>
          </div>
          <div class="lesson-actions">
            <button class="lesson-skip" data-action="lesson-skip">跳过讲解，直接挑战</button>
            <div class="lesson-nav-buttons">
              <button class="btn btn-ghost" data-action="lesson-prev" ${m.lessonIndex === 0 ? 'disabled' : ''}>${V.uiIcon('back', 17)} 上一步</button>
              <button class="btn btn-primary" data-action="lesson-next">${isLast ? '开始闯关' : '下一步'} ${V.uiIcon('arrow', 18)}</button>
            </div>
          </div>
        </section>
      </main>`;
  }

  function renderLab(m) {
    const chapter = D.getChapter(m.chapterId);
    const lab = chapter.lesson.lab;
    return `
      <main class="mission-page lesson-page lab-page" style="--theme:${chapter.color};--theme-soft:${chapter.soft};--theme-accent:${chapter.accent}">
        <div class="mission-scene-watermark" aria-hidden="true">${V.chapterScene(chapter.id)}</div>
        <div class="mission-topbar">
          <button class="icon-button mission-exit" data-action="mission-exit" aria-label="暂停并退出">${V.uiIcon('close', 22)}</button>
          <div class="mission-title">
            <span class="mission-kicker">${chapter.title} · 互动探索</span>
            <strong>动手试一试</strong>
          </div>
          <div class="mission-top-actions">
            <span class="mission-count">不计分</span>
            <button class="icon-button" data-action="toggle-sound" aria-label="${data.sound ? '关闭声音' : '打开声音'}">${V.uiIcon(data.sound ? 'sound' : 'muted', 20)}</button>
          </div>
        </div>
        <section class="lab-shell">
          <div class="lab-head">
            <div class="lab-head-row">
              <div class="lab-head-copy">
                <span class="eyebrow">${V.uiIcon('spark', 16)} 知识实验 · 不计分</span>
                <h1>${V.esc(lab.title)}</h1>
                <p>${V.esc(lab.prompt)}</p>
              </div>
              <button class="read-button" data-action="read-lab-prompt" aria-label="听小芽老师读实验要求">${V.uiIcon('sound', 17)} 听实验要求</button>
            </div>
          </div>
          <div class="lab-visual">${lab.visual}</div>
          ${m.labSolved ? `
            <div class="lab-success">
              <span class="feedback-check">${V.uiIcon('check', 28)}</span>
              <div><h2>${V.esc(lab.successText)}</h2><p>${V.esc(lab.explanation)}</p></div>
            </div>
            <button class="btn btn-primary btn-lg lab-continue" data-action="lab-continue">带着发现去闯关 ${V.uiIcon('arrow', 19)}</button>
          ` : `
            <div class="lab-options">
              ${lab.options.map((option, index) => `<button class="lab-option" data-action="lab-choose" data-choice="${index}">${V.uiIcon('spark', 18)}<span>${V.esc(option.label)}</span></button>`).join('')}
            </div>
            ${m.labFeedback ? `<div class="inline-feedback inline-retry lab-feedback" role="status"><span class="feedback-mini-icon">${V.uiIcon('bulb', 20)}</span><div><strong>再观察一下</strong><p>${V.esc(m.labFeedback)}</p></div></div>` : ''}
          `}
        </section>
      </main>`;
  }

  function renderKnowledgeLink(chapterId) {
    const links = D.getChapter(chapterId)?.lesson?.links || [];
    if (!links.length) return '';
    return `<div class="knowledge-link-row">${V.uiIcon('spark', 17)}<span><strong>关联知识：</strong>${links.map(V.esc).join(' · ')}</span></div>`;
  }

  function renderMission() {
    const m = ui.mission;
    if (!m) return renderHome();
    if (m.stage === 'lesson') return renderLesson(m);
    if (m.stage === 'lab') return renderLab(m);
    const q = currentQuestion();
    const themeChapter = m.mode === 'chapter' ? D.getChapter(m.chapterId) : D.getChapter(q.chapterId);
    const isFeedback = m.phase === 'correct' || m.phase === 'solution';
    const hintOpen = m.hintShown || m.phase === 'retry';
    const mood = m.phase === 'correct' ? 'cheer' : m.phase === 'retry' || m.phase === 'solution' ? 'think' : 'smile';
    let bubble = '不着急，先读懂题目，再选答案。';
    if (m.phase === 'retry') bubble = q.hint;
    else if (m.phase === 'correct') bubble = m.praise;
    else if (m.phase === 'solution') bubble = '没关系，看懂这一步，就是往前迈了一大步。';
    else if (m.hintShown) bubble = q.hint;
    const progressDots = m.questions.map((_, index) => {
      const outcome = m.outcomes[index];
      const cls = index === m.index ? 'is-current' : outcome === true ? 'is-correct' : outcome === false ? 'is-wrong' : '';
      return `<span class="progress-dot ${cls}" aria-label="第${index + 1}题${outcome === true ? '，答对' : outcome === false ? '，待巩固' : ''}"></span>`;
    }).join('');

    return `
      <main class="mission-page" style="--theme:${themeChapter.color};--theme-soft:${themeChapter.soft};--theme-accent:${themeChapter.accent}">
        <div class="mission-scene-watermark" aria-hidden="true">${V.chapterScene(themeChapter.id)}</div>
        <div class="mission-topbar">
          <button class="icon-button mission-exit" data-action="mission-exit" aria-label="暂停并退出">${V.uiIcon('close', 22)}</button>
          <div class="mission-title">
            <span class="mission-kicker">${m.mode === 'chapter' ? `${themeChapter.semester === 'A' ? '二上' : '二下'}第 ${themeChapter.no} 单元 · ${themeChapter.subject}` : m.subtitle}</span>
            <strong>${V.esc(m.title)}</strong>
          </div>
          <div class="mission-top-actions">
            <span class="mission-count">${m.index + 1} / ${m.questions.length}</span>
            <button class="icon-button" data-action="toggle-sound" aria-label="${data.sound ? '关闭声音' : '打开声音'}">${V.uiIcon(data.sound ? 'sound' : 'muted', 20)}</button>
          </div>
        </div>
        <div class="mission-progress" aria-label="闯关进度">${progressDots}</div>

        <div class="mission-layout">
          <aside class="guide-panel">
            <div class="guide-buddy">${buddySvg({ mood, className: 'guide-buddy-svg' })}</div>
            <div class="guide-bubble">
              <span class="guide-name">${V.esc(buddyName())}</span>
              <p>${V.esc(bubble)}</p>
            </div>
            <div class="guide-actions">
              ${!isFeedback ? `<button class="guide-button ${hintOpen ? 'is-used' : ''}" data-action="mission-hint" ${hintOpen ? 'disabled' : ''}>${V.uiIcon('bulb', 18)}<span>${hintOpen ? '提示已打开' : '请芽芽提示'}</span></button>` : ''}
              <button class="guide-button" data-action="mission-parent-tip">${V.uiIcon('parent', 18)}<span>家长锦囊</span></button>
            </div>
            <div class="guide-note">${V.uiIcon('heart', 16)} 慢慢想，不赶时间</div>
          </aside>

          <section class="question-shell">
            <div class="question-meta">
              <div class="question-tags">
                <span class="tag tag-skill">${V.esc(q.skill)}</span>
                <span class="tag tag-level level-${q.level}">${q.levelName}</span>
              </div>
              <button class="read-button" data-action="read-question" aria-label="朗读题目">${V.uiIcon('sound', 17)} 听题</button>
            </div>

            <h1 class="question-prompt">${V.esc(q.prompt)}</h1>
            ${q.visual ? `<div class="question-visual visual-${q.type}">${q.visual}</div>` : ''}

            ${m.phase === 'retry' ? `
              <div class="inline-feedback inline-retry" role="status">
                <span class="feedback-mini-icon">${V.uiIcon('bulb', 20)}</span>
                <div><strong>${RETRY_LINES[m.index % RETRY_LINES.length]}</strong><p>提示：${V.esc(q.hint)}</p><button class="inline-link-button" data-action="mission-show-solution">直接看分步讲解</button></div>
              </div>` : ''}
            ${m.phase === 'answering' && m.hintShown ? `
              <div class="inline-feedback inline-hint" role="status">
                <span class="feedback-mini-icon">${V.uiIcon('bulb', 20)}</span>
                <div><strong>芽芽的小提示</strong><p>${V.esc(q.hint)}</p></div>
              </div>` : ''}

            ${m.phase === 'answering' || m.phase === 'retry'
              ? renderAnswerArea(q, m)
              : m.phase === 'correct'
                ? renderCorrectFeedback(q, m)
                : renderSolutionFeedback(q, m)}
          </section>
        </div>
      </main>`;
  }

  function renderAnswerArea(q, m) {
    let controls = '';
    let confirmDisabled = true;
    if (q.type === 'input') {
      confirmDisabled = !m.inputValue;
      controls = `
        <div class="input-answer">
          <div class="answer-display" aria-live="polite">
            <span class="display-label">我的答案</span>
            <strong class="${m.inputValue ? '' : 'is-placeholder'}">${m.inputValue ? V.esc(m.inputValue) : '?'}</strong>
            ${q.unit ? `<span class="display-unit">${V.esc(q.unit)}</span>` : ''}
          </div>
          <div class="keypad" aria-label="数字键盘">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key-button" data-action="mission-key" data-key="${n}">${n}</button>`).join('')}
            <button class="key-button key-utility" data-action="mission-key" data-key="clear">清空</button>
            <button class="key-button" data-action="mission-key" data-key="0">0</button>
            <button class="key-button key-utility" data-action="mission-key" data-key="backspace" aria-label="删除一位">⌫</button>
          </div>
        </div>`;
    } else if (q.type === 'choice' || q.type === 'multi') {
      const isMulti = q.type === 'multi';
      const selectedValues = isMulti ? m.multiSelected : (m.selected ? [m.selected] : []);
      confirmDisabled = selectedValues.length === 0;
      const hasVisuals = q.choices.some(choice => choice.html);
      controls = `
        <div class="choice-grid ${hasVisuals ? 'has-visuals' : ''} ${q.bigOptions ? 'is-big-options' : ''}" role="${isMulti ? 'group' : 'radiogroup'}" aria-label="答案选项">
          ${q.choices.map((choice, index) => {
            const selected = selectedValues.includes(choice.id);
            return `
              <button class="choice-button ${selected ? 'is-selected' : ''} ${choice.html ? 'has-art' : ''}" data-action="${isMulti ? 'mission-toggle' : 'mission-select'}" data-choice="${choice.id}" aria-pressed="${selected}" role="${isMulti ? 'checkbox' : 'radio'}" aria-checked="${selected}">
                <span class="choice-index">${isMulti ? `<span class="check-box">${selected ? V.uiIcon('check', 15) : ''}</span>` : `<span class="letter-dot">${String.fromCharCode(65 + index)}</span>`}</span>
                ${choice.html ? `<span class="choice-art">${choice.html}</span>` : ''}
                <span class="choice-label">${V.esc(choice.label)}</span>
              </button>`;
          }).join('')}
        </div>`;
    } else if (q.type === 'order') {
      confirmDisabled = m.orderSelected.length !== q.choices.length;
      const selectedChoices = m.orderSelected.map(id => q.choices.find(choice => choice.id === id));
      const remaining = q.choices.filter(choice => !m.orderSelected.includes(choice.id));
      controls = `
        <div class="order-answer">
          <div class="order-slots" aria-label="已选择的顺序">
            ${q.choices.map((_, index) => {
              const chosen = selectedChoices[index];
              return chosen
                ? `<button class="order-slot is-filled" data-action="order-remove" data-index="${index}" aria-label="移除第${index + 1}项${V.esc(chosen.label)}"><span>${index + 1}</span><strong>${V.esc(chosen.label)}</strong><small>点此撤回</small></button>`
                : `<div class="order-slot"><span>${index + 1}</span><strong>点下方卡片</strong></div>`;
            }).join('')}
          </div>
          <div class="order-pool" aria-label="待排列的卡片">
            ${remaining.map(choice => `<button class="order-card" data-action="order-add" data-choice="${choice.id}">${V.esc(choice.label)}</button>`).join('')}
          </div>
        </div>`;
    }

    return `
      <div class="answer-area answer-${q.type}">
        ${controls}
        <div class="answer-submit-row">
          ${q.type === 'multi' ? `<span class="answer-tip">${V.uiIcon('spark', 16)} 可以选多个，选好后确认</span>` : q.type === 'order' ? `<span class="answer-tip">${V.uiIcon('spark', 16)} 按顺序点卡片，点已选的可以撤回</span>` : `<span class="answer-tip">${V.uiIcon('spark', 16)} 想清楚再确认，不赶时间</span>`}
          <button class="btn btn-primary btn-submit" data-action="mission-submit" ${confirmDisabled ? 'disabled' : ''}>确认答案 ${V.uiIcon('arrow', 18)}</button>
        </div>
      </div>`;
  }

  function renderCorrectFeedback(q, m) {
    return `
      <div class="feedback-panel feedback-correct">
        <div class="feedback-heading">
          <span class="feedback-check">${V.uiIcon('check', 31)}</span>
          <div><span class="eyebrow">答对啦</span><h2>${V.esc(m.praise)}</h2></div>
        </div>
        <div class="answer-reveal"><span>正确答案</span><strong>${V.esc(q.answerText)}</strong></div>
        <div class="explain-card">
          <div class="explain-title">${V.uiIcon('bulb', 19)} 小芽老师讲一讲</div>
          <p>${V.esc(q.explanation)}</p>
        </div>
        ${renderKnowledgeLink(q.chapterId)}
        <div class="coach-note">${V.uiIcon('parent', 17)} <span><strong>讲给家长听：</strong>“我是这样想的……”把上面的思路用自己的话说一遍。</span></div>
        <button class="btn btn-primary btn-lg btn-feedback-next" data-action="mission-next">${m.index === m.questions.length - 1 ? '看看今天的收获' : '继续下一题'} ${V.uiIcon('arrow', 19)}</button>
      </div>`;
  }

  function renderSolutionFeedback(q, m) {
    return `
      <div class="feedback-panel feedback-solution">
        <div class="feedback-heading">
          <span class="feedback-check solution-check">${V.uiIcon('bulb', 28)}</span>
          <div><span class="eyebrow">一起看懂这一步</span><h2>卡住的地方，正好是进步的开始</h2></div>
        </div>
        <div class="answer-reveal"><span>正确答案</span><strong>${V.esc(q.answerText)}</strong></div>
        <div class="explain-card">
          <div class="explain-title">${V.uiIcon('bulb', 19)} 分步看明白</div>
          <p>${V.esc(q.explanation)}</p>
        </div>
        ${renderKnowledgeLink(q.chapterId)}
        <div class="coach-note coach-warn">${V.uiIcon('heart', 17)} <span><strong>易错提醒：</strong>${V.esc(q.commonMistake)}</span></div>
        <button class="btn btn-primary btn-lg btn-feedback-next" data-action="mission-next">我明白了，继续 ${V.uiIcon('arrow', 19)}</button>
      </div>`;
  }

  function isAnswerCorrect(q, m) {
    if (q.type === 'input') {
      if (m.inputValue === '') return false;
      return Number(m.inputValue) === Number(q.answer);
    }
    if (q.type === 'choice') return m.selected === q.answer;
    if (q.type === 'multi') {
      const selected = [...m.multiSelected].sort();
      const expected = [...q.answer].sort();
      return selected.length === expected.length && selected.every((value, index) => value === expected[index]);
    }
    if (q.type === 'order') {
      return m.orderSelected.length === q.answer.length && m.orderSelected.every((value, index) => value === q.answer[index]);
    }
    return false;
  }

  function resetAnswerState(m) {
    m.inputValue = '';
    m.selected = null;
    m.multiSelected = [];
    m.orderSelected = [];
  }

  function addMistake(question) {
    const snapshot = { ...question };
    delete snapshot.isReview;
    const existing = data.mistakes.find(item => item.id === question.id);
    if (existing) {
      existing.count = (existing.count || 1) + 1;
      existing.lastWrong = Date.now();
      existing.question = snapshot;
    } else {
      data.mistakes.unshift({ id: question.id, question: snapshot, count: 1, addedAt: Date.now(), lastWrong: Date.now() });
    }
    data.mistakes = data.mistakes.slice(0, 30);
    saveData();
  }

  function removeMistake(questionId) {
    const before = data.mistakes.length;
    data.mistakes = data.mistakes.filter(item => item.id !== questionId);
    if (data.mistakes.length !== before) saveData();
  }

  function submitMissionAnswer() {
    const m = ui.mission;
    if (!m || !['answering', 'retry'].includes(m.phase)) return;
    const q = currentQuestion();
    if (q.type === 'input' && !m.inputValue) return;
    if (q.type === 'choice' && !m.selected) return;
    if (q.type === 'multi' && !m.multiSelected.length) return;
    if (q.type === 'order' && m.orderSelected.length !== q.choices.length) return;
    const correct = isAnswerCorrect(q, m);
    const firstAttempt = m.outcomes[m.index] === null;
    if (correct) {
      if (firstAttempt) {
        m.outcomes[m.index] = true;
        if (m.mode === 'review') {
          const hadMistake = data.mistakes.some(item => item.id === q.id);
          removeMistake(q.id);
          if (hadMistake) m.resolvedCount += 1;
        }
      }
      m.phase = 'correct';
      m.praise = PRAISE[m.index % PRAISE.length];
      playSound('correct');
      const praiseKey = `praise-${m.index % PRAISE.length}`;
      const praiseText = m.praise;
      window.setTimeout(() => {
        if (ui.mission === m && m.phase === 'correct') playVoice(praiseKey, praiseText);
      }, 190);
      ui.fx = 'small';
      saveData();
      render({ keepScroll: true });
    } else {
      if (firstAttempt) {
        m.outcomes[m.index] = false;
        addMistake(q);
      }
      m.attempts += 1;
      resetAnswerState(m);
      m.phase = m.attempts >= 2 ? 'solution' : 'retry';
      playSound('wrong');
      const voiceKey = m.phase === 'solution' ? 'solution' : `retry-${m.index % RETRY_LINES.length}`;
      const voiceText = m.phase === 'solution' ? '没关系，看懂这一步，就是往前迈了一大步。' : RETRY_LINES[m.index % RETRY_LINES.length];
      window.setTimeout(() => {
        if (ui.mission === m && (m.phase === 'retry' || m.phase === 'solution')) playVoice(voiceKey, voiceText);
      }, 160);
      render({ keepScroll: true });
    }
  }

  function goToNextQuestion() {
    const m = ui.mission;
    if (!m) return;
    if (m.index >= m.questions.length - 1) {
      finishMission();
      return;
    }
    if (m.mode === 'chapter' && !m.labDone && m.index === 1) {
      m.stage = 'lab';
      m.labSolved = false;
      m.labFeedback = '';
      audioDirector.stopVoice();
      playSound('pop');
      render();
      const lab = D.getChapter(m.chapterId).lesson.lab;
      window.setTimeout(() => {
        if (ui.mission === m && m.stage === 'lab' && !m.labSolved) {
          playLabVoice(m.chapterId, 'prompt', labPromptNarration(lab));
        }
      }, 420);
      return;
    }
    m.index += 1;
    m.phase = 'answering';
    m.attempts = 0;
    m.hintShown = false;
    m.praise = PRAISE[0];
    resetAnswerState(m);
    audioDirector.stopVoice();
    playSound('click');
    render();
  }

  function finishMission() {
    const m = ui.mission;
    if (!m) return;
    const outcomes = m.outcomes.map(Boolean);
    const total = m.questions.length;
    const correctFirst = outcomes.filter(Boolean).length;
    const ratio = total ? correctFirst / total : 0;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    const baseCoins = m.mode === 'chapter' ? 10 : m.mode === 'review' ? 8 : 6;
    const coins = baseCoins + correctFirst * 4 + stars * 5;
    const xp = 12 + correctFirst * 8 + stars * 8;
    const minutes = Math.max(1, Math.round((Date.now() - m.startedAt) / 60000));

    data.coins += coins;
    data.xp += xp;
    m.questions.forEach((q, index) => {
      const stats = chapterStats(q.chapterId);
      stats.answered += 1;
      if (outcomes[index]) stats.correct += 1;
      stats.lastPlayed = Date.now();
    });
    if (m.mode === 'chapter') {
      const stats = chapterStats(m.chapterId);
      stats.plays += 1;
      stats.bestStars = Math.max(stats.bestStars, stars);
    }
    const today = todayActivity();
    today.answered += total;
    today.correct += correctFirst;
    today.minutes += minutes;
    data.total.answered += total;
    data.total.correct += correctFirst;
    data.total.sessions += 1;
    data.total.minutes += minutes;
    saveData();

    const chapter = m.mode === 'chapter' ? D.getChapter(m.chapterId) : null;
    const wrongCount = total - correctFirst;
    let headline = '';
    if (m.mode === 'chapter') headline = `点亮了「${chapter.title}」`;
    else if (m.mode === 'warmup') headline = '今天的数学脑袋热身完成';
    else if (m.mode === 'review') headline = m.resolvedCount > 0 ? `收服了 ${m.resolvedCount} 道错题` : '又看清了几个数学小卡点';
    else headline = '口算碰碰车到站啦';

    ui.result = {
      mode: m.mode,
      chapterId: m.chapterId,
      title: m.title,
      subtitle: m.subtitle,
      returnTo: m.returnTo,
      stars,
      correctFirst,
      total,
      wrongCount,
      resolvedCount: m.resolvedCount,
      coins,
      xp,
      minutes,
      headline,
      outcomes
    };
    ui.mission = null;
    ui.screen = 'result';
    ui.fx = 'confetti';
    playSound('win');
    render();
    window.setTimeout(() => {
      if (ui.screen === 'result' && ui.result && ui.result.stars === stars) {
        playVoice(`result-${stars}`);
      }
    }, 620);
  }

  function renderResult() {
    const r = ui.result;
    if (!r) return renderHome();
    const chapter = r.mode === 'chapter' ? D.getChapter(r.chapterId) : null;
    const theme = chapter || { color: '#F17D65', soft: '#FFF0E8', accent: '#FFD45C' };
    const next = chapter ? nextChapterAfter(r.chapterId) : null;
    const newLevel = levelInfo();
    const accuracy = accuracyOf(r.correctFirst, r.total);
    const starCopy = r.stars === 3 ? '第一次思考就这么稳，知识星全亮啦！' : r.stars === 2 ? '大部分都掌握了，再练一次就能全亮。' : '完成比完美更重要，你已经迈出了第一步。';
    const parentBtn = r.returnTo === 'parent';
    const primaryAction = parentBtn ? 'result-parent' : chapter ? 'result-next' : 'result-again';
    const primaryLabel = parentBtn ? '回到家长中心' : chapter ? `继续下一座岛：${next.title}` : '再来一次';
    const sceneId = chapter ? chapter.id : 'reviewB';

    return `
      <main class="result-page" style="--theme:${theme.color};--theme-soft:${theme.soft};--theme-accent:${theme.accent}">
        <div class="result-scene-backdrop" aria-hidden="true">
          ${V.chapterScene(sceneId)}
          <img class="result-scene-img" src="assets/images/scenes/${sceneId}.webp?v=art-20261218" alt="" loading="lazy" decoding="async" onerror="this.remove()">
        </div>
        <div class="result-confetti-decor" aria-hidden="true"><span>✦</span><span>●</span><span>✧</span><span>★</span><span>✦</span></div>
        <section class="result-card">
          <div class="result-kicker">${r.mode === 'chapter' ? `${chapter.subject} · 闯关完成` : r.mode === 'review' ? '错题挑战完成' : '今日冒险完成'}</div>
          <h1>${r.headline}</h1>
          <p class="result-sub">${starCopy}</p>
          <div class="result-stars" aria-label="获得 ${r.stars} 颗知识星">
            ${[1, 2, 3].map(n => `<span class="result-star ${n <= r.stars ? 'is-lit' : ''}" style="--delay:${n * 0.13}s">${V.starIcon(n <= r.stars, 54)}</span>`).join('')}
          </div>
          <div class="result-layout">
            <div class="result-buddy-stage">
              <div class="result-buddy">${buddySvg({ mood: 'cheer', className: 'result-buddy-svg' })}</div>
              <div class="result-buddy-bubble">${V.esc(data.name)}，${accuracy === 100 ? '全对！你的思路像小星星一样亮。' : '把今天的新发现讲给家长听吧！'}</div>
            </div>
            <div class="result-details">
              <div class="result-metrics">
                <div><span>一次答对</span><strong>${r.correctFirst}<small> / ${r.total}</small></strong></div>
                <div><span>获得星尘</span><strong>+${r.coins}</strong></div>
                <div><span>伙伴成长</span><strong>+${r.xp} <small>经验</small></strong></div>
                <div><span>用时</span><strong>${r.minutes}<small> 分钟</small></strong></div>
              </div>
              <div class="result-progress-row">
                <span>伙伴等级 Lv.${newLevel.level}</span>
                <div class="result-level-bar"><i style="width:${newLevel.current}%"></i></div>
                <span>${newLevel.current}/100</span>
              </div>
              <div class="reflection-card">
                <div class="reflection-icon">${V.uiIcon('heart', 21)}</div>
                <div><strong>讲给家长听</strong><p>${r.mode === 'chapter' ? `今天在“${chapter.title}”里，哪道题你用了一个新方法？说说是怎么想的。` : r.mode === 'review' ? '哪道错题现在想明白了？把关键的一步讲出来。' : '今天哪道题最有趣？把它改一个数字，考考家长吧。'}</p></div>
              </div>
              ${chapter ? `<div class="recap-card"><div class="recap-title"><span>${V.uiIcon('book', 18)} 今天带走的知识</span><button class="read-button recap-listen" data-action="read-result-recap">${V.uiIcon('sound', 15)} 听知识回顾</button></div><strong>${V.esc(chapter.lesson.bigIdea)}</strong><ul>${chapter.lesson.recap.map(item => `<li>${V.esc(item)}</li>`).join('')}</ul><div class="recap-links">${chapter.lesson.links.map(link => `<span>${V.uiIcon('spark', 14)} ${V.esc(link)}</span>`).join('')}</div></div>` : ''}
              ${r.wrongCount > 0 ? `<div class="result-note">${V.uiIcon('monster', 18)} 有 ${r.wrongCount} 道题已经住进“错题小怪兽”，下次回来把它收服。</div>` : `<div class="result-note is-great">${V.uiIcon('spark', 18)} 这次每道题都是一次答对，给自己一个大大的掌声！</div>`}
            </div>
          </div>
          <div class="result-actions">
            <button class="btn btn-primary btn-xl" data-action="${primaryAction}">${V.esc(primaryLabel)} ${V.uiIcon('arrow', 20)}</button>
            <button class="btn btn-cream btn-lg" data-action="result-retry">${V.uiIcon('refresh', 18)} 再玩一次</button>
            ${parentBtn ? '' : `<button class="btn btn-ghost btn-lg" data-action="result-home">${V.uiIcon('map', 18)} 回到地图</button>`}
          </div>
        </section>
      </main>`;
  }

  // ---------------------------------------------------------------------------
  // Parent center
  // ---------------------------------------------------------------------------
  function renderParent() {
    const totalAcc = accuracyOf(data.total.correct, data.total.answered);
    const weak = weakestPlayedChapter();
    const focus = weak || recommendedChapter();
    const days = lastSevenDays();
    const level = levelInfo();
    const tabs = [
      { id: 'overview', label: '学习概览', icon: 'chart' },
      { id: 'coaching', label: '薄弱点与辅导', icon: 'bulb' },
      { id: 'settings', label: '设置与数据', icon: 'target' }
    ];
    return `
      <div class="parent-shell">
        <header class="parent-topbar">
          <button class="brand-button" data-action="parent-home" aria-label="返回孩子模式">
            ${V.brandMark(38)}
            <span class="brand-copy"><strong>家长中心</strong><small>${V.esc(data.name || '小探险家')} · 二年级数学</small></span>
          </button>
          <div class="parent-top-actions">
            <span class="local-badge">${V.uiIcon('lock', 15)} 仅保存在本机</span>
            <button class="btn btn-ghost btn-sm" data-action="parent-print">${V.uiIcon('print', 17)} 打印报告</button>
            <button class="btn btn-primary btn-sm" data-action="parent-home">${V.uiIcon('back', 17)} 返回孩子模式</button>
          </div>
        </header>
        <main class="parent-page">
          <div class="parent-heading">
            <div>
              <span class="eyebrow">家长中心</span>
              <h1>看懂孩子的思路，<span>比只看分数更重要。</span></h1>
              <p>这里把练习表现翻译成可执行的辅导建议。每次 10～15 分钟，先听孩子说，再一起找方法。</p>
            </div>
            <div class="parent-today-card">
              <div class="ring ring-lg" style="--progress:${Math.min(100, Math.round(todayActivity().answered / data.dailyGoal * 100)) * 3.6}deg"><span>${Math.min(100, Math.round(todayActivity().answered / data.dailyGoal * 100))}%</span></div>
              <div><span>今日小目标</span><strong>${todayActivity().answered} / ${data.dailyGoal} 题</strong><small>${todayActivity().answered >= data.dailyGoal ? '今天已经完成啦' : '不催速度，只看是否思考'}</small></div>
            </div>
          </div>
          <nav class="parent-tabs" aria-label="家长中心栏目">
            ${tabs.map(tab => `<button class="${ui.parentTab === tab.id ? 'is-active' : ''}" data-action="parent-tab" data-tab="${tab.id}">${V.uiIcon(tab.icon, 18)} ${tab.label}</button>`).join('')}
          </nav>
          ${ui.parentTab === 'overview' ? renderParentOverview(totalAcc, days) : ui.parentTab === 'coaching' ? renderParentCoaching(focus, weak) : renderParentSettings(level)}
        </main>
      </div>`;
  }

  function renderParentOverview(totalAcc, days) {
    const maxValue = Math.max(data.dailyGoal, ...days.map(day => day.answered), 4);
    const weekTotal = days.reduce((sum, day) => sum + day.answered, 0);
    const weekCorrect = days.reduce((sum, day) => sum + day.correct, 0);
    const weekAcc = accuracyOf(weekCorrect, weekTotal);
    return `
      <section class="parent-section">
        <div class="parent-stat-grid">
          <article class="parent-stat stat-coral"><span class="stat-icon">${V.uiIcon('book', 23)}</span><div><small>累计完成</small><strong>${data.total.answered}<em> 题</em></strong><p>${data.total.sessions} 次闯关 · ${data.total.minutes} 分钟</p></div></article>
          <article class="parent-stat stat-mint"><span class="stat-icon">${V.uiIcon('target', 23)}</span><div><small>一次答对率</small><strong>${totalAcc}<em>%</em></strong><p>看第一次思考，不把订正当成错</p></div></article>
          <article class="parent-stat stat-yellow"><span class="stat-icon">${V.uiIcon('spark', 23)}</span><div><small>本周探索</small><strong>${activeDaysThisWeek()}<em> 天</em></strong><p>本周共完成 ${weekTotal} 题，一次答对率 ${weekAcc}%</p></div></article>
          <article class="parent-stat stat-blue"><span class="stat-icon">${V.uiIcon('monster', 23)}</span><div><small>待复习错题</small><strong>${data.mistakes.length}<em> 道</em></strong><p>${data.mistakes.length ? '建议下次先收服 1～2 道' : '目前没有待复习错题'}</p></div></article>
        </div>

        <div class="parent-grid-two">
          <article class="parent-card weekly-card">
            <div class="parent-card-heading">
              <div><span class="eyebrow">最近 7 天</span><h2>探索节奏</h2></div>
              <span class="card-legend">${V.uiIcon('star', 15)} 完成题数</span>
            </div>
            <div class="weekly-chart" role="img" aria-label="最近7天每日完成题数">
              ${days.map(day => {
                const height = day.answered ? Math.max(10, Math.round(day.answered / maxValue * 100)) : 4;
                const isToday = day.key === todayKey();
                return `
                  <div class="weekly-col ${isToday ? 'is-today' : ''}">
                    <div class="weekly-value">${day.answered || ''}</div>
                    <div class="weekly-bar-track"><div class="weekly-bar" style="height:${height}%"></div></div>
                    <div class="weekly-day"><strong>${day.label}</strong><small>${day.short}</small></div>
                  </div>`;
              }).join('')}
            </div>
            <div class="weekly-foot">${V.uiIcon('heart', 16)} 连续探索很珍贵，但偶尔休息也不用内疚。稳定的小步，比一次做很多更有效。</div>
          </article>

          <article class="parent-card insight-card">
            <div class="parent-card-heading">
              <div><span class="eyebrow">今日观察</span><h2>比“对了几道”多看一眼</h2></div>
            </div>
            <div class="insight-list">
              <div class="insight-item"><span class="insight-no">1</span><div><strong>${data.total.answered ? '先听孩子说思路' : '从一次轻松的热身开始'}</strong><p>${data.total.answered ? '答对时问“你怎么想的”，比只说“真聪明”更能帮助孩子把方法留下来。' : '第一天不急着挑薄弱点，先让孩子完成 1 次热身，观察他愿不愿意读题、动手。'}</p></div></div>
              <div class="insight-item"><span class="insight-no">2</span><div><strong>${data.mistakes.length ? `错题小怪兽里有 ${data.mistakes.length} 道题` : '错题是下一步的路线图'}</strong><p>${data.mistakes.length ? '一次只陪孩子订正 1～2 道，让他说出“原来卡在哪一步”。' : '如果出现错题，游戏会先给提示，再看分步讲解，家长不必立刻接手。'}</p></div></div>
              <div class="insight-item"><span class="insight-no">3</span><div><strong>控制时长，保护兴趣</strong><p>建议每次 10～15 分钟或完成 1 座岛就停。结束在还想再玩一点的时候，最容易期待下一次。</p></div></div>
            </div>
          </article>
        </div>

        <article class="parent-card mastery-card">
          <div class="parent-card-heading">
            <div><span class="eyebrow">${D.CHAPTERS.length} 座知识岛</span><h2>知识点掌握概览</h2><p>点击“单独练”可绕过推荐顺序，直接练某个知识点。</p></div>
            <span class="card-legend">${V.uiIcon('target', 15)} 一次答对率</span>
          </div>
          <div class="mastery-list">
            ${D.CHAPTERS.map(ch => {
              const stats = data.chapters[ch.id] || { plays: 0, answered: 0, correct: 0, bestStars: 0 };
              const acc = accuracyOf(stats.correct, stats.answered);
              return `
                <article class="mastery-row" style="--ch-color:${ch.color};--ch-soft:${ch.soft}">
                  <div class="mastery-art">${V.chapterEmblem(ch.id)}</div>
                  <div class="mastery-info">
                    <div class="mastery-title"><strong>${ch.semester === 'A' ? '二上' : '二下'}第${ch.no}单元 · ${ch.title}</strong><span>${ch.subject}</span></div>
                    <div class="mastery-bar"><i style="width:${stats.answered ? acc : 0}%"></i></div>
                    <div class="mastery-meta">${stats.answered ? `完成 ${stats.answered} 题 · 一次答对 ${stats.correct} 题 · 最好 ${stats.bestStars} 颗星` : '还没有开始，随时可以探索'}</div>
                  </div>
                  <div class="mastery-score"><strong>${stats.answered ? `${acc}%` : '—'}</strong><span>${stats.answered ? '掌握度参考' : '未探索'}</span></div>
                  <button class="btn btn-soft btn-sm" data-action="parent-practice" data-chapter="${ch.id}">单独练</button>
                </article>`;
            }).join('')}
          </div>
        </article>

        <article class="parent-card mistakes-card">
          <div class="parent-card-heading">
            <div><span class="eyebrow">错题小怪兽</span><h2>${data.mistakes.length ? `现在有 ${data.mistakes.length} 道题等着再挑战` : '错题小怪兽正在睡觉'}</h2><p>${data.mistakes.length ? '只显示最近 3 道。先让孩子自己读题，再决定要不要提示。' : '孩子答错后，题目会自动住进这里，并保留当时的题目和解析。'}</p></div>
            ${data.mistakes.length ? `<button class="btn btn-primary" data-action="start-review">${V.uiIcon('monster', 18)} 一起收服错题</button>` : ''}
          </div>
          ${data.mistakes.length ? `<div class="mistake-list">${data.mistakes.slice(0, 3).map(item => `
            <div class="mistake-row">
              <span class="mistake-count">${item.count || 1}次</span>
              <div><strong>${V.esc(D.getChapter(item.question.chapterId)?.title || '数学岛')} · ${V.esc(item.question.skill || '练习')}</strong><p>${V.esc(item.question.prompt)}</p></div>
            </div>`).join('')}</div>` : `<div class="empty-state">${buddySvg({ mood: 'calm', className: 'empty-buddy' })}<div><strong>还没有待复习错题</strong><p>继续按孩子的节奏探索，等真正遇到卡点，再来这里也不迟。</p></div></div>`}
        </article>
      </section>`;
  }

  function renderParentCoaching(focus, weak) {
    const isWeak = Boolean(weak);
    return `
      <section class="parent-section">
        <div class="parent-grid-two coaching-top">
          <article class="parent-card method-card">
            <div class="parent-card-heading">
              <div><span class="eyebrow">陪玩方法</span><h2>3 分钟辅导法：听 · 说 · 摆</h2></div>
            </div>
            <div class="method-steps">
              <div class="method-step"><span>1</span><div><strong>听：先让孩子把题目讲一遍</strong><p>问“题目已经告诉了我们什么？”不急着替他读、替他算。</p></div></div>
              <div class="method-step"><span>2</span><div><strong>说：让孩子说下一步准备做什么</strong><p>“你准备先算哪一步？为什么？”说得慢没关系，能说清就说明在思考。</p></div></div>
              <div class="method-step"><span>3</span><div><strong>摆：卡住时回到实物或画图</strong><p>小棒、豆子、直尺、钟表、积木都可以。让抽象的数字重新看得见。</p></div></div>
            </div>
            <div class="lesson-flow-note">每座知识岛的学习节奏：<strong>3 步知识讲解 → 1 个不计分互动实验 → 7 道渐进题（2 基础 + 3 进阶 + 2 挑战）</strong>。</div>
            <div class="method-quote">“我们来看看哪里卡住了。”<span>—— 把错误当成线索，而不是失败</span></div>
          </article>

          <article class="parent-card focus-card" style="--ch-color:${focus.color};--ch-soft:${focus.soft}">
            <div class="focus-head">
              <div class="focus-emblem">${V.chapterEmblem(focus.id)}</div>
              <div><span class="eyebrow">${isWeak ? '建议优先回看' : '建议从这座岛开始'}</span><h2>${focus.semester === 'A' ? '二上' : '二下'}第${focus.no}单元 · ${focus.title}</h2><p>${focus.subject}</p></div>
            </div>
            <div class="focus-block"><span>这个知识点在学什么</span><p>${focus.parentIntro}</p></div>
            <div class="focus-block"><span>家庭里怎么教</span><p>${focus.parentTip}</p></div>
            <div class="focus-block focus-warn"><span>最容易卡住的地方</span><p>${focus.misconception}</p></div>
            <button class="btn btn-primary btn-block" data-action="parent-practice" data-chapter="${focus.id}">${V.uiIcon('play', 18)} 陪孩子练这 6 道题</button>
          </article>
        </div>

        <article class="parent-card guide-library">
          <div class="parent-card-heading">
            <div><span class="eyebrow">按知识点查辅导话术</span><h2>二年级上下册共学指南</h2><p>点开任意一座知识岛，就能看到“学什么、怎么教、易错点”。</p></div>
          </div>
          <div class="guide-groups">
            ${['A', 'B'].map(sem => `
              <div class="guide-group">
                <h3>${sem === 'A' ? '二年级上册' : '二年级下册'}</h3>
                ${D.CHAPTERS.filter(ch => ch.semester === sem).map(ch => `
                  <details class="guide-detail" ${ch.id === focus.id ? 'open' : ''}>
                    <summary>
                      <span class="guide-summary-emblem">${V.chapterEmblem(ch.id)}</span>
                      <span class="guide-summary-copy"><strong>${ch.semester === 'A' ? '二上' : '二下'}第${ch.no}单元 · ${ch.title} · ${ch.subject}</strong><small>${ch.skills.join(' · ')}</small></span>
                      <span class="guide-chevron">${V.uiIcon('next', 18)}</span>
                    </summary>
                    <div class="guide-body">
                      <div class="guide-block"><strong>${V.uiIcon('book', 17)} 学什么</strong><p>${ch.parentIntro}</p></div>
                      <div class="guide-block"><strong>${V.uiIcon('heart', 17)} 怎么教</strong><p>${ch.parentTip}</p></div>
                      <div class="guide-block guide-block-warn"><strong>${V.uiIcon('bulb', 17)} 易错点</strong><p>${ch.misconception}</p></div>
                      <div class="guide-actions-row"><span>可以问孩子：“你先说说，这道题的关键信息是什么？”</span><button class="btn btn-soft btn-sm" data-action="parent-practice" data-chapter="${ch.id}">单独练 6 题</button></div>
                    </div>
                  </details>`).join('')}
              </div>`).join('')}
          </div>
        </article>

        <article class="parent-card rules-card">
          <div class="parent-card-heading">
            <div><span class="eyebrow">陪玩小约定</span><h2>让兴趣比正确率先留下</h2></div>
          </div>
          <div class="rules-grid">
            <div><span>①</span><p><strong>先问思路</strong>再判断对错，不抢答、不替孩子点屏幕。</p></div>
            <div><span>②</span><p><strong>允许用手指和实物</strong>，二年级的抽象思维需要具体支架。</p></div>
            <div><span>③</span><p><strong>一次只订正 1～2 道</strong>，把错题讲明白比刷十道更有价值。</p></div>
            <div><span>④</span><p><strong>表扬策略与坚持</strong>，比如“你先画图再算，这个办法很清楚”。</p></div>
            <div><span>⑤</span><p><strong>10～15 分钟就停</strong>，结束在还想再玩一点的时候。</p></div>
            <div><span>⑥</span><p><strong>把题目改一个数字</strong>，请孩子当小老师出题，检验是否真正理解。</p></div>
          </div>
        </article>
      </section>`;
  }

  function renderParentSettings(level) {
    const goals = [8, 12, 16, 20];
    return `
      <section class="parent-section">
        <div class="parent-grid-two settings-top">
          <article class="parent-card settings-card">
            <div class="parent-card-heading"><div><span class="eyebrow">每日节奏</span><h2>今日小目标</h2><p>目标只用来提示节奏，不会因为没完成而扣星或制造连续签到压力。</p></div></div>
            <div class="goal-options">
              ${goals.map(goal => `<button class="${data.dailyGoal === goal ? 'is-selected' : ''}" data-action="set-goal" data-goal="${goal}"><strong>${goal}</strong><span>道题</span>${data.dailyGoal === goal ? `<em>${V.uiIcon('check', 14)} 当前</em>` : ''}</button>`).join('')}
            </div>
            <div class="setting-row">
              <div><strong>${V.uiIcon(data.sound ? 'sound' : 'muted', 19)} 声音、音乐与配音</strong><p>统一控制场景背景音乐、自然配音、反馈音效和听题朗读；语音播放时会自动压低背景音乐。</p></div>
              <button class="toggle ${data.sound ? 'is-on' : ''}" data-action="toggle-sound" role="switch" aria-checked="${data.sound}" aria-label="声音、音乐与配音"><span></span></button>
            </div>
            <div class="setting-row">
              <div><strong>${V.uiIcon('heart', 19)} 伙伴与成长</strong><p>${V.esc(buddyName())}目前是 Lv.${level.level}，已收集 ${data.coins} 星尘、${data.inventory.filter(item => item !== 'none').length} 件装扮。</p></div>
              <button class="btn btn-soft btn-sm" data-action="parent-home">去孩子模式看看</button>
            </div>
          </article>

          <article class="parent-card data-card">
            <div class="parent-card-heading"><div><span class="eyebrow">学习档案</span><h2>保存、带走或重新开始</h2><p>所有记录只存在当前浏览器，不会上传到服务器。</p></div></div>
            <div class="data-actions">
              <button class="data-action" data-action="parent-export"><span class="data-icon">${V.uiIcon('download', 21)}</span><div><strong>导出学习档案</strong><p>下载一份 JSON 文件，可自行备份或发给老师参考。</p></div>${V.uiIcon('next', 17)}</button>
              <button class="data-action" data-action="parent-print"><span class="data-icon">${V.uiIcon('print', 21)}</span><div><strong>打印学习报告</strong><p>打开系统打印窗口，适合贴在书桌前或带给老师。</p></div>${V.uiIcon('next', 17)}</button>
              <button class="data-action data-danger" data-action="open-reset"><span class="data-icon">${V.uiIcon('trash', 21)}</span><div><strong>清空学习记录</strong><p>保留孩子的称呼和伙伴，只清除进度、错题与装扮。</p></div>${V.uiIcon('next', 17)}</button>
            </div>
            <div class="privacy-card">${V.uiIcon('lock', 20)}<div><strong>隐私说明</strong><p>本游戏不需要注册、不连接账号、不含广告和外部追踪。清除浏览器数据或换一台设备后，学习记录不会自动同步。</p></div></div>
          </article>
        </div>
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Actions & events
  // ---------------------------------------------------------------------------
  function appendInputDigit(digit) {
    const m = ui.mission;
    if (!m) return;
    let next = `${m.inputValue}${digit}`;
    if (next.length > 1 && next.startsWith('0')) next = next.replace(/^0+/, '') || '0';
    m.inputValue = next.slice(0, 5);
  }

  function handleMissionKey(key) {
    const m = ui.mission;
    if (!m || !['answering', 'retry'].includes(m.phase)) return;
    if (currentQuestion().type !== 'input') return;
    if (/^\d$/.test(key)) appendInputDigit(key);
    else if (key === 'clear') m.inputValue = '';
    else if (key === 'backspace') m.inputValue = m.inputValue.slice(0, -1);
    playSound('click');
    render({ keepScroll: true });
  }

  function resetLearningData() {
    const kept = {
      name: data.name,
      buddy: data.buddy,
      sound: data.sound,
      dailyGoal: data.dailyGoal
    };
    data = { ...defaultData(), ...kept, onboarded: true };
    saveData();
  }

  function exportLearningData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: '星芽数学岛',
      profile: { name: data.name, buddy: data.buddy },
      summary: {
        total: data.total,
        accuracy: accuracyOf(data.total.correct, data.total.answered),
        coins: data.coins,
        xp: data.xp,
        level: levelInfo().level
      },
      chapters: data.chapters,
      activity: data.activity,
      mistakes: data.mistakes,
      inventory: data.inventory,
      equipped: data.equipped
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `星芽数学岛-学习档案-${todayKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('学习档案已导出到下载文件夹。', 'success');
    } catch (error) {
      showToast('导出没有成功，请检查浏览器的下载权限。', 'warn');
    }
  }

  function retryCurrentMission() {
    const r = ui.result;
    if (!r) return;
    if (r.mode === 'chapter') startChapter(r.chapterId, r.returnTo);
    else if (r.mode === 'warmup') startWarmup();
    else if (r.mode === 'practice') startPractice();
    else if (r.mode === 'review') {
      if (data.mistakes.length) startReview();
      else showToast('错题已经收服完啦，去探索下一座岛吧！', 'success');
    }
  }

  function handleClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    audioDirector.unlock();
    const action = actionEl.dataset.action;

    if (action === 'backdrop-close') {
      if (event.target !== actionEl) return;
      ui.modal = null;
      render({ keepScroll: true });
      return;
    }

    switch (action) {
      case 'choose-buddy':
        ui.onboarding.buddy = actionEl.dataset.buddy;
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'nav-home':
        ui.screen = 'home';
        ui.modal = null;
        ui.parentUnlocked = false;
        playSound('click');
        render();
        break;
      case 'semester-tab':
        ui.semesterTab = actionEl.dataset.semester;
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'lesson-next': {
        const m = ui.mission;
        if (!m) break;
        audioDirector.stopVoice();
        const steps = D.getChapter(m.chapterId).lesson.steps;
        if (m.lessonIndex < steps.length - 1) {
          m.lessonIndex += 1;
          playSound('click');
          render();
        } else {
          m.stage = 'practice';
          m.phase = 'answering';
          playSound('pop');
          render();
        }
        break;
      }
      case 'lesson-prev':
        if (ui.mission && ui.mission.lessonIndex > 0) {
          audioDirector.stopVoice();
          ui.mission.lessonIndex -= 1;
          playSound('click');
          render();
        }
        break;
      case 'lesson-skip':
        if (ui.mission) {
          audioDirector.stopVoice();
          ui.mission.stage = 'practice';
          ui.mission.phase = 'answering';
          playSound('click');
          render();
        }
        break;
      case 'read-lesson-step': {
        const m = ui.mission;
        if (!m) break;
        const step = D.getChapter(m.chapterId).lesson.steps[m.lessonIndex];
        if (step) playLessonStepVoice(m.chapterId, m.lessonIndex, lessonStepNarration(step));
        break;
      }
      case 'read-lab-prompt': {
        const m = ui.mission;
        if (!m) break;
        const lab = D.getChapter(m.chapterId).lesson.lab;
        if (lab) playLabVoice(m.chapterId, 'prompt', labPromptNarration(lab));
        break;
      }
      case 'read-result-recap': {
        const r = ui.result;
        if (!r || r.mode !== 'chapter') break;
        const chapter = D.getChapter(r.chapterId);
        if (chapter) playRecapVoice(chapter.id, chapterRecapNarration(chapter));
        break;
      }
      case 'lab-choose': {
        const m = ui.mission;
        if (!m) break;
        const lab = D.getChapter(m.chapterId).lesson.lab;
        const option = lab.options[Number(actionEl.dataset.choice)];
        if (!option) break;
        audioDirector.stopVoice();
        if (option.correct) {
          m.labSolved = true;
          m.labFeedback = '';
          playSound('correct');
          window.setTimeout(() => {
            if (ui.mission === m && m.labSolved) {
              playLabVoice(m.chapterId, 'success', labSuccessNarration(lab));
            }
          }, 180);
        } else {
          m.labFeedback = '再观察一下图，先找出数量关系，再试一次。';
          playSound('click');
          window.setTimeout(() => {
            if (ui.mission === m && m.stage === 'lab' && !m.labSolved) {
              playVoice('retry-1', '没关系，看看提示，再试一次。');
            }
          }, 160);
        }
        render({ keepScroll: true });
        break;
      }
      case 'lab-continue': {
        const m = ui.mission;
        if (!m) break;
        m.stage = 'practice';
        m.phase = 'answering';
        m.labDone = true;
        m.index += 1;
        m.attempts = 0;
        m.hintShown = false;
        m.praise = PRAISE[0];
        resetAnswerState(m);
        audioDirector.stopVoice();
        playSound('click');
        render();
        break;
      }
      case 'continue-adventure':
        startChapter(recommendedChapter().id);
        break;
      case 'start-chapter':
        startChapter(actionEl.dataset.chapter);
        break;
      case 'start-warmup':
        startWarmup();
        break;
      case 'start-practice':
        startPractice();
        break;
      case 'start-review':
        startReview();
        break;
      case 'toggle-sound':
        data.sound = !data.sound;
        saveData();
        audioDirector.setEnabled(data.sound);
        if (data.sound) {
          audioDirector.unlock();
          playSound('click');
        }
        render({ keepScroll: true });
        break;
      case 'open-shop':
        ui.modal = 'shop';
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'close-modal':
        ui.modal = null;
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'shop-buy': {
        const item = ACCESSORIES.find(entry => entry.id === actionEl.dataset.item);
        if (!item || data.inventory.includes(item.id)) break;
        if (data.coins < item.price) {
          showToast('星尘还不够，去完成一座知识岛吧。', 'info');
          break;
        }
        data.coins -= item.price;
        data.inventory.push(item.id);
        data.equipped = item.id;
        saveData();
        playSound('coin');
        showToast(`${item.name}已穿戴，${buddyName()}很喜欢！`, 'success');
        render({ keepScroll: true });
        break;
      }
      case 'shop-equip': {
        const itemId = actionEl.dataset.item;
        if (itemId !== 'none' && !data.inventory.includes(itemId)) break;
        data.equipped = itemId;
        saveData();
        playSound('click');
        render({ keepScroll: true });
        break;
      }
      case 'open-parent':
        audioDirector.stopVoice();
        ui.modal = 'parent-gate';
        ui.parentGateInput = '';
        ui.parentGateError = '';
        ui.focusSelector = '#parent-gate-input';
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'open-help':
        ui.modal = 'help';
        render({ keepScroll: true });
        break;
      case 'open-reset':
        ui.modal = 'reset-confirm';
        render({ keepScroll: true });
        break;
      case 'reset-confirm':
        resetLearningData();
        ui.modal = null;
        ui.screen = 'home';
        ui.parentUnlocked = false;
        ui.parentTab = 'overview';
        playSound('pop');
        showToast('学习记录已清空，新的冒险开始啦。', 'success');
        render();
        break;
      case 'parent-home':
        audioDirector.stopVoice();
        ui.screen = 'home';
        ui.parentUnlocked = false;
        ui.parentTab = 'overview';
        ui.modal = null;
        playSound('click');
        render();
        break;
      case 'parent-tab':
        ui.parentTab = actionEl.dataset.tab;
        playSound('click');
        render({ keepScroll: true });
        break;
      case 'parent-practice':
        startChapter(actionEl.dataset.chapter, 'parent');
        break;
      case 'parent-export':
        exportLearningData();
        break;
      case 'parent-print':
        window.print();
        break;
      case 'set-goal':
        data.dailyGoal = Number(actionEl.dataset.goal);
        saveData();
        playSound('click');
        showToast(`每日小目标已改为 ${data.dailyGoal} 道题。`, 'success');
        render({ keepScroll: true });
        break;
      case 'mission-exit':
        ui.modal = 'exit';
        render({ keepScroll: true });
        break;
      case 'exit-mission-confirm': {
        const returnTo = ui.mission?.returnTo || 'home';
        ui.mission = null;
        ui.modal = null;
        ui.screen = returnTo === 'parent' ? 'parent' : 'home';
        render();
        break;
      }
      case 'mission-hint':
        if (ui.mission) {
          ui.mission.hintShown = true;
          playSound('pop');
          render({ keepScroll: true });
        }
        break;
      case 'mission-show-solution':
        if (ui.mission && ui.mission.phase === 'retry') {
          ui.mission.phase = 'solution';
          playSound('click');
          render({ keepScroll: true });
        }
        break;
      case 'mission-parent-tip':
        ui.modal = 'parent-tip';
        render({ keepScroll: true });
        break;
      case 'read-question':
        if (currentQuestion()) speak(currentQuestion().prompt);
        break;
      case 'mission-key':
        handleMissionKey(actionEl.dataset.key);
        break;
      case 'mission-submit':
        submitMissionAnswer();
        break;
      case 'mission-select':
        if (ui.mission) {
          ui.mission.selected = actionEl.dataset.choice;
          playSound('click');
          render({ keepScroll: true });
        }
        break;
      case 'mission-toggle':
        if (ui.mission) {
          const choiceId = actionEl.dataset.choice;
          const list = ui.mission.multiSelected;
          ui.mission.multiSelected = list.includes(choiceId) ? list.filter(id => id !== choiceId) : [...list, choiceId];
          playSound('click');
          render({ keepScroll: true });
        }
        break;
      case 'order-add':
        if (ui.mission) {
          const choiceId = actionEl.dataset.choice;
          if (!ui.mission.orderSelected.includes(choiceId)) ui.mission.orderSelected.push(choiceId);
          playSound('click');
          render({ keepScroll: true });
        }
        break;
      case 'order-remove':
        if (ui.mission) {
          const index = Number(actionEl.dataset.index);
          ui.mission.orderSelected.splice(index, 1);
          playSound('click');
          render({ keepScroll: true });
        }
        break;
      case 'mission-next':
        goToNextQuestion();
        break;
      case 'result-next':
        if (ui.result?.chapterId) startChapter(nextChapterAfter(ui.result.chapterId).id);
        break;
      case 'result-retry':
      case 'result-again':
        retryCurrentMission();
        break;
      case 'result-home':
        ui.result = null;
        ui.screen = 'home';
        playSound('click');
        render();
        break;
      case 'result-parent':
        ui.result = null;
        ui.screen = 'parent';
        ui.parentTab = 'overview';
        playSound('click');
        render();
        break;
      default:
        break;
    }
  }

  function handleInput(event) {
    if (event.target.id === 'onboarding-name') {
      ui.onboarding.name = event.target.value;
    } else if (event.target.id === 'parent-gate-input') {
      ui.parentGateInput = event.target.value;
      ui.parentGateError = '';
    }
  }

  function handleSubmit(event) {
    if (event.target.id === 'onboarding-form') {
      event.preventDefault();
      audioDirector.unlock();
      const name = ui.onboarding.name.trim() || '小探险家';
      data.onboarded = true;
      data.name = name.slice(0, 8);
      data.buddy = ui.onboarding.buddy;
      saveData();
      ui.screen = 'home';
      ui.fx = 'small';
      playSound('win');
      render();
      window.setTimeout(() => {
        if (ui.screen === 'home') playVoice('welcome');
      }, 420);
    } else if (event.target.id === 'parent-gate-form') {
      event.preventDefault();
      if (ui.parentGateInput.trim() === '84') {
        audioDirector.stopVoice();
        ui.modal = null;
        ui.parentGateInput = '';
        ui.parentGateError = '';
        ui.parentUnlocked = true;
        ui.screen = 'parent';
        ui.parentTab = 'overview';
        playSound('correct');
        render();
      } else {
        ui.parentGateError = '再算一算：先算 10 × 6，再算 4 × 6。';
        playSound('wrong');
        ui.focusSelector = '#parent-gate-input';
        render({ keepScroll: true });
      }
    }
  }

  function handleKeydown(event) {
    if (ui.modal) {
      if (event.key === 'Escape') {
        ui.modal = null;
        render({ keepScroll: true });
      }
      return;
    }
    if (ui.screen !== 'mission' || !ui.mission) return;
    const targetTag = event.target?.tagName || '';
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;
    const m = ui.mission;
    const q = currentQuestion();
    if (!q) return;
    if (event.key === 'Escape') {
      ui.modal = 'exit';
      render({ keepScroll: true });
      return;
    }
    if (m.phase === 'correct' || m.phase === 'solution') {
      if (event.key === 'Enter') {
        event.preventDefault();
        goToNextQuestion();
      }
      return;
    }
    if (!['answering', 'retry'].includes(m.phase)) return;
    if (q.type === 'input') {
      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        appendInputDigit(event.key);
        render({ keepScroll: true });
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        m.inputValue = m.inputValue.slice(0, -1);
        render({ keepScroll: true });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        submitMissionAnswer();
      }
      return;
    }
    if (/^[1-9]$/.test(event.key)) {
      const choice = q.choices[Number(event.key) - 1];
      if (!choice) return;
      event.preventDefault();
      if (q.type === 'choice') m.selected = choice.id;
      else if (q.type === 'multi') {
        m.multiSelected = m.multiSelected.includes(choice.id)
          ? m.multiSelected.filter(id => id !== choice.id)
          : [...m.multiSelected, choice.id];
      } else if (q.type === 'order' && !m.orderSelected.includes(choice.id)) {
        m.orderSelected.push(choice.id);
      }
      render({ keepScroll: true });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      submitMissionAnswer();
    }
  }

  app.addEventListener('click', handleClick);
  app.addEventListener('input', handleInput);
  app.addEventListener('submit', handleSubmit);
  document.addEventListener('keydown', handleKeydown);
  window.addEventListener('pointerdown', () => audioDirector.unlock(), { once: true, capture: true });
  window.addEventListener('keydown', () => audioDirector.unlock(), { once: true, capture: true });

  render();
})();

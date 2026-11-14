import { translations } from './constants.js';
import { audio } from './audio.js';

export const uiRender = {
  init(gameStateRef) {
    this.state = gameStateRef;
  },

  updateUI() {
    const t = translations[this.state.language];
    const s = this.state;
    const settingsTitle = document.getElementById('settings-title');
    const settingsKeywords = document.getElementById('settings-keywords-label');
    const settingsTheme = document.getElementById('settings-theme-label');
    const settingsChallenge = document.getElementById('settings-challenge-label');
    const settingsRefresh = document.getElementById('settings-refresh-label');
    if (settingsTitle) settingsTitle.textContent = s.language === 'ru' ? 'Настройки' : 'Settings';
    if (settingsKeywords) settingsKeywords.textContent = t.genWords;
    if (settingsTheme) settingsTheme.textContent = t.themeTitle;
    if (settingsChallenge) settingsChallenge.textContent = t.challengeMode;
    if (settingsRefresh) settingsRefresh.textContent = s.language === 'ru' ? 'Обновить приложение и кэш' : 'Refresh app and cache';

    // Apply Theme to Body
    document.body.className = s.theme;

    // Update i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    // Check Game Over
    if (s.isGameOver) {
      this.showModal('summary-modal');
    }

    // Sound Button UI
    const soundBtn = document.getElementById('sound-btn');
    const soundIcon = soundBtn.querySelector('[data-lucide]');
    
    if (soundIcon) {
      soundIcon.setAttribute('data-lucide', audio.isMuted ? 'volume-x' : 'volume-2');
      soundBtn.style.color = audio.isMuted ? 'var(--stone-600)' : 'var(--emerald-400)';
    }

    // Title & Header
    const titleEl = document.getElementById('title-text');
    if (titleEl) {
      titleEl.textContent = t.title;
      titleEl.dataset.text = t.title;
    }
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.textContent = s.language.toUpperCase();

    // Teams
    const whiteBtn = document.getElementById('team-white-btn');
    const greyBtn = document.getElementById('team-grey-btn');
    if (whiteBtn) whiteBtn.textContent = t.whiteTeam;
    if (greyBtn) greyBtn.textContent = t.greyTeam;
    if (whiteBtn) whiteBtn.classList.toggle('active', s.currentTeam === 'white');
    if (greyBtn) greyBtn.classList.toggle('active', s.currentTeam === 'grey');

    // Round
    const roundLabel = document.getElementById('round-label');
    const roundNumber = document.getElementById('round-number');
    if (roundLabel) roundLabel.textContent = t.round;
    if (roundNumber) roundNumber.textContent = s.round;
    const prevRoundBtn = document.getElementById('prev-round-btn');
    const nextRoundBtn = document.getElementById('next-round-btn');
    if (prevRoundBtn) prevRoundBtn.disabled = s.round === 1;
    if (nextRoundBtn) nextRoundBtn.disabled = s.round === 24;

    // Challenge Display
    this.updateChallengeUI();

    // Timer
    this.updateTimerUI();
    const toggleBtn = document.getElementById('timer-toggle-btn');
    if (toggleBtn) {
      const toggleIcon = toggleBtn.querySelector('[data-lucide]');
      toggleBtn.classList.toggle('active', s.timer.isActive);
      if (toggleIcon) toggleIcon.setAttribute('data-lucide', s.timer.isActive ? 'pause' : 'play');
    }

    const settingsBtn = document.getElementById('timer-settings-btn');
    if (settingsBtn) settingsBtn.classList.toggle('active', s.timer.showSettings);
    const timerSettings = document.getElementById('timer-settings');
    if (timerSettings) timerSettings.style.display = s.timer.showSettings ? 'flex' : 'none';

    // Preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
      const isCustom = s.timer.customDuration !== null;
      btn.classList.toggle('active', !isCustom && parseInt(btn.dataset.duration) === s.timer.duration);
    });

    // Custom duration input
    const customDurationInput = document.getElementById('custom-duration-input');
    if (customDurationInput) {
      customDurationInput.value = s.timer.customDuration || '';
    }

    // Timer sound toggle
    const timerSoundToggle = document.getElementById('timer-sound-toggle');
    if (timerSoundToggle) {
      timerSoundToggle.classList.toggle('active', s.timer.alertEnabled);
    }

    // Keywords
    const keywordsLabel = document.getElementById('keywords-label');
    if (keywordsLabel) keywordsLabel.textContent = t.keywords;
    this.renderKeywords();

    // Card
    const card = document.getElementById('code-card');
    if (card) {
      card.className = `card ${s.currentTeam}`;
      const headerText = document.getElementById('card-header-text');
      const revealText = document.getElementById('reveal-text');
      const codeLabel = document.getElementById('code-label');
      if (headerText) headerText.textContent = t.secureTransmission;
      if (revealText) revealText.textContent = t.clickToReveal;
      if (codeLabel) codeLabel.textContent = t.accessCode;

      const deck = s.currentTeam === 'white' ? s.whiteDeck : s.greyDeck;
      const currentCode = deck[s.round - 1] || "";
      const digitsContainer = document.getElementById('code-digits');
      
      const revealContent = document.getElementById('card-content-reveal');
      const hiddenContent = document.getElementById('card-content-hidden');
      
      if (revealContent) {
        const isActuallyRevealed = revealContent.style.display === 'block';
        const currentRenderedCode = Array.from(digitsContainer.querySelectorAll('.digit-box')).map(d => d.textContent).join('.');

        if ((s.isRevealed && !isActuallyRevealed) || (currentRenderedCode !== currentCode)) {
          digitsContainer.innerHTML = '';
          currentCode.split('.').forEach((digit, i) => {
            const div = document.createElement('div');
            div.className = 'digit-box';
            div.textContent = digit;
            div.style.animationDelay = `${i * 0.1}s`;
            digitsContainer.appendChild(div);
          });
        }
        revealContent.style.display = s.isRevealed ? 'block' : 'none';
      }
      
      if (hiddenContent) hiddenContent.style.display = s.isRevealed ? 'none' : 'block';

      // Generate card ID only once per round/team change
      const expectedCardId = `${s.currentTeam}-${s.round}`;
      if (card.dataset.expectedId !== expectedCardId) {
          card.dataset.expectedId = expectedCardId;
          card.dataset.id = Math.random().toString(36).substr(2, 6).toUpperCase();
      }
      const cardId = document.getElementById('card-id');
      if (cardId) cardId.textContent = card.dataset.id;
    }
    
    // Actions
    const revealBtnText = document.getElementById('reveal-btn-text');
    const notebookBtnText = document.getElementById('notebook-btn-text');
    const historyBtnText = document.getElementById('history-btn-text');
    if (revealBtnText) revealBtnText.textContent = s.isRevealed ? t.hide : t.show;
    if (notebookBtnText) notebookBtnText.textContent = t.notebook;
    if (historyBtnText) historyBtnText.textContent = t.history;
    const revealIcon = document.querySelector('#toggle-reveal-btn [data-lucide]');
    if (revealIcon) revealIcon.setAttribute('data-lucide', s.isRevealed ? 'eye-off' : 'eye');

    const hasScore = s.scores.white.intercept > 0 || s.scores.white.miss > 0 || 
                     s.scores.grey.intercept > 0 || s.scores.grey.miss > 0;
    const scoreDot = document.getElementById('score-dot');
    if (scoreDot) scoreDot.style.display = hasScore ? 'block' : 'none';

    this.updateModalsUI();
    this.updateSecurityAlertUI();
    if (window.lucide) window.lucide.createIcons();
  },

  updateChallengeUI() {
    const t = translations[this.state.language];
    const s = this.state;
    const container = document.getElementById('challenge-display-container');
    if (!container) return;

    const currentChallengeKey = s.getCurrentChallenge();

    if (s.challengeMode && currentChallengeKey) {
      const challenge = t.challenges[currentChallengeKey];
      container.style.display = 'block';
      container.innerHTML = `
        <div class="challenge-banner">
          <div class="challenge-header">
            <i data-lucide="zap" class="challenge-icon"></i>
            <span class="challenge-active-label">${t.challengeActive}</span>
          </div>
          <div class="challenge-body">
            <div class="challenge-title">${challenge.title}</div>
            <div class="challenge-desc">${challenge.desc}</div>
          </div>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
    } else {
      container.style.display = 'none';
      container.innerHTML = '';
    }
  },

  updateSecurityAlertUI() {
    const t = translations[this.state.language];
    let alertEl = document.getElementById('security-alert-overlay');
    
    if (this.state.securityAlert && this.state.isRevealed) {
      if (!alertEl) {
        alertEl = document.createElement('div');
        alertEl.id = 'security-alert-overlay';
        alertEl.style.cssText = `
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(239, 68, 68, 0.15);
          border: 10px solid var(--red-500);
          pointer-events: none;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          animation: security-alert-pulse 0.5s infinite alternate var(--easing-standard);
        `;
        alertEl.innerHTML = `
          <div style="background: var(--red-600); color: white; padding: 1rem 2rem; border-radius: 0.5rem; font-weight: 900; font-family: var(--font-mono); letter-spacing: 0.2em; box-shadow: 0 0 30px rgba(239, 68, 68, 0.5);">
            ${t.securityAlert}
          </div>
          <div style="color: var(--red-400); font-size: 0.75rem; font-weight: bold; margin-top: 1rem; text-transform: uppercase; letter-spacing: 0.1em;">
            ${t.securityHint}
          </div>
        `;
        document.body.appendChild(alertEl);
        
        // Add style for animation if not exists
        if (!document.getElementById('security-alert-style')) {
          const style = document.createElement('style');
          style.id = 'security-alert-style';
          style.textContent = `
            @keyframes security-alert-pulse {
              from { opacity: 0.6; border-width: 10px; }
              to { opacity: 1; border-width: 20px; }
            }
          `;
          document.head.appendChild(style);
        }
      }
    } else if (alertEl) {
      alertEl.remove();
    }
  },

  updateTimerUI() {
    const s = this.state.timer;
    const display = document.getElementById('timer-display');
    const container = document.getElementById('timer-main');
    if (!display || !container) return;
    
    display.textContent = s.timeLeft;
    display.classList.remove('emerald', 'yellow', 'red');
    if (s.timeLeft > 30) display.classList.add('emerald');
    else if (s.timeLeft > 10) display.classList.add('yellow');
    else display.classList.add('red');
    
    container.classList.toggle('critical', s.timeLeft <= 10 && s.timeLeft > 0);
  },

  renderKeywords() {
    const t = translations[this.state.language];
    const s = this.state;
    const container = document.getElementById('keywords-content');
    if (!container) return;

    const visibilityBtnIcon = document.querySelector('#toggle-keywords-visibility [data-lucide]');
    if (visibilityBtnIcon) visibilityBtnIcon.setAttribute('data-lucide', s.hideKeywords ? 'eye-off' : 'eye');

    // Get words based on current language
    const words = s.language === 'ru' ? s.teamWords : s.teamWordsEn;

    if (s.hideKeywords) {
      container.innerHTML = `<div class="keywords-hidden-msg">${t.keywordsHidden}</div>`;
    } else {
      let html = '<div class="keywords-list">';
      words[s.currentTeam].forEach((word, i) => {
        html += `
          <div class="keyword-item" style="animation-delay: ${i * 0.05}s">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="keyword-num">#${i + 1}</span>
              <span class="keyword-text">${word}</span>
            </div>
            <button class="replace-btn" data-index="${i}"><i data-lucide="refresh-cw" style="width: 14px; height: 14px;"></i></button>
          </div>
        `;
      });
      html += '</div>';
      container.innerHTML = html;
    }
  },

  renderNotebook() {
    const t = translations[this.state.language];
    const s = this.state;
    const container = document.getElementById('notebook-grid');
    if (!container) return;

    const activeNbTeam = document.getElementById('nb-team-white-btn').classList.contains('active') ? 'white' : 'grey';
    const isOurTeam = activeNbTeam === s.currentTeam;

    document.getElementById('nb-team-white-btn').textContent = t.whiteTeam;
    document.getElementById('nb-team-grey-btn').textContent = t.greyTeam;

    // Get words based on current language
    const words = s.language === 'ru' ? s.teamWords : s.teamWordsEn;

    let html = '';
    for (let i = 1; i <= 4; i++) {
      const keyword = isOurTeam ? words[activeNbTeam][i - 1] : `????`;
      const clues = s.teamClues[activeNbTeam][i];

      // Group clues by round
      const groupedClues = clues.reduce((acc, clueObj, originalIdx) => {
        const clue = typeof clueObj === 'string' ? { text: clueObj, round: '?', status: 'normal' } : clueObj;
        const round = clue.round || '?';
        if (!acc[round]) acc[round] = [];
        acc[round].push({ ...clue, originalIdx });
        return acc;
      }, {});

      const sortedRounds = Object.keys(groupedClues).sort((a, b) => {
        if (a === '?') return 1;
        if (b === '?') return -1;
        return parseInt(a) - parseInt(b);
      });

      html += `
        <div class="notebook-section" style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: 0.75rem; padding: 0.75rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.5rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="color: var(--emerald-500); font-weight: 800; font-family: monospace;">#${i}</span>
              <span style="text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; font-weight: 700;">${keyword}</span>
            </div>
          </div>

          <div class="clues-list" style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 0.75rem;">
            ${sortedRounds.length === 0 ? `<div style="text-align: center; color: var(--stone-600); font-size: 0.75rem; padding: 0.5rem;">${t.noData}</div>` : ''}
            ${sortedRounds.map(round => `
              <div class="round-group">
                <div style="font-size: 0.65rem; color: var(--stone-500); font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">${t.round} ${round}</div>
                <div style="display: flex; flex-direction: column; gap: 0.35rem;">
                  ${groupedClues[round].map(clue => {
                    let statusStyle = '';
                    if (clue.status === 'confirmed') {
                      statusStyle = 'background: rgba(16, 185, 129, 0.15); border-color: rgba(16, 185, 129, 0.3); color: #10b981;';
                    } else if (clue.status === 'wrong') {
                      statusStyle = 'opacity: 0.4; text-decoration: line-through;';
                    }

                    return `
                      <div class="clue-tag-advanced" style="background: var(--stone-800); color: var(--stone-300); font-size: 0.8rem; padding: 0.4rem 0.6rem; border-radius: 0.5rem; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; ${statusStyle}">
                        <span style="word-break: break-word; flex: 1;">${clue.text}</span>
                        <div style="display: flex; align-items: center; gap: 0.4rem;">
                          <i data-lucide="check" class="status-clue-btn" data-team="${activeNbTeam}" data-num="${i}" data-idx="${clue.originalIdx}" data-status="confirmed" style="width: 14px; height: 14px; cursor: pointer; color: ${clue.status === 'confirmed' ? '#10b981' : 'var(--stone-600)'};"></i>
                          <i data-lucide="slash" class="status-clue-btn" data-team="${activeNbTeam}" data-num="${i}" data-idx="${clue.originalIdx}" data-status="wrong" style="width: 14px; height: 14px; cursor: pointer; color: ${clue.status === 'wrong' ? '#ef4444' : 'var(--stone-600)'};"></i>
                          <i data-lucide="x" class="remove-clue-btn" data-team="${activeNbTeam}" data-num="${i}" data-idx="${clue.originalIdx}" style="width: 14px; height: 14px; cursor: pointer; opacity: 0.4;"></i>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div style="display: flex; gap: 0.5rem;">
            <input type="text" class="clue-input" data-team="${activeNbTeam}" data-num="${i}" placeholder="${t.addClue}" style="flex: 1; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); border-radius: 0.4rem; padding: 0.4rem; color: white; font-size: 0.8rem; outline: none;">
            <button class="add-clue-btn icon-btn" data-team="${activeNbTeam}" data-num="${i}" style="background: var(--stone-800); border-radius: 0.4rem; padding: 0.4rem;"><i data-lucide="plus"></i></button>
          </div>
        </div>
      `;
    }
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  updateModalsUI() {
    const t = translations[this.state.language];
    const s = this.state;

    // Reset Modal
    const resetTitle = document.getElementById('reset-title');
    const resetText = document.getElementById('reset-text');
    const resetCancel = document.getElementById('reset-cancel-btn');
    const resetConfirm = document.getElementById('reset-confirm-btn');
    if (resetTitle) resetTitle.textContent = t.newGameTitle;
    if (resetText) resetText.textContent = t.newGameText;
    if (resetCancel) resetCancel.textContent = t.cancel;
    if (resetConfirm) resetConfirm.textContent = t.start;

    // Notebook Modal
    const notebookTitle = document.getElementById('notebook-title');
    if (notebookTitle) notebookTitle.textContent = t.notebook;
    this.renderNotebook();

    // Score Modal
    const scoreTitle = document.getElementById('score-title');
    const scoreWhite = document.getElementById('score-white-team');
    const scoreGrey = document.getElementById('score-grey-team');
    if (scoreTitle) scoreTitle.textContent = t.scoreTitle;
    if (scoreWhite) scoreWhite.textContent = t.whiteTeam;
    if (scoreGrey) scoreGrey.textContent = t.greyTeam;
    document.querySelectorAll('.intercept-label').forEach(el => el.textContent = t.intercepts);
    document.querySelectorAll('.miss-label').forEach(el => el.textContent = t.miscommunications);
    
    const wIntercept = document.getElementById('white-intercept');
    const wMiss = document.getElementById('white-miss');
    const gIntercept = document.getElementById('grey-intercept');
    const gMiss = document.getElementById('grey-miss');
    if (wIntercept) wIntercept.textContent = s.scores.white.intercept;
    if (wMiss) wMiss.textContent = s.scores.white.miss;
    if (gIntercept) gIntercept.textContent = s.scores.grey.intercept;
    if (gMiss) gMiss.textContent = s.scores.grey.miss;

    // Rules Modal
    const rulesTitle = document.getElementById('rules-title');
    if (rulesTitle) rulesTitle.textContent = t.rulesTitle;
    const rulesContent = document.getElementById('rules-content');
    if (rulesContent) {
      const r = t.rules;
      rulesContent.innerHTML = `
        <div style="margin-bottom: 1.5rem;"><h3 style="color: var(--text-main); font-weight: bold; margin-bottom: 0.5rem;">${r.goalTitle}</h3><p>${r.goalText}</p></div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem;">
          <div style="background: rgba(16, 185, 129, 0.1); padding: 0.75rem; border-radius: 0.5rem; border: 1px solid rgba(16, 185, 129, 0.2);"><div style="color: #10b981; font-weight: bold;">${t.victory}</div><p style="font-size: 0.75rem;">${r.victoryText}</p></div>
          <div style="background: rgba(248, 113, 113, 0.1); padding: 0.75rem; border-radius: 0.5rem; border: 1px solid rgba(248, 113, 113, 0.2);"><div style="color: #f87171; font-weight: bold;">${t.defeat}</div><p style="font-size: 0.75rem;">${r.defeatText}</p></div>
        </div>
        <div><h3 style="color: var(--text-main); font-weight: bold; margin-bottom: 0.5rem;">${r.gameplayTitle}</h3><ul style="list-style: none;">
            <li style="margin-bottom: 0.5rem;"><span style="color: #10b981; font-weight: bold;">1. ${r.step1Title}</span> ${r.step1Text}</li>
            <li style="margin-bottom: 0.5rem;"><span style="color: #10b981; font-weight: bold;">2. ${r.step2Title}</span> ${r.step2Text}</li>
            <li style="margin-bottom: 0.5rem;"><span style="color: #10b981; font-weight: bold;">3. ${r.step3Title}</span> ${r.step3Text}</li>
            <li style="margin-bottom: 0.5rem;"><span style="color: #10b981; font-weight: bold;">4. ${r.step4Title}</span> ${r.step4Text}</li>
            <li style="margin-bottom: 0.5rem;"><span style="color: #10b981; font-weight: bold;">5. ${r.step5Title}</span> ${r.step5Text}</li>
          </ul></div>`;
    }

    // History Modal
    const historyTitle = document.getElementById('history-title');
    const historyTeam = document.getElementById('history-team-name');
    if (historyTitle) historyTitle.textContent = t.archive;
    if (historyTeam) {
      historyTeam.textContent = s.currentTeam === 'white' ? t.whiteTeam : t.greyTeam;
      historyTeam.style.color = s.currentTeam === 'white' ? 'var(--emerald-500)' : 'var(--stone-400)';
    }
    this.renderHistory();

    // Gen Modal
    const genTitle = document.getElementById('keyword-gen-title');
    const genText = document.getElementById('keyword-gen-text');
    const dictsTitle = document.getElementById('dictionaries-title');
    const genConfirm = document.getElementById('keyword-gen-confirm-btn');
    if (genTitle) genTitle.textContent = t.genWords;
    if (genText) genText.textContent = t.genWordsText;
    if (dictsTitle) dictsTitle.textContent = t.dictionariesTitle;
    if (genConfirm) genConfirm.textContent = t.confirm;

    // Word Selector Modal
    const wordSelectorTitle = document.getElementById('word-selector-title');
    const wordSelectorSaveBtn = document.getElementById('word-selector-save-btn');
    if (wordSelectorTitle) wordSelectorTitle.textContent = t.wordSelectorTitle;
    if (wordSelectorSaveBtn) wordSelectorSaveBtn.textContent = t.save;

    // Theme Modal
    const themeTitle = document.getElementById('theme-title');
    if (themeTitle) themeTitle.textContent = t.themeTitle;
    
    const themeList = document.getElementById('theme-list');
    if (themeList) {
      const themes = [
        { id: 'theme-crt', name: t.themeCRT },
        { id: 'theme-paper', name: t.themePaper },
        { id: 'theme-paper-plus', name: t.themePaperPlus },
        { id: 'theme-modern', name: t.themeModern }
      ];
      themeList.innerHTML = themes.map(theme => `
        <div class="theme-item" data-id="${theme.id}" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-radius: 0.75rem; border: 1px solid ${s.theme === theme.id ? 'var(--accent)' : 'var(--border-color)'}; cursor: pointer;">
          <span style="font-weight: 700; color: ${s.theme === theme.id ? 'var(--accent)' : 'var(--text-main)'}">${theme.name}</span>
          ${s.theme === theme.id ? '<i data-lucide="check" style="width: 20px; height: 20px; color: var(--accent);"></i>' : ''}
        </div>
      `).join('');
    }

    // Challenge Modal
    const chalTitle = document.getElementById('challenge-title');
    if (chalTitle) chalTitle.textContent = t.challengeMode;
    const chalToggleLabel = document.getElementById('challenge-toggle-label');
    if (chalToggleLabel) chalToggleLabel.textContent = s.challengeMode ? t.hide : t.show;
    
    const masterToggle = document.getElementById('challenge-master-toggle');
    const toggleKnob = document.getElementById('challenge-toggle-knob');
    if (masterToggle && toggleKnob) {
      masterToggle.style.background = s.challengeMode ? 'var(--emerald-600)' : 'var(--stone-800)';
      toggleKnob.style.left = s.challengeMode ? '2rem' : '0.25rem';
    }

    const chalSettingsList = document.getElementById('challenge-settings-list');
    if (chalSettingsList) {
      const settings = [
        { id: 'eachTeam', name: t.challengeSettings.eachTeam },
        { id: 'bothTeams', name: t.challengeSettings.bothTeams },
        { id: 'probability30', name: t.challengeSettings.probability30 },
        { id: 'probability20Each', name: t.challengeSettings.probability20Each }
      ];
      chalSettingsList.innerHTML = settings.map(opt => `
        <div class="challenge-setting-item" data-id="${opt.id}" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-radius: 0.75rem; border: 1px solid ${s.challengeSetting === opt.id ? 'var(--yellow-500)' : 'var(--border-color)'}; cursor: pointer; opacity: ${s.challengeMode ? 1 : 0.5}; pointer-events: ${s.challengeMode ? 'auto' : 'none'}; transition: all 0.2s;">
          <span style="font-weight: 700; color: ${s.challengeSetting === opt.id ? 'var(--yellow-500)' : 'var(--text-main)'}">${opt.name}</span>
          ${s.challengeSetting === opt.id ? '<i data-lucide="check" style="width: 20px; height: 20px; color: var(--yellow-500);"></i>' : ''}
        </div>
      `).join('');
    }

    const chalPoolTitle = document.getElementById('challenges-pool-title');
    if (chalPoolTitle) chalPoolTitle.textContent = t.challengePool;

    // Update Select All button text and state
    const chalSelectAllBtn = document.getElementById('challenge-select-all-btn');
    if (chalSelectAllBtn) {
      const tKeys = Object.keys(t.challenges);
      const allChecked = s.enabledChallenges.length === tKeys.length;
      chalSelectAllBtn.textContent = allChecked ? t.deselectAllChallenges : t.selectAllChallenges;
      chalSelectAllBtn.style.color = allChecked ? 'var(--stone-400)' : 'var(--yellow-500)';
      chalSelectAllBtn.style.borderColor = allChecked ? 'var(--stone-400)' : 'var(--yellow-500)';
    }

    const chalPoolList = document.getElementById('challenge-pool-list');
    if (chalPoolList) {
      chalPoolList.innerHTML = Object.keys(t.challenges).map(key => {
        const isEnabled = s.enabledChallenges.includes(key);
        return `
          <div class="challenge-pool-item" data-id="${key}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid ${isEnabled ? 'var(--yellow-500)' : 'var(--border-color)'}; cursor: pointer; opacity: ${s.challengeMode ? 1 : 0.5}; pointer-events: ${s.challengeMode ? 'auto' : 'none'}; transition: all 0.2s;">
            <div style="display: flex; flex-direction: column; gap: 0.125rem;">
              <span style="font-size: 0.875rem; font-weight: 700; color: ${isEnabled ? 'var(--text-main)' : 'var(--text-dim)'};">${t.challenges[key].title}</span>
              <span style="font-size: 0.65rem; color: var(--text-dim); line-height: 1.2;">${t.challenges[key].desc}</span>
            </div>
            <input type="checkbox" ${isEnabled ? 'checked' : ''} style="width: 1.25rem; height: 1.25rem; accent-color: var(--yellow-500); cursor: pointer; pointer-events: none;">
          </div>
        `;
      }).join('');
    }

    const dictList = document.getElementById('dictionaries-list');
    const selectAllContainer = document.getElementById('select-all-container');
    
    if (dictList && selectAllContainer) {
      const allChecked = s.availableDictionaries.every(d => d.checked);
      
      selectAllContainer.innerHTML = `
        <div id="select-all-dicts" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid ${allChecked ? 'var(--accent)' : 'var(--border-color)'}; transition: all 0.2s; cursor: pointer; margin-bottom: 0.75rem;">
          <span style="font-size: 0.875rem; font-weight: 800; color: ${allChecked ? 'var(--accent)' : 'var(--text-main)'}; text-transform: uppercase; letter-spacing: 0.05em;">${t.selectAll}</span>
          <input type="checkbox" ${allChecked ? 'checked' : ''} style="width: 1.25rem; height: 1.25rem; accent-color: var(--accent); cursor: pointer; pointer-events: none;">
        </div>
      `;

      dictList.innerHTML = s.availableDictionaries.map(dict => `
        <div class="dictionary-item" data-id="${dict.id}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid ${dict.checked ? 'var(--accent)' : 'var(--border-color)'}; transition: all 0.2s; cursor: pointer;">
          <div style="display: flex; flex-direction: column; gap: 0.125rem;">
            <span style="font-size: 0.875rem; font-weight: 700; color: ${dict.checked ? 'var(--text-main)' : 'var(--text-dim)'};">${s.language === 'ru' ? dict.nameRU : dict.nameEN}</span>
            <span style="margin-top: 0.15rem; font-size: 0.65rem; color: var(--text-dim); letter-spacing: 0.05em;">${s.language === 'ru' ? dict.descriptionRu : dict.descriptionEn}</span>
          </div>
          <input type="checkbox" ${dict.checked ? 'checked' : ''} style="width: 1.25rem; height: 1.25rem; accent-color: var(--accent); cursor: pointer; pointer-events: none;">
        </div>
      `).join('');
    }

    // Selector Modal
    const selectorTitle = document.getElementById('word-selector-title');
    const selectorSave = document.getElementById('word-selector-save-btn');
    if (selectorTitle) selectorTitle.textContent = t.manualSelect;
    if (selectorSave) selectorSave.textContent = t.save;

    // Summary Modal
    const summaryTitle = document.getElementById('summary-title');
    const summaryResetBtn = document.getElementById('summary-reset-btn');
    if (summaryTitle) summaryTitle.textContent = t.summaryTitle;
    if (summaryResetBtn) summaryResetBtn.textContent = t.start;
    this.renderSummary();
  },

  renderSummary() {
    const t = translations[this.state.language];
    const s = this.state;
    const container = document.getElementById('summary-content');
    if (!container) return;

    const getWinner = () => {
      if (s.scores.white.intercept >= 2) return 'white';
      if (s.scores.grey.intercept >= 2) return 'grey';
      if (s.scores.white.miss >= 2) return 'grey';
      if (s.scores.grey.miss >= 2) return 'white';
      return null;
    };

    const winner = getWinner();
    
    const getAvgTime = (team) => {
      const times = s.associationTimes[team];
      if (times.length === 0) return 0;
      const sum = times.reduce((acc, t) => acc + t.time, 0);
      return Math.round(sum / times.length / 1000);
    };

    let html = '';
    
    if (winner) {
      html += `
        <div style="text-align: center; margin-bottom: 2rem; padding: 1.5rem; background: rgba(16, 185, 129, 0.1); border: 2px solid var(--emerald-500); border-radius: 1rem; animation: pulse 2s infinite;">
          <div style="font-size: 0.75rem; color: var(--emerald-500); font-weight: 800; letter-spacing: 0.2em; margin-bottom: 0.5rem;">${t.winner}</div>
          <div style="font-size: 1.5rem; font-weight: 900; text-transform: uppercase;">${winner === 'white' ? t.whiteTeam : t.greyTeam}</div>
        </div>
      `;
    }

    // Stats Row
    html += `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 2rem;">
        <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.05); text-align: center;">
          <div style="font-size: 0.65rem; color: var(--stone-500); text-transform: uppercase; margin-bottom: 0.25rem;">${t.whiteTeam} ${t.avgTime}</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--emerald-500);">${getAvgTime('white')}${t.sec}</div>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.05); text-align: center;">
          <div style="font-size: 0.65rem; color: var(--stone-500); text-transform: uppercase; margin-bottom: 0.25rem;">${t.greyTeam} ${t.avgTime}</div>
          <div style="font-size: 1.25rem; font-weight: 700; color: var(--stone-400);">${getAvgTime('grey')}${t.sec}</div>
        </div>
      </div>
    `;

    // Game Log
    if (s.gameLog.length > 0) {
      html += `
        <div style="margin-bottom: 2rem;">
          <h3 style="font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: var(--stone-500); margin-bottom: 0.75rem; padding-left: 0.25rem;">${t.gameLog}</h3>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${s.gameLog.map(entry => {
              const teamName = entry.team === 'white' ? t.whiteTeam : t.greyTeam;
              const teamColor = entry.team === 'white' ? 'var(--emerald-500)' : 'var(--stone-400)';
              const eventText = entry.type === 'intercept' ? t.interceptEvent : t.missEvent;
              return `
                <div style="background: rgba(255,255,255,0.02); padding: 0.75rem; border-radius: 0.6rem; border-left: 3px solid ${teamColor}; font-size: 0.8rem; display: flex; align-items: center; gap: 0.75rem;">
                  <span style="font-family: monospace; font-weight: bold; color: var(--stone-600);">R${entry.round}</span>
                  <span><b style="color: ${teamColor}">${teamName}</b> ${eventText}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    ['white', 'grey'].forEach(team => {
      const isWhite = team === 'white';
      const teamColor = isWhite ? 'var(--emerald-500)' : 'var(--stone-400)';
      const teamName = isWhite ? t.whiteTeam : t.greyTeam;
      const intercepts = s.interceptRounds[team];

      html += `
        <div style="margin-bottom: 2rem; border: 1px solid rgba(255,255,255,0.05); border-radius: 1rem; overflow: hidden; background: rgba(255,255,255,0.02);">
          <div style="padding: 0.75rem 1rem; background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: 800; color: ${teamColor}; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.875rem;">${teamName}</span>
            <div style="display: flex; gap: 0.5rem;">
              ${intercepts.map(r => `<span style="background: var(--yellow-500); color: black; font-size: 0.6rem; font-weight: 900; padding: 0.1rem 0.4rem; border-radius: 0.25rem;">${t.round} ${r} INTERCEPT</span>`).join('')}
            </div>
          </div>
          <div style="padding: 1rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            ${s.teamWords[team].map((word, i) => `
              <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                  <span style="font-family: monospace; font-weight: 900; color: ${teamColor}; opacity: 0.5;">#${i + 1}</span>
                  <span style="font-weight: 800; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em;">${word}</span>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                  ${(() => {
                    const clues = s.teamClues[team][i + 1];
                    if (clues.length === 0) return `<span style="font-size: 0.65rem; color: var(--stone-600); font-style: italic;">${t.noData}</span>`;
                    
                    // Sort clues by round
                    const sortedClues = [...clues].sort((a, b) => {
                      const rA = typeof a === 'string' ? 0 : (a.round || 0);
                      const rB = typeof b === 'string' ? 0 : (b.round || 0);
                      return rA - rB;
                    });

                    return sortedClues.map(clueObj => {
                      const clue = typeof clueObj === 'string' ? { text: clueObj, status: 'normal', round: '?' } : clueObj;
                      let style = 'font-size: 0.65rem; color: var(--stone-400); background: rgba(255,255,255,0.05); padding: 0.15rem 0.4rem; border-radius: 0.3rem;';
                      if (clue.status === 'confirmed') style += 'color: #10b981; background: rgba(16, 185, 129, 0.1);';
                      if (clue.status === 'wrong') style += 'opacity: 0.3; text-decoration: line-through;';
                      return `<span style="${style}">${clue.text} <small style="opacity: 0.5;">R${clue.round}</small></span>`;
                    }).join('');
                  })()}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  renderHistory() {
    const t = translations[this.state.language];
    const list = document.getElementById('history-list');
    if (!list) return;
    const s = this.state;
    const deck = s.currentTeam === 'white' ? s.whiteDeck : s.greyDeck;
    const history = deck.slice(0, s.round);
    
    if (history.length === 0) {
      list.innerHTML = `<div class="history-empty">${t.noData}</div>`;
      return;
    }
    list.innerHTML = history.map((code, i) => `
      <div class="history-item" style="animation-delay: ${i * 0.05}s">
        <div class="history-round-info">
          <span class="history-round-label">${t.round} ${i + 1}</span>
          <span class="history-status" style="color: ${(i + 1) === s.round ? 'var(--yellow-500)' : 'var(--stone-600)'}">${(i + 1) === s.round ? t.current : t.completed}</span>
        </div>
        <span class="history-code">${code.replace(/\./g, ' ')}</span>
      </div>
    `).reverse().join('');
  },

  showModal(id) {
    audio.play('click');
    const modal = document.getElementById(id);
    if (!modal) return;
    
    this.updateModalsUI();
    
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
  },

  hideModal(id) {
    audio.play('click');
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('show');
    setTimeout(() => modal.style.display = 'none', 300);
  },

  animateCardTransition(stateUpdateFn) {
    const card = document.getElementById('code-card');
    if (card) {
      card.classList.remove('card-animation-enter');
      card.classList.add('card-animation-exit');
      setTimeout(() => {
        stateUpdateFn();
        this.updateUI();
        const newCard = document.getElementById('code-card');
        if (newCard) {
          newCard.classList.remove('card-animation-exit');
          void newCard.offsetWidth;
          newCard.classList.add('card-animation-enter');
        }
      }, 300);
    } else {
      stateUpdateFn();
      this.updateUI();
    }
  }
};

import { gameState as game } from './game-state.js';
import { uiRender as ui } from './ui-render.js';
import { audio } from './audio.js';
import { translations } from './constants.js';

// Controller Logic
const controller = {
  revealStartTime: null,
  unsafePosStartTime: null,
  alertActiveUntil: null,
  orientationSafe: true,
  wakeLock: null,

  init() {
    audio.init();
    ui.init(game);
    game.init();
    ui.updateUI();
    this.bindEvents();
    this.restoreWakeLock();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.restoreWakeLock();
    });
    const persist = () => game.persist();
    window.addEventListener('pagehide', persist);
    window.addEventListener('beforeunload', persist);
  },

  async restoreWakeLock() {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try { this.wakeLock = await navigator.wakeLock.request('screen'); }
    catch (error) { console.info('Screen Wake Lock unavailable:', error.message); }
  },

  vibrate(pattern) {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  },

  bindEvents() {
    // Header
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.onclick = () => {
      game.toggleLanguage();
      audio.play('switch');
      ui.updateUI();
    };

    const settingsBtn = document.getElementById('settings-btn');
    if (settingsBtn) settingsBtn.onclick = () => ui.showModal('settings-modal');
    const openFromSettings = (buttonId, modalId) => {
      const button = document.getElementById(buttonId);
      if (button) button.onclick = () => {
        this.vibrate(20);
        ui.hideModal('settings-modal');
        ui.showModal(modalId);
      };
    };
    openFromSettings('settings-keywords-btn', 'keyword-gen-modal');
    openFromSettings('settings-theme-btn', 'theme-modal');
    openFromSettings('settings-challenge-btn', 'challenge-modal');

    const scoreBtn = document.getElementById('score-btn');
    if (scoreBtn) scoreBtn.onclick = () => { this.vibrate(20); ui.showModal('score-modal'); };

    const rulesBtn = document.getElementById('rules-btn');
    if (rulesBtn) rulesBtn.onclick = () => { this.vibrate(20); ui.showModal('rules-modal'); };

    const reinstallBtn = document.getElementById('reinstall-app-btn');
    if (reinstallBtn) reinstallBtn.onclick = async () => {
      reinstallBtn.disabled = true;
      reinstallBtn.textContent = game.language === 'ru' ? 'Обновление кэша…' : 'Refreshing cache…';
      try {
        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.getRegistration();
          if (registration) await registration.update();
        }
        if ('caches' in window) {
          const appCachePrefix = 'dicrip-decoder-companion-v1-';
          const appCaches = (await caches.keys()).filter(key => key.startsWith(appCachePrefix));
          await Promise.all(appCaches.map(key => caches.delete(key)));
        }
        window.location.reload();
      } catch (error) {
        console.error('Could not refresh app cache:', error);
        window.location.reload();
      }
    };

    const masterToggle = document.getElementById('challenge-master-toggle');
    if (masterToggle) masterToggle.onclick = () => {
      audio.play('switch');
      game.toggleChallengeMode();
      ui.updateUI();
    };

    const chalSettingsList = document.getElementById('challenge-settings-list');
    if (chalSettingsList) chalSettingsList.onclick = (e) => {
      const item = e.target.closest('.challenge-setting-item');
      if (item) {
        audio.play('click');
        game.setChallengeSetting(item.dataset.id);
        ui.updateUI();
      }
    };

    const chalPoolList = document.getElementById('challenge-pool-list');
    if (chalPoolList) chalPoolList.onclick = (e) => {
      const item = e.target.closest('.challenge-pool-item');
      if (item) {
        audio.play('click');
        game.toggleChallenge(item.dataset.id);
        ui.updateUI();
      }
    };

    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) soundBtn.onclick = () => {
      audio.toggleMute();
      ui.updateUI();
    };

    const titleText = document.getElementById('title-text');
    if (titleText) {
      titleText.style.cursor = 'pointer';
      titleText.onclick = () => { this.vibrate(20); ui.showModal('reset-modal'); };
    }

    // Teams
    const whiteTeamBtn = document.getElementById('team-white-btn');
    const greyTeamBtn = document.getElementById('team-grey-btn');
    if (whiteTeamBtn) whiteTeamBtn.onclick = () => this.toggleTeam('white');
    if (greyTeamBtn) greyTeamBtn.onclick = () => this.toggleTeam('grey');

    // Rounds
    const prevRoundBtn = document.getElementById('prev-round-btn');
    const nextRoundBtn = document.getElementById('next-round-btn');
    if (prevRoundBtn) prevRoundBtn.onclick = () => {
      if (game.round > 1) {
        this.vibrate([20, 20]);
        audio.play('click');
        this.vibrate([20, 20]);
        ui.animateCardTransition(() => {
          game.round--;
          game.isRevealed = false;
          game.roundStartTime = Date.now();
          if (game.challengeMode) game.generateChallengesForRound(game.round);
          game.saveGameProgress();
        });
      }
    };
    if (nextRoundBtn) nextRoundBtn.onclick = () => {
      if (game.round < 24) {
        this.vibrate([20, 20]);
        audio.play('click');
        this.vibrate([20, 20]);
        ui.animateCardTransition(() => {
          game.round++;
          game.isRevealed = false;
          game.roundStartTime = Date.now();
          if (game.challengeMode) game.generateChallengesForRound(game.round);
          game.saveGameProgress();
        });
      }
    };

    // Timer
    const timerToggleBtn = document.getElementById('timer-toggle-btn');
    const timerResetBtn = document.getElementById('timer-reset-btn');
    const timerSettingsBtn = document.getElementById('timer-settings-btn');
    if (timerToggleBtn) timerToggleBtn.onclick = () => this.toggleTimer();
    if (timerResetBtn) timerResetBtn.onclick = () => {
      this.vibrate(20);
      game.resetTimer();
      ui.updateUI();
    };
    if (timerSettingsBtn) timerSettingsBtn.onclick = () => {
      this.vibrate(20);
      audio.play('click');
      game.timer.showSettings = !game.timer.showSettings;
      ui.updateUI();
    };

    // Preset duration buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.onclick = () => {
        const d = parseInt(btn.dataset.duration);
        audio.play('click');
        game.timer.duration = d;
        game.timer.customDuration = null;
        game.timer.timeLeft = d;
        game.timer.isActive = false;
        if (game.timer.interval) clearInterval(game.timer.interval);
        game.timer.showSettings = false;
        ui.updateUI();
      };
    });

    // Custom duration input
    const customDurationInput = document.getElementById('custom-duration-input');
    const setCustomDurationBtn = document.getElementById('set-custom-duration-btn');
    if (setCustomDurationBtn && customDurationInput) {
      setCustomDurationBtn.onclick = () => {
        const val = parseInt(customDurationInput.value);
        if (val >= 5 && val <= 600) {
          audio.play('click');
          game.timer.duration = val;
          game.timer.customDuration = val;
          game.timer.timeLeft = val;
          game.timer.isActive = false;
          if (game.timer.interval) clearInterval(game.timer.interval);
          game.timer.showSettings = false;
          ui.updateUI();
        } else {
          audio.play('alarm');
          alert('Введите число от 5 до 600 секунд');
        }
      };
      customDurationInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          setCustomDurationBtn.onclick();
        }
      };
    }

    // Timer sound toggle
    const timerSoundToggle = document.getElementById('timer-sound-toggle');
    if (timerSoundToggle) {
      timerSoundToggle.onclick = () => {
        audio.play('click');
        game.timer.alertEnabled = !game.timer.alertEnabled;
        ui.updateUI();
      };
    }

    // Keywords
    const toggleKeywordsBtn = document.getElementById('toggle-keywords-visibility');
    if (toggleKeywordsBtn) toggleKeywordsBtn.onclick = () => {
      this.vibrate(20);
      audio.play('click');
      game.hideKeywords = !game.hideKeywords;
      ui.renderKeywords();
      if (window.lucide) window.lucide.createIcons();
    };

    const manualSelectBtn = document.getElementById('manual-select-btn');
    if (manualSelectBtn) manualSelectBtn.onclick = () => this.showWordSelector();
    
    // Delegate replace button clicks
    const keywordsContent = document.getElementById('keywords-content');
    if (keywordsContent) keywordsContent.onclick = (e) => {
      const btn = e.target.closest('.replace-btn');
      if (btn) {
        const index = parseInt(btn.dataset.index);
        this.replaceWord(index);
      }
    };

    // Card
    const card = document.getElementById('code-card');
    const toggleRevealBtn = document.getElementById('toggle-reveal-btn');
    const toggleReveal = () => {
      audio.play('pickup');
      if (!game.isRevealed) {
        game.recordAssociationTime(game.currentTeam);
        this.vibrate(30);
        
        // Trigger scan animation
        card.classList.remove('revealing');
        void card.offsetWidth; // Force reflow
        card.classList.add('revealing');
      }
      game.isRevealed = !game.isRevealed;
      game.persist();
      ui.updateUI();
    };
    if (card) card.onclick = toggleReveal;
    if (toggleRevealBtn) toggleRevealBtn.onclick = toggleReveal;

    // History
    const historyBtn = document.getElementById('history-btn');
    if (historyBtn) historyBtn.onclick = () => { this.vibrate(20); ui.showModal('history-modal'); };

    // Notebook
    const notebookBtn = document.getElementById('notebook-btn');
    const nbWhiteBtn = document.getElementById('nb-team-white-btn');
    const nbGreyBtn = document.getElementById('nb-team-grey-btn');
    
    if (notebookBtn) notebookBtn.onclick = () => {
      this.vibrate(20);
      audio.play('click');
      // Переключаем на противоположную команду при открытии блокнота
      const oppositeTeam = game.currentTeam === 'white' ? 'grey' : 'white';
      nbWhiteBtn.classList.toggle('active', oppositeTeam === 'white');
      nbGreyBtn.classList.toggle('active', oppositeTeam === 'grey');
      ui.renderNotebook(); // Сначала перерисовываем контент
      ui.showModal('notebook-modal');
    };

    const switchNbTeam = (team) => {
      this.vibrate(20);
      audio.play('switch');
      nbWhiteBtn.classList.toggle('active', team === 'white');
      nbGreyBtn.classList.toggle('active', team === 'grey');
      ui.renderNotebook();
    };
    if (nbWhiteBtn) nbWhiteBtn.onclick = () => switchNbTeam('white');
    if (nbGreyBtn) nbGreyBtn.onclick = () => switchNbTeam('grey');

    const nbGrid = document.getElementById('notebook-grid');
    if (nbGrid) {
      nbGrid.onclick = (e) => {
        const addBtn = e.target.closest('.add-clue-btn');
        if (addBtn) {
          const team = addBtn.dataset.team;
          const num = addBtn.dataset.num;
          const input = nbGrid.querySelector(`.clue-input[data-team="${team}"][data-num="${num}"]`);
          if (input && input.value) {
            audio.play('click');
            game.addClue(team, num, input.value);
            input.value = '';
            ui.renderNotebook();
          }
        }

        const statusBtn = e.target.closest('.status-clue-btn');
        if (statusBtn) {
          audio.play('click');
          game.toggleClueStatus(
            statusBtn.dataset.team,
            statusBtn.dataset.num,
            parseInt(statusBtn.dataset.idx),
            statusBtn.dataset.status
          );
          ui.renderNotebook();
        }

        const removeBtn = e.target.closest('.remove-clue-btn');
        if (removeBtn) {
          audio.play('click');
          game.removeClue(removeBtn.dataset.team, removeBtn.dataset.num, parseInt(removeBtn.dataset.idx));
          ui.renderNotebook();
        }
      };

      nbGrid.onkeydown = (e) => {
        if (e.key === 'Enter') {
          const input = e.target.closest('.clue-input');
          if (input && input.value) {
            audio.play('click');
            game.addClue(input.dataset.team, input.dataset.num, input.value);
            input.value = '';
            ui.renderNotebook();
          }
        }
      };
    }

    // Modals Close
    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.onclick = (e) => {
        this.vibrate(15);
        const modalId = e.target.closest('.modal-overlay').id;
        if (modalId === 'keyword-gen-modal') game.ensureAtLeastOneDictionary();
        if (modalId === 'summary-modal') {
          game.undoGameOver();
          ui.updateUI();
        }
        ui.hideModal(modalId);
      };
    });
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.onclick = (e) => { 
        if (e.target === modal) {
          this.vibrate(15);
          if (modal.id === 'keyword-gen-modal') game.ensureAtLeastOneDictionary();
          if (modal.id === 'summary-modal') {
            game.undoGameOver();
            ui.updateUI();
          }
          ui.hideModal(modal.id); 
        }
      };
    });

    // Reset Confirm
    const resetCancelBtn = document.getElementById('reset-cancel-btn');
    const resetConfirmBtn = document.getElementById('reset-confirm-btn');
    if (resetCancelBtn) resetCancelBtn.onclick = () => { this.vibrate(15); ui.hideModal('reset-modal'); };
    if (resetConfirmBtn) resetConfirmBtn.onclick = () => {
      this.vibrate([35, 25, 35]);
      audio.play('click');
      game.startNewGame();
      ui.updateUI();
      ui.hideModal('reset-modal');
    };

    // Summary Reset
    const summaryResetBtn = document.getElementById('summary-reset-btn');
    if (summaryResetBtn) summaryResetBtn.onclick = () => {
      this.vibrate([35, 25, 35]);
      audio.play('click');
      game.startNewGame();
      ui.updateUI();
      ui.hideModal('summary-modal');
      ui.hideModal('score-modal');
    };

    // Gen Confirm
    const genConfirmBtn = document.getElementById('keyword-gen-confirm-btn');
    if (genConfirmBtn) genConfirmBtn.onclick = () => {
      this.vibrate(25);
      game.ensureAtLeastOneDictionary();
      game.generateNewKeywords();
      ui.updateUI();
      ui.hideModal('keyword-gen-modal');
    };

    // Theme toggle delegate
    const themeList = document.getElementById('theme-list');
    if (themeList) themeList.onclick = (e) => {
      const item = e.target.closest('.theme-item');
      if (item) {
        this.vibrate(20);
        const id = item.dataset.id;
        audio.play('click');
        game.setTheme(id);
        ui.updateUI();
        ui.hideModal('theme-modal');
      }
    };
// Dictionary toggle delegate
const dictList = document.getElementById('dictionaries-list');
const selectAllContainer = document.getElementById('select-all-container');

if (selectAllContainer) {
  selectAllContainer.onclick = () => {
    controller.vibrate(20);
    audio.play('click');
    const allChecked = game.availableDictionaries.every(d => d.checked);
    game.availableDictionaries.forEach(d => d.checked = !allChecked);
    game.saveDictionarySettings();
    ui.updateModalsUI();
  };
}
if (dictList) {
  dictList.onclick = (e) => {
    const item = e.target.closest('.dictionary-item');
    if (item) {
      controller.vibrate(15);
      const id = item.dataset.id;
      audio.play('click');
      game.toggleDictionary(id);
      ui.updateModalsUI();
    }
  };
}

// Challenge select all button
const challengeSelectAllBtn = document.getElementById('challenge-select-all-btn');
if (challengeSelectAllBtn) {
  challengeSelectAllBtn.onclick = () => {
    controller.vibrate(20);
    audio.play('click');
    game.toggleAllChallenges();
    ui.updateModalsUI();
  };
}    // Word Selector
    const wordSelectorSaveBtn = document.getElementById('word-selector-save-btn');
    if (wordSelectorSaveBtn) wordSelectorSaveBtn.onclick = () => { this.vibrate(25); this.saveManualWords(); };

    // Hover sounds for buttons
    document.addEventListener('mouseover', (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
        // Hover feedback is sound-only; touch feedback is handled on actions.
        if (e.pointerType !== 'touch') audio.play('hover');
      }
    });

    // Surveillance System (Anti-cheat)
    window.addEventListener('deviceorientation', (event) => {
      // If sensors are missing or zero (like on desktop), we treat it as safe to avoid annoying PC users
      if (event.beta === null || (event.beta === 0 && event.gamma === 0)) {
        this.orientationSafe = true;
        return;
      }

      // If phone is flat (beta tilt < 20 deg)
      const isFlat = Math.abs(event.beta) < 20 && Math.abs(event.gamma) < 20;
      this.orientationSafe = !isFlat;
    });

    // Monitor reveal state
    setInterval(() => {
      if (game.isRevealed) {
        if (!this.revealStartTime) this.revealStartTime = Date.now();
        
        if (!this.orientationSafe) {
          if (!this.unsafePosStartTime) this.unsafePosStartTime = Date.now();
        } else {
          this.unsafePosStartTime = null;
        }

        this.checkSecurity();
      } else {
        this.revealStartTime = null;
        this.unsafePosStartTime = null;
        this.alertActiveUntil = null;
        if (game.securityAlert) {
          game.securityAlert = false;
          ui.updateUI();
        }
      }
    }, 500);
  },

  checkSecurity() {
    const now = Date.now();
    const revealDuration = this.revealStartTime ? now - this.revealStartTime : 0;
    const unsafeDuration = this.unsafePosStartTime ? now - this.unsafePosStartTime : 0;

    const tooLong = revealDuration > 15000; // 15 seconds total
    const unsafeLong = unsafeDuration > 3000; // 3 seconds grace for bad position

    if (game.isRevealed && (tooLong || unsafeLong)) {
      // Trigger Alert
      game.securityAlert = true;
      this.alertActiveUntil = now + 3000; // Keep visual alert for 3 seconds to match sound
      audio.play('alarm');
      ui.updateUI();

      // Reset timers to allow repetitive triggering if code is not hidden
      if (tooLong) this.revealStartTime = now;
      if (unsafeLong) this.unsafePosStartTime = now;
    } else {
      // Clear alert only if minimum display time (3s) has passed
      // AND we are not currently in a violation state
      if (game.securityAlert && (!this.alertActiveUntil || now > this.alertActiveUntil)) {
        game.securityAlert = false;
        this.alertActiveUntil = null;
        ui.updateUI();
      }
    }
  },

  toggleTeam(team) {
    if (game.currentTeam !== team) {
      this.vibrate(25);
      audio.play('switch');
      ui.animateCardTransition(() => {
        game.currentTeam = team;
        game.isRevealed = false;
        game.hideKeywords = true;
        game.roundStartTime = Date.now();
      });
    }
  },

  toggleTimer() {
    if (game.timer.timeLeft === 0) game.timer.timeLeft = game.timer.duration;
    game.timer.isActive = !game.timer.isActive;
    game.persist();
    if (game.timer.isActive) {
      audio.play('click');
      // Hide alert overlay when timer starts
      const alertOverlay = document.getElementById('timer-alert-overlay');
      if (alertOverlay) alertOverlay.classList.remove('active');
      
      game.timer.interval = setInterval(() => {
        if (game.timer.timeLeft > 0) {
          game.timer.timeLeft--;
          game.persist();
          if (game.timer.timeLeft < 10 && game.timer.timeLeft > 0) audio.play('hover');
          if (game.timer.timeLeft === 0) {
            audio.play('alarm');
            this.vibrate(200);
            game.timer.isActive = false;
            if (game.timer.interval) clearInterval(game.timer.interval);
            // Show pulsing alert overlay
            if (game.timer.alertEnabled) {
              const alertOverlay = document.getElementById('timer-alert-overlay');
              if (alertOverlay) alertOverlay.classList.add('active');
            }
          }
          ui.updateTimerUI();
        }
      }, 1000);
    } else {
      audio.play('click');
      if (game.timer.interval) clearInterval(game.timer.interval);
    }
    ui.updateUI();
  },

  replaceWord(index) {
    this.vibrate(15);
    audio.play('click');
    let poolIndices = [];
    game.availableDictionaries.forEach(dict => {
      if (dict.checked) {
        const count = Math.min(dict.keywords.ru.length, dict.keywords.en.length);
        for (let i = 0; i < count; i++) {
          poolIndices.push({ dictId: dict.id, index: i, wordRU: dict.keywords.ru[i] });
        }
      }
    });

    if (poolIndices.length === 0) return;

    const usedRU = new Set();
    game.currentWordIndices.forEach(idxObj => {
      const dict = game.availableDictionaries.find(d => d.id === idxObj.dictId);
      if (dict) usedRU.add(dict.keywords.ru[idxObj.index]);
    });

    const available = poolIndices.filter(item => !usedRU.has(item.wordRU));
    
    if (available.length > 0) {
      const newItem = available[Math.floor(Math.random() * available.length)];
      const globalIdx = game.currentTeam === 'white' ? index : index + 4;
      game.currentWordIndices[globalIdx] = { dictId: newItem.dictId, index: newItem.index };
      localStorage.setItem('dicrip_decoder_companion_v1_word_indices', JSON.stringify(game.currentWordIndices));
      
      game.updateTeamWordsFromIndices();
      game.saveTeamWords();
      ui.renderKeywords();
      if (window.lucide) window.lucide.createIcons();
    }
  },

  showWordSelector() {
    const container = document.getElementById('word-selector-list');
    if (!container) return;
    
    const words = game.getCurrentTeamWords();
    const lang = game.language;
    const t = translations[lang];
    
    container.innerHTML = words[game.currentTeam].map((word, i) => {
      // Get both RU and EN words
      const ruWord = game.teamWords?.[game.currentTeam]?.[i] || '';
      const enWord = game.teamWordsEn?.[game.currentTeam]?.[i] || '';
      return `
      <div class="word-input-group" style="display: flex; flex-direction: column; gap: 0.5rem; padding: 0.75rem; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 0.75rem;">
        <label style="font-size: 0.7rem; color: var(--emerald-500); font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">${t.wordLabel} #${i + 1}</label>
        <div style="display: flex; flex-direction: column; gap: 0.25rem;">
          <label style="font-size: 0.65rem; color: var(--stone-500); font-weight: bold; text-transform: uppercase;">${t.russianLabel}</label>
          <input type="text" value="${ruWord}" class="word-input-ru" data-index="${i}" placeholder="${lang === 'ru' ? 'Введите слово на русском' : 'Enter Russian word'}" style="background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 0.625rem; border-radius: 0.5rem; outline: none; font-size: 0.875rem;">
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.25rem;">
          <label style="font-size: 0.65rem; color: var(--stone-500); font-weight: bold; text-transform: uppercase;">${t.englishLabel}</label>
          <input type="text" value="${enWord}" class="word-input-en" data-index="${i}" placeholder="${lang === 'ru' ? 'Введите слово на английском' : 'Enter English word'}" style="background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 0.625rem; border-radius: 0.5rem; outline: none; font-size: 0.875rem;">
        </div>
      </div>
    `}).join('');
    ui.showModal('word-selector-modal');
  },

  saveManualWords() {
    this.vibrate(25);
    const ruInputs = document.querySelectorAll('.word-input-ru');
    const enInputs = document.querySelectorAll('.word-input-en');
    
    const newWordsRu = Array.from(ruInputs).map(input => input.value.toUpperCase().trim());
    const newWordsEn = Array.from(enInputs).map(input => input.value.toUpperCase().trim());
    
    // Validate that both languages have non-empty values
    const ruValid = newWordsRu.every(w => w.length > 0);
    const enValid = newWordsEn.every(w => w.length > 0);
    
    const t = translations[game.language];
    
    if (ruValid && enValid) {
      game.teamWords[game.currentTeam] = newWordsRu;
      if (!game.teamWordsEn) {
        game.teamWordsEn = { white: [], grey: [] };
      }
      game.teamWordsEn[game.currentTeam] = newWordsEn;
      game.saveTeamWords();
      ui.updateUI();
      ui.hideModal('word-selector-modal');
    } else if (!ruValid && !enValid) {
      alert(t.fillBothLanguages);
    } else if (!ruValid) {
      alert(t.fillRussian);
    } else {
      alert(t.fillEnglish);
    }
  }
};

// Global Exposure for HTML onclicks (like in scoreboard)
window.game = {
  updateScore: (team, type, delta) => {
    controller.vibrate(delta > 0 ? 35 : 15);
    game.updateScore(team, type, delta);
    ui.updateUI();
  }
};

document.addEventListener('DOMContentLoaded', () => controller.init());

import { allDictionaries } from './DictionarysFolder/index.js';
import { audio } from './audio.js';
import { translations } from './constants.js';

// Namespace every persisted value so sibling GitHub Pages apps cannot collide.
const STORAGE_PREFIX = 'dicrip_decoder_companion_v1_';
const storage = {
  getItem(key) { return localStorage.getItem(STORAGE_PREFIX + key); },
  setItem(key, value) { localStorage.setItem(STORAGE_PREFIX + key, value); }
};

export const gameState = {
  language: storage.getItem('language') || 'ru',
  theme: storage.getItem('theme') || 'theme-crt',
  round: 1,
  whiteDeck: [],
  greyDeck: [],
  currentTeam: 'white',
  isRevealed: false,
  hideKeywords: true,
  scores: {
    white: { intercept: 0, miss: 0 },
    grey: { intercept: 0, miss: 0 }
  },
  interceptRounds: { white: [], grey: [] },
  isGameOver: false,
  securityAlert: false,
  lastPoint: null,
  gameLog: [],
  associationTimes: { white: [], grey: [] },
  roundStartTime: null,
  teamWords: { white: [], grey: [] },
  teamWordsEn: { white: [], grey: [] }, // English translations for manual words
  currentWordIndices: [],
  teamClues: {
    white: { 1: [], 2: [], 3: [], 4: [] },
    grey: { 1: [], 2: [], 3: [], 4: [] }
  },
  timer: {
    timeLeft: 60,
    duration: 60,
    customDuration: null, // Custom duration in seconds
    isActive: false,
    showSettings: false,
    interval: null,
    alertEnabled: true // Pulsing alert on timeout
  },
  availableDictionaries: [],
  challengeMode: storage.getItem('challenge_mode') === 'true',
  challengeSetting: storage.getItem('challenge_setting') || 'bothTeams', // eachTeam, bothTeams, probability30, probability20Each
  enabledChallenges: JSON.parse(storage.getItem('enabled_challenges')) || [
    'doubleIntercept', 'suddenDeath', 'backupChannel', 'adjectivesOnly',
    'blindGuess', 'blitz', 'antonymsOnly', 'rhymeTime', 'noVowels', 'actionOnly',
    'mirrorHints', 'shortWords', 'alliteration', 'echoSynonyms', 'movieMode',
    'sameLetter', 'doubleWord', 'questionMode', 'soundAlike', 'categoryMode',
    'metaphorMode', 'storyMode', 'alphabetOrder', 'growingWords', 'shrinkingWords'
  ],
  roundChallenges: {}, // { round: { white: 'key', grey: 'key' } }
  hasSavedProgress: false,

  init() {
    this.loadDictionarySettings();
    this.loadTeamWords();
    this.loadTeamClues();
    this.hasSavedProgress = this.loadGameProgress();
    if (this.hasSavedProgress) {
      if (this.challengeMode && !this.roundChallenges[this.round]) this.generateChallengesForRound(this.round);
    } else {
      this.startNewGame();
    }
  },

  saveGameProgress() {
    const data = {
      round: this.round,
      scores: this.scores,
      interceptRounds: this.interceptRounds,
      gameLog: this.gameLog,
      associationTimes: this.associationTimes,
      isGameOver: this.isGameOver,
      currentTeam: this.currentTeam,
      roundChallenges: this.roundChallenges,
      whiteDeck: this.whiteDeck,
      greyDeck: this.greyDeck
    };
    data.savedAt = Date.now();
    data.isRevealed = this.isRevealed;
    data.roundStartTime = this.roundStartTime;
    data.timer = { timeLeft: this.timer.timeLeft, duration: this.timer.duration, customDuration: this.timer.customDuration, isActive: this.timer.isActive, alertEnabled: this.timer.alertEnabled, deadline: this.timer.isActive ? Date.now() + this.timer.timeLeft * 1000 : null };
    storage.setItem('game_progress', JSON.stringify(data));
  },

  loadGameProgress() {
    const saved = storage.getItem('game_progress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.round = data.round || 1;
        this.scores = data.scores || this.scores;
        this.interceptRounds = data.interceptRounds || this.interceptRounds;
        this.gameLog = data.gameLog || [];
        this.associationTimes = data.associationTimes || this.associationTimes;
        this.isGameOver = data.isGameOver || false;
        this.currentTeam = data.currentTeam || 'white';
        this.roundChallenges = data.roundChallenges || {};
        this.whiteDeck = data.whiteDeck || [];
        this.greyDeck = data.greyDeck || [];
        this.isRevealed = data.isRevealed || false;
        this.roundStartTime = data.roundStartTime || Date.now();
        if (data.timer) {
          Object.assign(this.timer, data.timer);
          this.timer.interval = null;
          if (data.timer.isActive && data.timer.deadline) {
            this.timer.timeLeft = Math.max(0, Math.ceil((data.timer.deadline - Date.now()) / 1000));
            this.timer.isActive = this.timer.timeLeft > 0;
          }
        }
        
        // Generate decks if empty (first game or corrupted save)
        if (this.whiteDeck.length === 0) this.whiteDeck = this.generateDeck();
        if (this.greyDeck.length === 0) this.greyDeck = this.generateDeck();
        return true;
      } catch (e) {
        console.error('Error loading game progress:', e);
      }
    }
    return false;
  },

  toggleChallenge(challengeKey) {
    const index = this.enabledChallenges.indexOf(challengeKey);
    if (index === -1) {
      this.enabledChallenges.push(challengeKey);
    } else {
      if (this.enabledChallenges.length > 1) {
        this.enabledChallenges.splice(index, 1);
      }
    }
    storage.setItem('enabled_challenges', JSON.stringify(this.enabledChallenges));
    if (this.challengeMode) {
      this.generateChallengesForRound(this.round);
    }
  },

  toggleChallengeMode() {
    this.challengeMode = !this.challengeMode;
    storage.setItem('challenge_mode', this.challengeMode);
    if (this.challengeMode) {
      this.generateChallengesForRound(this.round);
    } else {
      this.roundChallenges = {};
    }
  },

  setChallengeSetting(setting) {
    this.challengeSetting = setting;
    storage.setItem('challenge_setting', setting);
    if (this.challengeMode) {
      this.generateChallengesForRound(this.round);
    }
  },

  generateChallengesForRound(round) {
    const pool = this.enabledChallenges.length > 0 ? this.enabledChallenges : [
      'doubleIntercept', 'suddenDeath', 'backupChannel', 'adjectivesOnly', 
      'blindGuess', 'blitz', 'antonymsOnly', 'rhymeTime', 'noVowels', 'actionOnly'
    ];
    
    const getRandom = () => pool[Math.floor(Math.random() * pool.length)];

    if (!this.roundChallenges[round]) {
      this.roundChallenges[round] = { white: null, grey: null };
    }

    switch (this.challengeSetting) {
      case 'eachTeam':
        this.roundChallenges[round].white = getRandom();
        this.roundChallenges[round].grey = getRandom();
        break;
      case 'bothTeams':
        const common = getRandom();
        this.roundChallenges[round].white = common;
        this.roundChallenges[round].grey = common;
        break;
      case 'probability30':
        if (Math.random() < 0.3) {
          const commonProb = getRandom();
          this.roundChallenges[round].white = commonProb;
          this.roundChallenges[round].grey = commonProb;
        } else {
          this.roundChallenges[round].white = null;
          this.roundChallenges[round].grey = null;
        }
        break;
      case 'probability20Each':
        this.roundChallenges[round].white = Math.random() < 0.2 ? getRandom() : null;
        this.roundChallenges[round].grey = Math.random() < 0.2 ? getRandom() : null;
        break;
    }
    this.saveGameProgress();
  },

  getCurrentChallenge() {
    if (!this.challengeMode || !this.roundChallenges[this.round]) return null;
    return this.roundChallenges[this.round][this.currentTeam];
  },

  loadTeamClues() {
    const saved = storage.getItem('team_clues');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration: convert strings to objects if necessary
        ['white', 'grey'].forEach(team => {
          [1, 2, 3, 4].forEach(num => {
            if (Array.isArray(parsed[team][num])) {
              parsed[team][num] = parsed[team][num].map(clue => {
                if (typeof clue === 'string') {
                  return { text: clue, round: 1, status: 'normal' };
                }
                return clue;
              });
            }
          });
        });
        this.teamClues = parsed;
      } catch (e) {
        console.error('Error loading clues:', e);
      }
    }
  },

  saveTeamClues() {
    storage.setItem('team_clues', JSON.stringify(this.teamClues));
  },

  addClue(team, number, text) {
    if (!text.trim()) return;
    this.teamClues[team][number].push({
      text: text.trim(),
      round: this.round,
      status: 'normal'
    });
    this.saveTeamClues();
  },

  toggleClueStatus(team, number, index, status) {
    const clue = this.teamClues[team][number][index];
    if (clue) {
      clue.status = clue.status === status ? 'normal' : status;
      this.saveTeamClues();
    }
  },

  removeClue(team, number, index) {
    this.teamClues[team][number].splice(index, 1);
    this.saveTeamClues();
  },

  loadDictionarySettings() {
    this.availableDictionaries = JSON.parse(JSON.stringify(allDictionaries));
    const saved = storage.getItem('dictionary_settings');
    if (saved) {
      const savedSettings = JSON.parse(saved);
      this.availableDictionaries.forEach(dict => {
        if (savedSettings.hasOwnProperty(dict.id)) {
          dict.checked = savedSettings[dict.id];
        }
      });
    }
  },

  saveDictionarySettings() {
    const settings = {};
    this.availableDictionaries.forEach(dict => {
      settings[dict.id] = dict.checked;
    });
    storage.setItem('dictionary_settings', JSON.stringify(settings));
  },

  generateDeck() {
    const digits = [1, 2, 3, 4];
    const permutations = [];
    for (let i = 0; i < digits.length; i++) {
      for (let j = 0; j < digits.length; j++) {
        for (let k = 0; k < digits.length; k++) {
          if (i !== j && i !== k && j !== k) {
            permutations.push(`${digits[i]}.${digits[j]}.${digits[k]}`);
          }
        }
      }
    }
    // Shuffle
    for (let i = permutations.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [permutations[i], permutations[j]] = [permutations[j], permutations[i]];
    }
    return permutations;
  },

  loadTeamWords() {
    const savedRu = storage.getItem('team_words_ru');
    const savedEn = storage.getItem('team_words_en');
    const savedIndices = storage.getItem('word_indices');

    if (savedIndices) {
      // Old format with indices - convert to new format
      this.currentWordIndices = JSON.parse(savedIndices);
      this.updateTeamWordsFromIndices();
    } else if (savedRu) {
      // New format with direct word storage
      this.teamWords = JSON.parse(savedRu);
      this.teamWordsEn = savedEn ? JSON.parse(savedEn) : { white: [], grey: [] };
    } else {
      this.generateNewKeywords();
    }
  },

  saveTeamWords() {
    storage.setItem('team_words_ru', JSON.stringify(this.teamWords));
    storage.setItem('team_words_en', JSON.stringify(this.teamWordsEn));
  },

  generateNewKeywords() {
    let poolIndices = [];

    this.availableDictionaries.forEach(dict => {
      if (dict.checked) {
        const count = Math.min(dict.keywords.ru.length, dict.keywords.en.length);
        for (let i = 0; i < count; i++) {
          poolIndices.push({ dictId: dict.id, index: i, wordRU: dict.keywords.ru[i] });
        }
      }
    });

    // Fallback if none checked: use Decrypto Base set
    if (poolIndices.length === 0) {
      const fallback = this.availableDictionaries.find(d => d.id === 'decrypto_base_en_set') || this.availableDictionaries[0];
      const count = Math.min(fallback.keywords.ru.length, fallback.keywords.en.length);
      for (let i = 0; i < count; i++) {
        poolIndices.push({ dictId: fallback.id, index: i, wordRU: fallback.keywords.ru[i] });
      }
    }

    const shuffledPool = poolIndices.sort(() => 0.5 - Math.random());
    const selected = [];
    const usedWords = new Set();
    
    for (const item of shuffledPool) {
      if (!usedWords.has(item.wordRU)) {
        selected.push({ dictId: item.dictId, index: item.index });
        usedWords.add(item.wordRU);
      }
      if (selected.length === 8) break;
    }

    this.currentWordIndices = selected;
    storage.setItem('word_indices', JSON.stringify(selected));

    this.updateTeamWordsFromIndices();
    this.saveTeamWords();
  },

  updateTeamWordsFromIndices() {
    const getWord = (idxObj, lang) => {
      const dict = this.availableDictionaries.find(d => d.id === idxObj.dictId);
      return dict.keywords[lang][idxObj.index];
    };

    // Always populate both RU and EN from indices
    this.teamWords = {
      white: this.currentWordIndices.slice(0, 4).map(idx => getWord(idx, 'ru')),
      grey: this.currentWordIndices.slice(4, 8).map(idx => getWord(idx, 'ru'))
    };
    this.teamWordsEn = {
      white: this.currentWordIndices.slice(0, 4).map(idx => getWord(idx, 'en')),
      grey: this.currentWordIndices.slice(4, 8).map(idx => getWord(idx, 'en'))
    };
  },

  // Helper to get current team words based on language
  getCurrentTeamWords() {
    return this.language === 'ru' ? this.teamWords : this.teamWordsEn;
  },

  startNewGame() {
    this.whiteDeck = this.generateDeck();
    this.greyDeck = this.generateDeck();
    this.round = 1;
    this.currentTeam = 'white';
    this.isRevealed = false;
    this.isGameOver = false;
    this.lastPoint = null;
    this.gameLog = [];
    this.associationTimes = { white: [], grey: [] };
    this.roundStartTime = Date.now();
    this.scores = {
      white: { intercept: 0, miss: 0 },
      grey: { intercept: 0, miss: 0 }
    };
    this.interceptRounds = { white: [], grey: [] };
    this.teamClues = {
      white: { 1: [], 2: [], 3: [], 4: [] },
      grey: { 1: [], 2: [], 3: [], 4: [] }
    };
    this.saveTeamClues();
    this.resetTimer();
    this.roundChallenges = {};
    if (this.challengeMode) this.generateChallengesForRound(this.round);
    // Generate new keywords for both languages
    this.generateNewKeywords();
    this.saveGameProgress();
  },

  persist() { this.saveGameProgress(); },

  updateScore(team, type, delta) {
    const newVal = this.scores[team][type] + delta;
    if (newVal >= 0 && newVal <= 2) {
      this.scores[team][type] = newVal;
      
      if (delta > 0) {
        this.lastPoint = { team, type };
        this.gameLog.push({
          round: this.round,
          team,
          type,
          delta
        });
      } else {
        // Remove from log if undo
        const logIdx = this.gameLog.findLastIndex(entry => entry.team === team && entry.type === type && entry.round === this.round);
        if (logIdx !== -1) this.gameLog.splice(logIdx, 1);
      }

      // Track round of intercept
      if (type === 'intercept') {
        if (delta > 0) {
          this.interceptRounds[team].push(this.round);
          audio.trigger('SUCCESS');
          audio.play('success');
        } else {
          const idx = this.interceptRounds[team].indexOf(this.round);
          if (idx !== -1) this.interceptRounds[team].splice(idx, 1);
        }
      } else if (type === 'miss' && delta > 0) {
        audio.trigger('ERROR');
        audio.play('error');
      }

      // Check game over
      this.isGameOver = (this.scores.white.intercept >= 2 || this.scores.grey.intercept >= 2 || 
                         this.scores.white.miss >= 2 || this.scores.grey.miss >= 2);
      this.saveGameProgress();
    }
  },

  undoGameOver() {
    if (this.lastPoint) {
      this.updateScore(this.lastPoint.team, this.lastPoint.type, -1);
      this.lastPoint = null;
    }
  },

  recordAssociationTime(team) {
    if (this.roundStartTime) {
      const duration = Date.now() - this.roundStartTime;
      // Record only if reasonable (> 1s) and not already recorded for this round/team
      const alreadyRecorded = this.associationTimes[team].some(t => t.round === this.round);
      if (duration > 1000 && !alreadyRecorded) {
        this.associationTimes[team].push({ round: this.round, time: duration });
      }
    }
  },

  resetTimer() {
    this.timer.isActive = false;
    if (this.timer.interval) clearInterval(this.timer.interval);
    this.timer.timeLeft = this.timer.duration;
    // Hide alert overlay on reset
    const alertOverlay = document.getElementById('timer-alert-overlay');
    if (alertOverlay) alertOverlay.classList.remove('active');
  },

  toggleLanguage() {
    this.language = this.language === 'ru' ? 'en' : 'ru';
    storage.setItem('language', this.language);
    // No need to regenerate words - both languages are always stored
  },

  toggleDictionary(id) {
    const dict = this.availableDictionaries.find(d => d.id === id);
    if (dict) {
      dict.checked = !dict.checked;
      this.saveDictionarySettings();
    }
  },

  ensureAtLeastOneDictionary() {
    const checkedCount = this.availableDictionaries.filter(d => d.checked).length;
    if (checkedCount === 0) {
      const baseDict = this.availableDictionaries.find(d => d.id === 'decrypto_base_en_set') || this.availableDictionaries[0];
      if (baseDict) {
        baseDict.checked = true;
        this.saveDictionarySettings();
      }
    }
  },

  setTheme(themeName) {
    this.theme = themeName;
    storage.setItem('theme', themeName);
  },

  toggleAllChallenges() {
    const t = translations[this.language];
    const allChecked = this.enabledChallenges.length === Object.keys(t.challenges).length;
    if (allChecked) {
      this.enabledChallenges = [];
    } else {
      this.enabledChallenges = Object.keys(t.challenges);
    }
    storage.setItem('enabled_challenges', JSON.stringify(this.enabledChallenges));
  }
};

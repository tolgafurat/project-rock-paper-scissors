const CHOICES = ['rock', 'paper', 'scissors'];
const VALID_TARGETS = [3, 5, 10];
const VALID_LANGS = ['en', 'tr'];
const STATS_KEY = 'rps_stats_v1';
const PREFS_KEY = 'rps_prefs_v1';

const BEATS = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
};

const MEDIA = {
  rock: './media/rock.png',
  paper: './media/paper.png',
  scissors: './media/scissor.png',
  won: './media/won.gif',
  lost: './media/lost.gif',
};

const KEY_TO_CHOICE = {
  r: 'rock',
  p: 'paper',
  s: 'scissors',
  t: 'rock',
  k: 'paper',
  m: 'scissors',
};

const CONFETTI_COLORS = ['#2ed48c', '#38f2e6', '#f2c14e', '#ff6b6b', '#a78bfa', '#ffffff'];

const TRANSLATIONS = {
  en: {
    pageTitle: 'Rock Paper Scissors',
    heading: 'Rock-Paper-Scissors',
    targetLabel: 'First to:',
    targetGroupAria: 'Target score',
    langGroupAria: 'Language',
    scoreboardAria: 'Current match score',
    arenaAria: 'Current round choices',
    statsAria: 'All-time statistics',
    historyAria: 'Round history',
    soundOn: 'Sound: On',
    soundOff: 'Sound: Off',
    you: 'You',
    ties: 'Ties',
    computer: 'Computer',
    playAgain: 'Play Again',
    statsHeading: 'All-Time Stats',
    reset: 'Reset',
    statWins: 'Won',
    statLosses: 'Lost',
    statStreak: 'Streak',
    statBest: 'Best',
    historyHeading: 'Round History',
    historyEmpty: 'No rounds played yet.',
    choices: {
      rock: 'Rock',
      paper: 'Paper',
      scissors: 'Scissors',
    },
    keys: {
      rock: 'R',
      paper: 'P',
      scissors: 'S',
    },
    badges: {
      win: 'Win',
      lose: 'Lose',
      tie: 'Tie',
    },
    beatsPhrase: {
      rock: 'Rock beats Scissors',
      paper: 'Paper beats Rock',
      scissors: 'Scissors beats Paper',
    },
    roundIndicator: (round, target) => `Round ${round} • First to ${target}`,
    welcome: (target) =>
      `Welcome to rock-paper-scissors. Choose one to start playing, first to ${target} wins:`,
    chooseOne: () => 'Choose one:',
    roundResult: (round, outcome, playerChoice, computerChoice, dict) => {
      if (outcome === 'win') {
        return `Game ${round}: You won! ${dict.beatsPhrase[playerChoice]}`;
      }
      if (outcome === 'lose') {
        return `Game ${round}: You lose! ${dict.beatsPhrase[computerChoice]}`;
      }
      return `Game ${round}: You tie! Both sides chose ${dict.choices[playerChoice]}`;
    },
    matchResult: (winner, playerScore, computerScore) =>
      winner === 'player'
        ? `You won ${playerScore}, lost ${computerScore} games and eventually won!`
        : `You only won ${playerScore} games and lost ${computerScore}, so you lost.`,
    choiceAlt: (side, choice, dict) =>
      side === 'player'
        ? `Player chose ${dict.choices[choice]}`
        : `Computer chose ${dict.choices[choice]}`,
    resultAlt: (winner) => (winner === 'player' ? 'You won' : 'You lost'),
  },
  tr: {
    pageTitle: 'Taş Kağıt Makas',
    heading: 'Taş-Kağıt-Makas',
    targetLabel: 'Hedef:',
    targetGroupAria: 'Hedef skor',
    langGroupAria: 'Dil',
    scoreboardAria: 'Güncel maç skoru',
    arenaAria: 'Güncel tur seçimleri',
    statsAria: 'Genel istatistikler',
    historyAria: 'Tur geçmişi',
    soundOn: 'Ses: Açık',
    soundOff: 'Ses: Kapalı',
    you: 'Sen',
    ties: 'Berabere',
    computer: 'Bilgisayar',
    playAgain: 'Tekrar Oyna',
    statsHeading: 'Genel İstatistikler',
    reset: 'Sıfırla',
    statWins: 'Galibiyet',
    statLosses: 'Mağlubiyet',
    statStreak: 'Seri',
    statBest: 'En İyi',
    historyHeading: 'Tur Geçmişi',
    historyEmpty: 'Henüz tur oynanmadı.',
    choices: {
      rock: 'Taş',
      paper: 'Kağıt',
      scissors: 'Makas',
    },
    keys: {
      rock: 'T',
      paper: 'K',
      scissors: 'M',
    },
    badges: {
      win: 'Kazandın',
      lose: 'Kaybettin',
      tie: 'Berabere',
    },
    beatsPhrase: {
      rock: "Taş, Makas'ı kırar",
      paper: "Kağıt, Taş'ı sarar",
      scissors: 'Makas, Kağıdı keser',
    },
    roundIndicator: (round, target) => `Tur ${round} • Hedef ${target}`,
    welcome: (target) =>
      `Taş-kağıt-makas oyununa hoş geldin. Başlamak için birini seç, ${target} galibiyete ulaşan kazanır:`,
    chooseOne: () => 'Birini seç:',
    roundResult: (round, outcome, playerChoice, computerChoice, dict) => {
      if (outcome === 'win') {
        return `Tur ${round}: Kazandın! ${dict.beatsPhrase[playerChoice]}`;
      }
      if (outcome === 'lose') {
        return `Tur ${round}: Kaybettin! ${dict.beatsPhrase[computerChoice]}`;
      }
      return `Tur ${round}: Berabere! İki taraf da ${dict.choices[playerChoice]} seçti`;
    },
    matchResult: (winner, playerScore, computerScore) =>
      winner === 'player'
        ? `Tebrikler! ${playerScore} - ${computerScore} ile maçı kazandın!`
        : `${playerScore} - ${computerScore} ile maçı kaybettin.`,
    choiceAlt: (side, choice, dict) =>
      side === 'player'
        ? `Oyuncu ${dict.choices[choice]} seçti`
        : `Bilgisayar ${dict.choices[choice]} seçti`,
    resultAlt: (winner) => (winner === 'player' ? 'Kazandın' : 'Kaybettin'),
  },
};

const DEFAULT_STATS = {
  matchesWon: 0,
  matchesLost: 0,
  currentStreak: 0,
  bestStreak: 0,
};

function detectDefaultLang() {
  const browserLang = (navigator.language || '').toLowerCase();
  return browserLang.startsWith('tr') ? 'tr' : 'en';
}

const DEFAULT_PREFS = {
  soundEnabled: true,
  winTarget: 3,
  lang: detectDefaultLang(),
};

const appTitleEl = document.querySelector('#app-title');
const targetGroupEl = document.querySelector('.target-group');
const targetLabelEl = document.querySelector('#target-label');
const langGroupEl = document.querySelector('.lang-group');
const scoreboardEl = document.querySelector('.scoreboard');
const labelYouEl = document.querySelector('#label-you');
const labelTiesEl = document.querySelector('#label-ties');
const labelComputerEl = document.querySelector('#label-computer');
const arenaYouEl = document.querySelector('#arena-you');
const arenaComputerEl = document.querySelector('#arena-computer');
const statsPanelEl = document.querySelector('.stats-panel');
const historyPanelEl = document.querySelector('.history-panel');
const statsHeadingEl = document.querySelector('#stats-heading');
const historyHeadingEl = document.querySelector('#history-heading');
const labelStatWinsEl = document.querySelector('#label-stat-wins');
const labelStatLossesEl = document.querySelector('#label-stat-losses');
const labelStatStreakEl = document.querySelector('#label-stat-streak');
const labelStatBestEl = document.querySelector('#label-stat-best');

const para = document.querySelector('.info-para');
const playerScoreEl = document.querySelector('#player-score');
const tieScoreEl = document.querySelector('#tie-score');
const computerScoreEl = document.querySelector('#computer-score');
const playerProgressEl = document.querySelector('#player-progress');
const computerProgressEl = document.querySelector('#computer-progress');
const roundIndicatorEl = document.querySelector('#round-indicator');
const imagesEl = document.querySelector('.images');
const playerCard = document.querySelector('#player-card');
const computerCard = document.querySelector('#computer-card');
const playerImg = document.querySelector('.player-img');
const computerImg = document.querySelector('.computer-img');
const resultImg = document.querySelector('.result-img');
const playAgainBtn = document.querySelector('#play-again');
const choiceButtons = document.querySelectorAll('button[data-choice]');
const targetButtons = document.querySelectorAll('button[data-target]');
const langButtons = document.querySelectorAll('button[data-lang]');
const soundToggleBtn = document.querySelector('#sound-toggle');
const resetStatsBtn = document.querySelector('#reset-stats');
const statWinsEl = document.querySelector('#stat-wins');
const statLossesEl = document.querySelector('#stat-losses');
const statStreakEl = document.querySelector('#stat-streak');
const statBestStreakEl = document.querySelector('#stat-best-streak');
const historyListEl = document.querySelector('#history-list');
const confettiLayerEl = document.querySelector('#confetti-layer');

let audioCtx = null;
let stats = loadStats();
let prefs = loadPrefs();
let state = createInitialState();

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : { ...fallback };
  } catch {
    return { ...fallback };
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

function toNonNegativeInt(value) {
  return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function loadStats() {
  const saved = loadJSON(STATS_KEY, DEFAULT_STATS);
  return {
    matchesWon: toNonNegativeInt(saved.matchesWon),
    matchesLost: toNonNegativeInt(saved.matchesLost),
    currentStreak: toNonNegativeInt(saved.currentStreak),
    bestStreak: toNonNegativeInt(saved.bestStreak),
  };
}

function loadPrefs() {
  const saved = loadJSON(PREFS_KEY, DEFAULT_PREFS);
  return {
    soundEnabled: typeof saved.soundEnabled === 'boolean' ? saved.soundEnabled : true,
    winTarget: VALID_TARGETS.includes(saved.winTarget) ? saved.winTarget : DEFAULT_PREFS.winTarget,
    lang: VALID_LANGS.includes(saved.lang) ? saved.lang : DEFAULT_PREFS.lang,
  };
}

function getDict() {
  return TRANSLATIONS[prefs.lang] || TRANSLATIONS.en;
}

function createInitialState(messageState = 'idle') {
  return {
    round: 0,
    playerScore: 0,
    computerScore: 0,
    tieScore: 0,
    playerChoice: null,
    computerChoice: null,
    lastOutcome: null,
    history: [],
    messageState,
    status: 'idle',
    winner: null,
  };
}

function getComputerChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

function getRoundOutcome(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return 'tie';
  }
  return BEATS[playerChoice] === computerChoice ? 'win' : 'lose';
}

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return null;
    }
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', delay = 0, gainValue = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }
  const now = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function playSound(kind) {
  if (!prefs.soundEnabled) {
    return;
  }
  try {
    switch (kind) {
      case 'win':
        playTone(523.25, 0.12, 'triangle', 0);
        playTone(659.25, 0.16, 'triangle', 0.09);
        break;
      case 'lose':
        playTone(311.13, 0.14, 'sawtooth', 0, 0.05);
        playTone(233.08, 0.2, 'sawtooth', 0.1, 0.05);
        break;
      case 'tie':
        playTone(392, 0.14, 'sine', 0, 0.06);
        break;
      case 'matchWin':
        playTone(523.25, 0.12, 'triangle', 0);
        playTone(659.25, 0.12, 'triangle', 0.1);
        playTone(783.99, 0.24, 'triangle', 0.2);
        break;
      case 'matchLose':
        playTone(293.66, 0.16, 'sawtooth', 0, 0.05);
        playTone(246.94, 0.18, 'sawtooth', 0.14, 0.05);
        playTone(196, 0.28, 'sawtooth', 0.28, 0.05);
        break;
      case 'click':
        playTone(440, 0.06, 'sine', 0, 0.05);
        break;
      default:
        break;
    }
  } catch {
    // Ignore audio playback errors.
  }
}

function restartAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function clearConfetti() {
  confettiLayerEl.textContent = '';
}

function launchConfetti() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  clearConfetti();
  const count = 32;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const left = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 220;
    const rot = 360 + Math.random() * 720;
    const duration = 1.6 + Math.random() * 1.4;
    const delay = Math.random() * 0.4;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

    piece.style.left = `${left}%`;
    piece.style.backgroundColor = color;
    piece.style.setProperty('--drift', `${drift.toFixed(0)}px`);
    piece.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
    piece.style.setProperty('--duration', `${duration.toFixed(2)}s`);
    piece.style.setProperty('--delay', `${delay.toFixed(2)}s`);

    piece.addEventListener('animationend', () => piece.remove());
    confettiLayerEl.appendChild(piece);

    window.setTimeout(() => piece.remove(), (duration + delay + 0.5) * 1000);
  }
}

function getStatusMessage(dict) {
  if (state.messageState === 'prompt') {
    return dict.chooseOne();
  }
  if (state.messageState === 'round') {
    return dict.roundResult(state.round, state.lastOutcome, state.playerChoice, state.computerChoice, dict);
  }
  if (state.messageState === 'finished') {
    return dict.matchResult(state.winner, state.playerScore, state.computerScore);
  }
  return dict.welcome(prefs.winTarget);
}

function playRound(playerChoice) {
  if (state.status === 'finished' || !CHOICES.includes(playerChoice)) {
    return;
  }

  const computerChoice = getComputerChoice();
  const outcome = getRoundOutcome(playerChoice, computerChoice);

  state.round += 1;
  state.playerChoice = playerChoice;
  state.computerChoice = computerChoice;
  state.lastOutcome = outcome;
  state.status = 'playing';
  state.messageState = 'round';

  state.history.unshift({
    round: state.round,
    playerChoice,
    computerChoice,
    outcome,
  });

  if (outcome === 'win') {
    state.playerScore += 1;
  } else if (outcome === 'lose') {
    state.computerScore += 1;
  } else {
    state.tieScore += 1;
  }

  let matchWon = false;

  if (state.playerScore === prefs.winTarget || state.computerScore === prefs.winTarget) {
    state.status = 'finished';
    state.messageState = 'finished';
    if (state.playerScore === prefs.winTarget) {
      state.winner = 'player';
      stats.matchesWon += 1;
      stats.currentStreak += 1;
      stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);
      matchWon = true;
      playSound('matchWin');
    } else {
      state.winner = 'computer';
      stats.matchesLost += 1;
      stats.currentStreak = 0;
      playSound('matchLose');
    }
    saveJSON(STATS_KEY, stats);
  } else {
    playSound(outcome);
  }

  render();
  restartAnimation(playerImg, 'animate-pop');
  restartAnimation(computerImg, 'animate-pop');

  if (outcome === 'win') {
    restartAnimation(playerScoreEl, 'animate-bump');
  } else if (outcome === 'lose') {
    restartAnimation(computerScoreEl, 'animate-bump');
  } else {
    restartAnimation(tieScoreEl, 'animate-bump');
  }

  if (matchWon) {
    launchConfetti();
  }
}

function resetGame() {
  clearConfetti();
  playSound('click');
  state = createInitialState('prompt');
  render();
}

function setWinTarget(target) {
  if (!VALID_TARGETS.includes(target) || target === prefs.winTarget) {
    return;
  }
  clearConfetti();
  prefs.winTarget = target;
  saveJSON(PREFS_KEY, prefs);
  playSound('click');
  state = createInitialState('idle');
  render();
}

function setLanguage(lang) {
  if (!VALID_LANGS.includes(lang) || lang === prefs.lang) {
    return;
  }
  prefs.lang = lang;
  saveJSON(PREFS_KEY, prefs);
  playSound('click');
  render();
}

function toggleSound() {
  prefs.soundEnabled = !prefs.soundEnabled;
  saveJSON(PREFS_KEY, prefs);
  if (prefs.soundEnabled) {
    playSound('click');
  }
  render();
}

function resetStats() {
  stats = { ...DEFAULT_STATS };
  saveJSON(STATS_KEY, stats);
  playSound('click');
  render();
}

function renderCardStates() {
  playerCard.classList.remove('is-winner', 'is-loser', 'is-tie');
  computerCard.classList.remove('is-winner', 'is-loser', 'is-tie');

  if (state.lastOutcome === 'win') {
    playerCard.classList.add('is-winner');
    computerCard.classList.add('is-loser');
  } else if (state.lastOutcome === 'lose') {
    playerCard.classList.add('is-loser');
    computerCard.classList.add('is-winner');
  } else if (state.lastOutcome === 'tie') {
    playerCard.classList.add('is-tie');
    computerCard.classList.add('is-tie');
  }
}

function renderStatusBanner(dict) {
  para.textContent = getStatusMessage(dict);
  para.classList.remove('status-win', 'status-lose', 'status-tie');

  if (state.status === 'finished') {
    para.classList.add(state.winner === 'player' ? 'status-win' : 'status-lose');
  } else if (state.status === 'playing' && state.lastOutcome) {
    para.classList.add(`status-${state.lastOutcome}`);
  }
}

function renderHistory(dict) {
  historyListEl.textContent = '';

  if (state.history.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'history-empty';
    emptyItem.textContent = dict.historyEmpty;
    historyListEl.appendChild(emptyItem);
    return;
  }

  state.history.forEach((entry) => {
    const item = document.createElement('li');
    item.className = 'history-item';

    const detail = document.createElement('span');
    detail.className = 'history-detail';
    detail.textContent = `#${entry.round}: ${dict.choices[entry.playerChoice]} vs ${dict.choices[entry.computerChoice]}`;

    const badge = document.createElement('span');
    badge.className = `outcome-badge outcome-${entry.outcome}`;
    badge.textContent = dict.badges[entry.outcome];

    item.appendChild(detail);
    item.appendChild(badge);
    historyListEl.appendChild(item);
  });
}

function render() {
  const dict = getDict();
  const isIdle = state.status === 'idle';
  const isFinished = state.status === 'finished';

  document.documentElement.lang = prefs.lang;
  document.title = dict.pageTitle;
  appTitleEl.textContent = dict.heading;
  targetGroupEl.setAttribute('aria-label', dict.targetGroupAria);
  targetLabelEl.textContent = dict.targetLabel;
  langGroupEl.setAttribute('aria-label', dict.langGroupAria);
  scoreboardEl.setAttribute('aria-label', dict.scoreboardAria);
  imagesEl.setAttribute('aria-label', dict.arenaAria);
  statsPanelEl.setAttribute('aria-label', dict.statsAria);
  historyPanelEl.setAttribute('aria-label', dict.historyAria);

  labelYouEl.textContent = dict.you;
  labelTiesEl.textContent = dict.ties;
  labelComputerEl.textContent = dict.computer;
  arenaYouEl.textContent = dict.you;
  arenaComputerEl.textContent = dict.computer;
  statsHeadingEl.textContent = dict.statsHeading;
  resetStatsBtn.textContent = dict.reset;
  labelStatWinsEl.textContent = dict.statWins;
  labelStatLossesEl.textContent = dict.statLosses;
  labelStatStreakEl.textContent = dict.statStreak;
  labelStatBestEl.textContent = dict.statBest;
  historyHeadingEl.textContent = dict.historyHeading;

  const playAgainText = playAgainBtn.querySelector('.btn-text');
  if (playAgainText) {
    playAgainText.textContent = dict.playAgain;
  }

  choiceButtons.forEach((btn) => {
    const choice = btn.dataset.choice;
    const textEl = btn.querySelector('.btn-text');
    const kbdEl = btn.querySelector('.btn-kbd');
    if (textEl) {
      textEl.textContent = dict.choices[choice];
    }
    if (kbdEl) {
      kbdEl.textContent = dict.keys[choice];
    }
    btn.classList.toggle('hidden', isFinished);
  });

  renderStatusBanner(dict);

  playerScoreEl.textContent = String(state.playerScore);
  tieScoreEl.textContent = String(state.tieScore);
  computerScoreEl.textContent = String(state.computerScore);
  playerProgressEl.style.width = `${Math.min(100, (state.playerScore / prefs.winTarget) * 100)}%`;
  computerProgressEl.style.width = `${Math.min(100, (state.computerScore / prefs.winTarget) * 100)}%`;
  roundIndicatorEl.textContent = dict.roundIndicator(state.round, prefs.winTarget);

  targetButtons.forEach((btn) => {
    const isSelected = Number(btn.dataset.target) === prefs.winTarget;
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  langButtons.forEach((btn) => {
    const isSelected = btn.dataset.lang === prefs.lang;
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  soundToggleBtn.setAttribute('aria-pressed', String(prefs.soundEnabled));
  soundToggleBtn.textContent = prefs.soundEnabled ? dict.soundOn : dict.soundOff;

  imagesEl.classList.toggle('hidden', isIdle);
  resultImg.classList.toggle('hidden', !isFinished);
  playAgainBtn.classList.toggle('hidden', !isFinished);

  if (!isIdle) {
    playerImg.src = MEDIA[state.playerChoice];
    playerImg.alt = dict.choiceAlt('player', state.playerChoice, dict);
    computerImg.src = MEDIA[state.computerChoice];
    computerImg.alt = dict.choiceAlt('computer', state.computerChoice, dict);
  }

  renderCardStates();

  if (isFinished) {
    if (state.winner === 'player') {
      resultImg.src = MEDIA.won;
      resultImg.alt = dict.resultAlt('player');
    } else {
      resultImg.src = MEDIA.lost;
      resultImg.alt = dict.resultAlt('computer');
    }
  }

  statWinsEl.textContent = String(stats.matchesWon);
  statLossesEl.textContent = String(stats.matchesLost);
  statStreakEl.textContent = String(stats.currentStreak);
  statBestStreakEl.textContent = String(stats.bestStreak);

  renderHistory(dict);
}

choiceButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playRound(btn.dataset.choice);
  });
});

targetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setWinTarget(Number(btn.dataset.target));
  });
});

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

playAgainBtn.addEventListener('click', resetGame);
soundToggleBtn.addEventListener('click', toggleSound);
resetStatsBtn.addEventListener('click', resetStats);

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) {
    return;
  }

  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return;
  }

  const key = event.key.toLowerCase();

  if (state.status !== 'finished') {
    const choice = KEY_TO_CHOICE[key];
    if (choice) {
      playRound(choice);
    }
  } else if (tag !== 'BUTTON' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    resetGame();
  }
});

render();

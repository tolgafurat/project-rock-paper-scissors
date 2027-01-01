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

const DECISIVE_ANIM_MS = 1450;
const TIE_ANIM_MS = 1000;
const REDUCED_MOTION_ANIM_MS = 180;

const MEDIA = {
  rock: './media/rock.png',
  paper: './media/paper.png',
  scissors: './media/scissor.png',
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
      rock: 'Rock breaks Scissors',
      paper: 'Paper wraps Rock',
      scissors: 'Scissors cuts Paper',
    },
    roundIndicator: (round, target) => `Round ${round} • First to ${target}`,
    welcome: (target) =>
      `Welcome to rock-paper-scissors. Choose one to start playing, first to ${target} wins:`,
    chooseOne: () => 'Choose one:',
    battling: (playerChoice, computerChoice, dict) =>
      `${dict.choices[playerChoice]} vs ${dict.choices[computerChoice]}...`,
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
    arenaStageLabel: (playerChoice, computerChoice, dict) =>
      `${dict.you}: ${dict.choices[playerChoice]} vs ${dict.computer}: ${dict.choices[computerChoice]}`,
    choiceAlt: (side, choice, dict) =>
      side === 'player'
        ? `Player chose ${dict.choices[choice]}`
        : `Computer chose ${dict.choices[choice]}`,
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
    battling: (playerChoice, computerChoice, dict) =>
      `${dict.choices[playerChoice]} vs ${dict.choices[computerChoice]}...`,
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
    arenaStageLabel: (playerChoice, computerChoice, dict) =>
      `${dict.you}: ${dict.choices[playerChoice]} - ${dict.computer}: ${dict.choices[computerChoice]}`,
    choiceAlt: (side, choice, dict) =>
      side === 'player'
        ? `Oyuncu ${dict.choices[choice]} seçti`
        : `Bilgisayar ${dict.choices[choice]} seçti`,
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
const arenaEl = document.querySelector('#arena');
const battleStageEl = document.querySelector('#battle-stage');
const playerCard = document.querySelector('#player-card');
const computerCard = document.querySelector('#computer-card');
const playerChoiceBadgeEl = document.querySelector('#player-choice-badge');
const computerChoiceBadgeEl = document.querySelector('#computer-choice-badge');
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
let animationTimers = [];
let stats = loadStats();
let prefs = loadPrefs();
let state = createInitialState();

function clearAnimationTimers() {
  animationTimers.forEach((timerId) => window.clearTimeout(timerId));
  animationTimers = [];
}

function scheduleAnimationStep(fn, delayMs) {
  const timerId = window.setTimeout(() => {
    animationTimers = animationTimers.filter((id) => id !== timerId);
    fn();
  }, delayMs);
  animationTimers.push(timerId);
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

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
    isAnimating: false,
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
      case 'wrap':
        playTone(260, 0.12, 'sine', 0, 0.05);
        playTone(380, 0.14, 'triangle', 0.07, 0.05);
        break;
      case 'fold':
        playTone(340, 0.08, 'triangle', 0, 0.045);
        playTone(510, 0.09, 'sine', 0.05, 0.04);
        break;
      case 'cut':
        playTone(1400, 0.045, 'triangle', 0, 0.05);
        playTone(920, 0.05, 'square', 0.03, 0.03);
        break;
      case 'smash':
        playTone(135, 0.16, 'sawtooth', 0, 0.09);
        playTone(75, 0.22, 'triangle', 0.02, 0.1);
        playTone(620, 0.08, 'square', 0.04, 0.04);
        break;
      case 'clash':
        playTone(587.33, 0.1, 'triangle', 0, 0.06);
        playTone(880, 0.12, 'sine', 0.04, 0.04);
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
  if (state.messageState === 'animating') {
    return dict.battling(state.playerChoice, state.computerChoice, dict);
  }
  if (state.messageState === 'round') {
    return dict.roundResult(state.round, state.lastOutcome, state.playerChoice, state.computerChoice, dict);
  }
  if (state.messageState === 'finished') {
    return dict.matchResult(state.winner, state.playerScore, state.computerScore);
  }
  return dict.welcome(prefs.winTarget);
}

function getBattleScene(playerChoice, computerChoice, outcome) {
  if (outcome === 'tie') {
    return 'tie-clash';
  }
  const winningChoice = outcome === 'win' ? playerChoice : computerChoice;
  if (winningChoice === 'paper') {
    return 'paper-wraps-rock';
  }
  if (winningChoice === 'scissors') {
    return 'scissors-cuts-paper';
  }
  return 'rock-breaks-scissors';
}

function buildSparkRays(count, radiusInner, radiusOuter, color, className = '') {
  const rays = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i * Math.PI * 2) / count;
    const x1 = (Math.cos(angle) * radiusInner).toFixed(1);
    const y1 = (Math.sin(angle) * radiusInner).toFixed(1);
    const x2 = (Math.cos(angle) * radiusOuter).toFixed(1);
    const y2 = (Math.sin(angle) * radiusOuter).toFixed(1);
    rays.push(
      `<line class="${className}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>`
    );
  }
  return rays.join('');
}

function buildScissorsUpperPart() {
  return `
    <path d="M-8,-2 L58,-9 C62,-9 61,-2 54,0 L-6,5 Z" fill="url(#bladeGrad)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M4,-3 L48,-6" stroke="rgba(255,255,255,0.65)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-6,4 L-26,18" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="-38" cy="24" rx="17" ry="11.5" transform="rotate(-18 -38 24)" fill="none" stroke="#991b1b" stroke-width="11"/>
    <ellipse cx="-38" cy="24" rx="17" ry="11.5" transform="rotate(-18 -38 24)" fill="none" stroke="#ef4444" stroke-width="7"/>
    <ellipse cx="-41" cy="20" rx="9" ry="4" transform="rotate(-18 -41 20)" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
  `;
}

function buildScissorsLowerPart() {
  return `
    <path d="M-8,2 L58,9 C62,9 61,2 54,0 L-6,-5 Z" fill="url(#bladeGradDark)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-6,-4 L-26,-18" stroke="#b91c1c" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="-38" cy="-24" rx="17" ry="11.5" transform="rotate(18 -38 -24)" fill="none" stroke="#7f1d1d" stroke-width="11"/>
    <ellipse cx="-38" cy="-24" rx="17" ry="11.5" transform="rotate(18 -38 -24)" fill="none" stroke="#f87171" stroke-width="7"/>
    <ellipse cx="-41" cy="-20" rx="9" ry="4" transform="rotate(18 -41 -20)" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
  `;
}

function buildPaperWrapsRockMarkup() {
  const boulderPath =
    'M-66,4 Q-67,-3 -60,-10 L-44,-22 Q-38,-32 -26,-36 L16,-44 Q28,-45 34,-35 L40,-22 L60,-13 Q68,-7 68,4 L64,20 Q59,32 46,38 L22,44 Q2,46 -18,42 L-40,32 Q-52,25 -59,16 Q-65,11 -66,4 Z';

  const capRuledLines = [8, 17, 26, 35]
    .map(
      (y) =>
        `<path d="M-70,${y + 2} Q0,${y - 8} 72,${y + 2}" fill="none" stroke="#6bb1c4" stroke-width="1.25" opacity="0.82"/>`
    )
    .join('');

  const leftRuledLines = [-30, -20, -10, 0, 10, 20, 30]
    .map(
      (y) =>
        `<path d="M-2,${y} Q40,${y + 6} 86,${y + 18}" fill="none" stroke="#6bb1c4" stroke-width="1.25" opacity="0.8"/>`
    )
    .join('');

  const leftSpirals = [-14, -4, 6, 16]
    .map((y, idx) => {
      const xOffset = idx === 0 ? 18 : idx === 3 ? 13 : idx === 1 ? 8 : 5;
      return `
        <rect x="${xOffset - 4}" y="${y - 2}" width="11" height="4" rx="2" transform="rotate(-8 ${xOffset} ${y})" fill="#334155"/>
        <circle cx="${xOffset + 7}" cy="${y - 1}" r="2" fill="#94a3b8"/>
      `;
    })
    .join('');

  const rightRuledLines = [-28, -18, -8, 2, 12, 22, 32]
    .map(
      (y) =>
        `<path d="M2,${y - 2} Q-38,${y + 4} -82,${y + 16}" fill="none" stroke="#6bb1c4" stroke-width="1.25" opacity="0.82"/>`
    )
    .join('');

  return `
    <g transform="translate(355, 134)">
      <g class="pwr-ground-shadow">
        <ellipse cx="0" cy="42" rx="60" ry="12" fill="rgba(0, 0, 0, 0.36)"/>
      </g>
    </g>
    <g transform="translate(355, 134)">
      <g class="pwr-rock">
        <image href="${MEDIA.rock}" x="-64" y="-42" width="128" height="84" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
    <g transform="translate(355, 134)">
      <g class="pwr-paper">
        <image href="${MEDIA.paper}" x="-62" y="-62" width="124" height="124" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
    <g transform="translate(355, 134)">
      <g class="pwr-wrap-shell">
        <g clip-path="url(#pwr-boulder-clip)">
          <g transform="translate(0, -45)">
            <g class="pwr-cap">
              <path d="M-72,-4 L74,-4 L74,40 C48,50 18,46 -8,44 C-32,42 -56,50 -72,40 Z" fill="url(#paperTopGrad)"/>
              ${capRuledLines}
              <path d="M-36,-2 Q-32,18 -35,48" fill="none" stroke="#dc6b74" stroke-width="1.35" opacity="0.85"/>
              <path d="M-32,-2 Q-28,18 -31,48" fill="none" stroke="#dc6b74" stroke-width="1.15" opacity="0.72"/>
              <path d="M-72,38 C-48,45 -18,42 8,44 C32,46 54,44 74,38 L74,48 L-72,48 Z" fill="rgba(15, 23, 42, 0.16)"/>
            </g>
          </g>
          <g transform="translate(-66, 4)">
            <g class="pwr-fold-left">
              <path d="M-6,-50 C20,-42 54,-22 92,4 C84,24 88,38 92,50 L-6,50 Z" fill="url(#paperLeftGrad)"/>
              ${leftRuledLines}
              <path d="M22,-42 Q28,0 24,48" fill="none" stroke="#dc6b74" stroke-width="1.3" opacity="0.78"/>
              <path d="M26,-40 Q32,0 28,48" fill="none" stroke="#dc6b74" stroke-width="1.1" opacity="0.65"/>
              ${leftSpirals}
              <path d="M22,-32 C46,-16 66,4 82,22" fill="none" stroke="rgba(100, 116, 139, 0.35)" stroke-width="1.6" stroke-linecap="round"/>
            </g>
          </g>
          <g transform="translate(68, 4)">
            <g class="pwr-fold-right">
              <path d="M-40,-46 L-50,-32 C-66,-12 -82,10 -88,32 L-82,52 L-72,52 C-66,28 -52,6 -36,-16 L-28,-46 Z" fill="rgba(15, 23, 42, 0.25)"/>
              <path d="M6,-50 L-38,-44 C-56,-22 -74,2 -82,24 C-86,36 -88,44 -86,52 L6,52 Z" fill="url(#paperRightGrad)"/>
              ${rightRuledLines}
              <path d="M-38,-44 C-56,-22 -74,2 -82,24 C-86,36 -88,44 -86,52" fill="none" stroke="rgba(100, 116, 139, 0.5)" stroke-width="1.4" stroke-linecap="round"/>
            </g>
          </g>
          <g class="pwr-crinkles">
            <rect x="-70" y="-48" width="144" height="98" fill="url(#paperRimShadow)"/>
            <path d="M-32,-32 L18,-41 L34,-24 L20,-28 L-28,-22 Z" fill="rgba(255, 255, 255, 0.52)"/>
            <path d="M-38,-18 C-14,-24 14,-24 38,-18 L34,-11 C12,-16 -14,-15 -34,-11 Z" fill="rgba(15, 23, 42, 0.14)"/>
            <path d="M-38,-18 C-14,-23 14,-23 38,-18" fill="none" stroke="rgba(71, 85, 105, 0.42)" stroke-width="1.25" stroke-linecap="round"/>
            <path d="M-58,6 Q-44,16 -32,18 L-22,-4 L-28,12 Q-42,11 -55,2 Z" fill="rgba(15, 23, 42, 0.12)"/>
            <path d="M-58,6 Q-44,16 -32,18 L-22,-4" fill="none" stroke="rgba(71, 85, 105, 0.36)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M-44,-22 L-24,-14 M40,-22 L28,-8 M56,2 L32,16 M18,40 L8,18 M-20,38 L-16,18" fill="none" stroke="rgba(71, 85, 105, 0.3)" stroke-width="1.15" stroke-linecap="round"/>
          </g>
        </g>
        <path class="pwr-outline" d="${boulderPath}" fill="none" stroke="rgba(226, 232, 240, 0.76)" stroke-width="1.6"/>
        <g transform="translate(36, -24)">
          <g class="pwr-corner-tuck">
            <path d="M-6,-2 L14,4 L10,16 L-12,10 Z" fill="rgba(15, 23, 42, 0.24)"/>
            <path d="M-2,-12 L14,-2 L4,12 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M0,-6 L10,0" stroke="#6bb1c4" stroke-width="1" opacity="0.7"/>
          </g>
        </g>
      </g>
    </g>
    <g transform="translate(355, 134)">
      <g class="pwr-dust-left">
        <ellipse cx="-58" cy="39" rx="14" ry="5.5" fill="rgba(226, 232, 240, 0.34)"/>
        <circle cx="-68" cy="34" r="5" fill="rgba(226, 232, 240, 0.24)"/>
      </g>
      <g class="pwr-dust-right">
        <ellipse cx="58" cy="39" rx="14" ry="5.5" fill="rgba(226, 232, 240, 0.34)"/>
        <circle cx="69" cy="34" r="5" fill="rgba(226, 232, 240, 0.24)"/>
      </g>
    </g>
  `;
}

function buildScissorsCutsPaperMarkup() {
  const scraps = [
    { cls: 'scp-scrap-1', x: -18, y: 4, w: 9, h: 6 },
    { cls: 'scp-scrap-2', x: 6, y: -2, w: 8, h: 5 },
    { cls: 'scp-scrap-3', x: 24, y: -6, w: 10, h: 6 },
    { cls: 'scp-scrap-4', x: -4, y: 2, w: 7, h: 5 },
    { cls: 'scp-scrap-5', x: 36, y: -9, w: 8, h: 4 },
  ]
    .map(
      (s) =>
        `<g transform="translate(${s.x}, ${s.y})"><rect class="${s.cls}" x="${-s.w / 2}" y="${-s.h / 2}" width="${s.w}" height="${s.h}" rx="1" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/></g>`
    )
    .join('');

  return `
    <g transform="translate(365, 122)">
      <g class="scp-paper-wrap">
        <g class="scp-half-top">
          <image href="${MEDIA.paper}" x="-64" y="-64" width="128" height="128" preserveAspectRatio="xMidYMid meet" clip-path="url(#scp-top-clip)"/>
        </g>
        <g class="scp-half-bottom">
          <image href="${MEDIA.paper}" x="-64" y="-64" width="128" height="128" preserveAspectRatio="xMidYMid meet" clip-path="url(#scp-bottom-clip)"/>
        </g>
        <line class="scp-cut-line" x1="-62" y1="13" x2="62" y2="-13" pathLength="100" stroke="#38f2e6" stroke-width="3.5" stroke-linecap="round"/>
        ${scraps}
      </g>
    </g>
    <g transform="translate(365, 122)">
      <g class="scp-scissors">
        <g class="scp-blade-lower">${buildScissorsLowerPart()}</g>
        <g class="scp-blade-upper">${buildScissorsUpperPart()}</g>
        <circle cx="0" cy="0" r="5.5" fill="#475569" stroke="#e2e8f0" stroke-width="1.6"/>
      </g>
    </g>
  `;
}

function buildRockBreaksScissorsMarkup() {
  return `
    <g transform="translate(365, 134)">
      <g class="rbs-scissors-wrap">
        <g transform="scale(-1, 1)">
          <g class="rbs-piece-blade-bottom">
            <path d="M-8,2 L58,9 C62,9 61,2 54,0 L-6,-5 Z" fill="url(#bladeGradDark)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          </g>
          <g class="rbs-piece-blade-top">
            <path d="M-8,-2 L58,-9 C62,-9 61,-2 54,0 L-6,5 Z" fill="url(#bladeGrad)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M4,-3 L48,-6" stroke="rgba(255,255,255,0.65)" stroke-width="1.6" stroke-linecap="round"/>
          </g>
          <g class="rbs-piece-handle-bottom">
            <path d="M-6,-4 L-26,-18" stroke="#b91c1c" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="-38" cy="-24" rx="17" ry="11.5" transform="rotate(18 -38 -24)" fill="none" stroke="#7f1d1d" stroke-width="11"/>
            <ellipse cx="-38" cy="-24" rx="17" ry="11.5" transform="rotate(18 -38 -24)" fill="none" stroke="#f87171" stroke-width="7"/>
          </g>
          <g class="rbs-piece-handle-top">
            <path d="M-6,4 L-26,18" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="-38" cy="24" rx="17" ry="11.5" transform="rotate(-18 -38 24)" fill="none" stroke="#991b1b" stroke-width="11"/>
            <ellipse cx="-38" cy="24" rx="17" ry="11.5" transform="rotate(-18 -38 24)" fill="none" stroke="#ef4444" stroke-width="7"/>
          </g>
          <g class="rbs-piece-rivet">
            <circle cx="0" cy="0" r="5.5" fill="#475569" stroke="#e2e8f0" stroke-width="1.6"/>
          </g>
        </g>
        <g class="rbs-crack">
          <path d="M-6,-22 L2,-8 L-8,2 L6,18" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-18,6 L-4,-2 L16,-14" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
    </g>
    <g transform="translate(365, 134)">
      <g class="rbs-shockwave">
        <circle cx="0" cy="0" r="46" fill="none" stroke="#fde047" stroke-width="4"/>
      </g>
      <g class="rbs-sparks">
        ${buildSparkRays(8, 22, 62, '#fbbf24')}
      </g>
    </g>
    <g transform="translate(365, 134)">
      <g class="rbs-rock">
        <image href="${MEDIA.rock}" x="-66" y="-43" width="132" height="86" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </g>
  `;
}

function buildTieChoiceImage(choice, flipHorizontal) {
  const isRock = choice === 'rock';
  const width = isRock ? 128 : 114;
  const height = isRock ? 84 : 114;
  const img = `<image href="${MEDIA[choice]}" x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>`;
  if (flipHorizontal && choice !== 'paper') {
    return `<g transform="scale(-1, 1)">${img}</g>`;
  }
  return img;
}

function buildTieClashMarkup(playerChoice, computerChoice) {
  return `
    <g transform="translate(160, 122)">
      <g class="tie-left">
        ${buildTieChoiceImage(playerChoice, false)}
      </g>
    </g>
    <g transform="translate(440, 122)">
      <g class="tie-right">
        ${buildTieChoiceImage(computerChoice, true)}
      </g>
    </g>
    <g transform="translate(300, 122)">
      <g class="tie-burst">
        <circle cx="0" cy="0" r="34" fill="none" stroke="#f2c14e" stroke-width="4"/>
        ${buildSparkRays(6, 20, 52, '#ffe9b0')}
      </g>
    </g>
  `;
}

function renderBattleStage(playerChoice, computerChoice, outcome) {
  const scene = getBattleScene(playerChoice, computerChoice, outcome);
  const mirror = outcome === 'lose';
  let sceneMarkup = '';

  if (scene === 'paper-wraps-rock') {
    sceneMarkup = buildPaperWrapsRockMarkup();
  } else if (scene === 'scissors-cuts-paper') {
    sceneMarkup = buildScissorsCutsPaperMarkup();
  } else if (scene === 'rock-breaks-scissors') {
    sceneMarkup = buildRockBreaksScissorsMarkup();
  } else {
    sceneMarkup = buildTieClashMarkup(playerChoice, computerChoice);
  }

  const worldTransform = mirror ? ' transform="translate(600, 0) scale(-1, 1)"' : '';

  battleStageEl.classList.remove('is-shaking');
  battleStageEl.innerHTML = `
    <svg class="battle-svg scene-${scene}" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <radialGradient id="stageGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(56, 242, 230, 0.16)"/>
          <stop offset="100%" stop-color="rgba(56, 242, 230, 0)"/>
        </radialGradient>
        <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="bladeGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="60%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="paperTopGrad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="paperLeftGrad" x1="0%" y1="10%" x2="100%" y2="90%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="60%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#b8c4d4"/>
        </linearGradient>
        <linearGradient id="paperRightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#eef2f6"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="paperRimShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(15, 23, 42, 0)"/>
          <stop offset="72%" stop-color="rgba(15, 23, 42, 0.12)"/>
          <stop offset="100%" stop-color="rgba(15, 23, 42, 0.34)"/>
        </linearGradient>
        <clipPath id="pwr-boulder-clip">
          <path d="M-66,4 Q-67,-3 -60,-10 L-44,-22 Q-38,-32 -26,-36 L16,-44 Q28,-45 34,-35 L40,-22 L60,-13 Q68,-7 68,4 L64,20 Q59,32 46,38 L22,44 Q2,46 -18,42 L-40,32 Q-52,25 -59,16 Q-65,11 -66,4 Z"/>
        </clipPath>
        <clipPath id="scp-top-clip">
          <polygon points="-70,-70 70,-70 70,-14 -70,14"/>
        </clipPath>
        <clipPath id="scp-bottom-clip">
          <polygon points="-70,14 70,-14 70,70 -70,70"/>
        </clipPath>
      </defs>
      <ellipse cx="300" cy="122" rx="220" ry="96" fill="url(#stageGlow)"/>
      <ellipse cx="300" cy="202" rx="220" ry="16" fill="rgba(0, 0, 0, 0.22)"/>
      <g class="battle-world"${worldTransform}>
        ${sceneMarkup}
      </g>
    </svg>
  `;
}

function playRound(playerChoice) {
  if (state.isAnimating || state.status === 'finished' || !CHOICES.includes(playerChoice)) {
    return;
  }

  clearAnimationTimers();

  const computerChoice = getComputerChoice();
  const outcome = getRoundOutcome(playerChoice, computerChoice);
  const scene = getBattleScene(playerChoice, computerChoice, outcome);
  const reduced = prefersReducedMotion();
  const durationMs = reduced
    ? REDUCED_MOTION_ANIM_MS
    : outcome === 'tie'
      ? TIE_ANIM_MS
      : DECISIVE_ANIM_MS;

  state.isAnimating = true;
  state.status = 'playing';
  state.playerChoice = playerChoice;
  state.computerChoice = computerChoice;
  state.lastOutcome = outcome;
  state.messageState = 'animating';

  render();
  renderBattleStage(playerChoice, computerChoice, outcome);

  if (!reduced) {
    if (scene === 'paper-wraps-rock') {
      scheduleAnimationStep(() => playSound('wrap'), 560);
      scheduleAnimationStep(() => playSound('fold'), 920);
    } else if (scene === 'scissors-cuts-paper') {
      scheduleAnimationStep(() => playSound('cut'), 420);
      scheduleAnimationStep(() => playSound('cut'), 620);
      scheduleAnimationStep(() => playSound('cut'), 820);
    } else if (scene === 'rock-breaks-scissors') {
      scheduleAnimationStep(() => {
        playSound('smash');
        restartAnimation(battleStageEl, 'is-shaking');
        scheduleAnimationStep(() => battleStageEl.classList.remove('is-shaking'), 240);
      }, 700);
    } else {
      scheduleAnimationStep(() => playSound('clash'), 480);
    }
  }

  scheduleAnimationStep(() => {
    state.isAnimating = false;
    state.round += 1;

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
      state.messageState = 'round';
      playSound(outcome);
    }

    render();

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
  }, durationMs);
}

function resetGame() {
  if (state.isAnimating) {
    return;
  }
  clearAnimationTimers();
  clearConfetti();
  battleStageEl.textContent = '';
  battleStageEl.classList.remove('is-shaking');
  playSound('click');
  state = createInitialState('prompt');
  render();
}

function setWinTarget(target) {
  if (state.isAnimating || !VALID_TARGETS.includes(target) || target === prefs.winTarget) {
    return;
  }
  clearAnimationTimers();
  clearConfetti();
  battleStageEl.textContent = '';
  battleStageEl.classList.remove('is-shaking');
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

  if (state.isAnimating) {
    return;
  }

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

  if (state.isAnimating) {
    return;
  }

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
  arenaEl.setAttribute('aria-label', dict.arenaAria);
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
    btn.disabled = state.isAnimating;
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
    btn.disabled = state.isAnimating;
  });

  langButtons.forEach((btn) => {
    const isSelected = btn.dataset.lang === prefs.lang;
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  soundToggleBtn.setAttribute('aria-pressed', String(prefs.soundEnabled));
  soundToggleBtn.textContent = prefs.soundEnabled ? dict.soundOn : dict.soundOff;

  arenaEl.classList.toggle('hidden', isIdle);
  playAgainBtn.disabled = state.isAnimating || !isFinished;
  playAgainBtn.classList.toggle('hidden', !isFinished || state.isAnimating);

  if (!isIdle) {
    playerChoiceBadgeEl.textContent = dict.choices[state.playerChoice];
    computerChoiceBadgeEl.textContent = dict.choices[state.computerChoice];
    battleStageEl.setAttribute(
      'aria-label',
      dict.arenaStageLabel(state.playerChoice, state.computerChoice, dict)
    );
  } else {
    playerChoiceBadgeEl.textContent = '';
    computerChoiceBadgeEl.textContent = '';
    battleStageEl.setAttribute('aria-label', '');
  }

  renderCardStates();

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

  if (state.isAnimating) {
    const key = event.key.toLowerCase();
    if (KEY_TO_CHOICE[key] || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
    }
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

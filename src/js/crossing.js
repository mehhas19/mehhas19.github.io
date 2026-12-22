// Демо «розумний перехід»: скінченний автомат (state machine).
// У кожен момент активна рівно одна фаза; вона триває задані мілісекунди,
// потім вмикається наступна. Так само зазвичай пишуть світлофор на мікроконтролері.
import { t, onLangChange } from './i18n.js';

// Зелене для пішохода вмикається лише після фази allRed, коли червоне бачать усі
const PHASES = {
  idle: { next: null }, // авто їдуть, чекаємо на кнопку
  wait: { ms: 1500, next: 'yellow' },
  yellow: { ms: 2000, next: 'allRed' },
  allRed: { ms: 1000, next: 'walk' },
  walk: { ms: 5000, next: 'blink' },
  blink: { ms: 3000, next: 'clear' },
  clear: { ms: 1000, next: 'ready' },
  ready: { ms: 1000, next: 'go' },
  go: { ms: 2000, next: 'idle' },
};

export function initCrossing() {
  const root = document.getElementById('crossing');
  const btn = document.getElementById('crossing-btn');
  const status = document.getElementById('crossing-status');
  const countdown = document.getElementById('crossing-countdown');
  let phase = 'idle';
  let ticker;

  const renderText = () => {
    status.textContent = t(`demo.${phase}`);
  };

  function setPhase(name) {
    phase = name;
    root.dataset.phase = name; // усі кольори й рух залежать від цього атрибута в CSS
    // aria-disabled замість disabled: кнопка не втрачає фокус клавіатури
    btn.setAttribute('aria-disabled', String(name !== 'idle'));
    renderText();
    if (name === 'walk') startCountdown((PHASES.walk.ms + PHASES.blink.ms) / 1000);

    const { ms, next } = PHASES[name];
    if (next) setTimeout(() => setPhase(next), ms);
  }

  function startCountdown(seconds) {
    clearInterval(ticker);
    countdown.textContent = seconds;
    ticker = setInterval(() => {
      seconds -= 1;
      countdown.textContent = seconds > 0 ? seconds : '';
      if (seconds <= 0) clearInterval(ticker);
    }, 1000);
  }

  btn.addEventListener('click', () => {
    if (phase === 'idle') setPhase('wait');
  });

  onLangChange(renderText);
  renderText();
}

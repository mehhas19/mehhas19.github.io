// Перемикач мов UK / PL / EN.
// Як це працює:
//  - у HTML текстові елементи мають атрибут data-i18n="ключ";
//  - атрибути (aria-label тощо) — data-i18n-attr="aria-label:ключ";
//  - setLang() підставляє текст із відповідного JSON-файлу.
import uk from '../locales/uk.json';
import pl from '../locales/pl.json';
import en from '../locales/en.json';

const dictionaries = { uk, pl, en };
export const LANGS = Object.keys(dictionaries);

let current = 'uk';
const listeners = []; // інші модулі (проєкти) можуть реагувати на зміну мови

// Переклад за ключем; якщо ключа немає — повертаємо сам ключ, щоб помилку було видно
export function t(key) {
  return dictionaries[current][key] ?? dictionaries.uk[key] ?? key;
}

export function getLang() {
  return current;
}

export function onLangChange(fn) {
  listeners.push(fn);
}

// Початкова мова: збережений вибір → мова браузера → англійська
function detectLang() {
  const saved = localStorage.getItem('lang');
  if (LANGS.includes(saved)) return saved;

  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  if (browser === 'uk' || browser === 'ru') return 'uk';
  if (browser === 'pl') return 'pl';
  return 'en';
}

export function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  current = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang; // важливо для скрінрідерів і перекладача браузера

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  // Формат: "aria-label:theme.toggle; title:..."
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });

  // Кожна сторінка може мати власні title/description: <html data-meta="demo.meta">
  const meta = document.documentElement.dataset.meta ?? 'meta';
  document.title = t(`${meta}.title`);
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(`${meta}.description`));

  // Підсвічуємо активну кнопку мови
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  listeners.forEach((fn) => fn(lang));
}

export function initI18n() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  setLang(detectLang());
}

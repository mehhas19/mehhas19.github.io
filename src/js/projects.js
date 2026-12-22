// Секція «Проєкти».
// 1) Ручні проєкти з public/projects.json показуємо завжди (вони не на GitHub).
// 2) Репозиторії з GitHub додаємо після них.
// 3) Якщо GitHub недоступний — лишаються ручні проєкти + повідомлення.
import { fetchRepos } from './github.js';
import { t, getLang, onLangChange } from './i18n.js';

const list = document.getElementById('projects-list');
const status = document.getElementById('projects-status');

let manual = [];
let repos = [];
let githubFailed = false;

export async function initProjects() {
  list.setAttribute('aria-busy', 'true');
  status.textContent = t('projects.loading');

  // Обидва запити йдуть паралельно; allSettled не падає, якщо один з них з помилкою
  const [manualRes, reposRes] = await Promise.allSettled([loadManual(), fetchRepos()]);

  manual = manualRes.status === 'fulfilled' ? manualRes.value : [];
  if (reposRes.status === 'fulfilled') {
    repos = reposRes.value;
  } else {
    githubFailed = true;
    console.warn('GitHub недоступний, показуємо запасний список:', reposRes.reason);
  }

  list.removeAttribute('aria-busy');
  render();
  onLangChange(render); // при зміні мови перемальовуємо картки
}

async function loadManual() {
  // BASE_URL враховує base з vite.config.js — шлях працює і локально, і на GitHub Pages
  const res = await fetch(`${import.meta.env.BASE_URL}projects.json`);
  if (!res.ok) throw new Error(`projects.json: ${res.status}`);
  return res.json();
}

function render() {
  const lang = getLang();
  list.replaceChildren(
    ...manual.map((p) =>
      createCard({
        title: localized(p.title, lang),
        description: localized(p.description, lang),
        tags: p.tags,
        link: p.link,
        linkText: t('projects.view'),
        clickable: Boolean(p.link),
      }),
    ),
    ...repos.map((r) =>
      createCard({
        title: r.title,
        description: r.description || t('projects.noDescription'),
        tags: r.tags,
        link: r.link,
        linkText: t('projects.source'),
        homepage: r.homepage,
        updated: r.updated,
      }),
    ),
  );

  if (githubFailed) status.textContent = t('projects.error');
  else if (!manual.length && !repos.length) status.textContent = t('projects.empty');
  else status.textContent = '';
}

// Поле може бути рядком або об'єктом {uk, pl, en}
function localized(value, lang) {
  if (typeof value === 'string') return value;
  return value?.[lang] ?? value?.en ?? '';
}

// Картку будуємо через createElement + textContent, а не innerHTML:
// опис репозиторію приходить ззовні, і так він ніколи не виконається як HTML (захист від XSS).
function createCard({ title, description, tags = [], link, linkText, homepage, updated, clickable }) {
  // is-clickable: посилання розтягується на всю картку через CSS, тож у коді лишається
  // одне звичайне <a>, зрозуміле клавіатурі та скрінрідеру
  const card = el('article', clickable ? 'project-card is-clickable' : 'project-card');

  card.append(el('h3', 'project-title', title));
  card.append(el('p', 'project-desc', description));

  if (tags.length) {
    const ul = el('ul', 'tags');
    tags.forEach((tag) => ul.append(el('li', 'tag', tag)));
    card.append(ul);
  }

  const footer = el('div', 'project-footer');

  if (updated) {
    const time = el('time', 'project-date');
    time.dateTime = updated;
    time.textContent = `${t('projects.updated')} ${formatDate(updated)}`;
    footer.append(time);
  }

  const links = el('div', 'project-links');
  // Назва проєкту схована для скрінрідерів, щоб посилання не були однаковими:
  // «Код на GitHub: vibe tap counter» замість кількох «Код на GitHub»
  if (homepage) links.append(externalLink(homepage, t('projects.demo'), title));
  if (link) links.append(externalLink(link, linkText, title));
  if (links.childElementCount) footer.append(links);

  // Футер (дата + посилання) додаємо лише тоді, коли в ньому щось є
  if (footer.childElementCount) card.append(footer);
  return card;
}

function externalLink(href, text, context) {
  const a = el('a', 'project-link', text);
  if (context) a.append(el('span', 'visually-hidden', `: ${context}`));
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.append(el('span', 'visually-hidden', t('common.newTab')));
  return a;
}

function formatDate(iso) {
  const locale = { uk: 'uk-UA', pl: 'pl-PL', en: 'en-GB' }[getLang()];
  return new Date(iso).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

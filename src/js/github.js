// Завантаження публічних репозиторіїв з GitHub API.
// Без токена GitHub дозволяє ~60 запитів на годину з однієї IP-адреси,
// тому кешуємо відповідь у sessionStorage на 10 хвилин.

export const GITHUB_USER = 'mehhas19';

const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const CACHE_KEY = 'gh-repos';
const CACHE_TTL = 10 * 60 * 1000; // 10 хв
const TIMEOUT = 6000; // якщо GitHub не відповів за 6 с — вважаємо, що недоступний

export async function fetchRepos() {
  const cached = readCache();
  if (cached) return cached;

  // AbortController дає змогу перервати fetch після тайм-ауту
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const res = await fetch(API_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`GitHub API: ${res.status}`);

    const repos = (await res.json())
      // Ховаємо форки, архівні, порожні (size === 0) і профільний README-репозиторій
      .filter((r) => !r.fork && !r.archived && r.size > 0 && r.name.toLowerCase() !== GITHUB_USER)
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .map((r) => ({
        title: r.name.replace(/[-_]/g, ' '),
        description: r.description, // може бути null — підставимо текст у projects.js
        tags: [r.language, ...(r.topics || [])].filter(Boolean),
        link: r.html_url,
        homepage: r.homepage || null,
        updated: r.pushed_at,
      }));

    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos }));
    return repos;
  } finally {
    clearTimeout(timer);
  }
}

function readCache() {
  try {
    const data = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (data && Date.now() - data.time < CACHE_TTL) return data.repos;
  } catch {
    /* пошкоджений кеш — просто ігноруємо */
  }
  return null;
}

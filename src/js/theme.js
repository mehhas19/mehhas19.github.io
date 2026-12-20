// Перемикач теми. Початкову тему вже поставив скрипт у <head> (щоб не блимало),
// тут лише обробляємо клік і зберігаємо вибір.
export function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

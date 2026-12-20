// Мобільне меню: кнопка-бургер відкриває/закриває навігацію.
// aria-expanded повідомляє скрінрідерам про стан меню.
export function initMenu() {
  const btn = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  btn.addEventListener('click', () => {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  // Клік по пункту меню — закриваємо його
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Escape закриває меню й повертає фокус на кнопку
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
}

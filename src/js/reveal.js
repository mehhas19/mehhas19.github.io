// Легка анімація появи блоків при скролі.
// IntersectionObserver повідомляє, коли елемент потрапляє в екран —
// це дешевше, ніж слухати подію scroll і рахувати позиції вручну.

export function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Без підтримки або якщо людина вимкнула анімації — нічого не ховаємо
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Клас на <html> вмикає приховування в CSS. Якщо JS не завантажився,
  // класу не буде, і весь контент лишиться видимим.
  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // анімуємо лише один раз
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  items.forEach((el) => observer.observe(el));
}

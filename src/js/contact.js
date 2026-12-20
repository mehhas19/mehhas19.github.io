// Кнопка «Копіювати» біля email + поточний рік у футері.
import { t } from './i18n.js';

export function initContact() {
  const status = document.getElementById('copy-status');
  let timer;

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        // Clipboard API працює лише на https або localhost — GitHub Pages це https
        await navigator.clipboard.writeText(btn.dataset.copy);
        status.textContent = t('contact.copied');
      } catch {
        status.textContent = t('contact.copyFail');
      }
      clearTimeout(timer);
      timer = setTimeout(() => (status.textContent = ''), 3000);
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}

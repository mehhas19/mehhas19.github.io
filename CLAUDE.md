# Portfolio — Mykhailo Fedysh

Персональний сайт-портфоліо. Власник — Mykhailo Fedysh (чоловічий рід в текстах),
студент Informatyki (I stopień) у WSPA, Люблін; спеціалізація «Technologie Webowe i Internet rzeczy».
GitHub: mehhas19. Власник вчиться — коротко пояснюй, що і чому робиш, працюй поетапно.

## Стек
Vite + чистий HTML/CSS/JavaScript (ES-модулі). Без фреймворків. Деплой — GitHub Pages через GitHub Actions.

## Структура
- `index.html` — розмітка всіх секцій
- `src/main.js` — точка входу; `src/js/` — модулі (theme, i18n, github, projects, reveal)
- `src/css/` — variables → base → layout → components
- `src/locales/` — переклади `uk.json`, `pl.json`, `en.json`
- `public/projects.json` — ручні та запасні проєкти (якщо GitHub API недоступний)

## Правила коду
- Кольори, відступи, шрифти — лише через CSS-змінні в `variables.css`; без «магічних» значень.
- Mobile-first: базові стилі для телефону, `min-width` медіазапити для планшета/десктопу.
- Семантичний HTML, alt-тексти, контраст WCAG AA, видимий фокус, навігація з клавіатури.
- Поважати `prefers-reduced-motion`.
- Усі тексти UI беруться з `src/locales/*`; три мови мають однакові ключі.
- Тема (`localStorage: theme`) та мова (`localStorage: lang`) запам'ятовуються.
- Коментарі лише там, де логіка неочевидна; пояснювати «чому», не «що».
- Один логічний крок = один коміт з осмисленим повідомленням.

## Команди
- `npm run dev` — локальний сервер; `npm run build` — збірка; `npm run preview` — перегляд збірки.

## Дизайн
Мінімалізм, один акцент (фіолетовий). Темна: темно-синій фон; світла: теплий білий.
Шрифти: Inter (текст), Space Grotesk (заголовки).

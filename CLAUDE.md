# Portfolio — Mykhailo Fedysh

Персональний сайт-портфоліо. Власник — Mykhailo Fedysh (чоловічий рід в текстах),
студент Informatyki (I stopień) у WSPA, Люблін; спеціалізація «Technologie Webowe i Internet rzeczy».
GitHub: mehhas19. Власник вчиться — коротко пояснюй, що і чому робиш, працюй поетапно.
Спілкування з власником — українською. Живий сайт: https://mehhas19.github.io
(репозиторій `mehhas19/mehhas19.github.io`, гілка `main`).

## Стек
Vite + чистий HTML/CSS/JavaScript (ES-модулі). Без фреймворків. Деплой — GitHub Pages через GitHub Actions.

## Структура
- `index.html` — розмітка всіх секцій
- `src/main.js` — точка входу; `src/js/` — модулі (theme, menu, i18n, github, projects, crossing, contact, reveal)
- `src/css/` — variables → base → layout → components
- `src/locales/` — переклади `uk.json`, `pl.json`, `en.json`
- `public/projects.json` — ручні проєкти (не з GitHub); показуються завжди, першими
- `.github/workflows/deploy.yml` — збірка й деплой на Pages при push у `main`

## Як влаштовано
- **i18n**: текст — `data-i18n="ключ"`, атрибути — `data-i18n-attr="aria-label:ключ; title:ключ"`.
  JS-модулі беруть рядки через `t()` і підписуються на `onLangChange()` для перемальовки.
  Перевірка ключів: усі три JSON мають однаковий набір, кожен ключ з HTML є в `uk.json`.
- **Тема**: початкову ставить інлайн-скрипт у `<head>` (щоб не блимало), `theme.js` — лише перемикач.
- **Проєкти**: GitHub API без токена (ліміт ~60 запитів/год) → кеш у `sessionStorage` 10 хв,
  тайм-аут 6 с. Фільтр: без форків, архівних, порожніх (`size === 0`) і репо `mehhas19`.
  Картки — тільки через `createElement`/`textContent` (дані ззовні, захист від XSS).
- **Анімації**: елементи з `data-reveal`; CSS ховає їх лише під класом `reveal-ready` на `<html>`,
  який ставить `reveal.js` (без JS або з reduced-motion контент видно одразу).
- **Сторінки**: головна й `crossing/index.html` (вхід `src/crossing-page.js`); нову додавати у `vite.config.js` → `input`.
  Title/description сторінки — ключі з префіксом `<html data-meta="...">`.
- **Демо переходу** (`crossing.js`, лише на сторінці `crossing/`, відкривається з картки проєкту): скінченний автомат; `data-phase` на `#crossing` керує всім виглядом у CSS.
- **Іконка та прев'ю**: `public/favicon.svg`, `apple-touch-icon.png`, `og.png` (1200×630, текст намальований у PNG).

## Правила коду
- Кольори, відступи, шрифти — лише через CSS-змінні в `variables.css`; без «магічних» значень.
- Mobile-first: базові стилі для телефону, `min-width` медіазапити для планшета/десктопу.
- Семантичний HTML, alt-тексти, контраст WCAG AA, видимий фокус, навігація з клавіатури.
- Поважати `prefers-reduced-motion`.
- Усі тексти UI беруться з `src/locales/*`; три мови мають однакові ключі.
- Тема (`localStorage: theme`) та мова (`localStorage: lang`) запам'ятовуються.
- Коментарі лише там, де логіка неочевидна; пояснювати «чому», не «що».
- Один логічний крок = один коміт з осмисленим повідомленням.
- Контраст перевіряти розрахунком для обох тем; фіолетове «сяйво» в hero — не більше 14%,
  інакше акцентний текст на ньому падає нижче 4.5:1.
- Не вигадувати факти про власника чи його проєкти — питати.
- Перед кожною правкою питати власника.

## Git / деплой
- У цьому репо `user.email` — noreply-адреса GitHub: на акаунті ввімкнено захист email,
  і push з комітами на gmail відхиляється.
- Pages Source = GitHub Actions (не «з гілки»), інакше опублікується незібраний код.

## Команди
- `npm run dev` — локальний сервер; `npm run build` — збірка; `npm run preview` — перегляд збірки.

## Дизайн
Мінімалізм, один акцент (фіолетовий). Темна: темно-синій фон; світла: теплий білий.
Шрифти: Inter (текст), Space Grotesk (заголовки).

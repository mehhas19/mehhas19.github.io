// Точка входу: підключаємо стилі та модулі.
import './css/variables.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';

import { initTheme } from './js/theme.js';
import { initMenu } from './js/menu.js';
import { initI18n } from './js/i18n.js';
import { initProjects } from './js/projects.js';
import { initCrossing } from './js/crossing.js';
import { initContact } from './js/contact.js';
import { initReveal } from './js/reveal.js';

initTheme();
initMenu();
initI18n();
initProjects();
initCrossing();
initContact();
initReveal();

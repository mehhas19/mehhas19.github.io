// Точка входу сторінки crossing/. Модулі спільні з головною,
// тому обрані тема й мова зберігаються при переході між сторінками.
import './css/variables.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';

import { initTheme } from './js/theme.js';
import { initI18n } from './js/i18n.js';
import { initCrossing } from './js/crossing.js';

initTheme();
initI18n();
initCrossing();

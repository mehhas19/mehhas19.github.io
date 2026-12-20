// Точка входу: підключаємо стилі та (пізніше) модулі.
import './css/variables.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';

import { initTheme } from './js/theme.js';
import { initMenu } from './js/menu.js';

initTheme();
initMenu();

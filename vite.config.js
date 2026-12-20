import { defineConfig } from 'vite';

// base: './' робить збірку незалежною від назви репозиторію,
// тож сайт працює і на username.github.io, і на username.github.io/repo/
export default defineConfig({
  base: './',
});

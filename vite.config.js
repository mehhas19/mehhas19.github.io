import { defineConfig } from 'vite';

export default defineConfig({
  // base: './' робить збірку незалежною від назви репозиторію,
  // тож сайт працює і на username.github.io, і на username.github.io/repo/
  base: './',
  build: {
    rollupOptions: {
      // Сторінки сайту: кожна має власний index.html
      input: ['index.html', 'crossing/index.html'],
    },
  },
});

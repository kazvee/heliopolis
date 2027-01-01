import { defineConfig } from 'vite';

export default defineConfig({
  base: '/heliopolis/',
  build: {
    minify: 'terser',
  },
});

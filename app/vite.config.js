import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/portfolio/',
  build: {
    rollupOptions: {
      input: {
        portfolio: fileURLToPath(new URL('./index.html', import.meta.url)),
        jarvis: fileURLToPath(new URL('./jarvis/index.html', import.meta.url)),
      },
    },
  },
});

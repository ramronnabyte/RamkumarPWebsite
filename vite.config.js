import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main:        resolve(__dirname, 'index.html'),
        about:       resolve(__dirname, 'about.html'),
        research:    resolve(__dirname, 'research.html'),
        experience:  resolve(__dirname, 'experience.html'),
        frameworks:  resolve(__dirname, 'frameworks.html'),
      },
    },
  },
});

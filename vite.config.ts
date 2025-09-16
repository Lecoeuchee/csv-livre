import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: [resolve(__dirname, 'src', 'tests', 'setupTests.ts')],
    css: true,
    exclude: ['src/tests/e2e/a11y.spec.ts', 'node_modules/**'], // <= IMPORTANT
  },
});
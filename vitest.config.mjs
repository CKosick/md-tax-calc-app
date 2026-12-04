import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    // One jsdom setup per worker instead of per test file; each file still runs in its own VM context.
    pool: 'vmThreads',
    globals: true,
    setupFiles: [],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/app/layout.tsx', 'src/app/globals.css', 'src/lib/types.ts'],
      // The coverage run fails below these floors (measured 92.03% statements, 86.92% branches on 2026-12-03).
      thresholds: {
        statements: 90,
        branches: 85
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  }
});

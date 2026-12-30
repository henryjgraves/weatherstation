import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom', // Use jsdom for browser-like APIs
    setupFiles: ['./src/setupTests.ts'], // Will create this file next
    alias: {
      '@/': './src',
    },
    include: [
      'src/**/*.{test,spec}.{js,jsx,ts,tsx}',
      'tests/components/**/*.{test,spec}.{js,jsx,ts,tsx}',
    ],
  },
});

import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [],
  esbuild: {
    jsx: 'automatic',
  },
  define: {
    global: 'globalThis',
  },
});

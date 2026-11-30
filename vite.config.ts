import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    sourcemap: false,
    // The SSR bundle (dist-ssr) is only used at build time to prerender pages.
    copyPublicDir: !isSsrBuild,
  },
}));

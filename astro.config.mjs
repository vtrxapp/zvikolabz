import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.zvikolabz.dev',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  vite: { build: { chunkSizeWarningLimit: 600 } }, // the 3D library loads on its own, after the page
  devToolbar: { enabled: false },
});

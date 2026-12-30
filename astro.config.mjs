import { defineConfig, passthroughImageService } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://diseindustrial.com',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  image: {
    service: passthroughImageService(),
  },
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

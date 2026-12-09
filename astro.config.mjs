// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://hocico.ar',
  // URLs limpias sin barra final (hocico.ar/terminos): se genera terminos.html y el
  // .htaccess resuelve /terminos → terminos.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: {
    plugins: [tailwindcss()],
  },
});

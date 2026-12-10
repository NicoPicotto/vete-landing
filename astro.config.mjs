// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import reveal from 'astro-reveal';

// https://astro.build/config
export default defineConfig({
  site: 'https://hocico.ar',
  // URLs limpias sin barra final (hocico.ar/terminos): se genera terminos.html y el
  // .htaccess resuelve /terminos → terminos.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  // Animaciones al hacer scroll (astro-reveal, librería de Nicolás). Modo observer: cada bloque
  // aparece una vez y queda quieto, igual en todos los navegadores (~0,6 KB de JS).
  // threshold/rootMargin: el bloque se anima cuando ya entró bien en pantalla, no apenas asoma.
  integrations: [reveal({ mode: 'observer', threshold: 0.2, rootMargin: '0px 0px -20% 0px' })],
  vite: {
    plugins: [tailwindcss()],
  },
});

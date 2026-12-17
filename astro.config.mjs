// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import scriptHashes from './integrations/script-hashes.mjs';

export default defineConfig({
  site: 'https://resguardait.lat',
  // La barra flotante de Astro tapa parte de la página al revisarla en local.
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // Las páginas noindex no deben anunciarse en el sitemap
      filter: (page) => !/\/(gracias|aviso-de-privacidad)\//.test(page),
    }),
    scriptHashes(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juais.se',
  redirects: {
    '/lovable': '/events',
  },
});

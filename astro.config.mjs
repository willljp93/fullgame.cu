import { defineConfig } from 'astro/config';
// Sitio 100% estático: genera HTML/CSS en /dist, sin servidor ni PHP.
export default defineConfig({ output: 'static', compressHTML: true });

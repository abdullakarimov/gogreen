import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  site: 'https://gogreen.uz', // Update this with your actual domain
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});

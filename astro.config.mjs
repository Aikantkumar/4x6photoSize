// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://4x6photosize.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'ja', 'zh', 'fr', 'de', 'pt', 'ko', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          es: 'es-ES',
          ja: 'ja-JP',
          zh: 'zh-CN',
          fr: 'fr-FR',
          de: 'de-DE',
          pt: 'pt-PT',
          ko: 'ko-KR',
          it: 'it-IT',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});

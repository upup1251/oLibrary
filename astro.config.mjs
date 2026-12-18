import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  integrations: [
    starlight({
      title: 'oLibrary',
      description: '',
      favicon: '/favicon.svg',
      locales: { root: { label: '简体中文', lang: 'zh-CN' } },
      pagefind: true,
      customCss: ['./src/styles/library.css'],
    }),
  ],
});

import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  integrations: [
    starlight({
      title: '文档资料库',
      description: '按目录浏览和搜索 Markdown 文档。',
      favicon: '/favicon.svg',
      locales: { root: { label: '简体中文', lang: 'zh-CN' } },
      pagefind: true,
      customCss: ['./src/styles/library.css'],
    }),
  ],
});

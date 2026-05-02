// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import sidebar from './sidebar.json';

export default defineConfig({
  site: 'https://js.witqq.dev',
  output: 'static',
  integrations: [
    starlight({
      title: 'JS/TS Interview Tutorial',
      description: 'Подготовка к собеседованию по JavaScript и TypeScript: 110 тем, ASCII-диаграммы, .gotcha-блоки.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Русский', lang: 'ru' },
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: sidebar,
    }),
    mdx(),
    sitemap(),
  ],
});

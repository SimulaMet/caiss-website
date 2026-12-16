import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';
import tailwind from '@tailwindcss/vite';
export default defineConfig({
  site:'https://simulamet.github.io', base:'/caiss-website', trailingSlash:'always',
  integrations:[mdx(),svelte(),sitemap()],
  vite:{plugins:[tailwind()]},
  build:{assets:'assets', inlineStylesheets:'never'}
});

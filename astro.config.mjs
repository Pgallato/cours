// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeTableaux from './src/lib/rehype-tableaux.mjs';
import remarkFormules from './src/lib/remark-formules.mjs';

export default defineConfig({
  site: 'https://cours.example.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    // Formules : $…$ et $$…$$ rendues en HTML statique par KaTeX au build ;
    // formules juxtaposées par \\qquad découpées en groupe qui passe à la ligne (remark-formules) ;
    // tableaux : étiquettes de colonne pour l'affichage en cartes sur mobile
    processor: unified({
      remarkPlugins: [remarkMath, remarkFormules],
      rehypePlugins: [[rehypeKatex, { strict: false, output: 'htmlAndMathml' }], rehypeTableaux],
    }),
  },
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});

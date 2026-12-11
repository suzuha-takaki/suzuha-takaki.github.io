import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import externalMarkdownLinks from './external-markdown-links.mjs';

const site = process.env.SITE_URL || 'https://example.com';

export default defineConfig({
  // Set SITE_URL to your public origin and BASE_PATH for a GitHub project site.
  site,
  base: process.env.BASE_PATH || '/',
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, [externalMarkdownLinks, site]] }),
    shikiConfig: { theme: 'github-dark' },
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// ─────────────────────────────────────────────────────────────
// CHANGE THIS: replace YOUR-GITHUB-USERNAME with your GitHub username.
// (If you later add a custom domain, put that URL here instead.)
// ─────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://duvi99.github.io',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: { theme: 'github-light' },
  },
});

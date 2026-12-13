// @ts-check
import { defineConfig, fontProviders, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare'
import { fetchGithubData } from './src/lib/github-data.ts';

// https://astro.build/config
export default defineConfig({
  site: "https://jstkev.in",
  output: 'static',
  trailingSlash: 'never',
  adapter: cloudflare({
    imageService: { build: 'compile', runtime: 'cloudflare-binding' },
  }),
  env: {
    schema: {
      GITHUB_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  image: {
    domains: ['api.iconify.design', 'media.jstkev.in'],
  },
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [{
    provider: fontProviders.local(),
    name: "YRDZST",
    cssVariable: "--font-yrdzst",
    options: {
      variants: [{
        src: ['./src/assets/fonts/YRDZST-wen.woff2'],
        weight: 'normal',
        style: 'normal',
      }]
    },
  }, {
    provider: fontProviders.local(),
    name: "Cause",
    cssVariable: "--font-cause",
    options: {
      variants: [{
        src: ['./src/assets/fonts/cause/Cause[wght].woff2'],
        weight: '100 900',
        style: 'normal',
      }]
    },
  }],
  integrations: [
    {
      name: 'github-build-data',
      hooks: {
        'astro:config:setup': async ({ command, updateConfig }) => {
          // Cloudflare CI build secrets are available here, outside workerd.
          const token = command === 'build' ? process.env.GITHUB_TOKEN : undefined;
          const data = token ? await fetchGithubData(token) : null;
          updateConfig({ vite: { define: { __GITHUB_BUILD_DATA__: JSON.stringify(data) } } });
        },
      },
    },
    mdx(),
    sitemap(),
  ],
});

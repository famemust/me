// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

const isBuild = process.argv.includes('build');

export default defineConfig({
  site: 'https://famemust.site',
  output: 'server',
  ...(isBuild
    ? {
        adapter: cloudflare({
          imageService: 'compile',
        }),
      }
    : {}),
  integrations: [react(), markdoc(), keystatic()],
  vite: {
    plugins: [tailwindcss()],
  },
});

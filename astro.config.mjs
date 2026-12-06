// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ray100-art.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});

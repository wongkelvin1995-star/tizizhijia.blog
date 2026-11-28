import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tizizhijia.blog',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
  },
});

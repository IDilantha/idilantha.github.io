import { defineConfig } from 'astro/config';

// Change `site` if you move to your own domain. It is used for search engines and link previews.
export default defineConfig({
  site: 'https://idilantha.github.io',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});

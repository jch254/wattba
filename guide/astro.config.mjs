// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Astro 7 defaults to JSX whitespace rules, which drop the space at a line
  // break before inline elements such as links. Keep the lossless behaviour.
  compressHTML: true,
});

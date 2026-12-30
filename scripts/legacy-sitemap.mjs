import { copyFile } from 'node:fs/promises';
// Preserve the sitemap URL used by the original static site.
await copyFile('dist/sitemap-index.xml', 'dist/sitemap.xml');

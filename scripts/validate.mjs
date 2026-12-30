import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(join(dir, entry.name)) : join(dir, entry.name)))).flat();
}
const pages = (await files(dist)).filter(file => file.endsWith('.html'));
const required = ['index.html', 'en/index.html', 'blog/day-by-day/index.html', 'en/blog/day-by-day/index.html'];
for (const path of required) assert(pages.includes(join(dist, path)), `Missing page: ${path}`);

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page}: one h1 required`);
  assert.match(html, /rel="canonical"/, page);
  const base = '/' + page.slice(dist.length + 1).replace(/index\.html$/, '');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, 'https://codeasyai.github.io' + base);
    let target = join(dist, url.pathname);
    const info = await stat(target).catch(() => undefined);
    assert(info, `Broken link on ${base}: ${href}`);
    if (info.isDirectory()) target = join(target, 'index.html');
    assert((await stat(target)).isFile(), `Missing target: ${href}`);
    if (url.hash) {
      const dest = await readFile(target, 'utf8');
      assert(dest.includes(`id="${url.hash.slice(1)}"`), `Broken anchor: ${href}`);
    }
  }
  console.log('Validated', base);
}
for (const locale of ['', 'en/']) {
  const rss = await readFile(join(dist, locale, 'rss.xml'), 'utf8');
  assert(rss.includes(`https://codeasyai.github.io/${locale}blog/day-by-day/`));
}
assert.equal(await readFile(join(dist, "sitemap.xml"), "utf8"), await readFile(join(dist, "sitemap-index.xml"), "utf8"));
const sitemap = await readFile(join(dist, 'sitemap-0.xml'), 'utf8');
for (const path of required) assert(sitemap.includes('https://codeasyai.github.io/' + path.replace(/index\.html$/, '')));
console.log('All pages, internal links, RSS feeds and sitemap passed.');

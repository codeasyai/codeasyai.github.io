import { getCollection } from 'astro:content';
import type { Locale } from './i18n';

export async function posts(locale?: Locale) {
  const entries = await getCollection('blog');
  const keys = new Set<string>();
  for (const { data } of entries) {
    const key = `${data.locale}/${data.slug}`;
    if (keys.has(key)) throw new Error(`Duplicate blog route: ${key}`);
    keys.add(key);
  }
  return entries
    .filter(entry => !locale || entry.data.locale === locale)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.slug.localeCompare(b.data.slug));
}

import rss from '@astrojs/rss';
import { posts } from './blog';
import { copy, postPath, type Locale } from './i18n';
export async function feed(locale: Locale, site: URL) {
  const entries = await posts(locale);
  return rss({
    title: 'Codeasy AI',
    description: copy[locale].blog_sub,
    site,
    items: entries.map(({ data }) => ({
      title: data.title, description: data.description, pubDate: data.date,
      link: postPath(locale, data.slug),
    })),
    customData: `<language>${copy[locale].lang}</language>`,
  });
}

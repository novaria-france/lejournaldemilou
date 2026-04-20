import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '~/config/site';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const journal = await getCollection('journal', ({ data }) => !data.draft);

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      pubDate: a.data.publishedAt,
      description: a.data.description,
      link: `/guides/${a.id.replace(/\.(md|mdx)$/, '')}/`,
      categories: [a.data.category],
    })),
    ...journal.map((j) => ({
      title: j.data.title,
      pubDate: j.data.date,
      description: j.data.excerpt,
      link: `/journal/${j.id.replace(/\.(md|mdx)$/, '')}/`,
      categories: ['journal'],
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>${SITE.locale}</language>`,
    stylesheet: false,
  });
}

import rss from '@astrojs/rss';
import profile from '../data/profile.json';
import { getArticles } from '../lib/utils';

export async function GET(context) {
  const articles = await getArticles();
  return rss({
    title: `${profile.name} · Articles`,
    description: profile.tagline,
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.summary,
      pubDate: a.data.date,
      link: `/articles/${a.id}/`,
      categories: [a.data.category, ...a.data.tags],
    })),
  });
}

import { getCollection } from 'astro:content';

export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort ( (a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function listedPosts(lang: "en" | "ja" = "en") {
  const posts = await publishedPosts();
  const preferred = new Map<string, (typeof posts)[number]>();
  for (const post of posts) {
    const key = post.data.translationKey;
    if (key && (!preferred.has(key) || post.data.lang === lang)) preferred.set(key, post);
  }
  return posts.filter((post) => !post.data.translationKey || preferred.get(post.data.translationKey) === post);
}

export function formatDate(date: Date, lang = 'en') {
  return new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'en', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(date);
}

// Astro's base may be a subdirectory on GitHub Pages.
export function localPath(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

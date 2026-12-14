import { getCollection } from "astro:content";

export const readingTime = (body = "") => Math.max(1, Math.round(body.split(/\s+/).length / 220));

export async function articlesFor(lang) {
  const all = await getCollection("articles", (a) => a.data.lang === lang);
  return all.sort((a, b) => (b.data.updated || b.data.date) - (a.data.updated || a.data.date) || a.data.slug.localeCompare(b.data.slug));
}

export async function translationOf(a) {
  const all = await getCollection("articles");
  return all.find((x) => x.data.key === a.data.key && x.data.lang !== a.data.lang);
}

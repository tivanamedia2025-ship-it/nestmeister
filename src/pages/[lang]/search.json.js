// Build-time search index per language: /de/search.json, /en/search.json
import { getCollection, render } from "astro:content";
import { CATEGORIES, TOOLS, PAGES } from "../../lib/site.js";
import PHOTOS from "../../lib/photos.json";
import { TASKS, MONTHS, MONTH_NAMES, TEXT as CAL } from "../../lib/calendar.js";

export const getStaticPaths = () => [{ params: { lang: "de" } }, { params: { lang: "en" } }];

export async function GET({ params }) {
  const { lang } = params;
  const arts = await getCollection("articles", (a) => a.data.lang === lang);
  const items = [];
  const urlOf = (a) => `/${lang}/${CATEGORIES[a.data.category][lang].slug}/${a.data.slug}/`;
  for (const a of arts) {
    const url = urlOf(a);
    const cat = CATEGORIES[a.data.category][lang].name;
    items.push({ t: "a", title: a.data.title, text: a.data.description, url, cat, k: a.data.key, p: PHOTOS[a.data.key] ? 1 : 0, c: a.data.category });
    const { headings } = await render(a);
    for (const h of headings.filter((h) => h.depth === 2 || h.depth === 3))
      items.push({ t: "s", title: h.text, text: a.data.title, url: `${url}#${h.slug}`, cat });
    for (const f of a.data.faq || []) items.push({ t: "f", title: f.q, text: f.a, url: `${url}#faq`, cat });
    for (const s of a.data.summary || []) items.push({ t: "k", title: s, text: a.data.title, url, cat });
    const tool = TOOLS.find((x) => x.article.includes(a.data.key));
    if (tool) items.push({ t: "c", title: tool[lang][0], text: tool[lang][1], url: `${url}#rechner`, cat });
  }
  TASKS.forEach((tasks, m) => tasks.forEach((x) => items.push({
    t: "m", title: x[lang][0], text: x[lang][1], url: `/${lang}/${CAL[lang].hub}/${MONTHS[lang][m]}/`, cat: MONTH_NAMES[lang][m],
  })));
  items.push({ t: "c", title: lang === "de" ? "Spar-Check: Wie viel können Sie sparen?" : "Savings check: how much could you save?", text: lang === "de" ? "6 Fragen, persönlicher Sparplan in Euro" : "6 questions, personal savings plan in euros", url: `/${lang}/#spar-check`, cat: "" });
  return new Response(JSON.stringify(items), { headers: { "Content-Type": "application/json" } });
}

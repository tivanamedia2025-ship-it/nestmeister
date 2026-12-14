import { articlesFor } from "../../lib/content.js";
import { SITE, articleUrl } from "../../lib/site.js";
export const getStaticPaths = () => [{ params: { lang: "de" } }, { params: { lang: "en" } }];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export async function GET({ params, site }) {
  const items = (await articlesFor(params.lang)).map((a) => `<item><title>${esc(a.data.title)}</title><link>${new URL(articleUrl(a), site).href}</link><guid>${new URL(articleUrl(a), site).href}</guid><pubDate>${a.data.date.toUTCString()}</pubDate><description>${esc(a.data.description)}</description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.name}</title><link>${new URL(`/${params.lang}/`, site).href}</link><description>${esc(SITE.tagline[params.lang])}</description><language>${params.lang}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

# Nestmeister – runbook for the twice-weekly update

This repo is the full source of https://nestmeister.de (Astro 5, static).
Cloudflare Pages builds and deploys automatically on every push to `main`
(build command `npm run build`, output folder `dist`). There is nothing to upload by hand.

## Every run must ship
1. **One bold change** that improves conversions or look and feel (not a small tweak).
2. **At least 2 new articles per category, in both languages**
   (home, garden, energy, ev → 8 DE + 8 EN = 16 articles).

## House rules
- No ads: `ADS_ENABLED` stays `false`.
- Honest: no invented numbers, reviews or testimonials; cite real sources; disclose AI or sponsored content.
- Photos: real Unsplash photos only, no identifiable people, blur any licence plate.
- Do not change account settings (Cloudflare, Google, GitHub) without asking the owner.
- **Do not use Semrush.** The Semrush login in the owner's Chrome is not theirs to use; never open it.

## Where things live
| What | Where |
|---|---|
| Articles | `src/content/articles/<de|en>/<slug>.md` (frontmatter schema in `src/content.config.*`) |
| Section slugs | DE: wohnen, garten, energie, e-auto · EN: home, garden, energy, ev-charging |
| Learning path per hub | `src/lib/hubs.js` → add `[key, label, job]` to `path` for both languages |
| Homepage "Hausrundgang" zones | `src/lib/zones.js` → add the new key to the right zone's `keys` |
| Photo credits | `src/lib/photos.json` → `"<key>": {"id":"","slug":"<unsplash photo slug/id>","author":"<name>"}` |
| Photos | `public/img/<key>-800.webp` and `<key>-1600.webp` (16:10 crop) |
| OG source photo | `assets/og-photos/<key>-og.jpg` (any 16:10 JPG of the same photo) |
| Social images | `public/og/<lang>-<slug>.jpg` – run `node scripts/og-images.cjs` (only creates missing ones) |
| Styles | `src/styles/global.css` (base) + `src/styles/brand.css` (brand layer: fonts, palette, squared corners – add new design rules here) |
| Icons | `<Icon name="…" />` (lucide names) in Astro; `NMI("…")` in client scripts (`public/ico.js`, rebuild with `node scripts/build-ico.cjs`). No emoji in the interface. |
| Article page | `src/components/ArticlePage.astro` (hero, glance bar, reading progress, project mode) |
| Homepage guide library | `src/components/Library.astro` + `public/library.js` (category tabs with counts, "fits my home" filter, reading-time filter, sort, search, "show more"; deep links `#bibliothek=garden` / `#library=ev`). Cards carry `data-cat`, `data-ts`, `data-min`; "Neu/New" badge for guides from the last 7 days. |
| Merkliste / saved guides | `public/saved.js` (bookmark buttons on every `.card[data-k]`, header counter, toast, board logic; storage key `nm-saved`) + `src/components/SavedBoard.astro` (page `/de/merkliste/`, `/en/saved/`, noindex). Starting project mode puts a guide on the board as "in progress". |

Frontmatter of an article (both languages share the same `key`):

```yaml
---
title: "Main keyword: descriptive subtitle"
seoTitle: "≤ 60 characters (optional)"
description: "Meta description / lede"
answer: "Short answer for the featured snippet"
lang: de
slug: url-slug
key: shared-english-key
category: home   # home | garden | energy | ev
date: 2026-12-14
summary: ["…", "…"]
faq: [{q: "…", a: "…"}]
sources: [{name: "…", url: "https://…"}]
---
```
Step-by-step sections use `## … in N Schritten` / `## Step by step …` with `### Schritt 1: …` / `### Step 1: …`
headings, so the glance bar and project mode pick them up.

## Research workflow (per target keyword)
1. Keyword ideas (free sources only): Google autocomplete
   (`https://www.google.de/complete/search?client=firefox&hl=de&q=…` from a google.de tab), "Ähnliche Fragen" /
   "People also ask" and related searches, Google Trends for popularity, Keyword Planner ranges only if a Google Ads
   account is already signed in, Search Console queries if available. Pick keywords not yet covered
   (check `src/content/articles`).
2. Top 5 Google results: in a google.de tab run in the console
   `fetch('/search?q=<kw>&hl=de&gl=de&num=10')` and read the `a h3` titles/links.
3. Length of each top-5 page: open it and run
   ```js
   const W=s=>s.split(/\s+/).filter(t=>/[\p{L}\p{N}]/u.test(t)).length;const P=d=>{d.querySelectorAll('script,style,noscript,svg,nav,header,footer,aside,form,[class*=cookie],[id*=cookie]').forEach(e=>/^(BODY|HTML|MAIN|ARTICLE)$/.test(e.tagName)||e.remove());const B=d.body||d.documentElement,b=W(B.textContent);return W(([d.querySelector('article'),d.querySelector('main')].find(x=>x&&W(x.textContent)>=.4*b)||B).textContent)};let w=0;try{w=P(new DOMParser().parseFromString(await(await fetch(location.href)).text(),'text/html'))}catch(e){}if(w<300)w=P(document.cloneNode(true));location.hostname+' '+w
   ```
4. Write an article that covers every subtopic of the top 5 and is **longer than the longest of them**
   (count words in the built `<article>`).
5. If Chrome is unavailable, use web search for the SERP and fetch the pages to measure.

## Photos from Unsplash
unsplash.com pages and its download endpoint block scripts, but `images.unsplash.com` works from the shell.
Find candidates with WebFetch on `https://unsplash.com/s/photos/<query>` (ask for the images.unsplash.com
`photo-…` id, page slug, photographer, and to skip Unsplash+), then
`curl -o x.jpg "https://images.unsplash.com/photo-<id>?w=2400&q=85&fm=jpg"` and look at it.
Free Unsplash License only, no identifiable people, blur licence plates.

**Hero (1 per key):** crop 16:10 → `public/img/<key>-1600.webp` (1600×1000), `-800.webp` (800×500),
`assets/og-photos/<key>-og.jpg`; credit in `photos.json`. The hero is preloaded and loads eagerly.

**Inline images (2 per key, required for every new article):** crop 3:2 → `public/img/a/<key>-<n>-1200.webp`
(1200×800) and `-800.webp` (800×533), n = 1, 2. Add to `src/lib/inline-photos.json`:
`"<key>-<n>": {"slug","author","de":{"alt","caption"},"en":{"alt","caption"}}` – alt describes what is in the
picture; caption adds a useful, true tip for the reader. Then run `python3 scripts/insert-inline-images.py`
(places them before H2 sections) or write `![alt](/img/a/<key>-<n>.webp "caption")` yourself.
`src/lib/rehype-figures.mjs` turns them into lazy-loaded responsive `<figure>`s with caption and credit.
Never use the same photo twice on the site.

## Ship
```bash
npm ci
node scripts/og-images.cjs     # new social images
npm run build                  # must finish without errors
git add -A && git commit -m "Round <date>: <bold change> + 16 articles" && git push
```
Cloudflare deploys within a few minutes; then check https://nestmeister.de.

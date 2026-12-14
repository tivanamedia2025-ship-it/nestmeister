# Nestmeister – bilingual home & living blog (German + English)

Fast static site built with Astro. Every article exists in German and English, linked with hreflang so Google shows the right language.

## What's built in (SEO)
- Clean URLs per language: `/de/garten/hochbeet-anlegen/` ↔ `/en/garden/build-raised-garden-bed/`
- Title, meta description, canonical, hreflang (+ x-default), Open Graph / social images
- Structured data: Organization, Article, BreadcrumbList, FAQPage, WebSite
- XML sitemap (`/sitemap-index.xml`), robots.txt, RSS per language
- Table of contents, key-points box, FAQ, sources and update dates on every article
- No external fonts, scripts or trackers → very fast pages
- Trust pages buyers and Google check: About, Editorial policy, Advertise, Contact, Impressum, Privacy

## Before going live
1. **Brand & domain:** change the name in `src/lib/site.js`, the domain in `astro.config.mjs` (or set `SITE_URL`), and the email address.
2. **Fill in placeholders** in `src/lib/pages.js` (search for `[`): your name and address for the Impressum, and a short real "About" text. A real person behind the site matters for Google and for marketplace approval.
3. **Privacy policy:** generate a proper one (e.g. e-recht24 or Dr. Schwenke generator) and paste it in.

## Publish (free)
Use **Cloudflare Pages**, **Netlify** or **Vercel**: connect the GitHub repository, build command `npm run build`, output folder `dist`. Then connect your domain.
After launch: add the site to **Google Search Console** and **Bing Webmaster Tools** and submit `https://yourdomain/sitemap-index.xml`.

## Social preview images
After adding an article, run `npm run og` (needs Playwright) to create its share image in public/og/.

## Adding articles
Create a Markdown file in `src/content/articles/de/` and its translation in `src/content/articles/en/` with the **same `key`**. Copy the frontmatter of an existing article as a template. The site rebuilds automatically on deploy.

## Selling sponsored posts (the honest way)
- Mark every sponsored article as "Anzeige / Sponsored" and paid links with `rel="sponsored"`.
- Keep sponsored posts to a small share of the site; keep publishing normal guides.
- Apply to marketplaces once the site has real indexed pages and some Search Console traffic.

## Local preview
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

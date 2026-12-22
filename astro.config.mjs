import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import rehypeFigures from "./src/lib/rehype-figures.mjs";

// Change SITE_URL to your real domain before deploying
export default defineConfig({
  site: process.env.SITE_URL || "https://nestmeister.de",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  markdown: { rehypePlugins: [rehypeFigures] },
  integrations: [
    sitemap({
      filter: (p) => !/\/(impressum|legal-notice|datenschutz|privacy|merkliste|saved)\/$/.test(p) && !p.includes("/embed/") && new URL(p).pathname !== "/",
    }),
  ],
});

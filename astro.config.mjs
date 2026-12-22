import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Change SITE_URL to your real domain before deploying
export default defineConfig({
  site: process.env.SITE_URL || "https://nestmeister.de",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  integrations: [
    sitemap({
      filter: (p) => !/\/(impressum|legal-notice|datenschutz|privacy|merkliste|saved)\/$/.test(p) && !p.includes("/embed/") && new URL(p).pathname !== "/",
    }),
  ],
});

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),            // H1 on page
    seoTitle: z.string().optional(), // <title>, max ~60 chars
    description: z.string(),      // meta description, ~150 chars
    lang: z.enum(["de", "en"]),
    slug: z.string(),
    key: z.string(),              // same key = translations of each other
    category: z.enum(["home", "garden", "energy", "ev"]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    answer: z.string().optional(),      // short direct answer (GEO / featured snippets)
    summary: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    sources: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
  }),
});

export const collections = { articles };

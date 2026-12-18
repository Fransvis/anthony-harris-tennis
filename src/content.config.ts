import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    image: z.string().optional(),
  }),
});

const players = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/players" }),
  schema: z.object({
    name: z.string(),
    age: z.number().optional(),
    image: z.string().optional(),
    summary: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { news, players };

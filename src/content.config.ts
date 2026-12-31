import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SEARCH_INTENT_VALUES } from './schema/seo-fields';

const squares = z.object({
  label: z.string(),
  total: z.number().int().positive(),
  filled: z.number().int().nonnegative().optional(),
  failed: z.array(z.number().int().positive()).default([]),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    project: z.string().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
    pinned: z.boolean().default(false),
    filler: z.boolean().default(false),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    targetKeyword: z.string().optional(),
    secondaryKeywords: z.array(z.string()).optional(),
    searchIntent: z.enum(SEARCH_INTENT_VALUES).optional(),
    audience: z.string().optional(),
    chart: z.object({ groups: z.array(squares).min(1), key: z.string().optional() }).optional(),
    summary: z
      .object({
        lead: z.string(),
        points: z.array(z.string()),
        whatYouGet: z.string(),
      })
      .optional(),
  }),
});

export const collections = { blog };

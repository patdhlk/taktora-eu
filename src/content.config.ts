import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pillars = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pillars' }),
  schema: z.object({
    title: z.string(),
    claim: z.string(),
    docsUrl: z.string().url(),
    order: z.number().int().min(1).max(99),
  }),
});

const useCases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/use-cases' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    externalLink: z
      .object({
        label: z.string(),
        url: z.string().url(),
      })
      .optional(),
    order: z.number().int().min(1).max(99),
  }),
});

export const collections = { pillars, 'use-cases': useCases };

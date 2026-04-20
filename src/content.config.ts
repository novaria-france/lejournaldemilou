import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const CATEGORIES = [
  'proprete',
  'education',
  'sante',
  'alimentation',
  'accessoires',
  'race',
  'socialisation',
] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(8).max(100),
      description: z.string().min(80).max(180),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      author: z.enum(['julien', 'milou']).default('julien'),
      category: z.enum(CATEGORIES),
      hub: z.string().optional(),
      heroImage: image().optional(),
      heroImageUrl: z.string().optional(),
      heroImageAlt: z.string(),
      keywords: z.array(z.string()).default([]),
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          })
        )
        .optional(),
      affiliateProducts: z
        .array(
          z.object({
            title: z.string(),
            url: z.string().url(),
            note: z.string().optional(),
          })
        )
        .optional(),
      vetDisclaimer: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(4).max(100),
      date: z.coerce.date(),
      mood: z.string().optional(),
      heroImage: image().optional(),
      heroImageUrl: z.string().optional(),
      heroImageAlt: z.string().default('Milou'),
      excerpt: z.string().min(40).max(220),
      draft: z.boolean().default(false),
    }),
});

export const collections = { articles, journal };
export { CATEGORIES };

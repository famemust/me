import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const review = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/review' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['gear', 'audio', 'software', 'tech']).default('gear'),
      coverImage: image().optional(),
      coverImageAlt: z.string().optional(),
      summary: z.string(),
      rating: z.number().min(0).max(10).default(9.0),
      affiliateUrl: z.string().url().optional(),
      affiliateLabel: z.string().default('เช็คราคา'),
      affiliateLinks: z
        .array(
          z.object({
            storeName: z.string(),
            storeBrand: z
              .enum(['shopee', 'thaiwatsadu', 'thaimart', 'lazada', 'amazon', 'custom'])
              .default('shopee'),
            customLogo: image().optional(),
            price: z.string().optional(),
            note: z.string().optional(),
            url: z.string().url(),
          })
        )
        .default([]),
      pros: z.array(z.string()).default([]),
      cons: z.array(z.string()).default([]),
      specs: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        )
        .default([]),
      publishedAt: z.coerce.date().optional(),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          })
        )
        .default([]),
    }),
});

const healthy = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/healthy' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      coverImage: image().optional(),
      coverImageAlt: z.string().optional(),
      summary: z.string(),
      publishedAt: z.coerce.date().optional(),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          })
        )
        .default([]),
      tag: z.string().default('Longevity'),
    }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      coverImage: image().optional(),
      coverImageAlt: z.string().optional(),
      client: z.string(),
      role: z.string(),
      liveUrl: z.string().url().optional(),
      year: z.string().default('2026'),
    }),
});

const lp = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/lp' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    ctaText: z.string(),
    ctaUrl: z.string().optional(),
  }),
});

export const collections = {
  review,
  healthy,
  work,
  lp,
};

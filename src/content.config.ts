import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every Markdown file in src/content/breakfasts/ becomes a post.
// If a post is missing a field or has a typo in one, the build stops and names the file.
const breakfasts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/breakfasts' }),
  schema: z.object({
    country: z.string(),
    dish: z.string(),
    date: z.coerce.date(),
    rating: z.number().min(0).max(5).optional(),
    ratingNote: z.string().optional(),
    serves: z.string().optional(),
    time: z.string().optional(),
    draft: z.boolean().default(false),
    flag: z.string().length(2).optional(),
    images: z.array(z.string()).default([]),
    about: z.string().optional(),

    // Used by the Stats page. All optional. See new-breakfast-template.md for the allowed values.
    category: z.enum(['fried-dough', 'bread', 'pastry', 'pancakes', 'porridge', 'stew', 'plate', 'eggs']).optional(),
    flavor: z.enum(['sweet', 'savory', 'both']).optional(),
    effort: z.enum(['low', 'medium', 'high']).optional(),
    overnight: z.boolean().optional(),
    adults: z.number().min(0).max(5).optional(),
    kids: z.number().min(0).max(5).optional(),
  }),
});

export const collections = { breakfasts };

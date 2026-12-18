import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** The clock time you were writing at, e.g. "1:47 am". Purely for vibes. */
    time: z.string().default('late'),
    /** What was in the mug. */
    drink: z.string().optional(),
    /** A few hex colors that felt like the post. */
    palette: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };

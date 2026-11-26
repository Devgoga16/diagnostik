import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "Diagnostika Informa": artículos, campañas, talleres y eventos.
// Cada publicación es un archivo .md en src/content/informa/.
const informa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/informa' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    type: z.enum(['articulo', 'campana', 'taller', 'evento']),
    image: z.string().url(),
    date: z.coerce.date(),
    cta: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { informa };

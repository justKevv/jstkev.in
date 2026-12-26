import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    name: z.string(),

    category: z.enum(['personal', 'academics']).default('personal'),
    image: image().optional(),
    video: z.string().optional(),
    description: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    date: z.string(),
    github: z.string().optional(),
    live_link: z.string().optional(),
  })
})

export const collections = { projects }

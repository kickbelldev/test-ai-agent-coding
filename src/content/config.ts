import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    draft: z.boolean().optional().default(false),
  }),
})

export const collections = { blog }

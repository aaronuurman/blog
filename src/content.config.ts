import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'

const pair = z.tuple([z.string(), z.string()])

const posts = defineCollection({
  loader: glob({base: './src/posts', pattern: '*/index.md'}),
  schema: ({image}) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      published: z.boolean(),
      image: image(),
      imageAuthor: pair.optional(),
      imageProvider: pair.optional(),
      tags: z.array(z.string()).default([]),
      resources: z.array(pair).default([]),
    }),
})

export const collections = {posts}

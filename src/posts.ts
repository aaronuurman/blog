import {getCollection, type CollectionEntry} from 'astro:content'

export type Post = CollectionEntry<'posts'>

export async function publishedPosts() {
  const posts = await getCollection('posts', ({data}) => data.published)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function tagSlug(tag: string) {
  return tag
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export async function postsByTag() {
  const groups = new Map<string, Post[]>()
  for (const post of await publishedPosts()) {
    for (const tag of post.data.tags) {
      const entries = groups.get(tag) ?? []
      entries.push(post)
      groups.set(tag, entries)
    }
  }
  return groups
}

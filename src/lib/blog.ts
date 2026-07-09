import { blogDataByLocale } from "@/generated/blog-data-index"

const DEFAULT_LOCALE = "en"

export interface BlogAuthor {
  name: string
  title: string
  avatar?: string
}

export interface BlogPostData {
  slug: string
  title: string
  description: string
  summary?: string
  date: string
  category: string
  tags: string[]
  featured: boolean
  coverImage?: string
  author: BlogAuthor
  readingTime: number
  headings: { id: string; text: string; level: number }[]
  htmlContent: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  summary?: string
  date: string
  category: string
  tags: string[]
  featured: boolean
  coverImage?: string
  author: BlogAuthor
  readingTime: number
  content: string
  headings: { id: string; text: string; level: number }[]
  htmlContent: string
}

export interface BlogPostMeta {
  slug: string
  title: string
  description: string
  summary?: string
  date: string
  category: string
  tags: string[]
  featured: boolean
  coverImage?: string
  author: BlogAuthor
  readingTime: number
}

function loadBlogData(locale: string): Record<string, BlogPostData> {
  return (blogDataByLocale as Record<string, Record<string, BlogPostData>>)[
    locale
  ]
}

/**
 * 获取所有博客文章，按日期降序排列
 */
export function getAllPosts(locale: string = DEFAULT_LOCALE): BlogPost[] {
  const data = loadBlogData(locale)
  const posts = Object.values(data || {}).map((post) => ({
    ...post,
    content: "",
  }))

  if (posts.length === 0 && locale !== DEFAULT_LOCALE) {
    return getAllPosts(DEFAULT_LOCALE)
  }

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

/**
 * 获取所有文章元数据（不含 content 和 htmlContent）
 */
export function getAllPostsMeta(
  locale: string = DEFAULT_LOCALE
): BlogPostMeta[] {
  return getAllPosts(locale).map((post) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { content, htmlContent, ...meta } = post
    return meta
  })
}

/**
 * 根据 slug 获取单篇文章
 */
export function getPostBySlug(
  slug: string,
  locale: string = DEFAULT_LOCALE
): BlogPost | null {
  const data = loadBlogData(locale)
  let post = data?.[slug]

  // fallback to default locale
  if (!post && locale !== DEFAULT_LOCALE) {
    const defaultData = loadBlogData(DEFAULT_LOCALE)
    post = defaultData?.[slug]
  }

  if (!post) return null

  return {
    ...post,
    content: "",
  }
}

/**
 * 获取去重后的分类列表
 */
export function getCategoriesFromPosts(posts: BlogPostMeta[]): string[] {
  const categorySet = new Set(posts.map((p) => p.category))
  return Array.from(categorySet)
}

/**
 * 获取推荐文章（同分类优先，不跨分类补足）
 */
export function getRelatedPosts(
  currentSlug: string,
  category: string,
  locale: string = DEFAULT_LOCALE,
  limit: number = 3
): BlogPostMeta[] {
  const allPosts = getAllPostsMeta(locale)
  const otherPosts = allPosts.filter((p) => p.slug !== currentSlug)

  const sameCategory = otherPosts.filter((p) => p.category === category)
  if (sameCategory.length > 0) {
    return sameCategory.slice(0, limit)
  }

  const differentCategory = otherPosts.filter((p) => p.category !== category)
  return differentCategory.slice(0, limit)
}

/**
 * 获取 Featured 文章
 */
export function getFeaturedPost(posts: BlogPostMeta[]): BlogPostMeta | null {
  const featured = posts.find((p) => p.featured)
  if (featured) return featured
  return posts[0] || null
}

/**
 * 按分类筛选文章
 */
export function filterPostsByCategory(
  posts: BlogPostMeta[],
  category: string
): BlogPostMeta[] {
  if (category === "all") return posts
  return posts.filter((p) => p.category === category)
}

/**
 * 提取 heading 列表用于 TOC
 * 保留函数签名以兼容旧代码，但实际 headings 已从预加载数据中获取
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function extractHeadings(_content: string | undefined): {
  id: string
  text: string
  level: number
}[] {
  return []
}

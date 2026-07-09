import { getLocale } from "next-intl/server"
import { getPostBySlug } from "@/lib/blog"
import MoreBlogPosts from "@/components/blog/more-blog-posts"

// 首页底部精选博客文章 slug 列表,按展示顺序排列
const FEATURED_SLUGS = [
  "what-is-heic",
  "convert-pdf-to-images",
  "history-of-jpg",
]

export default async function FeaturedBlogPosts() {
  const locale = await getLocale()

  // 加载对应语言文章,缺失时 getPostBySlug 会自动回退到默认语言
  const posts = FEATURED_SLUGS.map((slug) =>
    getPostBySlug(slug, locale)
  ).filter((post): post is NonNullable<typeof post> => !!post)

  return <MoreBlogPosts posts={posts} />
}

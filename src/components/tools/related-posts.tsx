import { getLocale, getTranslations } from "next-intl/server"
import { TOOL_CATEGORIES } from "@/config/tools"
import { getPostBySlug } from "@/lib/blog"
import CompactPostCard from "@/components/blog/compact-post-card"

interface RelatedPostsProps {
  toolId: string
}

export default async function RelatedPosts({ toolId }: RelatedPostsProps) {
  const locale = await getLocale()
  const t = await getTranslations("blog")

  // 遍历 TOOL_CATEGORIES 查找对应工具，获取 relatedBlogSlugs
  let relatedSlugs: string[] | null = null
  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool && tool.relatedBlogSlugs && tool.relatedBlogSlugs.length > 0) {
      relatedSlugs = tool.relatedBlogSlugs
      break
    }
  }

  if (!relatedSlugs || relatedSlugs.length === 0) return null

  // 获取博客文章数据，过滤不存在的文章
  const posts = relatedSlugs
    .slice(0, 3)
    .map((slug) => getPostBySlug(slug, locale))
    .filter((post): post is NonNullable<typeof post> => !!post)

  if (posts.length === 0) return null

  return (
    <section className="mt-10">
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
        <div className="w-4 h-px bg-faint" />
        {t("morePosts")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {posts.map((post) => (
          <CompactPostCard
            key={post.slug}
            post={post}
            locale={locale}
            readTimeText={t("readTime", { minutes: post.readingTime })}
            categoryText={t(`categories.${post.category}`)}
          />
        ))}
      </div>
    </section>
  )
}

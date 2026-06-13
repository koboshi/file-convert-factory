import { getTranslations, getLocale } from "next-intl/server"
import type { BlogPostMeta } from "@/lib/blog"
import CompactPostCard from "@/components/blog/compact-post-card"

interface MoreBlogPostsProps {
  posts: BlogPostMeta[]
}

export default async function MoreBlogPosts({ posts }: MoreBlogPostsProps) {
  const t = await getTranslations("blog")
  const locale = await getLocale()

  if (posts.length === 0) return null

  return (
    <section className="mt-10 pt-8 border-t border-white/[0.06]">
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

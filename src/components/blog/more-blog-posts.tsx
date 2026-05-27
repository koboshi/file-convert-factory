import { getTranslations, getLocale } from "next-intl/server"
import Image from "next/image"
import { Link } from "@/i18n/routing"
import type { BlogPostMeta } from "@/lib/blog"
import CoverPlaceholder from "@/components/blog/cover-placeholder"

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
          <CompactPostCard key={post.slug} post={post} locale={locale} t={t} />
        ))}
      </div>
    </section>
  )
}

function CompactPostCard({
  post,
  locale,
  t,
}: {
  post: BlogPostMeta
  locale: string
  t: Awaited<ReturnType<typeof getTranslations>>
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block rounded-xl border border-divider hover:border-divider-hover transition-all duration-base overflow-hidden cursor-pointer aspect-[16/10]"
    >
      {/* 封面图 / 占位图 - 全宽背景 */}
      {post.coverImage ? (
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-slow group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
      ) : (
        <CoverPlaceholder
          slug={post.slug}
          category={post.category}
          className="absolute inset-0"
        />
      )}

      {/* 底部渐变遮罩 - 确保文字可读 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 35%, transparent 65%)",
        }}
      />

      {/* 毛玻璃浮动文字卡片 */}
      <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-3">
        <div className="rounded-xl bg-surface/55 backdrop-blur-md border border-white/[0.08] group-hover:border-white/[0.15] transition-colors duration-base p-2.5 sm:p-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>{formatDate(post.date, locale)}</span>
            <span>·</span>
            <span>{t("readTime", { minutes: post.readingTime })}</span>
          </div>

          <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2 mt-0.5 group-hover:text-zinc-200 transition-colors">
            {post.title}
          </h3>

          <span className="inline-flex items-center mt-1.5 rounded-full bg-white/[0.03] border border-divider text-2xs font-bold text-dim px-2 py-0.5">
            {t(`categories.${post.category}`)}
          </span>
        </div>
      </div>
    </Link>
  )
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

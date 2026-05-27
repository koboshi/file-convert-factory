import Image from "next/image"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"
import type { BlogPostMeta } from "@/lib/blog"
import CoverPlaceholder from "./cover-placeholder"

interface FeaturedPostProps {
  post: BlogPostMeta
  locale: string
}

export default function FeaturedPost({ post, locale }: FeaturedPostProps) {
  const t = useTranslations("blog")

  return (
    <div className="mt-6">
      <Link
        href={`/blog/${post.slug}`}
        className="group relative block rounded-xl bg-elevated border border-divider hover:border-divider-hover transition-all duration-base overflow-hidden cursor-pointer aspect-[16/10] sm:aspect-[3/1]"
      >
        {/* 封面图 / 占位图 - 全宽背景 */}
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-slow group-hover:scale-[1.02]"
            sizes="100vw"
            priority
          />
        ) : (
          <CoverPlaceholder
            slug={post.slug}
            category={post.category}
            className="absolute inset-0"
          />
        )}

        {/* 渐变遮罩 - 底部向上渐变，确保文字可读 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.75) 25%, rgba(10,10,10,0.4) 50%, transparent 100%)",
          }}
        />

        {/* 文字内容 - 叠加在遮罩底部 */}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span>{formatDate(post.date, locale)}</span>
            <span>·</span>
            <span>{t("readTime", { minutes: post.readingTime })}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-white mt-2 group-hover:text-zinc-200 transition-colors line-clamp-2">
            {post.title}
          </h2>

          {post.summary && (
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed line-clamp-2 mt-2 max-w-2xl">
              {post.summary}
            </p>
          )}

          <span className="inline-flex items-center mt-3 rounded-full bg-white/[0.03] border border-divider text-2xs font-bold text-dim px-2 py-0.5">
            {t(`categories.${post.category}`)}
          </span>
        </div>
      </Link>
    </div>
  )
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

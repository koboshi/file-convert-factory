import Image from "next/image"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"
import type { BlogPostMeta } from "@/lib/blog"
import CoverPlaceholder from "./cover-placeholder"

interface PostCardProps {
  post: BlogPostMeta
  locale: string
}

export default function PostCard({ post, locale }: PostCardProps) {
  const t = useTranslations("blog")

  return (
    <div>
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

            <h2 className="text-sm font-semibold text-zinc-100 line-clamp-2 mt-0.5 group-hover:text-zinc-200 transition-colors">
              {post.title}
            </h2>

            <span className="inline-flex items-center mt-1.5 rounded-full bg-white/[0.03] border border-divider text-2xs font-bold text-dim px-2 py-0.5">
              {t(`categories.${post.category}`)}
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

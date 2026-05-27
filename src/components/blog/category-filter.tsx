"use client"

import { useCallback } from "react"
import { useTranslations } from "next-intl"
import { useRouter, useSearchParams, usePathname } from "next/navigation"

interface CategoryFilterProps {
  categories: string[]
  activeCategory: string
  locale: string
}

function RssIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 11a9 9 0 0 1 9 9" />
      <path d="M4 4a16 16 0 0 1 16 16" />
      <circle cx="5" cy="19" r="1" />
    </svg>
  )
}

export default function CategoryFilter({
  categories,
  activeCategory,
  locale,
}: CategoryFilterProps) {
  const t = useTranslations("blog")
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleClick = useCallback(
    (category: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (category === "all") {
        params.delete("category")
      } else {
        params.set("category", category)
      }
      const query = params.toString()
      router.push(`${pathname}${query ? `?${query}` : ""}`, { scroll: false })
    },
    [router, pathname, searchParams]
  )

  const allCategories = ["all", ...categories]

  return (
    <div className="flex items-center gap-2 flex-wrap mt-5">
      {allCategories.map((cat) => {
        const isActive = activeCategory === cat
        const label = cat === "all" ? t("allArticles") : t(`categories.${cat}`)

        return (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`text-xs font-medium rounded-lg px-3 py-1.5 transition-all duration-base cursor-pointer ${
              isActive
                ? "bg-white/[0.08] border border-white/[0.1] text-zinc-100"
                : "bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200"
            }`}
          >
            {label}
          </button>
        )
      })}

      {/* RSS 按钮 */}
      <a
        href={`/${locale}/feed.xml`}
        className="ml-auto inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
      >
        <RssIcon className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">RSS</span>
      </a>
    </div>
  )
}

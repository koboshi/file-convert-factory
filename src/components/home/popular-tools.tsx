"use client"

import { useTranslations } from "next-intl"
import { POPULAR_TOOLS } from "@/config/tools"
import ToolCard from "@/components/tools/tool-card"

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default function PopularTools() {
  const t = useTranslations("home.popularTools")
  const popularTools = POPULAR_TOOLS

  // 没有 popular 工具时不渲染任何内容
  if (popularTools.length === 0) {
    return null
  }

  return (
    <section className="mb-6 sm:mb-8">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
          <StarIcon className="h-3 w-3 text-amber-400" />
          {t("title")}
        </h2>
      </div>

      {/* 工具卡片网格 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
        {popularTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} heading="h3" />
        ))}
      </div>
    </section>
  )
}

"use client"

import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { type LucideIcon } from "lucide-react"
import * as LucideIcons from "lucide-react"
import { POPULAR_TOOLS, COLOR_MAP } from "@/config/tools"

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

function getLucideIcon(name?: string): LucideIcon | null {
  if (!name) return null
  const icon = (
    LucideIcons as unknown as Record<string, LucideIcon | undefined>
  )[name]
  return icon || null
}

export default function PopularTools() {
  const t = useTranslations("home.popularTools")
  const tSidebar = useTranslations("sidebar")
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
        {popularTools.map((tool) => {
          const colors = COLOR_MAP[tool.color]
          const IconComponent = getLucideIcon(tool.icon)

          return (
            <div key={tool.id}>
              <Link
                href={tool.href}
                className="group flex flex-col text-left rounded-xl bg-elevated border border-divider hover:bg-hover hover:border-divider-hover p-3.5 pb-4 sm:p-4 sm:pb-5 cursor-pointer relative transition-colors duration-base"
              >
                {/* 图标区域 */}
                <div className="flex items-center gap-2.5 mb-2.5 sm:mb-3 relative">
                  <div
                    className={`h-9 w-9 sm:h-10 sm:w-10 rounded-lg ${colors.bg} ${colors.border} flex items-center justify-center ${colors.text} transition-transform duration-base group-hover:scale-110`}
                  >
                    {IconComponent && <IconComponent className="h-5 w-5" />}
                  </div>
                  {/* 状态圆点 */}
                  <div
                    className={`w-2 h-2 rounded-full ${colors.dot} opacity-50 group-hover:opacity-100 transition-opacity duration-base`}
                  />
                </div>

                {/* 工具名称 */}
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100 mb-1 sm:mb-1.5 relative">
                  {tSidebar.raw(tool.nameKey) || tool.nameKey}
                </h3>

                {/* 工具描述 */}
                <p className="text-xs sm:text-xs text-zinc-400 group-hover:text-zinc-300 leading-relaxed relative transition-colors duration-base">
                  {tSidebar.raw(tool.descKey) || tool.descKey}
                </p>
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}

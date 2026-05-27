"use client"

import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { useRecentTools } from "@/hooks/use-recent-tools"
import { ALL_TOOLS, COLOR_MAP } from "@/config/tools"

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

export default function RecentTools() {
  const t = useTranslations("home.recentTools")
  const tSidebar = useTranslations("sidebar")
  const recentRecords = useRecentTools()

  // 将记录映射为工具对象,保持时间倒序
  const recentTools = recentRecords
    .map((record) => {
      const tool = ALL_TOOLS.find((t) => t.id === record.id)
      return tool ? { ...tool, timestamp: record.timestamp } : null
    })
    .filter(Boolean)

  // 没有记录时不渲染任何内容
  if (recentTools.length === 0) {
    return null
  }

  return (
    <section className="mb-6 sm:mb-8">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
          <ClockIcon className="h-3 w-3 text-amber-400" />
          {t("title")}
        </h2>
      </div>

      {/* 工具卡片网格 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-3">
        {recentTools.map((tool) => {
          if (!tool) return null
          const colors = COLOR_MAP[tool.color]

          return (
            <div key={tool.id}>
              <Link
                href={tool.href}
                className="group flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-elevated border border-divider transition-colors duration-base hover:bg-hover hover:border-divider-hover"
              >
                {/* 状态圆点 */}
                <div
                  className={`w-2 h-2 rounded-full ${colors.dot} opacity-50 group-hover:opacity-100 transition-opacity duration-base flex-shrink-0`}
                />

                {/* 工具名称 */}
                <h3 className="text-sm font-medium text-zinc-100 truncate">
                  {tSidebar.raw(tool.nameKey) || tool.nameKey}
                </h3>
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}

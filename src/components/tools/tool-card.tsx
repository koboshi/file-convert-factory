"use client"

import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { type LucideIcon } from "lucide-react"
import * as LucideIcons from "lucide-react"
import { type ToolItem, COLOR_MAP } from "@/config/tools"

function getLucideIcon(name?: string): LucideIcon | null {
  if (!name) return null
  const icon = (
    LucideIcons as unknown as Record<string, LucideIcon | undefined>
  )[name]
  return icon || null
}

interface ToolCardProps {
  tool: ToolItem
  heading?: "h3" | "h4"
}

/**
 * 首页工具卡片组件
 * 用于 PopularTools 与 AllTools 区域，保证卡片高度一致
 */
export default function ToolCard({ tool, heading = "h3" }: ToolCardProps) {
  const tSidebar = useTranslations("sidebar")
  const colors = COLOR_MAP[tool.color]
  const IconComponent = getLucideIcon(tool.icon)
  const HeadingTag = heading

  return (
    <Link
      href={tool.href}
      className="group flex flex-col h-full text-left rounded-xl bg-elevated border border-divider hover:bg-hover hover:border-divider-hover p-3.5 pb-4 sm:p-4 sm:pb-5 cursor-pointer relative transition-colors duration-base"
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
      <HeadingTag className="text-sm sm:text-base font-semibold text-zinc-100 mb-1 sm:mb-1.5 relative line-clamp-1">
        {tSidebar.raw(tool.nameKey) || tool.nameKey}
      </HeadingTag>

      {/* 工具描述 */}
      <p className="text-xs sm:text-xs text-zinc-400 group-hover:text-zinc-300 leading-relaxed relative transition-colors duration-base line-clamp-2">
        {tSidebar.raw(tool.descKey) || tool.descKey}
      </p>
    </Link>
  )
}

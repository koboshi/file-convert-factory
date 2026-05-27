"use client"

import { useTranslations } from "next-intl"
import { TOOL_CATEGORIES, COLOR_MAP } from "@/config/tools"

interface BreadcrumbProps {
  toolId: string
}

export default function Breadcrumb({ toolId }: BreadcrumbProps) {
  const t = useTranslations("sidebar")

  let toolInfo = null
  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool) {
      toolInfo = { category, tool }
      break
    }
  }

  if (!toolInfo) return null

  const { category, tool } = toolInfo
  const colors = COLOR_MAP[tool.color]

  const categoryName = t(category.nameKey)
  const toolName = t(tool.nameKey)
  const toolDesc = t(tool.descKey)

  return (
    <div className="mb-4 sm:mb-6 flex items-start gap-3">
      {/* 左侧竖条,颜色与 sidebar 圆点一致 */}
      <div className={`w-1 self-stretch rounded-full ${colors.dot}`} />

      {/* 右侧内容 */}
      <div className="flex flex-col gap-1">
        {/* Breadcrumb: category / tool */}
        <div className="text-xs text-zinc-400">
          <span>{categoryName}</span>
          <span className="mx-1.5">/</span>
          <span>{toolName}</span>
        </div>

        {/* 工具名称 */}
        <h1 className="text-xl sm:text-2xl font-semibold text-zinc-100">
          {toolName}
        </h1>

        {/* 描述 */}
        <p className="text-sm text-zinc-400">{toolDesc}</p>
      </div>
    </div>
  )
}

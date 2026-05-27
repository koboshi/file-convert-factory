"use client"

import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { TOOL_CATEGORIES, ALL_TOOLS, COLOR_MAP } from "@/config/tools"

interface TryOtherProps {
  toolId: string
}

export default function TryOther({ toolId }: TryOtherProps) {
  const t = useTranslations("tryOther")
  const tSidebar = useTranslations("sidebar")

  let currentTool = null
  for (const category of TOOL_CATEGORIES) {
    const found = category.items.find((item) => item.id === toolId)
    if (found) {
      currentTool = found
      break
    }
  }

  if (!currentTool || !currentTool.relatedToolIds?.length) return null

  // 根据relatedToolIds查找对应工具,并排除自己(兜底)
  const relatedTools = currentTool.relatedToolIds
    .map((id) => ALL_TOOLS.find((t) => t.id === id))
    .filter(
      (tool): tool is NonNullable<typeof tool> => !!tool && tool.id !== toolId
    )

  if (relatedTools.length === 0) return null

  return (
    <div className="mt-6 pt-6">
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">
        {t("title")}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {relatedTools.map((tool) => {
          const colors = COLOR_MAP[tool.color]
          return (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-elevated border border-divider transition-colors duration-base hover:bg-hover hover:border-divider-hover"
            >
              <div
                className={`w-2 h-2 rounded-full ${colors.dot} opacity-50 group-hover:opacity-100 transition-opacity duration-base`}
              />
              <h3 className="text-sm font-medium text-zinc-100 truncate">
                {tSidebar.raw(tool.nameKey) || tool.nameKey}
              </h3>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

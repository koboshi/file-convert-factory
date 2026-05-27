"use client"

import { useTranslations } from "next-intl"
import { Lightbulb } from "lucide-react"
import { TOOL_CATEGORIES, COLOR_MAP } from "@/config/tools"

interface TipItem {
  title: string
  desc: string
}

interface TipsContent {
  title: string
  items: TipItem[]
}

interface TipsProps {
  toolId: string
}

export default function Tips({ toolId }: TipsProps) {
  const t = useTranslations("tips")

  let tipsContent: TipsContent | null = null
  let accentColor: string | null = null

  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool && tool.tipsKey) {
      const content = t.raw(`tools.${tool.tipsKey}`)
      if (
        content &&
        typeof content === "object" &&
        "title" in content &&
        "items" in content &&
        Array.isArray(content.items) &&
        content.items.length > 0
      ) {
        tipsContent = content as TipsContent
        accentColor = tool.color
        break
      }
    }
  }

  const accentTextClass = accentColor
    ? COLOR_MAP[accentColor as keyof typeof COLOR_MAP].text
    : "text-amber-400"

  if (!tipsContent) return null

  return (
    <div className="rounded-xl bg-elevated border border-divider p-4 sm:p-5 mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className={`h-3.5 w-3.5 ${accentTextClass}`} />
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          {tipsContent.title}
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tipsContent.items.map((item) => (
          <p key={item.title} className="text-xs text-zinc-400 leading-relaxed">
            <span className="text-zinc-300 font-medium">{item.title}</span> —{" "}
            {item.desc}
          </p>
        ))}
      </div>
    </div>
  )
}

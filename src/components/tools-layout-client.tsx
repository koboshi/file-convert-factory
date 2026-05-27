"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { recordToolUsage } from "@/lib/recent-tools"
import { ALL_TOOLS } from "@/config/tools"

export function ToolsLayoutClient() {
  const pathname = usePathname()

  useEffect(() => {
    // 从 pathname 提取 tool id,例如 /en/tools/heic-to-jpg -> heic-to-jpg
    const segments = pathname.split("/").filter(Boolean)
    // 格式: [locale, "tools", toolId]
    if (segments.length >= 3 && segments[1] === "tools") {
      const toolId = segments[2]
      // 验证 toolId 是否在 ALL_TOOLS 中
      const exists = ALL_TOOLS.some((tool) => tool.id === toolId)
      if (exists) {
        recordToolUsage(toolId)
      }
    }
  }, [pathname])

  return null
}

"use client"

import { useState } from "react"
import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { type LucideIcon } from "lucide-react"
import * as LucideIcons from "lucide-react"
import { TOOL_CATEGORIES, COLOR_MAP } from "@/config/tools"

function getLucideIcon(name?: string): LucideIcon | null {
  if (!name) return null
  const icon = (
    LucideIcons as unknown as Record<string, LucideIcon | undefined>
  )[name]
  return icon || null
}

function LayoutGridIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function AllTools() {
  const [isExpanded, setIsExpanded] = useState(false)
  const t = useTranslations("home.allTools")
  const tSidebar = useTranslations("sidebar")

  const toggle = () => setIsExpanded((prev) => !prev)

  // 无工具数据时不渲染
  if (TOOL_CATEGORIES.length === 0) {
    return null
  }

  return (
    <section className="mb-6 sm:mb-8">
      {/* 标题 / 按钮 区域 — 两者始终渲染到 DOM，通过 Framer Motion animate 控制显隐，确保 SSR 输出包含 H2 */}
      <div className="relative flex items-center justify-center h-10">
        <motion.button
          animate={{
            opacity: isExpanded ? 0 : 1,
            scale: isExpanded ? 0.95 : 1,
          }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          style={{ pointerEvents: isExpanded ? "none" : "auto" }}
          onClick={toggle}
          className="cursor-pointer inline-flex items-center gap-2.5 rounded-xl border bg-white/[0.03] border-white/[0.06] text-zinc-300 hover:bg-white/[0.06] hover:text-zinc-200 px-5 py-2.5 text-sm font-medium leading-none transition-colors duration-base"
        >
          <LayoutGridIcon className="h-4 w-4 text-zinc-400" />
          <span>{t("viewAll")}</span>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
        </motion.button>

        <motion.div
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.25, delay: isExpanded ? 0.1 : 0 }}
          style={{ pointerEvents: isExpanded ? "auto" : "none" }}
          className="absolute inset-0 flex items-center"
        >
          <div className="flex items-center gap-2">
            <div className="w-4 h-px bg-zinc-600" />
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
              {t("title")}
            </h2>
          </div>
        </motion.div>
      </div>

      {/* 展开状态 */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-6 sm:pt-8">
              {TOOL_CATEGORIES.map((category) => (
                <div key={category.id} className="mb-6 sm:mb-8 last:mb-0">
                  {/* Category 标题 */}
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 opacity-40" />
                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                      {tSidebar.raw(category.nameKey) || category.nameKey}
                    </h3>
                  </div>

                  {/* 工具卡片网格 */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
                    {category.items.map((tool) => {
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
                                {IconComponent && (
                                  <IconComponent className="h-5 w-5" />
                                )}
                              </div>
                              {/* 状态圆点 */}
                              <div
                                className={`w-2 h-2 rounded-full ${colors.dot} opacity-50 group-hover:opacity-100 transition-opacity duration-base`}
                              />
                            </div>

                            {/* 工具名称 */}
                            <h4 className="text-sm sm:text-base font-semibold text-zinc-100 mb-1 sm:mb-1.5 relative">
                              {tSidebar.raw(tool.nameKey) || tool.nameKey}
                            </h4>

                            {/* 工具描述 */}
                            <p className="text-xs sm:text-xs text-zinc-400 group-hover:text-zinc-300 leading-relaxed relative transition-colors duration-base">
                              {tSidebar.raw(tool.descKey) || tool.descKey}
                            </p>
                          </Link>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* 底部分隔线 */}
            <div className="mt-6 sm:mt-8 border-b border-white/[0.06]" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

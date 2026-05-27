"use client"

import { useState, useCallback } from "react"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"
import { Link } from "@/i18n/routing"
import { motion, AnimatePresence } from "framer-motion"
import {
  type ToolCategory,
  type ToolItem,
  HOME_ITEM,
  COLOR_MAP,
} from "@/config/tools"
import { routing } from "@/i18n/routing"

interface SidebarProps {
  categories: ToolCategory[]
}

// ChevronDown icon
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

// Home icon
function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  )
}

// 单个工具项渲染
function ToolLink({
  tool,
  isActive,
  onNavigate,
}: {
  tool: ToolItem
  isActive: boolean
  onNavigate?: () => void
}) {
  const t = useTranslations("sidebar")
  const colors = COLOR_MAP[tool.color]

  return (
    <Link
      href={tool.href}
      onClick={onNavigate}
      className={`
        flex items-center gap-2.5 w-full pl-7 pr-3 py-[7px] rounded-lg text-left
        transition-all duration-fast border leading-none
        ${
          isActive
            ? "bg-white/[0.06] text-zinc-100 border-white/[0.08]"
            : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border-transparent"
        }
      `}
    >
      <div
        className={`w-1 h-1 rounded-full flex-shrink-0 ${colors.dot} opacity-60 transition-opacity`}
      />
      <span className="text-xs font-medium truncate">
        {t.raw(tool.nameKey) || tool.nameKey}
      </span>
    </Link>
  )
}

// 可折叠分类
function CategorySection({
  category,
  pathname,
  onNavigate,
}: {
  category: ToolCategory
  pathname: string
  onNavigate?: () => void
}) {
  const t = useTranslations("sidebar")
  const [isOpen, setIsOpen] = useState(true)

  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  return (
    <div className="mb-1">
      <button
        onClick={toggle}
        className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-left transition-colors duration-fast hover:bg-white/[0.03] group text-zinc-400 leading-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 opacity-40 transition-opacity" />
          <span className="text-xs font-bold uppercase tracking-widest">
            {t.raw(category.nameKey) || category.nameKey}
          </span>
        </div>
        <ChevronDown
          className={`h-3 w-3 text-zinc-400 group-hover:text-zinc-200 transition-all duration-base ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-0.5 space-y-0.5">
              {category.items.map((tool) => (
                <ToolLink
                  key={tool.id}
                  tool={tool}
                  isActive={
                    pathname === tool.href || pathname.endsWith(tool.href)
                  }
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Sidebar({ categories }: SidebarProps) {
  const pathname = usePathname()
  const t = useTranslations("sidebar")

  // 判断 Home 是否激活（路径正好是根路径）
  const isHomeActive =
    pathname === "/" ||
    routing.locales.some((locale) => pathname === `/${locale}`)

  return (
    <aside className="hidden lg:block w-[250px] flex-shrink-0 glass-sidebar z-30 h-full">
      <div className="flex flex-col h-full">
        <nav className="flex flex-col h-full">
          {/* Home */}
          <Link
            href={HOME_ITEM.href}
            className={`
              flex items-center gap-3 mx-3 mt-3 mb-1 px-3 py-2.5 rounded-lg
              transition-all duration-base border leading-none
              ${
                isHomeActive
                  ? "bg-white/[0.08] text-zinc-100 border-white/[0.1]"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border-transparent"
              }
            `}
          >
            <HomeIcon className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm font-medium">{t("home")}</span>
          </Link>

          {/* divider */}
          <div className="mx-4 my-2 h-px bg-white/[0.06]" />

          {/* categories scroll area */}
          <div className="flex-1 overflow-y-auto px-3 pb-4 sidebar-scroll">
            {categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                pathname={pathname}
              />
            ))}
          </div>

          {/* pro tip */}
          <div className="mx-3 mb-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-1.5">
              <svg
                className="h-3.5 w-3.5 text-zinc-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span className="text-2xs font-bold text-zinc-400 uppercase tracking-wider">
                {t("proTipTitle")}
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {t("proTipTextBefore")}
              <kbd className="inline-flex items-center px-1 py-0.5 text-2xs font-medium text-zinc-500 bg-white/[0.04] border border-white/[0.06] rounded mx-0.5">
                ⌘K
              </kbd>
              {t("proTipTextAfter")}
            </p>
          </div>
        </nav>
      </div>
    </aside>
  )
}

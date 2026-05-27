"use client"

import { useCallback } from "react"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"
import { Link, routing } from "@/i18n/routing"
import { motion, AnimatePresence } from "framer-motion"
import {
  type ToolCategory,
  type ToolItem,
  HOME_ITEM,
  COLOR_MAP,
} from "@/config/tools"

interface MobileSidebarProps {
  categories: ToolCategory[]
  open: boolean
  onOpenChange: (open: boolean) => void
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

// X close icon
function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  )
}

// 移动端工具项
function MobileToolLink({
  tool,
  isActive,
  onNavigate,
}: {
  tool: ToolItem
  isActive: boolean
  onNavigate: () => void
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
        className={`w-1 h-1 rounded-full flex-shrink-0 ${colors.dot} opacity-60`}
      />
      <span className="text-sm font-medium truncate">
        {t.raw(tool.nameKey) || tool.nameKey}
      </span>
    </Link>
  )
}

// 移动端分类（始终展开，不需要折叠动画）
function MobileCategorySection({
  category,
  pathname,
  onNavigate,
}: {
  category: ToolCategory
  pathname: string
  onNavigate: () => void
}) {
  const t = useTranslations("sidebar")

  return (
    <div className="mb-2">
      <div className="flex items-center gap-2.5 px-3 py-2 text-zinc-400">
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 opacity-40" />
        <span className="text-xs font-bold uppercase tracking-widest">
          {t.raw(category.nameKey) || category.nameKey}
        </span>
      </div>
      <div className="mt-0.5 space-y-0.5">
        {category.items.map((tool) => (
          <MobileToolLink
            key={tool.id}
            tool={tool}
            isActive={pathname === tool.href || pathname.endsWith(tool.href)}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  )
}

export default function MobileSidebar({
  categories,
  open,
  onOpenChange,
}: MobileSidebarProps) {
  const pathname = usePathname()
  const t = useTranslations("sidebar")
  const tHeader = useTranslations("header")

  const handleClose = useCallback(() => {
    onOpenChange(false)
  }, [onOpenChange])

  const isHomeActive =
    pathname === "/" ||
    routing.locales.some((locale) => pathname === `/${locale}`)

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
          />

          {/* drawer panel */}
          <motion.div
            className="fixed left-0 top-0 bottom-0 z-50 w-[280px] glass-sidebar flex flex-col"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* drawer header */}
            <div className="flex items-center justify-between px-4 h-12 border-b border-white/[0.06]">
              <span className="text-sm font-semibold text-zinc-300">
                {tHeader("menuTitle")}
              </span>
              <button
                onClick={handleClose}
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg hover:bg-white/[0.06] transition-colors"
                aria-label={tHeader("closeMenu")}
              >
                <XIcon className="h-4 w-4 text-zinc-400" />
              </button>
            </div>

            {/* drawer content */}
            <nav className="flex-1 overflow-y-auto px-3 py-3 sidebar-scroll">
              {/* Home */}
              <Link
                href={HOME_ITEM.href}
                onClick={handleClose}
                className={`
                  flex items-center gap-3 mb-1 px-3 py-2.5 rounded-lg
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

              {/* Blog */}
              <Link
                href="/blog"
                onClick={handleClose}
                className={`
                  flex items-center gap-3 mb-2 px-3 py-2.5 rounded-lg
                  transition-all duration-base border leading-none
                  ${
                    pathname.startsWith("/blog")
                      ? "bg-white/[0.08] text-zinc-100 border-white/[0.1]"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border-transparent"
                  }
                `}
              >
                <svg
                  className="h-4 w-4 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                  />
                </svg>
                <span className="text-sm font-medium">{t("blog")}</span>
              </Link>

              {/* divider */}
              <div className="mx-1 my-2 h-px bg-white/[0.06]" />

              {/* categories */}
              {categories.map((category) => (
                <MobileCategorySection
                  key={category.id}
                  category={category}
                  pathname={pathname}
                  onNavigate={handleClose}
                />
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

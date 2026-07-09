"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Command } from "cmdk"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/routing"
import { ALL_TOOLS, COLOR_MAP } from "@/config/tools"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -8,
    transition: { duration: 0.15, ease: "easeIn" },
  },
}

export default function CommandPalette({
  open,
  onOpenChange,
}: CommandPaletteProps) {
  const tHeader = useTranslations("header")
  const tSidebar = useTranslations("sidebar")
  const router = useRouter()
  const [search, setSearch] = useState("")
  const listRef = useRef<HTMLDivElement>(null)

  // 打开面板时清空搜索词并滚动列表到顶部
  useEffect(() => {
    if (open) {
      setSearch("")
      if (listRef.current) {
        listRef.current.scrollTop = 0
      }
    }
  }, [open])

  const handleSelect = useCallback(
    (value: string) => {
      const tool = ALL_TOOLS.find((tool) => tool.id === value)
      if (tool) {
        router.push(tool.href)
        onOpenChange(false)
      }
    },
    [router, onOpenChange]
  )

  // 数字快捷键 1-9
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key, 10)
      if (num >= 1 && num <= 9) {
        const tool = ALL_TOOLS[num - 1]
        if (tool) {
          e.preventDefault()
          router.push(tool.href)
          onOpenChange(false)
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, router, onOpenChange])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette"
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[8vh] sm:pt-[15vh] px-4"
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => onOpenChange(false)}
        >
          {/* backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            variants={backdropVariants}
            transition={{ duration: 0.2 }}
          />

          {/* command palette dialog */}
          <motion.div
            className="relative w-full max-w-lg rounded-xl border border-divider bg-elevated shadow-2xl shadow-black/50 overflow-hidden"
            variants={panelVariants}
            onClick={(e) => e.stopPropagation()}
          >
            <Command
              className="w-full"
              label={tHeader("searchAria")}
              onValueChange={() => {}}
            >
              <div className="flex items-center border-b border-white/[0.06] px-4">
                <svg
                  className="h-4 w-4 text-zinc-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <Command.Input
                  value={search}
                  onValueChange={(value) => {
                    setSearch(value)
                    if (listRef.current) {
                      listRef.current.scrollTop = 0
                    }
                  }}
                  placeholder={tHeader("searchPlaceholder")}
                  className="w-full bg-transparent py-3.5 px-3 text-sm text-zinc-200 placeholder:text-zinc-500 outline-none"
                  autoFocus
                />
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-2xs font-medium text-zinc-400 bg-white/[0.04] border border-white/[0.08] rounded">
                  ESC
                </kbd>
              </div>

              <Command.List
                ref={listRef}
                className="max-h-[60vh] sm:max-h-[320px] overflow-y-auto py-1"
              >
                <Command.Empty className="px-4 py-8 text-center text-sm text-zinc-400">
                  {tHeader("noResults")}
                </Command.Empty>

                {/* 平铺工具列表 */}
                <Command.Group className="px-1">
                  {ALL_TOOLS.map((tool, index) => {
                    const colors = COLOR_MAP[tool.color]
                    const shortcut = index < 9 ? String(index + 1) : null

                    return (
                      <Command.Item
                        key={tool.id}
                        value={tool.id}
                        keywords={tool.keywords.split(" ")}
                        onSelect={handleSelect}
                        className="group flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-left cursor-pointer select-none data-[selected=true]:bg-white/[0.06] transition-colors duration-fast"
                      >
                        {/* 左侧颜色圆点 */}
                        <div
                          className={`w-1 h-1 rounded-full flex-shrink-0 ${colors.dot} opacity-50 group-data-[selected=true]:opacity-100 transition-opacity`}
                        />

                        {/* 中间 name + desc */}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-zinc-300 group-data-[selected=true]:text-zinc-100 transition-colors">
                            {tSidebar.raw(tool.nameKey) || tool.nameKey}
                          </div>
                          <div
                            className={`text-2xs truncate ${colors.text} opacity-60 group-data-[selected=true]:opacity-80 transition-colors`}
                          >
                            {tSidebar.raw(tool.descKey) || tool.descKey}
                          </div>
                        </div>

                        {/* 右侧数字快捷键 */}
                        {shortcut && (
                          <kbd className="hidden sm:inline-flex flex-shrink-0 items-center justify-center w-5 h-5 text-2xs font-bold text-zinc-400 bg-white/[0.04] border border-white/[0.08] rounded">
                            {shortcut}
                          </kbd>
                        )}
                      </Command.Item>
                    )
                  })}
                </Command.Group>
              </Command.List>

              <div className="hidden sm:flex items-center gap-4 px-4 py-2 border-t border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <kbd className="inline-flex items-center px-1 py-0.5 text-2xs font-medium bg-white/[0.04] border border-white/[0.08] rounded">
                    ↑
                  </kbd>
                  <kbd className="inline-flex items-center px-1 py-0.5 text-2xs font-medium bg-white/[0.04] border border-white/[0.08] rounded">
                    ↓
                  </kbd>
                  <span>{tHeader("navigate")}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <kbd className="inline-flex items-center px-1.5 py-0.5 text-2xs font-medium bg-white/[0.04] border border-white/[0.08] rounded">
                    ↵
                  </kbd>
                  <span>{tHeader("open")}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <kbd className="inline-flex items-center justify-center w-5 h-5 text-2xs font-medium bg-white/[0.04] border border-white/[0.08] rounded">
                    1
                  </kbd>
                  <span>-</span>
                  <kbd className="inline-flex items-center justify-center w-5 h-5 text-2xs font-medium bg-white/[0.04] border border-white/[0.08] rounded">
                    9
                  </kbd>
                  <span>{tHeader("jump")}</span>
                </div>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"

import { useState, useEffect, useCallback } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Link, usePathname, useRouter } from "@/i18n/routing"
import { Dropdown, Header as MenuHeader } from "@heroui/react"
import CommandPalette from "./command-palette"
import MobileSidebar from "./mobile-sidebar"
import { TOOL_CATEGORIES } from "@/config/tools"

const locales = [
  { code: "en", label: "English" },
  { code: "zh-Hans", label: "简体中文" },
  { code: "zh-Hant", label: "繁體中文" },
  { code: "ja", label: "日本語" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "ko", label: "한국어" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "hi", label: "हिन्दी" },
]

interface HeaderProps {
  appShortName: string
  appVersion: string
}

export default function Header({ appShortName, appVersion }: HeaderProps) {
  const t = useTranslations("header")
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const currentLocale = (params.locale as string) ?? "en"

  const handleLocaleChange = useCallback(
    (locale: string) => {
      router.replace(pathname, { locale })
    },
    [pathname, router]
  )

  // 监听 ⌘K / Ctrl+K 打开命令面板, 以及自定义事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
      if (e.key === "Escape") {
        setPaletteOpen(false)
      }
    }
    const handleOpenPalette = () => setPaletteOpen(true)

    document.addEventListener("keydown", handleKeyDown)
    window.addEventListener("open-command-palette", handleOpenPalette)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("open-command-palette", handleOpenPalette)
    }
  }, [])

  const handleSearchClick = useCallback(() => {
    setPaletteOpen(true)
  }, [])

  const handleSidebarToggle = useCallback(() => {
    setSidebarOpen((prev) => !prev)
  }, [])

  return (
    <>
      <nav className="sticky top-0 z-50 glass-nav">
        <div className="px-4 sm:px-6">
          <div className="flex h-12 items-center justify-between">
            {/* left side */}
            <div className="flex items-center gap-2">
              {/* mobile hamburger */}
              <button
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg hover:bg-white/[0.06] transition-colors"
                aria-label={t("menu")}
                onClick={handleSidebarToggle}
              >
                <svg
                  className="h-4 w-4 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              {/* logo + brand */}
              <Link
                href="/"
                className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
                aria-label={t("menuTitle")}
              >
                <Image
                  src="/favicon.svg"
                  alt="File Convert Factory logo"
                  width={28}
                  height={28}
                  className="flex-shrink-0"
                />
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-zinc-100 tracking-tight">
                    {appShortName}
                  </span>
                  <span className="text-2xs font-medium text-zinc-400 hidden sm:inline">
                    v{appVersion}
                  </span>
                </div>
              </Link>
            </div>

            {/* right side */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* blog link */}
              <Link
                href="/blog"
                className={`hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg text-sm font-medium leading-none transition-colors duration-base ${
                  pathname.startsWith("/blog")
                    ? "text-zinc-100 bg-white/[0.08]"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]"
                }`}
              >
                {t("blog")}
              </Link>

              {/* language switcher */}
              <Dropdown>
                <Dropdown.Trigger
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label={t("chooseLanguage")}
                >
                  <svg
                    className="h-4 w-4 text-zinc-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1m15 20l-5-10-5 10M14 18h6"
                    />
                  </svg>
                </Dropdown.Trigger>
                <Dropdown.Popover
                  placement="bottom end"
                  className="min-w-[180px] rounded-xl border border-white/[0.08] bg-white/[0.06] backdrop-blur-lg shadow-lg"
                >
                  <Dropdown.Menu
                    onAction={(key) => handleLocaleChange(key as string)}
                  >
                    <Dropdown.Section className="space-y-1">
                      <MenuHeader className="text-xs text-zinc-400 px-2.5 pt-2 pb-1">
                        {t("chooseLanguage")}
                      </MenuHeader>
                      {locales.map((locale) => (
                        <Dropdown.Item
                          key={locale.code}
                          id={locale.code}
                          textValue={locale.label}
                          className={`text-sm rounded-lg px-2.5 py-1.5 ${
                            currentLocale === locale.code
                              ? "bg-white/[0.08] text-zinc-100 font-medium"
                              : "text-zinc-300 hover:bg-white/[0.06]"
                          }`}
                        >
                          {locale.label}
                        </Dropdown.Item>
                      ))}
                    </Dropdown.Section>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>

              {/* desktop search button */}
              <button
                className="hidden sm:inline-flex items-center gap-2 px-4 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-base group leading-none"
                aria-label={t("searchAria")}
                onClick={handleSearchClick}
              >
                <svg
                  className="h-3 w-3 text-zinc-400 group-hover:text-zinc-200 transition-colors"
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
                <span className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
                  {t("search")}
                </span>
                <kbd className="inline-flex items-center px-1 py-0.5 text-2xs font-medium text-zinc-500 bg-white/[0.04] border border-white/[0.06] rounded ml-1">
                  ⌘K
                </kbd>
              </button>

              {/* mobile search button */}
              <button
                className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-base"
                aria-label={t("searchAria")}
                onClick={handleSearchClick}
              >
                <svg
                  className="h-3.5 w-3.5 text-zinc-400"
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
              </button>

              {/* status indicator */}
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-status-pulse" />
                {t("status")}
              </span>
            </div>
          </div>
        </div>

        {/* subtle gradient line */}
        <div className="gradient-line--subtle" />
      </nav>

      {/* mobile sidebar drawer */}
      <MobileSidebar
        categories={TOOL_CATEGORIES}
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
      />

      {/* command palette */}
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  )
}

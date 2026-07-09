"use client"

import { useState, useCallback } from "react"
import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/routing"
import { Image, ArrowRight, FileText } from "lucide-react"
import { COLOR_MAP } from "@/config/tools"
import HeroDemo from "./hero-demo"

type SourceFormat = "heic" | "jpg" | "webp" | "png" | "bmp" | "pdf" | "markdown"
type TargetFormat = "jpg" | "png" | "webp" | "ico" | "pdf" | "markdown"

interface FormatConfigItem {
  label: string
  href: string
  colorKey: keyof typeof COLOR_MAP
}

const SOURCE_CONFIG: Record<
  SourceFormat,
  {
    label: string
    targetFormats: TargetFormat[]
    formatConfig: Record<TargetFormat, FormatConfigItem>
  }
> = {
  heic: {
    label: "HEIC",
    targetFormats: ["jpg", "png", "webp"],
    formatConfig: {
      jpg: { label: "JPG", href: "/tools/heic-to-jpg", colorKey: "amber" },
      png: { label: "PNG", href: "/tools/heic-to-png", colorKey: "emerald" },
      webp: { label: "WebP", href: "/tools/heic-to-webp", colorKey: "cyan" },
      ico: { label: "ICO", href: "", colorKey: "zinc" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
  jpg: {
    label: "JPG",
    targetFormats: ["png", "webp", "ico"],
    formatConfig: {
      png: { label: "PNG", href: "/tools/jpg-to-png", colorKey: "blue" },
      webp: { label: "WebP", href: "/tools/jpg-to-webp", colorKey: "rose" },
      ico: { label: "ICO", href: "/tools/jpg-to-ico", colorKey: "violet" },
      jpg: { label: "JPG", href: "", colorKey: "zinc" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
  webp: {
    label: "WebP",
    targetFormats: ["png", "jpg", "ico"],
    formatConfig: {
      png: { label: "PNG", href: "/tools/webp-to-png", colorKey: "teal" },
      jpg: { label: "JPG", href: "/tools/webp-to-jpg", colorKey: "fuchsia" },
      ico: { label: "ICO", href: "/tools/webp-to-ico", colorKey: "indigo" },
      webp: { label: "WebP", href: "", colorKey: "zinc" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
  png: {
    label: "PNG",
    targetFormats: ["jpg", "webp", "ico"],
    formatConfig: {
      jpg: { label: "JPG", href: "/tools/png-to-jpg", colorKey: "orange" },
      webp: { label: "WebP", href: "/tools/png-to-webp", colorKey: "lime" },
      ico: { label: "ICO", href: "/tools/png-to-ico", colorKey: "sky" },
      png: { label: "PNG", href: "", colorKey: "zinc" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
  bmp: {
    label: "BMP",
    targetFormats: ["jpg", "png", "webp", "ico"],
    formatConfig: {
      jpg: { label: "JPG", href: "/tools/bmp-to-jpg", colorKey: "red" },
      png: { label: "PNG", href: "/tools/bmp-to-png", colorKey: "yellow" },
      webp: { label: "WebP", href: "/tools/bmp-to-webp", colorKey: "purple" },
      ico: { label: "ICO", href: "/tools/bmp-to-ico", colorKey: "pink" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
  pdf: {
    label: "PDF",
    targetFormats: ["jpg", "png", "webp", "markdown"],
    formatConfig: {
      jpg: { label: "JPG", href: "/tools/pdf-to-jpg", colorKey: "coral" },
      png: { label: "PNG", href: "/tools/pdf-to-png", colorKey: "mint" },
      webp: { label: "WebP", href: "/tools/pdf-to-webp", colorKey: "lavender" },
      markdown: {
        label: "Markdown",
        href: "/tools/pdf-to-markdown",
        colorKey: "ocean",
      },
      ico: { label: "ICO", href: "", colorKey: "zinc" },
      pdf: { label: "PDF", href: "", colorKey: "zinc" },
    },
  },
  markdown: {
    label: "Markdown",
    targetFormats: ["pdf"],
    formatConfig: {
      pdf: {
        label: "PDF",
        href: "/tools/markdown-to-pdf",
        colorKey: "plum",
      },
      jpg: { label: "JPG", href: "", colorKey: "zinc" },
      png: { label: "PNG", href: "", colorKey: "zinc" },
      webp: { label: "WebP", href: "", colorKey: "zinc" },
      ico: { label: "ICO", href: "", colorKey: "zinc" },
      markdown: { label: "Markdown", href: "", colorKey: "zinc" },
    },
  },
}

const CTA_BG_CLASS: Record<string, string> = {
  amber: "bg-amber-500 hover:bg-amber-400",
  emerald: "bg-emerald-500 hover:bg-emerald-400",
  cyan: "bg-cyan-500 hover:bg-cyan-400",
  blue: "bg-blue-500 hover:bg-blue-400",
  rose: "bg-rose-500 hover:bg-rose-400",
  violet: "bg-violet-500 hover:bg-violet-400",
  teal: "bg-teal-500 hover:bg-teal-400",
  fuchsia: "bg-fuchsia-500 hover:bg-fuchsia-400",
  indigo: "bg-indigo-500 hover:bg-indigo-400",
  orange: "bg-orange-500 hover:bg-orange-400",
  lime: "bg-lime-500 hover:bg-lime-400",
  sky: "bg-sky-500 hover:bg-sky-400",
  red: "bg-red-500 hover:bg-red-400",
  yellow: "bg-yellow-500 hover:bg-yellow-400",
  purple: "bg-purple-500 hover:bg-purple-400",
  pink: "bg-pink-500 hover:bg-pink-400",
  coral: "bg-coral-500 hover:bg-coral-400",
  mint: "bg-mint-500 hover:bg-mint-400",
  lavender: "bg-lavender-500 hover:bg-lavender-400",
  ocean: "bg-ocean-500 hover:bg-ocean-400",
  plum: "bg-plum-500 hover:bg-plum-400",
}

const SOURCE_BUTTON_COLORS: Record<
  SourceFormat,
  { active: string; icon: string }
> = {
  heic: {
    active: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    icon: "text-amber-400",
  },
  jpg: {
    active: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    icon: "text-blue-400",
  },
  webp: {
    active: "bg-teal-500/10 border-teal-500/20 text-teal-400",
    icon: "text-teal-400",
  },
  png: {
    active: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    icon: "text-emerald-400",
  },
  bmp: {
    active: "bg-red-500/10 border-red-500/20 text-red-400",
    icon: "text-red-400",
  },
  pdf: {
    active: "bg-coral-500/10 border-coral-500/20 text-coral-400",
    icon: "text-coral-400",
  },
  markdown: {
    active: "bg-ocean-500/10 border-ocean-500/20 text-ocean-400",
    icon: "text-ocean-400",
  },
}

function FormatIcon({
  format,
  isActive,
  className,
}: {
  format: SourceFormat
  isActive: boolean
  className?: string
}) {
  if (format === "markdown") {
    return (
      <FileText
        className={`h-4 w-4 ${isActive ? SOURCE_BUTTON_COLORS[format].icon : "text-zinc-500"} ${className || ""}`}
      />
    )
  }
  return (
    <Image
      className={`h-4 w-4 ${isActive ? SOURCE_BUTTON_COLORS[format].icon : "text-zinc-500"} ${className || ""}`}
    />
  )
}

export default function Hero() {
  const t = useTranslations("home.hero")
  const router = useRouter()
  const [sourceFormat, setSourceFormat] = useState<SourceFormat>("heic")
  const [targetFormat, setTargetFormat] = useState<TargetFormat>("jpg")

  const currentSource = SOURCE_CONFIG[sourceFormat]
  const currentFormat = currentSource.formatConfig[targetFormat]
  const ctaBgClass = CTA_BG_CLASS[currentFormat.colorKey]

  const handleSourceChange = useCallback((format: SourceFormat) => {
    setSourceFormat(format)
    // 自动选择第一个有效的目标格式
    setTargetFormat(SOURCE_CONFIG[format].targetFormats[0])
  }, [])

  const handleConvert = useCallback(() => {
    router.push(currentFormat.href)
  }, [router, currentFormat.href])

  return (
    <section className="pb-8 sm:pb-10 pt-0">
      <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10 xl:gap-14 xl:min-h-[420px]">
        <div className="flex-1 min-w-0">
          {/* badge */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-2xs font-bold uppercase tracking-wider text-dim bg-white/[0.03] border border-divider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-60" />
              {t("badge")}
            </span>
          </div>

          {/* title */}
          <div className="mt-4 sm:mt-5 mb-3 sm:mb-4">
            <h1 className="block text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight text-zinc-100">
              File Convert Factory
            </h1>
            <p className="block text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight hero-gradient-text m-0">
              {t("titleLine2")}
            </p>
          </div>

          {/* description */}
          <p className="text-sm sm:text-sm md:text-base text-zinc-300/80 leading-[1.7] sm:leading-[1.8] tracking-wide max-w-xl mb-5 sm:mb-6">
            {t("description")}
          </p>

          {/* converter path selector */}
          <div>
            {/* 源格式 + 目标格式选择器 */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-4">
              {/* 源格式区域 */}
              <div className="flex items-center justify-center sm:justify-start gap-2">
                {(
                  [
                    "heic",
                    "jpg",
                    "webp",
                    "png",
                    "bmp",
                    "pdf",
                    "markdown",
                  ] as SourceFormat[]
                ).map((format) => {
                  const isActive = sourceFormat === format
                  const colors = SOURCE_BUTTON_COLORS[format]
                  return (
                    <button
                      key={format}
                      onClick={() => handleSourceChange(format)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-base cursor-pointer border ${
                        isActive
                          ? colors.active
                          : "bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:bg-white/[0.06] hover:border-white/[0.1] hover:text-zinc-300"
                      }`}
                      aria-pressed={isActive}
                    >
                      <FormatIcon format={format} isActive={isActive} />
                      {format === "markdown" ? "MD" : format.toUpperCase()}
                    </button>
                  )
                })}
              </div>

              {/* 箭头 */}
              <div className="flex items-center justify-center">
                <ArrowRight className="hidden sm:block h-4 w-4 text-zinc-500" />
                <ArrowRight className="sm:hidden h-4 w-4 text-zinc-500 rotate-90" />
              </div>

              {/* 目标格式按钮组 */}
              <div className="flex items-center justify-center sm:justify-start gap-2">
                {currentSource.targetFormats.map((format) => {
                  const config = currentSource.formatConfig[format]
                  const colors = COLOR_MAP[config.colorKey]
                  const isActive = targetFormat === format

                  return (
                    <button
                      key={format}
                      onClick={() => setTargetFormat(format)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-base cursor-pointer ${
                        isActive
                          ? `${colors.bg} ${colors.border} border ${colors.text}`
                          : "bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:bg-white/[0.06] hover:border-white/[0.1] hover:text-zinc-300"
                      }`}
                      aria-pressed={isActive}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${colors.dot} ${isActive ? "opacity-100" : "opacity-40"}`}
                      />
                      {config.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* CTA 按钮 */}
            <button
              onClick={handleConvert}
              className={`group flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[280px] px-5 py-3.5 rounded-xl ${ctaBgClass} transition-all duration-base cursor-pointer`}
            >
              <span className="text-sm font-semibold text-zinc-900">
                {t("convertNow")}
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-900 group-hover:translate-x-0.5 transition-transform duration-base" />
            </button>

            {/* shortcut hint */}
            <div className="hidden sm:flex items-center gap-3 mt-3">
              <span className="text-xs text-zinc-500">
                {t("searchShortcutBefore")}
                <kbd className="inline-flex items-center px-1.5 py-0.5 text-2xs font-medium text-zinc-500 bg-white/[0.04] border border-white/[0.06] rounded mx-0.5">
                  ⌘K
                </kbd>
                {t("searchShortcutAfter")}
              </span>
            </div>
          </div>
        </div>

        {/* 桌面端演示动画 */}
        <div className="hidden xl:block flex-shrink-0 w-[320px] xl:w-[360px] self-start">
          <HeroDemo sourceFormat={sourceFormat} targetFormat={targetFormat} />
        </div>
      </div>
    </section>
  )
}

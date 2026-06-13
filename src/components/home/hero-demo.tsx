"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Upload,
  Image,
  Download,
  Loader2,
  CheckCircle2,
  ArrowRight,
  FileImage,
} from "lucide-react"

type SourceFormat = "heic" | "jpg"
type TargetFormat = "jpg" | "png" | "webp" | "ico"
type DemoPhase =
  | "idle"
  | "dropping"
  | "fileAdded"
  | "converting"
  | "done"
  | "reset"

interface FormatConfig {
  label: string
  ext: string
  dot: string
  bg10: string
  bg5: string
  border40: string
  text400: string
  text300: string
  rgb: string
  shadow: string
}

const FORMAT_STYLES: Record<string, FormatConfig> = {
  "heic-jpg": {
    label: "JPG",
    ext: "jpg",
    dot: "bg-amber-400",
    bg10: "bg-amber-500/10",
    bg5: "bg-amber-500/5",
    border40: "border-amber-500/40",
    text400: "text-amber-400",
    text300: "text-amber-300",
    rgb: "251 191 36",
    shadow: "rgba(245_158_11_0.06)",
  },
  "heic-png": {
    label: "PNG",
    ext: "png",
    dot: "bg-emerald-400",
    bg10: "bg-emerald-500/10",
    bg5: "bg-emerald-500/5",
    border40: "border-emerald-500/40",
    text400: "text-emerald-400",
    text300: "text-emerald-300",
    rgb: "52 211 153",
    shadow: "rgba(16_185_129_0.06)",
  },
  "heic-webp": {
    label: "WebP",
    ext: "webp",
    dot: "bg-cyan-400",
    bg10: "bg-cyan-500/10",
    bg5: "bg-cyan-500/5",
    border40: "border-cyan-500/40",
    text400: "text-cyan-400",
    text300: "text-cyan-300",
    rgb: "34 211 238",
    shadow: "rgba(6_182_212_0.06)",
  },
  "jpg-png": {
    label: "PNG",
    ext: "png",
    dot: "bg-blue-400",
    bg10: "bg-blue-500/10",
    bg5: "bg-blue-500/5",
    border40: "border-blue-500/40",
    text400: "text-blue-400",
    text300: "text-blue-300",
    rgb: "96 165 250",
    shadow: "rgba(59_130_246_0.06)",
  },
  "jpg-webp": {
    label: "WebP",
    ext: "webp",
    dot: "bg-rose-400",
    bg10: "bg-rose-500/10",
    bg5: "bg-rose-500/5",
    border40: "border-rose-500/40",
    text400: "text-rose-400",
    text300: "text-rose-300",
    rgb: "251 113 133",
    shadow: "rgba(244_63_94_0.06)",
  },
  "jpg-ico": {
    label: "ICO",
    ext: "ico",
    dot: "bg-violet-400",
    bg10: "bg-violet-500/10",
    bg5: "bg-violet-500/5",
    border40: "border-violet-500/40",
    text400: "text-violet-400",
    text300: "text-violet-300",
    rgb: "167 139 250",
    shadow: "rgba(139_92_246_0.06)",
  },
}

const PHASE_DURATION: Record<DemoPhase, number> = {
  idle: 3500,
  dropping: 1200,
  fileAdded: 2000,
  converting: 3500,
  done: 3000,
  reset: 800,
}

const PHASE_ORDER: DemoPhase[] = [
  "idle",
  "dropping",
  "fileAdded",
  "converting",
  "done",
  "reset",
]

export default function HeroDemo({
  sourceFormat,
  targetFormat,
}: {
  sourceFormat: SourceFormat
  targetFormat: TargetFormat
}) {
  const [phase, setPhase] = useState<DemoPhase>("idle")
  const [key, setKey] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const style = FORMAT_STYLES[`${sourceFormat}-${targetFormat}`]

  const advancePhase = useCallback(() => {
    setPhase((prev) => {
      const idx = PHASE_ORDER.indexOf(prev)
      const next = PHASE_ORDER[(idx + 1) % PHASE_ORDER.length]
      return next
    })
  }, [])

  // 当 sourceFormat 或 targetFormat 变化时重置动画
  useEffect(() => {
    setPhase("idle")
    setKey((k) => k + 1)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [sourceFormat, targetFormat])

  // 状态机定时推进
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(() => {
      advancePhase()
    }, PHASE_DURATION[phase])

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [phase, advancePhase, key])

  return (
    <div
      key={key}
      className="hero-demo relative rounded-2xl bg-elevated border border-divider overflow-hidden shadow-2xl"
      style={{ willChange: "auto" }}
    >
      {/* 模拟窗口标题栏 */}
      <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-2xs text-zinc-500 font-mono ml-2">
          {sourceFormat.toUpperCase()} → {style.label}
        </span>
      </div>

      {/* 内容区域 */}
      <div className="p-4 space-y-3">
        {/* 拖放区域 */}
        <div className="relative">
          <div
            className={`
              rounded-xl border-2 border-dashed transition-all duration-300
              flex flex-col items-center justify-center text-center
              px-5 py-6
              ${phase === "dropping" ? `${style.border40} ${style.bg5}` : "border-white/[0.12] bg-white/[0.02]"}
            `}
            style={
              phase === "dropping"
                ? {
                    boxShadow: `inset 0 0 30px ${style.shadow}`,
                    transform: "scale(1.02)",
                  }
                : {}
            }
          >
            <AnimatePresence mode="wait">
              {phase === "dropping" ? (
                <motion.div
                  key="dropping"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${style.bg10} flex items-center justify-center mb-3`}
                  >
                    <Upload className={`w-5 h-5 ${style.text400}`} />
                  </div>
                  <p className="text-sm font-medium text-zinc-300">
                    Drop your {sourceFormat.toUpperCase()} files here
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] flex items-center justify-center mb-3">
                    <Upload className="w-5 h-5 text-zinc-400" />
                  </div>
                  <p className="text-sm font-medium text-zinc-300">
                    Drop {sourceFormat.toUpperCase()} files here
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    or click to browse
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 飞入的文件图标 */}
            <AnimatePresence>
              {phase === "dropping" && (
                <motion.div
                  initial={{
                    x: -80,
                    y: 60,
                    rotate: 15,
                    opacity: 0,
                    scale: 0.5,
                  }}
                  animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -20, opacity: 0, scale: 0.7 }}
                  transition={{
                    x: { type: "spring", stiffness: 60, damping: 12 },
                    y: { type: "spring", stiffness: 40, damping: 10 },
                    rotate: { type: "spring", stiffness: 50, damping: 10 },
                    scale: { type: "spring", stiffness: 80, damping: 12 },
                    opacity: { duration: 0.3 },
                  }}
                  className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none"
                >
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shadow-lg">
                    <FileImage className="w-5 h-5 text-zinc-300" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 文件卡片 */}
        <AnimatePresence mode="wait">
          {(phase === "fileAdded" ||
            phase === "converting" ||
            phase === "done") && (
            <motion.div
              key="filecard"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
            >
              {/* 缩略图区域 */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white/[0.04] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  {phase === "done" ? (
                    <motion.div
                      key="done-thumb"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <div
                        className={`w-8 h-8 rounded-md ${style.bg10} flex items-center justify-center`}
                      >
                        <span className={`text-2xs font-bold ${style.text400}`}>
                          {style.label}
                        </span>
                      </div>
                    </motion.div>
                  ) : phase === "converting" ? (
                    <motion.div
                      key="converting-thumb"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <Loader2
                        className={`w-5 h-5 ${style.text400} animate-spin`}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pending-thumb"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <Image className="w-5 h-5 text-zinc-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 文件信息 */}
              <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  {phase === "done" ? (
                    <motion.p
                      key="done-name"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-zinc-200 truncate font-medium"
                    >
                      IMG_4521.{style.ext}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="pending-name"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-zinc-200 truncate font-medium"
                    >
                      IMG_4521.heic
                    </motion.p>
                  )}
                </AnimatePresence>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-zinc-500">2.4 MB</span>
                  <AnimatePresence mode="wait">
                    {phase === "fileAdded" && (
                      <motion.span
                        key="pending-chip"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-2xs font-medium bg-zinc-500/10 text-zinc-400 border border-zinc-500/20"
                      >
                        Pending
                      </motion.span>
                    )}
                    {phase === "converting" && (
                      <motion.span
                        key="converting-chip"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-2xs font-medium ${style.bg10} ${style.text300} border ${style.border40}`}
                      >
                        <Loader2
                          className={`w-3 h-3 animate-spin mr-1 ${style.text400}`}
                        />
                        Converting
                      </motion.span>
                    )}
                    {phase === "done" && (
                      <motion.span
                        key="done-chip"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-2xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                      >
                        <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                        Done
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* 下载按钮 */}
              <AnimatePresence>
                {phase === "done" && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      delay: 0.15,
                      type: "spring",
                      stiffness: 400,
                      damping: 20,
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${style.bg10} ${style.text300} border ${style.border40} text-xs font-medium transition-colors hover:bg-opacity-20`}
                  >
                    <Download className={`w-3.5 h-3.5 ${style.text400}`} />
                    Download
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 转换按钮（仅在 fileAdded 阶段显示） */}
        <AnimatePresence>
          {phase === "fileAdded" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex justify-center"
            >
              <button
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                  transition-all duration-200
                  bg-zinc-100 hover:bg-white text-zinc-900
                `}
              >
                <ArrowRight className="w-4 h-4" />
                Convert to {style.label}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 转换进度指示（仅在 converting 阶段显示） */}
        <AnimatePresence>
          {phase === "converting" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">
                  Converting {sourceFormat.toUpperCase()} to {style.label}...
                </span>
                <span className={`${style.text400} font-mono`}>87%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: `rgb(${style.rgb})` }}
                  initial={{ width: "0%" }}
                  animate={{ width: "87%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 完成提示（仅在 done 阶段显示） */}
        <AnimatePresence>
          {phase === "done" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl ${style.bg10} border ${style.border40}`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${style.text400} flex-shrink-0`}
              />
              <span className={`text-xs ${style.text300}`}>
                Conversion complete! File ready for download.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

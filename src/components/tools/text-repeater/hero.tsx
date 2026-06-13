"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { Copy, RotateCcw, Plus, Minus } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs } from "@heroui/react"
import {
  repeatText,
  type RepeaterResult,
  type SeparatorType,
  type RepeatMode,
} from "@/lib/text-repeater"
import { useTextRepeater } from "@/hooks/use-text-repeater"
import ToolButton from "@/components/tools/tool-button"

// 预设快速填充的 emoji 列表（参考网站常用表情，单行展示）
const QUICK_EMOJIS = [
  "😀",
  "😂",
  "❤️",
  "🔥",
  "👍",
  "🎉",
  "✨",
  "💯",
  "🚀",
  "🎯",
  "🎁",
  "🌈",
]

// 分隔符选项定义
const SEPARATOR_OPTIONS: {
  value: SeparatorType
  label: string
}[] = [
  { value: "newline", label: "hero.separatorNewline" },
  { value: "space", label: "hero.separatorSpace" },
  { value: "comma", label: "hero.separatorComma" },
  { value: "dash", label: "hero.separatorDash" },
  { value: "pipe", label: "hero.separatorPipe" },
  { value: "bullet", label: "hero.separatorBullet" },
  { value: "none", label: "hero.separatorNone" },
  { value: "custom", label: "hero.separatorCustom" },
]

// 快捷次数按钮
const QUICK_COUNTS = [5, 10, 50, 100, 500, 1000]

export default function Hero() {
  const t = useTranslations("tools.textRepeater")
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [mode, setMode] = useState<RepeatMode>("basic")
  const [separatorType, setSeparatorType] = useState<SeparatorType>("newline")
  const [customSeparator, setCustomSeparator] = useState("")
  const [repeatCount, setRepeatCount] = useState(10)
  const [result, setResult] = useState<RepeaterResult>({
    text: "",
    repeatCount: 0,
    charCount: 0,
    wordCount: 0,
    lineCount: 0,
  })
  const [copied, setCopied] = useState(false)
  const [countWarning, setCountWarning] = useState<string | null>(null)
  const { input, setInput } = useTextRepeater()

  const updateResult = useCallback(
    (
      text: string,
      count: number,
      sep: SeparatorType,
      custom: string,
      m: RepeatMode
    ) => {
      const res = repeatText(text, count, sep, custom, m)
      setResult(res)
    },
    []
  )

  // 当输入、分隔符、次数、模式变化时更新结果
  useEffect(() => {
    updateResult(input, repeatCount, separatorType, customSeparator, mode)
  }, [input, repeatCount, separatorType, customSeparator, mode, updateResult])

  const handleCountChange = useCallback(
    (newCount: number) => {
      const clamped = Math.max(1, Math.min(newCount, 10000))
      setRepeatCount(clamped)
      if (newCount > 10000) {
        setCountWarning(t("hero.repeatCountLimitWarning"))
        setTimeout(() => setCountWarning(null), 3000)
      }
    },
    [t]
  )

  const handleCopy = useCallback(async () => {
    if (!result.text) return
    try {
      await navigator.clipboard.writeText(result.text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // 静默失败
    }
  }, [result.text])

  const handleClear = useCallback(() => {
    setInput("")
    setRepeatCount(10)
    setSeparatorType("newline")
    setCustomSeparator("")
    setMode("basic")
  }, [setInput])

  const handleInsertEmoji = useCallback(
    (emoji: string) => {
      const el = inputRef.current
      if (!el) return
      const start = el.selectionStart ?? input.length
      const end = el.selectionEnd ?? input.length
      const newText = input.slice(0, start) + emoji + input.slice(end)
      setInput(newText)
      requestAnimationFrame(() => {
        el.focus()
        const pos = start + emoji.length
        el.setSelectionRange(pos, pos)
      })
    },
    [input, setInput]
  )

  const getSeparatorDisplay = useCallback(
    (type: SeparatorType): string => {
      if (type === "custom") return t("hero.separatorCustom")
      return t(
        SEPARATOR_OPTIONS.find((o) => o.value === type)?.label ??
          "hero.separatorNewline"
      )
    },
    [t]
  )

  const whatsAppLimit = mode === "whatsapp" && result.charCount > 4096

  return (
    <div className="flex flex-col gap-6">
      {/* 顶部模式选择 — 左栏宽度，右栏占位 */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <Tabs
            selectedKey={mode}
            onSelectionChange={(key) => setMode(key as RepeatMode)}
          >
            <Tabs.List className="bg-white/[0.03] rounded-lg p-1 border border-white/[0.06] gap-1">
              <Tabs.Tab
                id="basic"
                className="px-4 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors data-[selected=true]:bg-orange-400 data-[selected=true]:text-zinc-950 data-[selected=true]:font-semibold"
              >
                {t("hero.modeBasic")}
              </Tabs.Tab>
              <Tabs.Tab
                id="numbered"
                className="px-4 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors data-[selected=true]:bg-orange-400 data-[selected=true]:text-zinc-950 data-[selected=true]:font-semibold"
              >
                {t("hero.modeNumbered")}
              </Tabs.Tab>
              <Tabs.Tab
                id="whatsapp"
                className="px-4 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors data-[selected=true]:bg-orange-400 data-[selected=true]:text-zinc-950 data-[selected=true]:font-semibold"
              >
                {t("hero.modeWhatsapp")}
              </Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </div>
        <div className="lg:col-span-2" />
      </div>

      {/* 主内容区 — 2栏 */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* 左栏 — 输入 + emoji + 按钮 */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Text input */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  {t("hero.inputLabel")}
                </span>
              </div>
              <div className="text-xs text-zinc-400">
                {t("hero.inputCharCount", { count: input.length })}
              </div>
            </div>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("hero.inputPlaceholder")}
              className="w-full h-[180px] bg-zinc-900/70 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-200 placeholder-zinc-400 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500/50 transition-colors"
            />
          </div>

          {/* Quick emoji bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {t("hero.emojiLabel")}
              </span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleInsertEmoji(emoji)}
                  className="w-full h-8 rounded-md bg-zinc-900/60 border border-zinc-800/60 hover:bg-zinc-800 hover:border-zinc-700 transition-colors text-base flex items-center justify-center cursor-pointer"
                  title={`Insert ${emoji}`}
                  type="button"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons — Repeat + Clear */}
          <div className="flex items-center gap-2 w-full">
            <div className="flex-1">
              <ToolButton
                size="sm"
                variant="primary"
                accentColor="orange"
                className="w-full"
                onPress={() =>
                  updateResult(
                    input,
                    repeatCount,
                    separatorType,
                    customSeparator,
                    mode
                  )
                }
              >
                <RotateCcw size={14} />
                <span>{t("hero.repeatButton")}</span>
              </ToolButton>
            </div>
            <button
              onClick={handleClear}
              className="w-9 h-9 rounded-md bg-zinc-900/60 border border-zinc-800/60 hover:bg-zinc-800 flex items-center justify-center text-zinc-400 transition-colors cursor-pointer"
              aria-label="clear"
              type="button"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* 右栏 — 分隔符 + 重复次数 */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Separator section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {mode === "basic"
                  ? t("hero.separatorLabel")
                  : t("hero.modeLabel")}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <AnimatePresence mode="wait">
                {mode === "basic" ? (
                  <motion.div
                    key="separator"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-2"
                  >
                    {/* Separator mode buttons */}
                    <div className="grid grid-cols-4 gap-1.5">
                      {SEPARATOR_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSeparatorType(opt.value)}
                          className={`rounded-md border px-1.5 py-1.5 text-center transition-colors text-xs leading-tight cursor-pointer
                            ${
                              separatorType === opt.value
                                ? "border-orange-500/40 bg-orange-500/10 text-orange-400"
                                : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200"
                            }
                          `}
                          title={getSeparatorDisplay(opt.value)}
                          type="button"
                        >
                          {getSeparatorDisplay(opt.value)}
                        </button>
                      ))}
                    </div>

                    {/* Custom separator input */}
                    <AnimatePresence>
                      {separatorType === "custom" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden mt-3"
                        >
                          <input
                            type="text"
                            value={customSeparator}
                            onChange={(e) => setCustomSeparator(e.target.value)}
                            placeholder={t("hero.customSeparatorPlaceholder")}
                            className="w-full bg-zinc-900/70 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-200 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500/50 transition-colors"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-emerald-400 leading-relaxed"
                  >
                    {mode === "numbered"
                      ? t("hero.modeNumberedHint")
                      : t("hero.modeWhatsappHint")}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Divider */}
          <div className="gradient-line--subtle my-4" />

          {/* Repeat count section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {t("hero.repeatCountLabel")}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {/* Number input + step buttons */}
              <div className="flex gap-2">
                <ToolButton
                  size="sm"
                  variant="subtle"
                  onPress={() => handleCountChange(repeatCount - 1)}
                  isDisabled={repeatCount <= 1}
                >
                  <Minus size={14} />
                </ToolButton>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={repeatCount}
                  onChange={(e) => handleCountChange(Number(e.target.value))}
                  className="flex-1 min-w-0 bg-zinc-900/70 border border-zinc-800 rounded-lg px-2 py-1.5 text-sm text-zinc-200 text-center focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500/50 transition-colors"
                />
                <ToolButton
                  size="sm"
                  variant="subtle"
                  onPress={() => handleCountChange(repeatCount + 1)}
                  isDisabled={repeatCount >= 10000}
                >
                  <Plus size={14} />
                </ToolButton>
              </div>

              {/* Quick count buttons */}
              <div className="grid grid-cols-6 gap-1.5">
                {QUICK_COUNTS.map((n) => (
                  <button
                    key={n}
                    onClick={() => handleCountChange(n)}
                    className={`rounded-md border px-1 py-1.5 text-center transition-colors text-xs cursor-pointer
                      ${
                        repeatCount === n
                          ? "border-orange-500/40 bg-orange-500/10 text-orange-400"
                          : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200"
                      }
                    `}
                    type="button"
                  >
                    {n}x
                  </button>
                ))}
              </div>

              {/* Count warning */}
              <AnimatePresence>
                {countWarning && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-sm text-orange-400"
                  >
                    {countWarning}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Full width result — 仅在有结果时显示 */}
      {result.text && (
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="rounded-xl bg-elevated border border-divider overflow-hidden flex flex-col">
              {/* Header bar — stats + copy button */}
              <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center justify-between">
                <div className="text-xs text-zinc-400 flex items-center gap-2 flex-wrap">
                  <span>
                    {result.repeatCount}
                    {t("hero.statsRepeated")}
                  </span>
                  <span>·</span>
                  <span>
                    {result.charCount} {t("hero.statsChars")}
                  </span>
                  <span>·</span>
                  <span>
                    {result.wordCount} {t("hero.statsWords")}
                  </span>
                  <span>·</span>
                  <span>
                    {result.lineCount} {t("hero.statsLines")}
                  </span>
                  {mode === "whatsapp" && (
                    <span
                      className={
                        whatsAppLimit ? "text-rose-400" : "text-emerald-400"
                      }
                    >
                      ·{" "}
                      {whatsAppLimit
                        ? t("hero.whatsappOverLimit", {
                            count: result.charCount,
                          })
                        : t("hero.whatsappReady")}
                    </span>
                  )}
                </div>
                <ToolButton
                  size="sm"
                  variant="primary"
                  accentColor="orange"
                  onPress={handleCopy}
                >
                  <Copy size={14} />
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="copied-top"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        {t("hero.copiedButton")}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-top"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        {t("hero.copyResultButton")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </ToolButton>
              </div>

              {/* Textarea */}
              <div className="relative">
                <textarea
                  readOnly
                  value={result.text}
                  className="w-full h-[200px] bg-transparent border-0 p-3 pb-12 text-sm text-zinc-200 resize-none focus:outline-none"
                />
                {/* Bottom copy button */}
                <div className="absolute bottom-3 right-3 z-10">
                  <ToolButton
                    size="sm"
                    variant="primary"
                    accentColor="orange"
                    onPress={handleCopy}
                  >
                    <Copy size={14} />
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="copied-bottom"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          {t("hero.copiedButton")}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-bottom"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          {t("hero.copyResultButton")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </ToolButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

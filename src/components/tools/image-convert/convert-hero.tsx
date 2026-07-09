"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useDropzone } from "react-dropzone"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { Chip, Modal } from "@heroui/react"
import ToolButton from "@/components/tools/tool-button"
import {
  Upload,
  Image,
  AlertCircle,
  Download,
  X,
  RotateCcw,
  Loader2,
  CheckCircle2,
  Trash2,
  FileArchive,
  ImagePlus,
  FolderOpen,
  Check,
  FileText,
} from "lucide-react"
import {
  useHeicConverter,
  type FileItem,
  type FileStatus,
  type OutputFormat,
} from "@/hooks/use-heic-converter"
import {
  useJpgConverter,
  type JpgOutputFormat,
} from "@/hooks/use-jpg-converter"
import { usePdfConverter } from "@/hooks/use-pdf-converter"
import { type PdfOutputFormat } from "@/lib/pdf-utils"
import { getFilesFromDataTransferItems } from "@/lib/heic-utils"

export type AccentColor =
  | "amber"
  | "emerald"
  | "cyan"
  | "blue"
  | "rose"
  | "violet"
  | "teal"
  | "fuchsia"
  | "indigo"
  | "orange"
  | "lime"
  | "sky"
  | "red"
  | "yellow"
  | "purple"
  | "pink"
  | "coral"
  | "mint"
  | "lavender"

export interface ConvertHeroConfig {
  tNamespace: string
  outputFormat: OutputFormat | JpgOutputFormat
  accentColor: AccentColor
  showQualitySlider: boolean
  accept?: Record<string, string[]>
  converterType?: "heic" | "jpg" | "pdf"
  icoSizes?: number[]
  backgroundColor?: string
  downloadPrefix?: string
}

const ACCENT_MAP: Record<
  AccentColor,
  {
    dot: string
    bg500_10: string
    bg500_5: string
    border500_40: string
    text400: string
    text300: string
    rgb: string
    shadow: string
  }
> = {
  amber: {
    dot: "bg-amber-400",
    bg500_10: "bg-amber-500/10",
    bg500_5: "bg-amber-500/5",
    border500_40: "border-amber-500/40",
    text400: "text-amber-400",
    text300: "text-amber-300",
    rgb: "251 191 36",
    shadow: "rgba(245_158_11_0.06)",
  },
  emerald: {
    dot: "bg-emerald-400",
    bg500_10: "bg-emerald-500/10",
    bg500_5: "bg-emerald-500/5",
    border500_40: "border-emerald-500/40",
    text400: "text-emerald-400",
    text300: "text-emerald-300",
    rgb: "52 211 153",
    shadow: "rgba(16_185_129_0.06)",
  },
  cyan: {
    dot: "bg-cyan-400",
    bg500_10: "bg-cyan-500/10",
    bg500_5: "bg-cyan-500/5",
    border500_40: "border-cyan-500/40",
    text400: "text-cyan-400",
    text300: "text-cyan-300",
    rgb: "34 211 238",
    shadow: "rgba(6_182_212_0.06)",
  },
  blue: {
    dot: "bg-blue-400",
    bg500_10: "bg-blue-500/10",
    bg500_5: "bg-blue-500/5",
    border500_40: "border-blue-500/40",
    text400: "text-blue-400",
    text300: "text-blue-300",
    rgb: "96 165 250",
    shadow: "rgba(59_130_246_0.06)",
  },
  rose: {
    dot: "bg-rose-400",
    bg500_10: "bg-rose-500/10",
    bg500_5: "bg-rose-500/5",
    border500_40: "border-rose-500/40",
    text400: "text-rose-400",
    text300: "text-rose-300",
    rgb: "251 113 133",
    shadow: "rgba(244_63_94_0.06)",
  },
  violet: {
    dot: "bg-violet-400",
    bg500_10: "bg-violet-500/10",
    bg500_5: "bg-violet-500/5",
    border500_40: "border-violet-500/40",
    text400: "text-violet-400",
    text300: "text-violet-300",
    rgb: "167 139 250",
    shadow: "rgba(139_92_246_0.06)",
  },
  teal: {
    dot: "bg-teal-400",
    bg500_10: "bg-teal-500/10",
    bg500_5: "bg-teal-500/5",
    border500_40: "border-teal-500/40",
    text400: "text-teal-400",
    text300: "text-teal-300",
    rgb: "45 212 191",
    shadow: "rgba(20_184_166_0.06)",
  },
  fuchsia: {
    dot: "bg-fuchsia-400",
    bg500_10: "bg-fuchsia-500/10",
    bg500_5: "bg-fuchsia-500/5",
    border500_40: "border-fuchsia-500/40",
    text400: "text-fuchsia-400",
    text300: "text-fuchsia-300",
    rgb: "232 121 249",
    shadow: "rgba(217_70_239_0.06)",
  },
  indigo: {
    dot: "bg-indigo-400",
    bg500_10: "bg-indigo-500/10",
    bg500_5: "bg-indigo-500/5",
    border500_40: "border-indigo-500/40",
    text400: "text-indigo-400",
    text300: "text-indigo-300",
    rgb: "129 140 248",
    shadow: "rgba(99_102_241_0.06)",
  },
  orange: {
    dot: "bg-orange-400",
    bg500_10: "bg-orange-500/10",
    bg500_5: "bg-orange-500/5",
    border500_40: "border-orange-500/40",
    text400: "text-orange-400",
    text300: "text-orange-300",
    rgb: "251 146 60",
    shadow: "rgba(249_115_22_0.06)",
  },
  lime: {
    dot: "bg-lime-400",
    bg500_10: "bg-lime-500/10",
    bg500_5: "bg-lime-500/5",
    border500_40: "border-lime-500/40",
    text400: "text-lime-400",
    text300: "text-lime-300",
    rgb: "163 230 53",
    shadow: "rgba(132_204_22_0.06)",
  },
  sky: {
    dot: "bg-sky-400",
    bg500_10: "bg-sky-500/10",
    bg500_5: "bg-sky-500/5",
    border500_40: "border-sky-500/40",
    text400: "text-sky-400",
    text300: "text-sky-300",
    rgb: "56 189 248",
    shadow: "rgba(14_165_233_0.06)",
  },
  red: {
    dot: "bg-red-400",
    bg500_10: "bg-red-500/10",
    bg500_5: "bg-red-500/5",
    border500_40: "border-red-500/40",
    text400: "text-red-400",
    text300: "text-red-300",
    rgb: "248 113 113",
    shadow: "rgba(239_68_68_0.06)",
  },
  yellow: {
    dot: "bg-yellow-400",
    bg500_10: "bg-yellow-500/10",
    bg500_5: "bg-yellow-500/5",
    border500_40: "border-yellow-500/40",
    text400: "text-yellow-400",
    text300: "text-yellow-300",
    rgb: "250 204 21",
    shadow: "rgba(234_179_8_0.06)",
  },
  purple: {
    dot: "bg-purple-400",
    bg500_10: "bg-purple-500/10",
    bg500_5: "bg-purple-500/5",
    border500_40: "border-purple-500/40",
    text400: "text-purple-400",
    text300: "text-purple-300",
    rgb: "192 132 252",
    shadow: "rgba(168_85_247_0.06)",
  },
  pink: {
    dot: "bg-pink-400",
    bg500_10: "bg-pink-500/10",
    bg500_5: "bg-pink-500/5",
    border500_40: "border-pink-500/40",
    text400: "text-pink-400",
    text300: "text-pink-300",
    rgb: "244 114 182",
    shadow: "rgba(236_72_153_0.06)",
  },
  coral: {
    dot: "bg-coral-400",
    bg500_10: "bg-coral-500/10",
    bg500_5: "bg-coral-500/5",
    border500_40: "border-coral-500/40",
    text400: "text-coral-400",
    text300: "text-coral-300",
    rgb: "251 138 128",
    shadow: "rgba(249_112_102_0.06)",
  },
  mint: {
    dot: "bg-mint-400",
    bg500_10: "bg-mint-500/10",
    bg500_5: "bg-mint-500/5",
    border500_40: "border-mint-500/40",
    text400: "text-mint-400",
    text300: "text-mint-300",
    rgb: "74 222 128",
    shadow: "rgba(34_197_94_0.06)",
  },
  lavender: {
    dot: "bg-lavender-400",
    bg500_10: "bg-lavender-500/10",
    bg500_5: "bg-lavender-500/5",
    border500_40: "border-lavender-500/40",
    text400: "text-lavender-400",
    text300: "text-lavender-300",
    rgb: "192 132 252",
    shadow: "rgba(168_85_247_0.06)",
  },
}

function StatusChip({
  status,
  t,
}: {
  status: FileStatus
  t: ReturnType<typeof useTranslations>
}) {
  switch (status) {
    case "pending":
      return (
        <Chip color="default" variant="secondary" size="sm">
          {t("statusPending")}
        </Chip>
      )
    case "queued":
      return (
        <Chip color="default" variant="secondary" size="sm">
          {t("statusQueued")}
        </Chip>
      )
    case "converting":
      return (
        <Chip color="warning" variant="soft" size="sm">
          <Loader2 className="w-3 h-3 animate-spin mr-1" />
          {t("statusConverting")}
        </Chip>
      )
    case "done":
      return (
        <Chip color="success" variant="soft" size="sm">
          <CheckCircle2 className="w-3 h-3 mr-1" />
          {t("statusDone")}
        </Chip>
      )
    case "error":
      return (
        <Chip color="danger" variant="soft" size="sm">
          <AlertCircle className="w-3 h-3 mr-1" />
          {t("statusError")}
        </Chip>
      )
  }
}

function FileCard({
  item,
  onRemove,
  onRetry,
  onDownload,
  formatBytes,
  t,
  accentColor,
}: {
  item: FileItem
  onRemove: (id: string) => void
  onRetry: (id: string) => void
  onDownload: (item: FileItem) => void
  formatBytes: (bytes: number) => string
  t: ReturnType<typeof useTranslations>
  accentColor: AccentColor
}) {
  const [showRemoveModal, setShowRemoveModal] = useState(false)

  const handleRemoveConfirm = useCallback(() => {
    onRemove(item.id)
    setShowRemoveModal(false)
  }, [item.id, onRemove])

  const color = ACCENT_MAP[accentColor]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-elevated border border-divider hover:border-divider-hover transition-colors"
    >
      {/* thumbnail */}
      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-white/[0.04] flex items-center justify-center overflow-hidden">
        {item.status === "done" && item.previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- blob URL bu shi he next/image
          <img
            src={item.previewUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : item.status === "error" ? (
          <AlertCircle className="w-5 h-5 text-rose-500" />
        ) : item.status === "converting" || item.status === "queued" ? (
          <Loader2 className={`w-5 h-5 ${color.text400} animate-spin`} />
        ) : (
          <Image className="w-5 h-5 text-zinc-400" />
        )}
      </div>

      {/* info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-zinc-200 truncate font-medium">
          {item.status === "done" && item.outputName
            ? item.outputName
            : item.name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-zinc-400">
            {formatBytes(item.size)}
          </span>
          <StatusChip status={item.status} t={t} />
          {item.error && (
            <span className="text-xs text-rose-400 truncate">{item.error}</span>
          )}
        </div>
      </div>

      {/* actions */}
      <div className="flex items-center gap-2">
        {item.status === "done" && (
          <button
            onClick={() => onDownload(item)}
            className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            aria-label={t("downloadAll")}
          >
            <Download className="w-4 h-4" />
          </button>
        )}
        {item.status === "error" && (
          <button
            onClick={() => onRetry(item.id)}
            className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            aria-label={t("clearFailed")}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
        <div className="w-px h-4 bg-white/[0.06]" />
        <button
          onClick={() => setShowRemoveModal(true)}
          className="p-1.5 rounded-lg bg-transparent hover:bg-white/[0.06] text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
          aria-label={t("confirmRemove")}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Remove Confirmation Modal */}
      <Modal.Backdrop
        isOpen={showRemoveModal}
        onOpenChange={setShowRemoveModal}
      >
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-[400px] bg-overlay border border-white/[0.08] shadow-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-rose-500/10 text-rose-400">
                <AlertCircle className="size-5" />
              </Modal.Icon>
              <Modal.Heading className="text-zinc-100">
                {t("removeModalTitle")}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p className="text-sm text-zinc-400">
                {t("removeModalDescription", { name: item.name })}
              </p>
            </Modal.Body>
            <Modal.Footer className="flex gap-2">
              <ToolButton
                variant="cancel"
                onPress={() => setShowRemoveModal(false)}
                slot="close"
              >
                {t("cancel")}
              </ToolButton>
              <ToolButton variant="confirmDanger" onPress={handleRemoveConfirm}>
                {t("confirmRemove")}
              </ToolButton>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </motion.div>
  )
}

export default function ConvertHero({ config }: { config: ConvertHeroConfig }) {
  const {
    tNamespace,
    outputFormat,
    accentColor,
    showQualitySlider,
    accept,
    converterType,
    icoSizes: configIcoSizes,
    backgroundColor,
    downloadPrefix,
  } = config
  const t = useTranslations(tNamespace)

  const heicConverter = useHeicConverter(outputFormat as OutputFormat, {
    defaultErrorMessage: t("error.conversionFailed"),
  })
  const jpgConverter = useJpgConverter(outputFormat as JpgOutputFormat, {
    defaultErrorMessage: t("error.conversionFailed"),
    backgroundColor,
    downloadPrefix,
  })
  const pdfConverter = usePdfConverter(outputFormat as PdfOutputFormat, {
    defaultErrorMessage: t("error.conversionFailed"),
    downloadPrefix,
  })
  const converter =
    converterType === "jpg"
      ? jpgConverter
      : converterType === "pdf"
        ? pdfConverter
        : heicConverter

  const {
    files,
    quality,
    setQuality,
    addFiles,
    removeFile,
    retryFile,
    convertAll,
    clearFailed,
    clearAll,
    downloadFile,
    downloadAll,
    doneCount,
    failedCount,
    pendingCount,
    isConverting,
    formatBytes,
    icoSizes,
    setIcoSizes,
  } = converter as ReturnType<typeof useHeicConverter> &
    ReturnType<typeof useJpgConverter> &
    ReturnType<typeof usePdfConverter>

  const [showClearAllModal, setShowClearAllModal] = useState(false)
  const [noHeicNotice, setNoHeicNotice] = useState(false)
  const [addedNotice, setAddedNotice] = useState<{
    count: number
    show: boolean
  }>({ count: 0, show: false })
  const folderInputRef = useRef<HTMLInputElement>(null)
  const fileListRef = useRef<HTMLDivElement>(null)
  const addedNoticeTimerRef = useRef<NodeJS.Timeout | null>(null)
  const icoInitRef = useRef(false)

  const color = ACCENT_MAP[accentColor]

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const added = await addFiles(acceptedFiles)
      if (added === 0) {
        setNoHeicNotice(true)
        setTimeout(() => setNoHeicNotice(false), 4000)
        return
      }

      // xian shi lin shi tian jia fan kui
      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
      setAddedNotice({ count: added, show: true })
      addedNoticeTimerRef.current = setTimeout(() => {
        setAddedNotice((prev) => ({ ...prev, show: false }))
      }, 2500)

      // zi dong gun dong dao wen jian lie biao
      setTimeout(() => {
        fileListRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        })
      }, 100)
    },
    [addFiles]
  )

  useEffect(() => {
    return () => {
      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
    }
  }, [])

  // ICO 默认尺寸初始化（仅首次挂载时执行一次）
  useEffect(() => {
    if (icoInitRef.current) return
    if (
      outputFormat === "ico" &&
      converterType === "jpg" &&
      configIcoSizes &&
      configIcoSizes.length > 0 &&
      (!icoSizes || icoSizes.length === 0)
    ) {
      icoInitRef.current = true
      setIcoSizes(configIcoSizes)
    }
  }, [outputFormat, converterType, configIcoSizes, icoSizes, setIcoSizes])

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: handleDrop,
    accept: accept ?? {
      "image/heic": [".heic", ".heif"],
    },
    noClick: true,
    getFilesFromEvent: async (event) => {
      // chu li wen jian jia tuo fang
      if (
        "dataTransfer" in event &&
        event.dataTransfer &&
        event.dataTransfer.items &&
        event.dataTransfer.items.length > 0
      ) {
        const files = await getFilesFromDataTransferItems(
          event.dataTransfer.items
        )
        return files
      }
      // input change shi jian
      if ("target" in event && event.target && "files" in event.target) {
        const target = event.target as HTMLInputElement
        return Array.from(target.files || [])
      }
      return []
    },
  })

  const handleClickBrowse = useCallback(() => {
    open()
  }, [open])

  const handleChooseFolder = useCallback(() => {
    folderInputRef.current?.click()
  }, [])

  const handleFolderChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || [])
      if (selectedFiles.length === 0) return
      const added = await addFiles(selectedFiles)
      if (added === 0) {
        setNoHeicNotice(true)
        setTimeout(() => setNoHeicNotice(false), 4000)
        return
      }
      // xian shi lin shi tian jia fan kui
      if (addedNoticeTimerRef.current) {
        clearTimeout(addedNoticeTimerRef.current)
      }
      setAddedNotice({ count: added, show: true })
      addedNoticeTimerRef.current = setTimeout(() => {
        setAddedNotice((prev) => ({ ...prev, show: false }))
      }, 2500)
      // zi dong gun dong dao wen jian lie biao
      setTimeout(() => {
        fileListRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        })
      }, 100)
      // qing kong input zhi，yun xu zhong fu xuan ze tong yi wen jian jia
      e.target.value = ""
    },
    [addFiles]
  )

  const handleClearAllConfirm = useCallback(() => {
    clearAll()
    setShowClearAllModal(false)
  }, [clearAll])

  const handleConvert = useCallback(() => {
    convertAll()
  }, [convertAll])

  // ge zhuang tai ji shu
  const queuedCount = files.filter((f) => f.status === "queued").length
  const convertingCount = files.filter((f) => f.status === "converting").length

  const hasFiles = files.length > 0

  return (
    <div className="space-y-4">
      {/* an niu hang */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <ToolButton variant="action" onPress={handleClickBrowse}>
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-md ${color.bg500_10}`}
            >
              {converterType === "pdf" ? (
                <FileText className={`w-3.5 h-3.5 ${color.text400}`} />
              ) : (
                <ImagePlus className={`w-3.5 h-3.5 ${color.text400}`} />
              )}
            </span>
            {converterType === "pdf" ? t("chooseFiles") : t("chooseImages")}
          </ToolButton>
          <ToolButton variant="action" onPress={handleChooseFolder}>
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-sky-500/10">
              <FolderOpen className="w-3.5 h-3.5 text-sky-400" />
            </span>
            {t("chooseFolder")}
          </ToolButton>
        </div>
        <div className="flex items-center gap-2">
          <ToolButton
            variant="primary"
            accentColor={accentColor}
            onPress={handleConvert}
            isDisabled={pendingCount === 0 || isConverting}
          >
            <RotateCcw className="w-4 h-4" />
            {t("convert")}
          </ToolButton>
          <ToolButton
            variant="danger"
            onPress={() => setShowClearAllModal(true)}
            isDisabled={files.length === 0}
          >
            <Trash2 className="w-4 h-4" />
            {t("clearAll")}
          </ToolButton>
        </div>
      </div>

      {/* yin cang de wen jian xuan ze input（yong yu xuan ze wen jian jia） */}
      <input
        ref={folderInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFolderChange}
        {...({
          webkitdirectory: "",
          directory: "",
        } as React.InputHTMLAttributes<HTMLInputElement>)}
      />

      {/* zhi liang hua kuai */}
      {showQualitySlider && (
        <div className="max-w-[260px] space-y-1">
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider flex-shrink-0">
              {t("quality")}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Math.round(quality * 100)}
              disabled={isConverting}
              onChange={(e) => {
                const num = Number(e.target.value)
                setQuality(Math.max(num, 50) / 100)
              }}
              className="quality-slider flex-1"
              style={{
                background: `linear-gradient(to right, rgb(${color.rgb}) 0%, rgb(${color.rgb}) ${Math.round(quality * 100)}%, rgba(255,255,255,0.08) ${Math.round(quality * 100)}%, rgba(255,255,255,0.08) 100%)`,
                ["--slider-thumb-color" as string]: `rgb(${color.rgb})`,
              }}
            />
            <span className="text-xs text-zinc-400 tabular-nums w-8 text-right flex-shrink-0">
              {Math.round(quality * 100)}%
            </span>
          </div>
          <span className="text-sm text-zinc-400 leading-relaxed">
            {t("qualityHint")}
          </span>
        </div>
      )}

      {/* ICO size selection */}
      {outputFormat === "ico" &&
        configIcoSizes &&
        configIcoSizes.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-medium uppercase tracking-wider ${color.text400}`}
              >
                {t("iconSizesTitle")}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {configIcoSizes.map((size) => {
                const checked = icoSizes?.includes(size) ?? false
                const isLastChecked = checked && (icoSizes ?? []).length === 1
                return (
                  <label
                    key={size}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors select-none ${
                      checked
                        ? `${color.border500_40} ${color.bg500_10}`
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1]"
                    } ${isLastChecked || isConverting ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        if (!setIcoSizes || isLastChecked) return
                        if (e.target.checked) {
                          setIcoSizes(
                            [...(icoSizes ?? []), size].sort((a, b) => a - b)
                          )
                        } else {
                          setIcoSizes(
                            (icoSizes ?? []).filter((s) => s !== size)
                          )
                        }
                      }}
                      disabled={isConverting || isLastChecked}
                      className="sr-only"
                    />
                    <span
                      className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${
                        checked
                          ? `${color.border500_40} ${color.bg500_10}`
                          : "border-white/20"
                      }`}
                    >
                      {checked && (
                        <svg
                          className={`w-2.5 h-2.5 ${color.text400}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={4}
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span
                      className={`text-xs ${checked ? "text-zinc-200" : "text-zinc-400"}`}
                    >
                      {size}x{size}
                    </span>
                  </label>
                )
              })}
            </div>
            <span className="text-sm text-zinc-400 leading-relaxed">
              {t("iconSizesHint")}
            </span>
          </div>
        )}
      {/* Dropzone Panel */}
      <div className="rounded-xl bg-elevated border border-divider overflow-hidden min-h-[300px] lg:min-h-[360px] flex flex-col">
        {/* biao ti lan */}
        <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            {t("uploadTitle")}
          </span>
        </div>

        {/* nei rong qu */}
        <div className="flex-1 flex flex-col items-center justify-center relative px-4 py-6">
          <div
            {...getRootProps()}
            onClick={(e) => {
              e.stopPropagation()
              handleClickBrowse()
            }}
            className={`
              relative rounded-2xl border-2 transition-all duration-base cursor-pointer
              flex flex-col items-center justify-center text-center
              w-full
              ${hasFiles ? "max-w-[440px] px-5 py-4" : "max-w-[320px] px-6 py-8"}
              ${
                isDragActive
                  ? `${color.border500_40} ${color.bg500_5} shadow-[inset_0_0_30px_${color.shadow}] scale-[1.02]`
                  : hasFiles
                    ? "border-solid border-divider-hover bg-white/[0.03]"
                    : "border-dashed border-white/[0.14] bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]"
              }
            `}
          >
            <input {...getInputProps()} />

            {/* drag zhuang tai — tong yi fu gai，wu lun shi fou you wen jian */}
            {isDragActive && (
              <div className="flex flex-col items-center justify-center">
                <div
                  className={`w-12 h-12 rounded-xl ${color.bg500_10} flex items-center justify-center mb-4`}
                >
                  <Upload className={`w-6 h-6 ${color.text400}`} />
                </div>
                <p className="text-base font-medium text-zinc-300 mb-1">
                  {t("dropzoneActive")}
                </p>
              </div>
            )}

            {/* kong zhuang tai */}
            {!isDragActive && !hasFiles && (
              <>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-white/[0.04]">
                  <Upload className="w-6 h-6 text-zinc-400" />
                </div>
                <p className="text-base font-medium text-zinc-300 mb-1">
                  {t("dropzoneTitle")}
                </p>
                <p className="text-sm text-zinc-400">{t("dropzoneHint")}</p>
              </>
            )}

            {/* you wen jian zhuang tai */}
            {!isDragActive && hasFiles && (
              <div className="w-full text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/[0.04]">
                    <Upload className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-300">
                      {t("dropzoneTitleWithFiles", { count: files.length })}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {t("dropzoneHintWithFiles")}
                    </p>
                  </div>
                </div>

                {/* zhuang tai hui zhang tiao */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3">
                  {pendingCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${color.dot}`}
                      />
                      {t("pendingCount", { count: pendingCount })}
                    </span>
                  )}
                  {queuedCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                      {t("queuedCount", { count: queuedCount })}
                    </span>
                  )}
                  {convertingCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Loader2
                        className={`w-3 h-3 ${color.text400} animate-spin`}
                      />
                      {t("convertingCount", { count: convertingCount })}
                    </span>
                  )}
                  {doneCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {t("doneCount", { count: doneCount })}
                    </span>
                  )}
                  {failedCount > 0 && (
                    <span className="flex items-center gap-1.5 text-xs text-rose-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                      {t("failedCount", { count: failedCount })}
                    </span>
                  )}
                </div>

                {/* nei qian Convert an niu */}
                {pendingCount > 0 && !isConverting && (
                  <div onClick={(e) => e.stopPropagation()}>
                    <ToolButton
                      variant="primary"
                      accentColor={accentColor}
                      size="sm"
                      onPress={handleConvert}
                    >
                      <RotateCcw className="w-4 h-4" />
                      {t("convert")}
                    </ToolButton>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* kong jie guo ti shi */}
      <AnimatePresence>
        {noHeicNotice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl ${color.bg500_10} border ${color.border500_40}`}
          >
            <AlertCircle className={`w-4 h-4 ${color.text400} flex-shrink-0`} />
            <p className={`text-sm ${color.text300}`}>
              {converterType === "pdf" ? t("noPdfFound") : t("noHeicFound")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* lin shi tian jia fan kui */}
      <AnimatePresence>
        {addedNotice.show && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
          >
            <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <p className="text-sm text-emerald-300">
              {addedNotice.count === 1
                ? t("fileAdded")
                : t("filesAdded", { count: addedNotice.count })}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* File list */}
      {files.length > 0 && (
        <div
          ref={fileListRef}
          className="rounded-xl bg-elevated border border-divider overflow-hidden flex flex-col"
        >
          {/* biao ti lan */}
          <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {t("fileListTitle", { count: files.length })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {pendingCount > 0 && (
                <span className="text-xs text-zinc-400">
                  {t("pendingCount", { count: pendingCount })}
                </span>
              )}
              {doneCount > 0 && (
                <span className="text-xs text-emerald-400">
                  {t("doneCount", { count: doneCount })}
                </span>
              )}
              {failedCount > 0 && (
                <span className="text-xs text-rose-400">
                  {t("failedCount", { count: failedCount })}
                </span>
              )}
              {doneCount > 0 && (
                <ToolButton
                  variant="primary"
                  accentColor={accentColor}
                  size="sm"
                  onPress={downloadAll}
                >
                  <FileArchive className="w-4 h-4" />
                  {t("downloadAll")}
                </ToolButton>
              )}
            </div>
          </div>

          {/* nei rong qu */}
          <div className="px-4 py-4">
            <motion.div layout className="space-y-2">
              <AnimatePresence mode="popLayout">
                {files.map((item) => (
                  <FileCard
                    key={item.id}
                    item={item}
                    onRemove={removeFile}
                    onRetry={retryFile}
                    onDownload={downloadFile}
                    formatBytes={formatBytes}
                    t={t}
                    accentColor={accentColor}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* di bu batch actions */}
          <div className="px-4 py-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
            {doneCount > 0 && (
              <ToolButton
                variant="primary"
                accentColor={accentColor}
                size="sm"
                onPress={downloadAll}
              >
                <FileArchive className="w-4 h-4" />
                {t("downloadAll")}
              </ToolButton>
            )}
            {failedCount > 0 && (
              <ToolButton variant="subtle" size="sm" onPress={clearFailed}>
                <Trash2 className="w-4 h-4" />
                {t("clearFailed")}
              </ToolButton>
            )}
          </div>
        </div>
      )}

      {/* Clear All Confirmation Modal */}
      <Modal.Backdrop
        isOpen={showClearAllModal}
        onOpenChange={setShowClearAllModal}
      >
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-[400px] bg-overlay border border-white/[0.08] shadow-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-rose-500/10 text-rose-400">
                <AlertCircle className="size-5" />
              </Modal.Icon>
              <Modal.Heading className="text-zinc-100">
                {t("clearAllModalTitle")}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p className="text-sm text-zinc-400">
                {t("clearAllModalDescription")}
              </p>
            </Modal.Body>
            <Modal.Footer className="flex gap-2">
              <ToolButton
                variant="cancel"
                onPress={() => setShowClearAllModal(false)}
                slot="close"
              >
                {t("cancel")}
              </ToolButton>
              <ToolButton
                variant="confirmDanger"
                onPress={handleClearAllConfirm}
              >
                {t("confirmClear")}
              </ToolButton>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  )
}
